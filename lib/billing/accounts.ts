import { db } from "@/lib/demo/db";

export type Account = {
  userId: string;
  customerId: string | null;
  subscriptionId: string | null;
  plan: string | null;
  interval: "month" | "year" | null;
  /** Stripe's subscription status: trialing, active, past_due, canceled, … */
  status: string | null;
  trialEnd: Date | null;
  periodEnd: Date | null;
  cancelAtPeriodEnd: boolean;
};

let ready: Promise<void> | undefined;

/** One row per Clerk user: the link to their Stripe customer and subscription. */
function ensureTable(): Promise<void> {
  const sql = db();
  if (!sql) return Promise.resolve();
  return (ready ??= sql`
    create table if not exists klerk_accounts (
      user_id text primary key,
      customer_id text unique,
      subscription_id text,
      plan text,
      interval text,
      status text,
      trial_end timestamptz,
      period_end timestamptz,
      cancel_at_period_end boolean not null default false,
      updated_at timestamptz not null default now()
    )
  `.then(() => undefined));
}

type Row = {
  user_id: string;
  customer_id: string | null;
  subscription_id: string | null;
  plan: string | null;
  interval: string | null;
  status: string | null;
  trial_end: Date | null;
  period_end: Date | null;
  cancel_at_period_end: boolean;
};

const toAccount = (r: Row): Account => ({
  userId: r.user_id,
  customerId: r.customer_id,
  subscriptionId: r.subscription_id,
  plan: r.plan,
  interval: r.interval === "year" ? "year" : r.interval === "month" ? "month" : null,
  status: r.status,
  trialEnd: r.trial_end,
  periodEnd: r.period_end,
  cancelAtPeriodEnd: r.cancel_at_period_end,
});

export async function getAccount(userId: string): Promise<Account | null> {
  const sql = db();
  if (!sql) return null;
  await ensureTable();
  const [row] = await sql<Row[]>`select * from klerk_accounts where user_id = ${userId}`;
  return row ? toAccount(row) : null;
}

export async function saveCustomer(userId: string, customerId: string): Promise<void> {
  const sql = db();
  if (!sql) return;
  await ensureTable();
  await sql`
    insert into klerk_accounts (user_id, customer_id) values (${userId}, ${customerId})
    on conflict (user_id) do update set customer_id = excluded.customer_id, updated_at = now()
  `;
}

export type SubscriptionUpdate = {
  customerId: string;
  /** Only needed when the customer is not known yet. */
  userId?: string;
  subscriptionId: string | null;
  plan: string | null;
  interval: "month" | "year" | null;
  status: string;
  trialEnd: Date | null;
  periodEnd: Date | null;
  cancelAtPeriodEnd: boolean;
};

/** Called by the Stripe webhook: the subscription is the source of truth, this is only a copy. */
export async function saveSubscription(u: SubscriptionUpdate): Promise<void> {
  const sql = db();
  if (!sql) return;
  await ensureTable();
  const updated = await sql`
    update klerk_accounts set subscription_id = ${u.subscriptionId}, plan = ${u.plan}, interval = ${u.interval},
      status = ${u.status}, trial_end = ${u.trialEnd}, period_end = ${u.periodEnd},
      cancel_at_period_end = ${u.cancelAtPeriodEnd}, updated_at = now()
    where customer_id = ${u.customerId}
    returning user_id
  `;
  if (updated.length === 0 && u.userId) {
    await sql`
      insert into klerk_accounts (user_id, customer_id, subscription_id, plan, interval, status, trial_end, period_end, cancel_at_period_end)
      values (${u.userId}, ${u.customerId}, ${u.subscriptionId}, ${u.plan}, ${u.interval}, ${u.status}, ${u.trialEnd}, ${u.periodEnd}, ${u.cancelAtPeriodEnd})
      on conflict (user_id) do update set customer_id = excluded.customer_id, subscription_id = excluded.subscription_id,
        plan = excluded.plan, interval = excluded.interval, status = excluded.status, trial_end = excluded.trial_end,
        period_end = excluded.period_end, cancel_at_period_end = excluded.cancel_at_period_end, updated_at = now()
    `;
  }
}

/** Does this account currently have access to the product (trial or paying)? */
export const hasAccess = (a: Account | null) => a?.status === "trialing" || a?.status === "active" || a?.status === "past_due";
