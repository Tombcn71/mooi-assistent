import Stripe from "stripe";
import { plans } from "@/lib/pricing";

let client: Stripe | undefined;

/** Lazy Stripe client. Returns null while STRIPE_SECRET_KEY is not set. */
export function stripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return (client ??= new Stripe(key));
}

export type Interval = "month" | "year";

export const planIds = plans.map((p) => p.name.toLowerCase());

/** The key under which a price is stored in Stripe (see scripts/stripe-setup.mjs). */
export const lookupKey = (plan: string, interval: Interval) => `klerk_${plan.toLowerCase()}_${interval}`;

export const isPlan = (v: unknown): v is string => typeof v === "string" && planIds.includes(v.toLowerCase());
export const isInterval = (v: unknown): v is Interval => v === "month" || v === "year";

/** Reads plan and interval back from a price's lookup key. */
export function fromLookupKey(key: string | null | undefined): { plan: string; interval: Interval } | null {
  const m = key?.match(/^klerk_([a-z]+)_(month|year)$/);
  return m ? { plan: m[1], interval: m[2] as Interval } : null;
}

/** The site's own address, for return links. */
export function siteUrl(request: Request): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || new URL(request.url).origin;
}
