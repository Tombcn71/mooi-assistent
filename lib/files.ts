import { db } from "@/lib/demo/db";

export type OwnerFile = { id: string; name: string; chars: number; createdAt: Date };

let ready: Promise<void> | undefined;
function ensureTable(): Promise<void> {
  const sql = db();
  if (!sql) return Promise.resolve();
  return (ready ??= sql`
    create table if not exists klerk_files (
      id uuid primary key default gen_random_uuid(),
      user_id text not null,
      name text not null,
      text text not null,
      created_at timestamptz not null default now()
    )
  `
    .then(() => sql`create index if not exists klerk_files_user_idx on klerk_files (user_id, created_at)`)
    .then(() => undefined));
}

export const MAX_FILES = 10;
/** Per document; keeps the whole of Klerk's knowledge inside what one conversation can hold. */
export const MAX_CHARS = 20000;

export async function listFiles(userId: string): Promise<OwnerFile[]> {
  const sql = db();
  if (!sql) return [];
  await ensureTable();
  const rows = await sql<{ id: string; name: string; chars: number; created_at: Date }[]>`
    select id, name, length(text) as chars, created_at from klerk_files where user_id = ${userId} order by created_at`;
  return rows.map((r) => ({ id: r.id, name: r.name, chars: r.chars, createdAt: r.created_at }));
}

export async function addFile(userId: string, name: string, text: string): Promise<"ok" | "full"> {
  const sql = db();
  if (!sql) throw new Error("no database");
  await ensureTable();
  const [{ n }] = await sql<{ n: number }[]>`select count(*)::int as n from klerk_files where user_id = ${userId}`;
  if (n >= MAX_FILES) return "full";
  await sql`insert into klerk_files (user_id, name, text) values (${userId}, ${name.slice(0, 120)}, ${text.slice(0, MAX_CHARS)})`;
  return "ok";
}

export async function deleteFile(userId: string, id: string): Promise<void> {
  const sql = db();
  if (!sql || !/^[0-9a-f-]{36}$/.test(id)) return;
  await ensureTable();
  await sql`delete from klerk_files where user_id = ${userId} and id = ${id}`;
}

/** All of the owner's documents as one text block for Klerk's knowledge. */
export async function documentsText(userId: string): Promise<string> {
  const sql = db();
  if (!sql) return "";
  await ensureTable();
  const rows = await sql<{ name: string; text: string }[]>`select name, text from klerk_files where user_id = ${userId} order by created_at`;
  return rows.map((r) => `Document "${r.name}":\n${r.text}`).join("\n\n");
}
