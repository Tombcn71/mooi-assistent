// Price list parsing and price calculation. The total is always computed here, in code, never by the model.

export type PriceItem = { name: string; cents: number; unit?: string; from?: boolean };
/** Units that repeat (monthly fee, yearly fee) are totalled apart from one-off prices. */
export const RECURRING_UNITS = ["mes", "trimestre", "año"];
export type PriceList = { items: PriceItem[]; travelFeeCents: number | null };

/** "1.450", "1.450,50", "75,5" and "75.50" all become cents. */
function toCents(raw: string): number {
  let v = raw;
  if (v.includes(".") && v.includes(",")) v = v.lastIndexOf(",") > v.lastIndexOf(".") ? v.replace(/\./g, "").replace(",", ".") : v.replace(/,/g, "");
  else if (/^\d{1,3}(\.\d{3})+$/.test(v)) v = v.replace(/\./g, "");
  else v = v.replace(",", ".");
  return Math.round(parseFloat(v) * 100);
}
const AMOUNT = String.raw`\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?`;

/** Reads lines like "Lavadora: € 50" or "Lavadora: 50 €" (as produced by the scraper) and a "Desplazamiento: 45 €" line. */
export function parsePriceList(knowledge: string): PriceList {
  const items: PriceItem[] = [];
  const seen = new Set<string>();
  let travelFeeCents: number | null = null;
  for (const raw of knowledge.split("\n")) {
    const line = raw.trim();
    if (/voorrijkosten|call-out|desplazamiento/i.test(line) && travelFeeCents === null) {
      const m = line.match(/€\s?(\d+(?:[.,]\d{1,2})?)|(\d+(?:[.,]\d{1,2})?)\s?(?:€|euros?\b|EUR\b)/i);
      if (m) travelFeeCents = toCents(m[1] ?? m[2]);
      continue;
    }
    const m = line.match(
      new RegExp(
        String.raw`^(.{2,70}?)\s*:\s*(vanaf|v\.a\.|desde|a partir de|from)?\s*(?:€\s?(${AMOUNT})|(${AMOUNT})\s?(?:€|euros?\b|EUR\b))` +
          String.raw`(?:\s*(?:\/|per|al|por)\s*(m³|m²|m3|m2|meter|uur|hora|maand|mes|kwartaal|trimestre|jaar|año|deelnemer|participante|persoon|persona|stuk|unidad|aangifte|declaración|declaracion))?` +
          String.raw`(?:\s*(?:eenmalig|éénmalig|único|one-off|excl[^\n]*|incl[^\n]*|ex\.?[^\n]*|inc\.?[^\n]*))?\s*$`,
        "i",
      ),
    );
    if (!m) continue;
    const name = m[1].trim();
    if (/voorrijkosten|desplazamiento/i.test(name) || seen.has(name.toLowerCase())) continue;
    seen.add(name.toLowerCase());
    items.push({ name, cents: toCents(m[3] ?? m[4]), unit: normUnit(m[5]), from: Boolean(m[2]) });
  }
  return { items, travelFeeCents };
}

const UNIT_ALIASES: Record<string, string> = {
  maand: "mes", kwartaal: "trimestre", jaar: "año", uur: "hora", persoon: "persona", deelnemer: "participante",
  stuk: "unidad", aangifte: "declaración", declaracion: "declaración",
};
function normUnit(raw?: string): string | undefined {
  if (!raw) return undefined;
  const u = raw.toLowerCase().replace("m3", "m³").replace("m2", "m²");
  return UNIT_ALIASES[u] ?? u;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// Numbers count ("2-persoons" is not "1-persoons"); one-letter words do not.
const tokens = (s: string) => norm(s).split(" ").filter((t) => t.length > 1 || /\d/.test(t));

// Two words match when equal, or one starts with the other ("bank" ~ "bankstel").
const sameWord = (a: string, b: string) => a === b || (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a)));

function similarity(a: string, b: string): number {
  if (norm(a) === norm(b)) return 2; // the exact name always wins
  const ta = tokens(a);
  const tb = tokens(b);
  if (ta.length === 0 || tb.length === 0) return 0;
  // Equal words count fully; a word-stem match ("bank" ~ "bankstel") counts less.
  const exact = ta.filter((x) => tb.includes(x)).length;
  const soft = ta.filter((x) => !tb.includes(x) && tb.some((y) => sameWord(x, y))).length;
  return (exact + 0.6 * soft) / (ta.length + tb.length - exact - soft);
}

export type QuoteLine = { requested: string; matched: string; unit?: string; from?: boolean; quantity: number; unitCents: number; lineCents: number };
export type QuoteResult = {
  lines: QuoteLine[];
  unknown: { requested: string; suggestions: string[] }[];
  subtotalCents: number;
  travelFeeCents: number;
  /** One-off total (without the recurring fees below). */
  totalCents: number;
  /** Recurring fees, e.g. per month or per year. */
  recurring: { per: string; cents: number }[];
};

/** Match what the customer named to the price list and add everything up (plus the call-out fee once). */
export function quote(list: PriceList, requested: { name: string; quantity?: number }[]): QuoteResult {
  const lines: QuoteLine[] = [];
  const unknown: QuoteResult["unknown"] = [];
  for (const r of requested) {
    const quantity = Math.max(0.5, Math.round((r.quantity ?? 1) * 10) / 10);
    const rt = tokens(r.name);
    const ranked = list.items
      .map((item) => ({ item, score: similarity(r.name, item.name) }))
      .sort((a, b) => b.score - a.score);
    const best = ranked[0];
    // Every word of the request appears in these items; if several fit and none is the exact name, ask which one.
    const fits = list.items.filter((item) => {
      const it = tokens(item.name);
      return rt.length > 0 && rt.every((t) => it.some((y) => sameWord(t, y)));
    });
    const exact = best && best.score >= 2;
    let pick: PriceItem | null = null;
    if (exact) pick = best.item;
    else if (fits.length === 1) pick = fits[0];
    else if (fits.length === 0 && best && best.score >= 0.5 && (!ranked[1] || best.score - ranked[1].score >= 0.15)) pick = best.item;
    if (pick) {
      lines.push({ requested: r.name, matched: pick.name, unit: pick.unit, from: pick.from, quantity, unitCents: pick.cents, lineCents: Math.round(pick.cents * quantity) });
    } else {
      const names = (fits.length > 1 ? fits : ranked.filter((x) => x.score > 0).map((x) => x.item)).slice(0, 5).map((i) => i.name);
      unknown.push({ requested: r.name, suggestions: names });
    }
  }
  const isRecurring = (l: QuoteLine) => RECURRING_UNITS.includes(l.unit ?? "");
  const subtotalCents = lines.filter((l) => !isRecurring(l)).reduce((s, l) => s + l.lineCents, 0);
  const travelFeeCents = lines.some((l) => !isRecurring(l)) ? (list.travelFeeCents ?? 0) : 0;
  const recurring = RECURRING_UNITS.map((per) => ({
    per,
    cents: lines.filter((l) => l.unit === per).reduce((s, l) => s + l.lineCents, 0),
  })).filter((r) => r.cents > 0);
  return { lines, unknown, subtotalCents, travelFeeCents, totalCents: subtotalCents + travelFeeCents, recurring };
}

export const euro = (cents: number) => `${(cents / 100).toLocaleString("es-ES", { minimumFractionDigits: cents % 100 ? 2 : 0, useGrouping: "always" })} €`;

// Average inventory per home size (normal occupancy): [m², m³].
const VOLUME_TABLE: [number, number][] = [[25, 7], [35, 10], [60, 18], [75, 25], [120, 38], [135, 45], [180, 55]];

/** m³ of average inventory for a home: from the m² (interpolated). */
export function estimateVolume(input: { m2?: number }): { m2: number; m3: number } | null {
  const m2 = typeof input.m2 === "number" && input.m2 > 0 ? input.m2 : null;
  if (m2 === null) return null;
  const t = VOLUME_TABLE;
  let m3: number;
  if (m2 <= t[0][0]) m3 = (m2 / t[0][0]) * t[0][1];
  else if (m2 >= t[t.length - 1][0]) m3 = (m2 / t[t.length - 1][0]) * t[t.length - 1][1];
  else {
    const i = t.findIndex(([x]) => x >= m2);
    const [x0, y0] = t[i - 1];
    const [x1, y1] = t[i];
    m3 = y0 + ((m2 - x0) / (x1 - x0)) * (y1 - y0);
  }
  return { m2, m3: Math.round(m3) }; // whole m³, so the text and the calculation always agree
}
