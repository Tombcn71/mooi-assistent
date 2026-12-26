import { NextResponse } from "next/server";
import { buildFromUrl } from "@/lib/demo/build";
import { clientIp, rateLimit } from "@/lib/demo/rate-limit";
import { publishDemo } from "@/lib/demo/publish";
import { normalizeUrl } from "@/lib/demo/safe-fetch";

export const maxDuration = 180;

const fail = (error: "invalid" | "fetch" | "rate" | "server", status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!rateLimit(`setup:${clientIp(request)}`, 60)) return fail("rate", 429);

  const body = (await request.json().catch(() => null)) as { url?: unknown; lang?: unknown; debug?: unknown } | null;
  const lang = typeof body?.lang === "string" ? body.lang.slice(0, 5) : "es";
  const url = typeof body?.url === "string" ? normalizeUrl(body.url) : null;
  if (!url) return fail("invalid", 400);

  const built = await buildFromUrl(url);
  if (!built.ok) return fail(built.error, built.error === "fetch" ? 422 : 502);

  // The short link is created right away, so it can be shown (and copied) on the demo page.
  const shared = await publishDemo(built.data, lang, new URL(request.url).origin);
  return NextResponse.json({ ...built.data, id: shared?.id, shareUrl: shared?.url, ...(body?.debug ? { timings: built.timings } : {}) });
}
