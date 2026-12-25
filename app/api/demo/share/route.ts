import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/demo/rate-limit";
import { publishDemo } from "@/lib/demo/publish";
import type { DemoData } from "@/lib/demo/types";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

function sanitize(raw: unknown): DemoData | null {
  const d = raw as Partial<DemoData> | null;
  if (!d || typeof d !== "object" || !d.site) return null;
  const knowledge = str(d.knowledge, 30000);
  const greeting = str(d.greeting, 1200);
  const name = str(d.site.name, 80);
  if (!knowledge || !greeting || !name) return null;
  const screenshot =
    typeof d.screenshot === "string" && d.screenshot.startsWith("data:image/jpeg;base64,") && d.screenshot.length < 1_200_000
      ? d.screenshot
      : null;
  const jpeg = (v: unknown) =>
    typeof v === "string" && v.startsWith("data:image/jpeg;base64,") && v.length < 1_600_000 ? v : null;
  const brand = typeof d.brand === "string" && /^#[0-9a-f]{6}$/i.test(d.brand) ? d.brand : null;
  const url = (v: unknown) => (typeof v === "string" && /^https?:\/\//.test(v) ? v.slice(0, 600) : undefined);
  return {
    site: {
      url: url(d.site.url) ?? "",
      name,
      headline: str(d.site.headline, 200),
      subhead: str(d.site.subhead, 300),
      heroImage: url(d.site.heroImage),
      logo: url(d.site.logo),
    },
    screenshot,
    screenshotMobile: jpeg(d.screenshotMobile),
    brand,
    knowledge,
    greeting,
    quickReplies: (Array.isArray(d.quickReplies) ? d.quickReplies : []).map((q) => str(q, 60)).filter(Boolean).slice(0, 6),
  };
}

export async function POST(request: Request) {
  const token = process.env.DEMO_PUBLISH_TOKEN;
  const trusted = Boolean(token) && request.headers.get("x-publish-token") === token;
  if (!trusted && !rateLimit(`share:${clientIp(request)}`, 20)) {
    return NextResponse.json({ error: "rate" }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as { data?: unknown; lang?: unknown } | null;
  const data = sanitize(body?.data);
  if (!data) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const lang = typeof body?.lang === "string" ? body.lang.slice(0, 5) : "es";

  const shared = await publishDemo(data, lang, new URL(request.url).origin);
  if (!shared) return NextResponse.json({ error: "server" }, { status: 502 });
  return NextResponse.json(shared);
}
