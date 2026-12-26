import * as cheerio from "cheerio";
import { safeFetchHtml } from "./safe-fetch";

export type Site = {
  url: string;
  name: string;
  headline: string;
  subhead: string;
  heroImage?: string;
  logo?: string;
  knowledge: string;
  /** How many extra pages (besides the home page) were read. */
  pages: number;
  /** Pages that were linked but could not be read with a plain request (bot protection). */
  blocked: number;
};

// Pages worth reading besides the home page. Pricing pages weigh most: that is what visitors ask about first.
// Dutch, Spanish, English (+ a few German/French) keywords, matched against the link path and its text.
const PRICE_KEYWORDS = [
  "tarief", "tarieven", "prijs", "prijzen", "kosten", "pakket", "abonnement", "honorar",
  "tarifa", "precio", "planes", "pricing", "price", "rates", "fees", "cost", "packages", "plans",
  "preis", "tarif", "prix",
];
const PAGE_KEYWORDS = [
  "dienst", "diensten", "aanbod", "werkwijze", "aanpak", "over-ons", "over ons", "wie-zijn", "team", "contact", "afspraak",
  "offerte", "openingstijden", "veelgestelde", "vragen", "faq", "producten", "assortiment", "werk", "projecten",
  "servicio", "contacto", "nosotros", "sobre", "equipo", "autonomo", "autónomo", "empresa", "fiscal", "laboral",
  "contab", "cita", "pregunta", "presupuesto", "horario", "productos",
  "service", "services", "about", "appointment", "quote", "opening-hours", "products", "solutions", "how-it-works",
  "leistungen", "kontakt", "über uns", "prestations", "nous",
];
const MAX_PAGES = 6;
const MAX_PAGE_CHARS = 3200;
const MAX_PRICE_PAGE_CHARS = 12000; // price lists are long and what visitors ask about most
const MAX_KNOWLEDGE_CHARS = 26000;

const clean = (s: string) =>
  s
    .replace(/\s+/g, " ")
    .replace(/([.!?])(?=[A-ZÁÉÍÓÚÑÜ¿¡])/g, "$1 ")
    .trim();

function absolute(src: string | undefined, base: URL): string | undefined {
  if (!src) return undefined;
  try {
    const u = new URL(src, base);
    return u.protocol === "http:" || u.protocol === "https:" ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

const BLOCKS = "h1,h2,h3,h4,h5,h6,p,li,td,th,dt,dd,blockquote,address,figcaption";

/** Visible text of a page, one line per text block. Plain div/span rows (price lists, cards) are included. */
function pageText($: cheerio.CheerioAPI, limit = MAX_PAGE_CHARS): string {
  $("script,style,noscript,svg,iframe,nav,form,button,select,header,footer").remove();
  $('[class*="cookie" i],[id*="cookie" i],[class*="consent" i],[id*="consent" i]').remove();
  const root = $("main").length ? $("main").first() : $("body");
  const lines: string[] = [];
  root.find("*").each((_, el) => {
    const $el = $(el);
    const isBlock = $el.is(BLOCKS);
    // Text blocks count as a whole; other elements only when they hold text themselves (no child elements).
    if (!isBlock && $el.children().length > 0) return;
    // Skip anything inside a text block that was already taken whole.
    if ($el.parents(BLOCKS).length > 0) return;
    const text = clean($el.text());
    if (text.length > 1 && lines[lines.length - 1] !== text) lines.push(text);
  });
  // "Wasmachine" + "€ 50" on separate lines become one line, so item and price stay together.
  const merged: string[] = [];
  for (const line of lines) {
    if (/^(?:vanaf|v\.a\.|desde|a partir de|from)?\s*€\s?\d/i.test(line) && merged.length > 0 && !/€/.test(merged[merged.length - 1])) {
      merged[merged.length - 1] += `: ${line}`;
    } else {
      merged.push(line);
    }
  }
  return merged.join("\n").slice(0, limit);
}

function contacts($: cheerio.CheerioAPI): string[] {
  const out = new Set<string>();
  $('a[href^="tel:"]').each((_, a) => {
    out.add(`Teléfono: ${clean($(a).attr("href")!.slice(4))}`);
  });
  $('a[href^="mailto:"]').each((_, a) => {
    out.add(`Email: ${clean($(a).attr("href")!.slice(7).split("?")[0])}`);
  });
  return [...out].slice(0, 6);
}

function pickHero($: cheerio.CheerioAPI, base: URL): string | undefined {
  const og = $('meta[property="og:image"], meta[name="twitter:image"]').first().attr("content");
  const fromOg = absolute(og, base);
  if (fromOg) return fromOg;
  let found: string | undefined;
  $("header img, [class*=hero] img, [class*=banner] img, main img, section img").each((_, el) => {
    const src = $(el).attr("src") ?? $(el).attr("data-src");
    const hint = `${src} ${$(el).attr("class")} ${$(el).attr("alt")}`.toLowerCase();
    if (!src || /logo|icon|avatar|sprite|pixel|\.svg|\.gif|data:/.test(hint)) return;
    found = absolute(src, base);
    return false;
  });
  return found;
}

function pickLogo($: cheerio.CheerioAPI, base: URL): string | undefined {
  let logo: string | undefined;
  $("header img, nav img, a[class*=logo] img, img[class*=logo], img[alt*=logo i], img[src*=logo]").each((_, el) => {
    const src = $(el).attr("src") ?? $(el).attr("data-src");
    if (!src || src.startsWith("data:") || /sprite/.test(src)) return;
    logo = absolute(src, base);
    return false;
  });
  if (logo) return logo;
  const icon = $('link[rel="apple-touch-icon"], link[rel~="icon"]').first().attr("href");
  return absolute(icon, base) ?? absolute("/favicon.ico", base);
}

function pickName($: cheerio.CheerioAPI, host: string): string {
  const site = clean($('meta[property="og:site_name"]').attr("content") ?? "");
  if (site) return site.slice(0, 60);
  const title = clean($("title").first().text());
  const parts = title.split(/\s[|\-–—·]\s|\s[|\-–—·]|[|\-–—·]\s/).map(clean).filter(Boolean);
  const best = parts.sort((a, b) => a.length - b.length).find((p) => p.length >= 3) ?? host.replace(/^www\./, "");
  return best.slice(0, 60);
}

const scoreText = (hay: string) =>
  PRICE_KEYWORDS.reduce((n, k) => n + (hay.includes(k) ? 4 : 0), 0) +
  PAGE_KEYWORDS.reduce((n, k) => n + (hay.includes(k) ? 1 : 0), 0);
const isPriceHay = (hay: string) => PRICE_KEYWORDS.some((k) => hay.includes(k));
const sameSite = (a: string, b: string) => a.replace(/^www\./, "") === b.replace(/^www\./, "");

// Addresses where Dutch/Spanish/English sites usually keep their prices.
const PROBE_PATHS = [
  "/tarieven", "/tarief", "/prijzen", "/prijs", "/kosten", "/pakketten", "/prijslijst", "/tarieven-pakketten",
  "/tarifas", "/precios", "/pricing", "/prices",
];

/** Page addresses from sitemap.xml (and the first few sitemaps of a sitemap index). */
async function sitemapUrls(base: URL): Promise<URL[]> {
  const locs = (xml: string) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1]!);
  const out: string[] = [];
  try {
    const { html } = await safeFetchHtml(new URL("/sitemap.xml", base.origin), 4000, { xml: true });
    const first = locs(html);
    const nested = first.filter((u) => /\.xml(\?|$)/i.test(u)).slice(0, 3);
    out.push(...first.filter((u) => !/\.xml(\?|$)/i.test(u)));
    const more = await Promise.all(
      nested.map(async (u) => {
        try {
          return locs((await safeFetchHtml(new URL(u), 4000, { xml: true })).html);
        } catch {
          return [];
        }
      }),
    );
    for (const m of more) out.push(...m.filter((u) => !/\.xml(\?|$)/i.test(u)));
  } catch {
    // no sitemap: fine
  }
  const urls: URL[] = [];
  for (const u of out.slice(0, 800)) {
    try {
      const url = new URL(u);
      if (sameSite(url.host, base.host) && !/\.(pdf|jpg|jpeg|png|gif|zip|webp)$/i.test(url.pathname)) urls.push(url);
    } catch {
      // skip
    }
  }
  return urls;
}

export function rankLinks($: cheerio.CheerioAPI, base: URL, max = MAX_PAGES): URL[] {
  const seen = new Set<string>([base.toString()]);
  const scored: { url: URL; score: number }[] = [];
  $("a[href]").each((_, a) => {
    const href = $(a).attr("href");
    if (!href || /^(mailto|tel|javascript|#)/.test(href)) return;
    let url: URL;
    try {
      url = new URL(href, base);
    } catch {
      return;
    }
    // www.site.nl and site.nl are the same site
    const bare = (h: string) => h.replace(/^www\./, "");
    if (bare(url.host) !== bare(base.host) || /\.(pdf|jpg|jpeg|png|gif|zip|webp)$/i.test(url.pathname)) return;
    url.hash = "";
    url.search = "";
    const key = url.toString();
    if (seen.has(key)) return;
    seen.add(key);
    const hay = `${url.pathname} ${$(a).text()}`.toLowerCase();
    const score = scoreText(hay);
    if (score > 0) scored.push({ url, score });
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, max).map((s) => s.url);
}

export type PageFetcher = (urls: URL[]) => Promise<Map<string, { url: URL; html: string }>>;

export async function scrapeSite(
  start: URL,
  preloaded?: { url: URL; html: string },
  /**
   * Reads pages the way a visitor does (real browser: JavaScript, bot protection, cookie walls). This is the
   * main way to read a site. Without it (no browser available) plain requests are used.
   */
  renderPages?: PageFetcher,
): Promise<Site> {
  // The home page: the browser's version when we have it (also when the first screenshot failed), else a plain request.
  let homePage = preloaded;
  if (!homePage && renderPages) {
    const r = (await renderPages([start]).catch(() => null))?.get(start.toString());
    if (r) homePage = r;
  }
  const { url: base, html } = homePage ?? (await safeFetchHtml(start));
  const $ = cheerio.load(html);

  const name = pickName($, base.hostname);
  const description = clean($('meta[name="description"], meta[property="og:description"]').first().attr("content") ?? "");
  const h1 = clean($("h1").first().text()).slice(0, 160);
  const subhead = description || clean($("h1").first().nextAll("p").first().text()).slice(0, 240);
  const heroImage = pickHero($, base);
  const logo = pickLogo($, base);
  let links = rankLinks($, base);
  const homeContacts = contacts($);
  const seenUrls = new Set<string>([base.toString(), ...links.map((u) => u.toString())]);
  const isPriceUrl = (u: URL) => isPriceHay(u.pathname.toLowerCase());

  // 1. No price page among the home page links (menu built with JavaScript, prices one click deeper,
  //    one-page site...)? Look in the sitemap, then try the usual addresses.
  if (!links.some(isPriceUrl)) {
    const fromSitemap = (await sitemapUrls(base))
      .map((url) => ({ url, score: scoreText(url.pathname.toLowerCase()) }))
      .filter((x) => x.score > 0 && !seenUrls.has(x.url.toString()))
      .sort((x, y) => y.score - x.score)
      .slice(0, 3)
      .map((x) => x.url);
    for (const u of fromSitemap) seenUrls.add(u.toString());
    links = [...fromSitemap, ...links].slice(0, MAX_PAGES);
  }
  const probes: URL[] = [];
  if (!links.some(isPriceUrl)) {
    for (const path of PROBE_PATHS) {
      const u = new URL(path, base.origin);
      if (!seenUrls.has(u.toString())) probes.push(u);
    }
  }

  type Fetched = { text: string; $page: cheerio.CheerioAPI; priceLike: boolean };
  const parsePage = (h: string, finalUrl: URL): Fetched => {
    const $$ = cheerio.load(h);
    const title = clean($$("title").first().text());
    const c = contacts($$);
    const raw = pageText($$, MAX_PRICE_PAGE_CHARS);
    const priceLike = isPriceUrl(finalUrl) || (raw.match(/€\s?\d/g) ?? []).length >= 3;
    const body = priceLike ? raw : raw.slice(0, MAX_PAGE_CHARS);
    return { text: `## ${finalUrl.pathname}\n${title}\n${body}\n${c.join("\n")}`, $page: cheerio.load(h), priceLike };
  };

  // One way to read pages: the browser. Plain requests only for what the browser could not give (or when there
  // is no browser at all). Pages we linked to but could not read either way are counted, never silently dropped.
  let blockedCount = 0;
  const readPages = async (urls: URL[], isProbe = false): Promise<Fetched[]> => {
    const got = new Map<string, Fetched>();
    if (renderPages && urls.length > 0) {
      const rendered = await renderPages(urls).catch(() => new Map<string, { url: URL; html: string }>());
      for (const u of urls) {
        const r = rendered.get(u.toString());
        if (r) got.set(u.toString(), parsePage(r.html, r.url));
      }
    }
    await Promise.all(
      urls
        .filter((u) => !got.has(u.toString()))
        .map(async (u) => {
          try {
            const { html: h, url } = await safeFetchHtml(u, isProbe ? 4000 : 6000);
            got.set(u.toString(), parsePage(h, url));
          } catch {
            if (!isProbe) blockedCount += 1; // a guessed address that does not exist is normal; a linked page is not
          }
        }),
    );
    return urls.flatMap((u) => (got.has(u.toString()) ? [got.get(u.toString())!] : []));
  };

  const first = [...(await readPages(links)), ...(await readPages(probes, true))];
  // A probe that only gives the home page again (redirect) or a thin page is not worth keeping.
  const subPages: Fetched[] = first.filter((f): f is Fetched => Boolean(f) && (f!.text.length > 200));

  // 2. Still no prices? Follow the price links found on the pages we just read (one click deeper).
  if (!subPages.some((f) => f.priceLike)) {
    const deeper = new Map<string, URL>();
    for (const f of subPages) {
      for (const u of rankLinks(f.$page, base, 8)) {
        if (!seenUrls.has(u.toString()) && isPriceUrl(u)) deeper.set(u.toString(), u);
      }
    }
    subPages.push(...(await readPages([...deeper.values()].slice(0, 3))));
  }

  // Price pages first: if the knowledge has to be cut, the prices must survive.
  subPages.sort((x, y) => Number(y.priceLike) - Number(x.priceLike));
  const subTexts = subPages.map((f) => f.text);

  const home = `## Página de inicio (${base.hostname})\n${clean($("title").first().text())}\n${description}\n${pageText($)}\n${homeContacts.join("\n")}`;
  const knowledge = [home, ...subTexts].filter(Boolean).join("\n\n").slice(0, MAX_KNOWLEDGE_CHARS);

  return {
    pages: subPages.length,
    blocked: blockedCount,
    url: base.toString(),
    name,
    headline: h1 || name,
    subhead: subhead.slice(0, 240),
    heroImage,
    logo,
    knowledge,
  };
}
