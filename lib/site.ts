/** Contact address shown on the site (contact page, privacy, terms). Set NEXT_PUBLIC_CONTACT_EMAIL to change it. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@klerkai.nl";

/** Public address of the site, used in the widget code customers paste. Set NEXT_PUBLIC_SITE_URL to change it. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mooi-assistent.vercel.app").replace(/\/$/, "");
