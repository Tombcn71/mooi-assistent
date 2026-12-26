import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { getAccount, hasAccess, saveCustomer } from "@/lib/billing/accounts";
import { isInterval, isPlan, lookupKey, siteUrl, stripe } from "@/lib/billing/stripe";
import { trialDays } from "@/lib/pricing";

/** Starts the Stripe Checkout (14 days free) for the signed-in user and returns its address. */
export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  const s = stripe();
  if (!s) return NextResponse.json({ error: "not-configured" }, { status: 503 });

  const body = (await request.json().catch(() => null)) as { plan?: unknown; interval?: unknown; lang?: unknown } | null;
  if (!isPlan(body?.plan) || !isInterval(body?.interval)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const lang = "es";
  const prefix = "";

  const account = await getAccount(userId);
  // Someone with a running subscription changes plan in the Stripe portal, not through a second checkout.
  if (hasAccess(account)) return NextResponse.json({ error: "has-subscription" }, { status: 409 });

  const prices = await s.prices.list({ lookup_keys: [lookupKey(body.plan, body.interval)], active: true });
  const price = prices.data[0];
  if (!price) return NextResponse.json({ error: "no-price" }, { status: 500 });

  let customerId = account?.customerId ?? null;
  if (!customerId) {
    const user = await currentUser();
    const customer = await s.customers.create({
      email: user?.primaryEmailAddress?.emailAddress,
      name: [user?.firstName, user?.lastName].filter(Boolean).join(" ") || undefined,
      metadata: { clerk_user_id: userId },
    });
    customerId = customer.id;
    await saveCustomer(userId, customerId);
  }

  const base = siteUrl(request);
  const session = await s.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: price.id, quantity: 1 }],
    subscription_data: { trial_period_days: trialDays, metadata: { clerk_user_id: userId } },
    client_reference_id: userId,
    locale: lang,
    allow_promotion_codes: true,
    billing_address_collection: "required",
    // Stripe Tax works out the VAT: reverse charge (0%) for a business with a valid VAT number, the set rate otherwise.
    automatic_tax: { enabled: true },
    tax_id_collection: { enabled: true },
    customer_update: { name: "auto", address: "auto" },
    success_url: `${base}${prefix}/dashboard/suscripcion?status=success`,
    cancel_url: `${base}${prefix}/dashboard/suscripcion?status=cancelled`,
  });
  return NextResponse.json({ url: session.url });
}
