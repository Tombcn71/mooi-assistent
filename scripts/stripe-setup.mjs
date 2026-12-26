// Creates the Klerk IA products and prices in Stripe (once per Stripe account / mode).
// Run: STRIPE_SECRET_KEY=sk_test_... node scripts/stripe-setup.mjs
// Prices are found back by their lookup key (klerk_inicio_month, klerk_crecimiento_year, ...), so no price ids live in the code.
// Safe to run again: existing prices are left alone. The amounts come from lib/pricing.ts.
import Stripe from "stripe";
import { readFileSync } from "node:fs";

const key = process.env.STRIPE_SECRET_KEY;
if (!key) throw new Error("Set STRIPE_SECRET_KEY first.");
const stripe = new Stripe(key);

// lib/pricing.ts is TypeScript; read the numbers from it without a build step.
const src = readFileSync(new URL("../lib/pricing.ts", import.meta.url), "utf8");
const plans = [...src.matchAll(/make\("(\w+)", (\d+), (\d+), "([^"]*)"/g)].map((m) => ({
  name: m[1],
  monthly: Number(m[2]),
  conversations: Number(m[3]),
  desc: m[4],
}));
if (plans.length === 0) throw new Error("Could not read the plans from lib/pricing.ts");

for (const plan of plans) {
  const id = plan.name.toLowerCase();
  const found = await stripe.products.search({ query: `metadata['klerk_plan']:'${id}'` });
  const product =
    found.data[0] ??
    (await stripe.products.create({
      name: `Klerk IA ${plan.name}`,
      description: `${plan.desc} ${plan.conversations} conversaciones al mes.`,
      metadata: { klerk_plan: id },
    }));
  for (const [interval, amount] of [
    ["month", plan.monthly * 100],
    ["year", plan.monthly * 10 * 100],
  ]) {
    const lookup_key = `klerk_${id}_${interval}`;
    const existing = await stripe.prices.list({ lookup_keys: [lookup_key] });
    if (existing.data.length > 0) {
      console.log(`${lookup_key}: ya existe`);
      continue;
    }
    await stripe.prices.create({
      product: product.id,
      currency: "eur",
      unit_amount: amount,
      tax_behavior: "exclusive",
      recurring: { interval },
      lookup_key,
    });
    console.log(`${lookup_key}: creado (${amount / 100} €)`);
  }
}
