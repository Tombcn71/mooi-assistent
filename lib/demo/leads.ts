import { Resend } from "resend";
import { db, ensureLeadsTable } from "./db";
import { euro, RECURRING_UNITS, type QuoteResult } from "./price";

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
  /** The customer's own address; without it the shared LEAD_NOTIFY_EMAIL is used. */
  notifyTo?: string;
  /** The appointment is already in the owner's calendar. */
  inCalendar?: boolean;
  /** The owner (Clerk user) this request belongs to; with it the request always lands in their dashboard. */
  ownerId?: string;
  /** UTC start of the agreed appointment. */
  appointmentStart?: Date;
};

/** The request as plain text: everything needed to decide whether a trip is worth it. */
export function leadText(l: LeadInput): string {
  const q = l.quote;
  const lines = [
    `Nueva solicitud a través del asistente de ${l.company}`,
    "",
    `Nombre: ${l.name}`,
    `Teléfono: ${l.phone}`,
    l.email ? `Correo: ${l.email}` : "",
    l.place ? `Localidad: ${l.place}` : "",
    l.floor ? `Planta: ${l.floor}` : "",
    l.preferredDay ? `${l.inCalendar ? "Cita" : "Día preferido"}: ${l.preferredDay}` : "",
    l.inCalendar ? "Esta cita ya está en tu agenda." : "",
    "",
    l.priceAccepted
      ? "El cliente ha visto el precio y está de acuerdo."
      : "El cliente todavía no ha confirmado que acepta el precio.",
  ];
  if (q && q.lines.length > 0) {
    lines.push("", "Lo que pide el cliente:");
    for (const line of q.lines) lines.push(`- ${line.unit ? `${line.quantity} ${line.unit}` : `${line.quantity}x`} ${line.matched}: ${line.from ? "desde " : ""}${euro(line.lineCents)}${line.unit && RECURRING_UNITS.includes(line.unit) ? ` al ${line.unit}` : ""}`);
    if (q.travelFeeCents) lines.push(`- Desplazamiento: ${euro(q.travelFeeCents)}`);
    if (q.totalCents > 0) lines.push(`TOTAL PAGO ÚNICO (orientativo): ${euro(q.totalCents)}`);
    for (const r of q.recurring) lines.push(`Al ${r.per}: ${euro(r.cents)}`);
  }
  if (l.description) lines.push("", `Comentario: ${l.description}`);
  return lines.filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
}

/** Mail the request. Only when RESEND_API_KEY and LEAD_NOTIFY_EMAIL are set. */
async function notify(l: LeadInput): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = l.notifyTo || process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) return false;
  const from = process.env.LEAD_FROM_EMAIL || "Klerk IA <onboarding@resend.dev>";
  const total = l.quote && l.quote.lines.length > 0 ? ` — ${euro(l.quote.totalCents)}` : "";
  const res = await new Resend(key).emails.send({
    from,
    to,
    subject: `Nueva solicitud: ${l.name}${l.place ? `, ${l.place}` : ""}${total}`,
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
  const sql = l.ownerId || process.env.LEADS_TO_DB === "1" ? db() : null;
  if (sql) {
    try {
      await ensureLeadsTable();
      await sql`
        insert into klerk_leads
          (company, name, phone, email, place, floor, preferred_day, description, items, total_cents, price_accepted, conversation, user_id, appointment_start, in_calendar)
        values
          (${l.company}, ${l.name}, ${l.phone}, ${l.email ?? null}, ${l.place ?? null}, ${l.floor ?? null},
           ${l.preferredDay ?? null}, ${l.description ?? null},
           ${sql.json((l.quote?.lines ?? []) as never)}, ${l.quote?.totalCents ?? null}, ${l.priceAccepted},
           ${sql.json(l.conversation as never)}, ${l.ownerId ?? null}, ${l.appointmentStart ?? null}, ${Boolean(l.inCalendar)})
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
