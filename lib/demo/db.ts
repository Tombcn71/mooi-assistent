import postgres from "postgres";

let client: ReturnType<typeof postgres> | undefined;

/** Lazy Postgres client (Neon). Returns null when no database is configured. */
export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  // `channel_binding` is a Neon default that the driver does not need.
  return (client ??= postgres(url.replace(/([?&])channel_binding=[^&]*&?/, "$1").replace(/[?&]$/, ""), {
    max: 1,
    idle_timeout: 20,
  }));
}

let ready: Promise<void> | undefined;

/** Create the leads table on first use. */
export function ensureLeadsTable(): Promise<void> {
  const sql = db();
  if (!sql) return Promise.resolve();
  return (ready ??= sql`
    create table if not exists klerk_leads (
      id uuid primary key default gen_random_uuid(),
      created_at timestamptz not null default now(),
      company text not null,
      source text not null default 'demo',
      name text not null,
      phone text not null,
      email text,
      place text,
      floor text,
      preferred_day text,
      description text,
      items jsonb not null default '[]',
      total_cents integer,
      price_accepted boolean not null default false,
      conversation jsonb not null default '[]',
      notified boolean not null default false
    )
  `
    .then(() => sql`alter table klerk_leads add column if not exists user_id text`)
    .then(() => sql`alter table klerk_leads add column if not exists appointment_start timestamptz`)
    .then(() => sql`alter table klerk_leads add column if not exists in_calendar boolean not null default false`)
    .then(() => sql`create index if not exists klerk_leads_user_idx on klerk_leads (user_id, created_at desc)`)
    .then(() => undefined));
}
