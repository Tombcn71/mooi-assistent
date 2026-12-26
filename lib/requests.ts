// The requests (appointments, quotes) Klerk collected for one owner: what the dashboard shows.
import { db, ensureLeadsTable } from "@/lib/demo/db";

export type OwnerRequest = {
  id: string;
  createdAt: Date;
  name: string;
  phone: string;
  email: string | null;
  place: string | null;
  when: string | null;
  appointmentStart: Date | null;
  inCalendar: boolean;
  description: string | null;
  totalCents: number | null;
  items: { matched: string; quantity: number; unit?: string }[];
  priceAccepted: boolean;
  conversation: { role: string; content: string }[];
};

type Row = {
  id: string; created_at: Date; name: string; phone: string; email: string | null; place: string | null;
  preferred_day: string | null; appointment_start: Date | null; in_calendar: boolean; description: string | null;
  total_cents: number | null; items: OwnerRequest["items"]; price_accepted: boolean; conversation: OwnerRequest["conversation"];
};

export async function requestsFor(userId: string, limit = 100): Promise<OwnerRequest[]> {
  const sql = db();
  if (!sql) return [];
  await ensureLeadsTable();
  const rows = await sql<Row[]>`select * from klerk_leads where user_id = ${userId} order by created_at desc limit ${limit}`;
  return rows.map((r) => ({
    id: r.id, createdAt: r.created_at, name: r.name, phone: r.phone, email: r.email, place: r.place, when: r.preferred_day,
    appointmentStart: r.appointment_start, inCalendar: r.in_calendar, description: r.description, totalCents: r.total_cents,
    items: r.items ?? [], priceAccepted: r.price_accepted, conversation: r.conversation ?? [],
  }));
}

/** Counts since the start of this month: all requests, and those with an appointment. */
export async function monthCounts(userId: string): Promise<{ requests: number; appointments: number }> {
  const sql = db();
  if (!sql) return { requests: 0, appointments: 0 };
  await ensureLeadsTable();
  const [r] = await sql<{ requests: number; appointments: number }[]>`
    select count(*)::int as requests, count(appointment_start)::int as appointments
    from klerk_leads where user_id = ${userId} and created_at >= date_trunc('month', now())`;
  return r ?? { requests: 0, appointments: 0 };
}
