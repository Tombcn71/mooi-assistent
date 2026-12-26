// Reads what the owner uploads: PDFs become text, price lists (CSV, Excel, PDF) become "Dienst: € prijs" lines.
import Anthropic from "@anthropic-ai/sdk";
import { extractText, getDocumentProxy } from "unpdf";
import { readSheet } from "read-excel-file/node";

export const MAX_BYTES = 5 * 1024 * 1024;

export type Kind = "pdf" | "xlsx" | "csv" | "txt";

export function kindOf(name: string, type: string): Kind | null {
  const n = name.toLowerCase();
  if (n.endsWith(".pdf") || type === "application/pdf") return "pdf";
  if (n.endsWith(".xlsx")) return "xlsx";
  if (n.endsWith(".csv") || type === "text/csv") return "csv";
  if (n.endsWith(".txt") || type === "text/plain") return "txt";
  return null;
}

export async function pdfText(bytes: Uint8Array): Promise<string> {
  const pdf = await getDocumentProxy(bytes);
  const { text } = await extractText(pdf, { mergePages: true });
  return text.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

/** "1.450", "1.450,50", "75,5", "€ 75" → "1450", "1450,50" … as a plain number the price parser understands. */
const amount = (raw: string) => raw.replace(/[€\s]/g, "").replace(/^(\d+)\.(\d{1,2})$/, "$1,$2");

const isNumberish = (v: string) => /^\s*€?\s*\d[\d.,]*\s*(?:€|,-|,–)?\s*$/.test(v);

/** Rows of cells → lines: the first text cell is the service, the first number cell the price. */
export function rowsToLines(rows: (string | number | boolean | Date | null | undefined)[][]): string[] {
  const out: string[] = [];
  for (const row of rows) {
    const cells = row.map((c) => (c === null || c === undefined ? "" : c instanceof Date ? "" : String(c).trim()));
    const nameCell = cells.find((c) => c && !isNumberish(c));
    const priceCell = cells.find((c) => c && isNumberish(c));
    if (!nameCell || !priceCell) continue;
    const price = amount(priceCell.replace(/,-|,–/g, ""));
    if (!/\d/.test(price)) continue;
    out.push(`${nameCell}: € ${price}`);
  }
  return out;
}

function csvRows(text: string): string[][] {
  const first = text.split("\n", 1)[0] ?? "";
  const delimiter = (first.match(/;/g)?.length ?? 0) >= (first.match(/,/g)?.length ?? 0) && first.includes(";") ? ";" : first.includes("\t") ? "\t" : ",";
  return text
    .split(/\r?\n/)
    .filter((l) => l.trim())
    .map((line) => {
      const cells: string[] = [];
      let cur = "";
      let quoted = false;
      for (const ch of line) {
        if (ch === '"') quoted = !quoted;
        else if (ch === delimiter && !quoted) {
          cells.push(cur);
          cur = "";
        } else cur += ch;
      }
      cells.push(cur);
      return cells;
    });
}

let client: Anthropic | undefined;

/** A messy price list (PDF, text) turned into clean lines by Claude; the owner checks them before saving. */
async function linesWithClaude(content: Anthropic.Messages.ContentBlockParam[]): Promise<string[]> {
  const res = await (client ??= new Anthropic()).messages.create({
    model: process.env.EXTRACT_MODEL ?? "claude-sonnet-5-6",
    max_tokens: 4000,
    system:
      "You read a price list of a business. Output ONLY the services with a price, one per line, exactly in the form `Name of the service: € 450` " +
      "(amount with a comma for cents, no thousands separator; add `al mes`, `por hora`, `al trimestre` or `al año` after the amount when the price repeats or is hourly; " +
      "write `desde € 450` (or `vanaf € 450` in Dutch) when the price is a starting price). Keep the language of the document. No headings, no explanations, no VAT remarks, nothing that has no price.",
    messages: [{ role: "user", content }],
  });
  const text = res.content.map((b) => (b.type === "text" ? b.text : "")).join("");
  return text
    .split("\n")
    .map((l) => l.replace(/^[-*•\d.)\s]+/, "").trim())
    .filter((l) => /^.{2,80}:\s*((vanaf|desde)\s*)?€/i.test(l));
}

/** Price lines from an uploaded file. */
export async function priceLines(bytes: Uint8Array, kind: Kind): Promise<string[]> {
  if (kind === "xlsx") return rowsToLines(await readSheet(Buffer.from(bytes)));
  const text = kind === "pdf" ? "" : new TextDecoder().decode(bytes);
  if (kind === "csv") {
    const lines = rowsToLines(csvRows(text));
    if (lines.length > 0) return lines;
  }
  if (kind === "pdf") {
    return linesWithClaude([
      { type: "document", source: { type: "base64", media_type: "application/pdf", data: Buffer.from(bytes).toString("base64") } },
      { type: "text", text: "Extract the price list." },
    ]);
  }
  return linesWithClaude([{ type: "text", text: text.slice(0, 40000) }]);
}
