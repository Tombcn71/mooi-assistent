import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { addFile, deleteFile, listFiles, MAX_FILES } from "@/lib/files";
import { kindOf, MAX_BYTES, pdfText } from "@/lib/extract";
import { rateLimit } from "@/lib/demo/rate-limit";

export const maxDuration = 60;

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  return NextResponse.json({ files: await listFiles(userId), max: MAX_FILES });
}

/** A document (PDF or text) becomes part of what Klerk knows. */
export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (!rateLimit(`docs:${userId}`, 30)) return NextResponse.json({ error: "rate" }, { status: 429 });
  const file = (await request.formData().catch(() => null))?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "size" }, { status: 413 });
  const kind = kindOf(file.name, file.type);
  if (kind !== "pdf" && kind !== "txt") return NextResponse.json({ error: "type" }, { status: 415 });
  let text = "";
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    text = kind === "pdf" ? await pdfText(bytes) : new TextDecoder().decode(bytes).trim();
  } catch (e) {
    console.error("document read failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "read" }, { status: 422 });
  }
  // A scanned PDF has no text layer: nothing to learn from.
  if (text.length < 20) return NextResponse.json({ error: "empty" }, { status: 422 });
  if ((await addFile(userId, file.name, text)) === "full") return NextResponse.json({ error: "full" }, { status: 409 });
  return NextResponse.json({ files: await listFiles(userId), max: MAX_FILES });
}

export async function DELETE(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  await deleteFile(userId, new URL(request.url).searchParams.get("id") ?? "");
  return NextResponse.json({ files: await listFiles(userId), max: MAX_FILES });
}
