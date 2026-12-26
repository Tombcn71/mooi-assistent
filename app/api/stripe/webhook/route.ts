import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { saveSubscription } from "@/lib/billing/accounts";
import { fromLookupKey, stripe } from "@/lib/billing/stripe";

/** Stripe tells us here what happens to a subscription; the database only mirrors it. */
export async function POST(request: Request) {
  const s = stripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  if (!s || !secret || !signature) return NextResponse.json({ error: "not-configured" }, { status: 503 });

  let event: Stripe.Event;
  try {
    event = s.webhooks.constructEvent(await request.text(), signature, secret);
  } catch {
    return NextResponse.json({ error: "signature" }, { status: 400 });
  }

  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      await sync(event.data.object as Stripe.Subscription);
      break;
    }
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.mode === "subscription" && typeof session.subscription === "string") {
        // Klerk IA is for businesses in Spain. Checkout cannot limit the billing country, so it is checked here:
        // anything else is cancelled straight away (during the trial nothing has been charged).
        const country = session.customer_details?.address?.country;
        if (country && country !== "ES") {
          await s.subscriptions.cancel(session.subscription);
          console.warn("klerk: subscription from outside Spain cancelled", { country });
          break;
        }
        await sync(await s.subscriptions.retrieve(session.subscription));
      }
      break;
    }
  }
  return NextResponse.json({ received: true });
}

async function sync(sub: Stripe.Subscription) {
  const item = sub.items.data[0];
  const from = fromLookupKey(item?.price.lookup_key);
  const seconds = (n: number | null | undefined) => (n ? new Date(n * 1000) : null);
  await saveSubscription({
    customerId: typeof sub.customer === "string" ? sub.customer : sub.customer.id,
    userId: sub.metadata?.clerk_user_id,
    subscriptionId: sub.id,
    plan: from?.plan ?? null,
    interval: from?.interval ?? null,
    status: sub.status,
    trialEnd: seconds(sub.trial_end),
    periodEnd: seconds(item?.current_period_end),
    cancelAtPeriodEnd: sub.cancel_at_period_end,
  });
}
