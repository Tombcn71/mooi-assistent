import { randomBytes } from "node:crypto";
import { db } from "@/lib/demo/db";
import type { DemoData } from "@/lib/demo/types";
import { documentsText } from "@/lib/files";

export type Position = "left" | "right";

export type Assistant = {
  id: string;
  userId: string;
  /** Public key in the script tag; says which assistant to show, nothing more. */
  key: string;
  siteUrl: string;
  /** Name shown on the button ("Pregunta a {name}"); empty means Klerk. */
  assistantName: string;
  position: Position;
  /** One line per service: "Jaarrekening eenmanszaak: € 450". Added to what Klerk knows. */
  prices: string;
  /** Where requests and appointments are mailed. */
  notifyEmail: string;
  data: DemoData;
};

let ready: Promise<void> | undefined;

function ensureTable(): Promise<void> {
  const sql = db();
  if (!sql) return Promise.resolve();
  return (ready ??= sql`
    create table if not exists klerk_assistants (
      id uuid primary key default gen_random_uuid(),
      user_id text not null,
      public_key text not null unique,
      site_url text not null,
      assistant_name text not null default '',
      position text not null default 'right',
      data jsonb not null,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    )
  `
    .then(() => sql`alter table klerk_assistants add column if not exists prices text not null default ''`)
    .then(() => sql`alter table klerk_assistants add column if not exists notify_email text not null default ''`)
    .then(() => undefined));
}

type Row = {
  id: string;
  user_id: string;
  public_key: string;
  site_url: string;
  assistant_name: string;
  position: string;
  prices: string;
  notify_email: string;
  data: DemoData;
};

const toAssistant = (r: Row): Assistant => ({
  id: r.id,
  userId: r.user_id,
  key: r.public_key,
  siteUrl: r.site_url,
  assistantName: r.assistant_name,
  position: r.position === "left" ? "left" : "right",
  prices: r.prices ?? "",
  notifyEmail: r.notify_email ?? "",
  data: r.data,
});

// Short readable key without look-alike characters.
const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";
const newKey = () => "kl_" + Array.from(randomBytes(12), (b) => ALPHABET[b % ALPHABET.length]).join("");

export async function getAssistantForUser(userId: string): Promise<Assistant | null> {
  const sql = db();
  if (!sql) return null;
  await ensureTable();
  const [row] = await sql<Row[]>`select * from klerk_assistants where user_id = ${userId} order by created_at limit 1`;
  return row ? toAssistant(row) : null;
}

export async function getAssistantByKey(key: string): Promise<Assistant | null> {
  const sql = db();
  if (!sql || !/^kl_[a-z0-9]{12}$/.test(key)) return null;
  await ensureTable();
  const [row] = await sql<Row[]>`select * from klerk_assistants where public_key = ${key}`;
  return row ? toAssistant(row) : null;
}

/** Creates the user's assistant, or rebuilds it from a (new) website while keeping the key and the settings. */
export async function saveAssistant(userId: string, siteUrl: string, data: DemoData): Promise<Assistant> {
  const sql = db();
  if (!sql) throw new Error("no database");
  await ensureTable();
  const existing = await getAssistantForUser(userId);
  if (existing) {
    const [row] = await sql<Row[]>`
      update klerk_assistants set site_url = ${siteUrl}, data = ${sql.json(data as never)}, updated_at = now()
      where id = ${existing.id} returning *`;
    return toAssistant(row);
  }
  const [row] = await sql<Row[]>`
    insert into klerk_assistants (user_id, public_key, site_url, data)
    values (${userId}, ${newKey()}, ${siteUrl}, ${sql.json(data as never)}) returning *`;
  return toAssistant(row);
}

export async function updateSettings(userId: string, settings: { assistantName?: string; position?: Position; prices?: string; notifyEmail?: string }): Promise<void> {
  const sql = db();
  if (!sql) return;
  await ensureTable();
  if (settings.assistantName !== undefined)
    await sql`update klerk_assistants set assistant_name = ${settings.assistantName.slice(0, 40)}, updated_at = now() where user_id = ${userId}`;
  if (settings.position)
    await sql`update klerk_assistants set position = ${settings.position}, updated_at = now() where user_id = ${userId}`;
  if (settings.prices !== undefined)
    await sql`update klerk_assistants set prices = ${settings.prices.slice(0, 6000)}, updated_at = now() where user_id = ${userId}`;
  if (settings.notifyEmail !== undefined)
    await sql`update klerk_assistants set notify_email = ${settings.notifyEmail.slice(0, 200)}, updated_at = now() where user_id = ${userId}`;
}

/** Everything Klerk knows. The owner's own prices and documents come first, the website after: if it ever has to be cut, the website goes. */
export async function knowledgeFor(a: Assistant): Promise<string> {
  const own = [a.prices.trim() ? `Prijzen:\n${a.prices.trim()}` : "", await documentsText(a.userId)].filter(Boolean).join("\n\n");
  return own ? `${own}\n\nWebsite:\n${a.data.knowledge}` : a.data.knowledge;
}
