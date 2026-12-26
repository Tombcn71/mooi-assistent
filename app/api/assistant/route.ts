import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getAssistantForUser, saveAssistant, updateSettings, type Position } from "@/lib/assistants";
import { buildFromUrl } from "@/lib/demo/build";
import { rateLimit } from "@/lib/demo/rate-limit";
import { normalizeUrl } from "@/lib/demo/safe-fetch";

export const maxDuration = 180;

const view = (a: NonNullable<Awaited<ReturnType<typeof getAssistantForUser>>>) => ({
  key: a.key,
  siteUrl: a.siteUrl,
  name: a.data.site.name,
  assistantName: a.assistantName,
  position: a.position,
  prices: a.prices,
  notifyEmail: a.notifyEmail,
});

/** The signed-in user's assistant (or null). */
export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  const a = await getAssistantForUser(userId);
  return NextResponse.json({ assistant: a ? view(a) : null });
}

/** Reads the website and creates (or rebuilds) the user's assistant. */
export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (!rateLimit(`assistant:${userId}`, 20)) return NextResponse.json({ error: "rate" }, { status: 429 });

  const body = (await request.json().catch(() => null)) as { url?: unknown } | null;
  const url = typeof body?.url === "string" ? normalizeUrl(body.url) : null;
  if (!url) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const built = await buildFromUrl(url);
  if (!built.ok) return NextResponse.json({ error: built.error }, { status: built.error === "fetch" ? 422 : 502 });
  const a = await saveAssistant(userId, url.toString(), built.data);
  return NextResponse.json({ assistant: view(a) });
}

/** Settings: button name, corner, prices and where requests are mailed. */
export async function PATCH(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  const body = (await request.json().catch(() => null)) as { assistantName?: unknown; position?: unknown; prices?: unknown; notifyEmail?: unknown } | null;
  const position: Position | undefined = body?.position === "left" || body?.position === "right" ? body.position : undefined;
  const assistantName = typeof body?.assistantName === "string" ? body.assistantName.trim() : undefined;
  const prices = typeof body?.prices === "string" ? body.prices : undefined;
  const email = typeof body?.notifyEmail === "string" ? body.notifyEmail.trim() : undefined;
  if (email && !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email)) return NextResponse.json({ error: "email" }, { status: 400 });
  await updateSettings(userId, { assistantName, position, prices, notifyEmail: email });
  const a = await getAssistantForUser(userId);
  return NextResponse.json({ assistant: a ? view(a) : null });
}
