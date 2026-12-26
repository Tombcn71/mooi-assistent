"use client";

import { SaasScreen } from "@/components/design/saas-screens";
import type { AssistantView } from "@/components/design/assistant-setup";

export function Page({ assistant }: { assistant: AssistantView | null }) {
  return <SaasScreen screen="connect" assistant={assistant} />;
}
