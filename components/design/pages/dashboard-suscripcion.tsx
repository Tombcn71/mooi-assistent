"use client";

import { SaasScreen, type BillingAccount } from "@/components/design/saas-screens";

export function Page({
  account,
  preselect,
  notice,
}: {
  account: BillingAccount | null;
  preselect?: { plan: string; interval: "month" | "year" };
  notice?: "success" | "cancelled" | null;
}) {
  return <SaasScreen screen="billing" billing={{ account, preselect, notice }} />;
}
