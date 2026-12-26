import { buildConfig } from "@/lib/demo/claude";
import { FetchError } from "@/lib/demo/safe-fetch";
import { scrapeSite } from "@/lib/demo/scrape";
import { captureFoldIn, openBrowser, renderPagesIn } from "@/lib/demo/screenshot";
import type { DemoData } from "@/lib/demo/types";

export type BuildResult = { ok: true; data: DemoData; timings: string[] } | { ok: false; error: "fetch" | "server" };

/**
 * Reads a website and turns it into an assistant: the knowledge, the greeting, the first questions and the
 * brand colour. Used by the demo (sales) and by the dashboard (a customer's own assistant).
 */
export async function buildFromUrl(url: URL): Promise<BuildResult> {
  const timings: string[] = [];
  const log = (m: string) => {
    timings.push(m);
    console.log("demo", m);
  };

  // One browser does the reading: screenshot of the home page, then every page we need, the way a visitor
  // sees them (JavaScript menus, bot protection and cookie walls included). Plain requests are only the
  // way out when no browser can be started.
  let site: Awaited<ReturnType<typeof scrapeSite>> | null = null;
  let fold: Awaited<ReturnType<typeof captureFoldIn>> = null;
  const browser = await openBrowser(log);
  if (browser) {
    try {
      // Generous cap: only a site that never loads gets a demo without screenshot.
      fold = await Promise.race([captureFoldIn(browser, url, log), new Promise<null>((resolve) => setTimeout(() => resolve(null), 100000))]);
      const preloaded = fold?.html ? { url: new URL(fold.finalUrl), html: fold.html } : undefined;
      site = await scrapeSite(url, preloaded, (urls) => renderPagesIn(browser, urls, log)).catch((e: unknown) => {
        console.error("demo scrape (browser) failed", e);
        return null;
      });
    } finally {
      await browser.close().catch(() => {});
    }
  }
  if (!site || site.knowledge.length < 200) {
    const plain = await scrapeSite(url).catch((e: unknown) => e as Error);
    if (!(plain instanceof Error) && (!site || plain.knowledge.length > site.knowledge.length)) site = plain;
    else if (plain instanceof Error && !site && !(plain instanceof FetchError)) console.error("demo scrape failed", plain);
  }
  if (site && site.blocked > 0) console.warn(`demo: ${site.blocked} linked page(s) could not be read for ${url.hostname}`);
  if (!site || site.knowledge.length < 80) return { ok: false, error: "fetch" };

  try {
    const config = await buildConfig(site);
    return {
      ok: true,
      timings,
      data: {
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
      },
    };
  } catch (e) {
    console.error("demo config failed", e);
    return { ok: false, error: "server" };
  }
}
