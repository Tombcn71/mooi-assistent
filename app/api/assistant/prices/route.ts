import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { kindOf, MAX_BYTES, priceLines } from "@/lib/extract";
import { rateLimit } from "@/lib/demo/rate-limit";

export const maxDuration = 120;

/** A price list (CSV, Excel, PDF or text) in; clean `Service: € price` lines out. The owner checks them before they are saved. */
export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (!rateLimit(`prices:${userId}`, 20)) return NextResponse.json({ error: "rate" }, { status: 429 });
  const file = (await request.formData().catch(() => null))?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "size" }, { status: 413 });
  const kind = kindOf(file.name, file.type);
  if (!kind) return NextResponse.json({ error: "type" }, { status: 415 });
  try {
    const lines = await priceLines(new Uint8Array(await file.arrayBuffer()), kind);
    return NextResponse.json({ lines });
  } catch (e) {
    console.error("price upload failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "read" }, { status: 422 });
  }
}
