import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getAccount } from "@/lib/billing/accounts";
import { siteUrl, stripe } from "@/lib/billing/stripe";

/** Opens Stripe's customer portal (invoices, card, change plan, cancel) for the signed-in user. */
export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  const s = stripe();
  if (!s) return NextResponse.json({ error: "not-configured" }, { status: 503 });

  const prefix = "";
  const account = await getAccount(userId);
  if (!account?.customerId) return NextResponse.json({ error: "no-customer" }, { status: 404 });

  const session = await s.billingPortal.sessions.create({
    customer: account.customerId,
    return_url: `${siteUrl(request)}${prefix}/dashboard/suscripcion`,
  });
  return NextResponse.json({ url: session.url });
}
