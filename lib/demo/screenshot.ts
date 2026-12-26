import type { Browser, Page } from "playwright-core";
import { assertPublicUrl } from "./safe-fetch";

export type Fold = { image: string; mobile: string | null; brand: string | null; html: string; finalUrl: string };
type Shot = { image: string; brand: string | null; html: string; finalUrl: string };

const COOKIE_CSS = `
  [id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[id*="gdpr" i],[class*="gdpr" i],
  [id*="cmp" i][role="dialog"],[class*="onetrust" i],[id*="onetrust" i],[id*="CybotCookiebot" i],[class*="cc-window" i],
  [aria-label*="cookie" i],[class*="chat-widget" i],[id*="tidio" i],[id*="intercom" i],[class*="crisp" i]
  { display: none !important; }
  html, body { overflow: hidden !important; }
`;

const ACCEPT = /^(aceptar( todo(s)?| cookies)?|acepto|aceptar y cerrar|accept( all| cookies)?|i agree|agree|allow all|akkoord|alles accepteren|accepteren|entendido|de acuerdo|ok)$/i;

/** Plain JS run inside the page (kept as a string so no transpiler helpers leak in): finds the most prominent
 *  saturated colour in the viewport; CTA buttons weigh more. */
export const FIND_BRAND_COLOR = `(() => {
  const vw = innerWidth, vh = innerHeight;
  const tally = new Map();
  const ctaTally = new Map();
  // Modern sites use oklch(), lab(), color(srgb ...) etc.; a 1x1 canvas converts any CSS colour to RGB.
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const parse = (s) => {
    const m = s.match(/^rgba?\(([^)]+)\)$/);
    if (m) {
      const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    }
    if (!ctx || !s || s === "transparent") return null;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = s;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
  };
  for (const el of Array.from(document.querySelectorAll("body *"))) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh || rect.width < 24 || rect.height < 14) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    // Floating widgets (WhatsApp, chat, cookie banners, small fixed buttons) are not the brand.
    if (el.closest('[class*="whatsapp" i],[id*="whatsapp" i],[class*="wa-" i],[class*="chat" i],[id*="chat" i],[class*="cookie" i],[id*="cookie" i],[class*="consent" i],a[href*="wa.me"],a[href*="whatsapp"]')) continue;
    if ((cs.position === "fixed" || cs.position === "sticky") && rect.width * rect.height < vw * vh * 0.1) continue;
    const bg = parse(cs.backgroundColor);
    if (!bg || bg.a < 0.7) continue;
    const max = Math.max(bg.r, bg.g, bg.b), min = Math.min(bg.r, bg.g, bg.b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const lum = (0.2126 * bg.r + 0.7152 * bg.g + 0.0722 * bg.b) / 255;
    const isCta = el.matches("a,button,[class*=btn],[class*=button],[role=button]");
    const area = Math.min(rect.width * rect.height, vw * vh * 0.25);
    if (isCta && lum < 0.92) {
      const k = [bg.r, bg.g, bg.b].map((v) => Math.round(v / 6) * 6).join(",");
      ctaTally.set(k, (ctaTally.get(k) || 0) + area);
    }
    // Dark navy counts as a brand colour; only near-black, greys and near-white are skipped.
    if (sat < 0.3 || lum < 0.025 || lum > 0.86) continue;
    const key = [bg.r, bg.g, bg.b].map((v) => Math.round(v / 6) * 6).join(",");
    tally.set(key, (tally.get(key) || 0) + Math.sqrt(area) * (isCta ? 2.5 : 1) * (0.5 + sat));
  }
  let best = null, score = 0;
  for (const [key, value] of tally) if (value > score) { score = value; best = key; }
  if (!best) for (const [key, value] of ctaTally) if (value > score) { score = value; best = key; }
  if (best) {
    const c = best.split(",").map((v) => Math.min(255, Number(v)));
    return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  const v = meta && meta.getAttribute("content");
  return v && /^#[0-9a-f]{6}$/i.test(v) ? v : null;
})()`;

async function dismissBanners(page: Page) {
  try {
    await page.getByRole("button", { name: ACCEPT }).first().click({ timeout: 900 });
    await page.waitForTimeout(400);
  } catch {
    // no banner to accept
  }
  await page.addStyleTag({ content: COOKIE_CSS }).catch(() => {});
}

const MOBILE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";

async function shoot(browser: Browser, url: URL, mobile: boolean, log: (s: string) => void = () => {}): Promise<Shot | null> {
  const t0 = Date.now();
  const step = (name: string) => log(`${mobile ? "mobile" : "desktop"} ${name} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    userAgent: mobile ? MOBILE_UA : undefined,
    locale: "es-ES",
    serviceWorkers: "block",
  });
  try {
    const checked = new Map<string, Promise<boolean>>();
    await context.route("**/*", async (route) => {
      const target = new URL(route.request().url());
      if (target.protocol === "data:" || target.protocol === "blob:") return route.continue();
      let ok = checked.get(target.hostname);
      if (!ok) {
        ok = assertPublicUrl(target).then(
          () => true,
          () => false,
        );
        checked.set(target.hostname, ok);
      }
      return (await ok) ? route.continue() : route.abort();
    });
    const page = await context.newPage();
    step("context");
    await page.goto(url.toString(), { waitUntil: "domcontentloaded", timeout: 10000 });
    step("goto");
    await page.waitForLoadState("networkidle", { timeout: 2500 }).catch(() => {});
    await page.waitForTimeout(600);
    await dismissBanners(page);
    step("banners");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const brand = await page.evaluate<string | null>(FIND_BRAND_COLOR).catch(() => null);
    step("brand");
    // Heavy sites (fonts, animations) can make the normal screenshot wait for ages; fall back to a direct capture.
    const quality = mobile ? 78 : 82;
    let buffer: Buffer;
    try {
      buffer = await page.screenshot({ type: "jpeg", quality, timeout: 7000, animations: "disabled", caret: "hide" });
    } catch {
      const cdp = await context.newCDPSession(page);
      const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality });
      buffer = Buffer.from(data, "base64");
    }
    step("screenshot");
    const html = (await page.content()).slice(0, 1_500_000);
    step("content");
    return { image: `data:image/jpeg;base64,${buffer.toString("base64")}`, brand, html, finalUrl: page.url() };
  } catch (e) {
    console.error(`fold capture failed (${mobile ? "mobile" : "desktop"})`, e);
    return null;
  } finally {
    await context.close().catch(() => {});
  }
}

/** Above-the-fold screenshots (desktop + phone) plus the brand colour. Returns null when no browser is available. */
async function launchBrowser(): Promise<Browser> {
  const { chromium } = await import("playwright-core");
  if (process.env.VERCEL) {
    // Vercel: no Chrome installed, so use a serverless build of Chromium.
    const sparticuz = (await import("@sparticuz/chromium")).default;
    return chromium.launch({
      executablePath: await sparticuz.executablePath(),
      args: sparticuz.args.filter((arg) => arg !== "--single-process"),
      headless: true,
    });
  }
  return chromium.launch({ channel: "chrome", headless: true });
}

/** Start the browser used for everything (screenshots and reading pages). Null when none is available. */
export async function openBrowser(log: (s: string) => void = () => {}): Promise<Browser | null> {
  const t0 = Date.now();
  try {
    const browser = await launchBrowser();
    log(`browser launched ${((Date.now() - t0) / 1000).toFixed(1)}s`);
    return browser;
  } catch (e) {
    // No browser available: the demo falls back to plain requests and no screenshot.
    console.error("browser launch failed", e instanceof Error ? e.message : e);
    return null;
  }
}

export async function captureFoldIn(browser: Browser, url: URL, log: (s: string) => void = () => {}): Promise<Fold | null> {
  // On a small serverless function, one page at a time keeps memory in check.
  let desktop: Shot | null;
  let mobile: Shot | null;
  if (process.env.VERCEL) {
    const started = Date.now();
    desktop = await shoot(browser, url, false, log);
    // Only skip the phone shot if the desktop one took very long, so there is time left for the rest.
    mobile = Date.now() - started > 60000 ? null : await shoot(browser, url, true, log);
  } else {
    [desktop, mobile] = await Promise.all([shoot(browser, url, false), shoot(browser, url, true)]);
  }
  const main = desktop ?? mobile;
  if (!main) return null;
  return {
    image: desktop?.image ?? main.image,
    mobile: mobile?.image ?? null,
    brand: desktop?.brand ?? mobile?.brand ?? null,
    html: main.html,
    finalUrl: main.finalUrl,
  };
}

export async function captureFold(url: URL, log: (s: string) => void = () => {}): Promise<Fold | null> {
  const browser = await openBrowser(log);
  if (!browser) return null;
  try {
    return await captureFoldIn(browser, url, log);
  } finally {
    await browser.close().catch(() => {});
  }
}

/**
 * Read pages the way a visitor does: in the real browser (JavaScript runs, bot protection and cookie walls
 * do not stop it). This is the main way the demo reads a site. Pages that do not exist (404) or fail are
 * simply missing from the result.
 */
export async function renderPagesIn(browser: Browser, urls: URL[], log: (s: string) => void = () => {}): Promise<Map<string, { url: URL; html: string }>> {
  const out = new Map<string, { url: URL; html: string }>();
  if (urls.length === 0) return out;
  const t0 = Date.now();
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: "es-ES", serviceWorkers: "block" });
  try {
    const checked = new Map<string, Promise<boolean>>();
    await context.route("**/*", async (route) => {
      const request = route.request();
      const target = new URL(request.url());
      if (target.protocol === "data:" || target.protocol === "blob:") return route.continue();
      // Only the text matters here: skip images, fonts and media.
      if (["image", "media", "font"].includes(request.resourceType())) return route.abort();
      let ok = checked.get(target.hostname);
      if (!ok) {
        ok = assertPublicUrl(target).then(
          () => true,
          () => false,
        );
        checked.set(target.hostname, ok);
      }
      return (await ok) ? route.continue() : route.abort();
    });
    const queue = [...urls];
    const worker = async () => {
      for (let u = queue.shift(); u; u = queue.shift()) {
        const page = await context.newPage();
        try {
          const response = await page.goto(u.toString(), { waitUntil: "domcontentloaded", timeout: 12000 });
          if (response && response.status() >= 400) continue; // page does not exist (or is refused)
          await page.waitForLoadState("networkidle", { timeout: 2500 }).catch(() => {});
          out.set(u.toString(), { url: new URL(page.url()), html: (await page.content()).slice(0, 1_500_000) });
        } catch {
          // this page could not be read
        } finally {
          await page.close().catch(() => {});
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(3, urls.length) }, worker));
    log(`browser pages ${out.size}/${urls.length} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  } finally {
    await context.close().catch(() => {});
  }
  return out;
}

export async function fetchPagesWithBrowser(urls: URL[], log: (s: string) => void = () => {}) {
  const browser = await openBrowser(log);
  if (!browser) return new Map<string, { url: URL; html: string }>();
  try {
    return await renderPagesIn(browser, urls, log);
  } finally {
    await browser.close().catch(() => {});
  }
}
