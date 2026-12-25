import { NextResponse } from "next/server";
import { buildConfig } from "@/lib/demo/claude";
import { clientIp, rateLimit } from "@/lib/demo/rate-limit";
import { publishDemo } from "@/lib/demo/publish";
import { FetchError, normalizeUrl } from "@/lib/demo/safe-fetch";
import { scrapeSite } from "@/lib/demo/scrape";
import { captureFold } from "@/lib/demo/screenshot";

export const maxDuration = 180;

const fail = (error: "invalid" | "fetch" | "rate" | "server", status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!rateLimit(`setup:${clientIp(request)}`, 60)) return fail("rate", 429);

  const body = (await request.json().catch(() => null)) as { url?: unknown; lang?: unknown } | null;
  const lang = typeof body?.lang === "string" ? body.lang.slice(0, 5) : "es";
  const url = typeof body?.url === "string" ? normalizeUrl(body.url) : null;
  if (!url) return fail("invalid", 400);

  const timings: string[] = [];
  const [scraped, fold] = await Promise.all([
    scrapeSite(url).catch((e: unknown) => e as Error),
    // Generous cap: only a site that never loads gets a demo without screenshot.
    Promise.race([captureFold(url, (m) => { timings.push(m); console.log("fold", m); }), new Promise<null>((resolve) => setTimeout(() => resolve(null), 100000))]),
  ]);
  let site = scraped instanceof Error ? null : scraped;

  // Plain fetch blocked (bot protection) or the text is loaded by JavaScript: use the page the browser rendered.
  // Also when the plain page has no links to follow (menu built with JavaScript): the rendered page has them.
  if ((!site || site.knowledge.length < 200 || site.pages === 0) && fold?.html) {
    try {
      const rendered = await scrapeSite(url, { url: new URL(fold.finalUrl), html: fold.html });
      if (!site || rendered.knowledge.length > site.knowledge.length) site = rendered;
    } catch (e) {
      console.error("demo scrape (rendered) failed", e);
    }
  }
  if (!site) {
    if (!(scraped instanceof FetchError)) console.error("demo scrape failed", scraped);
    return fail("fetch", 422);
  }
  if (site.knowledge.length < 80) return fail("fetch", 422);

  try {
    const config = await buildConfig(site);
    const data = {
      site: {
        url: site.url,
        name: config.name,
        headline: site.headline,
        subhead: site.subhead,
        heroImage: site.heroImage,
        logo: site.logo,
      },
      screenshot: fold?.image ?? null,
      screenshotMobile: fold?.mobile ?? null,
      brand: fold?.brand ?? null,
      knowledge: site.knowledge,
      greeting: config.greeting,
      quickReplies: config.quickReplies,
    };
    // The short link is created right away, so it can be shown (and copied) on the demo page.
    const shared = await publishDemo(data, lang, new URL(request.url).origin);
    return NextResponse.json({ ...data, id: shared?.id, shareUrl: shared?.url, ...(body && (body as { debug?: unknown }).debug ? { timings } : {}) });
  } catch (e) {
    console.error("demo config failed", e);
    return fail("server", 502);
  }
}
