import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";
import type { DemoData, StoredDemo } from "./types";

// Short, readable ids (no look-alike characters). 6 chars = ~1 billion combinations.
const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";
const ID_PATTERN = /^[a-z0-9]{6}$/;
const LOCAL_DIR = path.join(process.cwd(), ".demos");

export const isValidId = (id: string) => ID_PATTERN.test(id);

function newId(): string {
  const bytes = randomBytes(6);
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export async function saveDemo(data: DemoData, lang: string): Promise<string> {
  const id = newId();
  const stored: StoredDemo = { ...data, id, lang, createdAt: new Date().toISOString() };
  const body = JSON.stringify(stored);
  if (blobEnabled()) {
    // Private store: nothing is reachable by URL; demos are only served through our own /d/<id> page.
    await put(`demos/${id}.json`, body, {
      access: "private",
      addRandomSuffix: false,
      contentType: "application/json",
    });
  } else {
    await mkdir(LOCAL_DIR, { recursive: true });
    await writeFile(path.join(LOCAL_DIR, `${id}.json`), body, "utf8");
  }
  return id;
}

export async function loadDemo(id: string): Promise<StoredDemo | null> {
  if (!isValidId(id)) return null;
  try {
    if (blobEnabled()) {
      const blob = await get(`demos/${id}.json`, { access: "private", useCache: false });
      if (!blob || blob.statusCode !== 200) return null;
      return JSON.parse(await new Response(blob.stream).text()) as StoredDemo;
    }
    return JSON.parse(await readFile(path.join(LOCAL_DIR, `${id}.json`), "utf8")) as StoredDemo;
  } catch {
    return null;
  }
}
