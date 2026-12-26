import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { Page } from "@/components/design/pages/dashboard-suscripcion";
import { getAccount } from "@/lib/billing/accounts";
import { isInterval, isPlan } from "@/lib/billing/stripe";

export const metadata: Metadata = {
  title: "Suscripción — Klerk IA",
  description: "El espacio de trabajo de Klerk IA: suscripción.",
  robots: { index: false, follow: false },
};

async function Billing({ searchParams }: { searchParams: PageProps<"/[lang]/dashboard/suscripcion">["searchParams"] }) {
  const { userId } = await auth();
  const account = userId ? await getAccount(userId) : null;
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const plan = one(q.plan);
  const interval = one(q.interval);
  const status = one(q.status);
  return (
    <Page
      account={
        account && {
          plan: account.plan,
          interval: account.interval,
          status: account.status,
          trialEnd: account.trialEnd?.toISOString() ?? null,
          periodEnd: account.periodEnd?.toISOString() ?? null,
          cancelAtPeriodEnd: account.cancelAtPeriodEnd,
        }
      }
      preselect={isPlan(plan) && isInterval(interval) ? { plan, interval } : undefined}
      notice={status === "success" || status === "cancelled" ? status : null}
    />
  );
}

export default function DashboardAbonnementPage(props: PageProps<"/[lang]/dashboard/suscripcion">) {
  return (
    <Suspense>
      <Billing searchParams={props.searchParams} />
    </Suspense>
  );
}
