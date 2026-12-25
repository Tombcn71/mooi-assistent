import { Resend } from "resend";
import { db, ensureLeadsTable } from "./db";
import { euro, type QuoteResult } from "./price";

export type LeadInput = {
  company: string;
  name: string;
  phone: string;
  email?: string;
  place?: string;
  floor?: string;
  preferredDay?: string;
  description?: string;
  quote?: QuoteResult | null;
  priceAccepted: boolean;
  conversation: { role: string; content: string }[];
};

/** The request as plain text: everything needed to decide whether a trip is worth it. */
export function leadText(l: LeadInput): string {
  const q = l.quote;
  const lines = [
    `Nieuwe aanvraag via de assistent van ${l.company}`,
    "",
    `Naam: ${l.name}`,
    `Telefoon: ${l.phone}`,
    l.email ? `E-mail: ${l.email}` : "",
    l.place ? `Plaats: ${l.place}` : "",
    l.floor ? `Verdieping: ${l.floor}` : "",
    l.preferredDay ? `Voorkeursdag: ${l.preferredDay}` : "",
    "",
    l.priceAccepted
      ? "De klant heeft de prijs gezien en is akkoord."
      : "De klant heeft nog niet bevestigd dat de prijs akkoord is.",
  ];
  if (q && q.lines.length > 0) {
    lines.push("", "Wat de klant laat ophalen:");
    for (const line of q.lines) lines.push(`- ${line.unit ? `${line.quantity} ${line.unit}` : `${line.quantity}x`} ${line.matched}: ${line.from ? "vanaf " : ""}${euro(line.lineCents)}${line.unit && ["maand", "kwartaal", "jaar"].includes(line.unit) ? ` per ${line.unit}` : ""}`);
    if (q.travelFeeCents) lines.push(`- Voorrijkosten: ${euro(q.travelFeeCents)}`);
    if (q.totalCents > 0) lines.push(`TOTAAL EENMALIG (indicatie): ${euro(q.totalCents)}`);
    for (const r of q.recurring) lines.push(`Per ${r.per}: ${euro(r.cents)}`);
  }
  if (l.description) lines.push("", `Toelichting: ${l.description}`);
  return lines.filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
}

/** Mail the request. Only when RESEND_API_KEY and LEAD_NOTIFY_EMAIL are set. */
async function notify(l: LeadInput): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) return false;
  const from = process.env.LEAD_FROM_EMAIL || "Voicechat <onboarding@resend.dev>";
  const total = l.quote && l.quote.lines.length > 0 ? ` — ${euro(l.quote.totalCents)}` : "";
  const res = await new Resend(key).emails.send({
    from,
    to,
    subject: `Nieuwe aanvraag: ${l.name}${l.place ? `, ${l.place}` : ""}${total}`,
    text: leadText(l),
  });
  if (res.error) console.error("lead mail failed", res.error.message);
  return !res.error;
}

/**
 * Store and/or mail the request. Both are OFF unless switched on:
 * LEADS_TO_DB=1 writes to the database, RESEND_API_KEY + LEAD_NOTIFY_EMAIL send the mail.
 * Without either, the request is only logged (safe for testing the conversation).
 */
export async function saveLead(l: LeadInput): Promise<{ saved: boolean; mailed: boolean }> {
  let saved = false;
  const sql = process.env.LEADS_TO_DB === "1" ? db() : null;
  if (sql) {
    try {
      await ensureLeadsTable();
      await sql`
        insert into voicechat_leads
          (company, name, phone, email, place, floor, preferred_day, description, items, total_cents, price_accepted, conversation)
        values
          (${l.company}, ${l.name}, ${l.phone}, ${l.email ?? null}, ${l.place ?? null}, ${l.floor ?? null},
           ${l.preferredDay ?? null}, ${l.description ?? null},
           ${sql.json((l.quote?.lines ?? []) as never)}, ${l.quote?.totalCents ?? null}, ${l.priceAccepted},
           ${sql.json(l.conversation as never)})
      `;
      saved = true;
    } catch (e) {
      console.error("lead save failed", e instanceof Error ? e.message : e);
    }
  }
  let mailed = false;
  try {
    mailed = await notify(l);
  } catch (e) {
    console.error("lead mail failed", e instanceof Error ? e.message : e);
  }
  if (!saved && !mailed) console.log("LEAD (not stored, not mailed — test mode):\n" + leadText(l));
  return { saved, mailed };
}
