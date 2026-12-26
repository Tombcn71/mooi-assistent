import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { Page } from "@/components/design/pages/dashboard-asistente";
import { getAssistantForUser } from "@/lib/assistants";

export const metadata: Metadata = {
  title: "Conexiones — Klerk IA",
  description: "Conecta tu agenda y pon a Klerk en tu web.",
  robots: { index: false, follow: false },
};

async function Setup() {
  const { userId } = await auth();
  const a = userId ? await getAssistantForUser(userId) : null;
  return (
    <Page
      assistant={
        a && { key: a.key, siteUrl: a.siteUrl, name: a.data.site.name, assistantName: a.assistantName, position: a.position, prices: a.prices, notifyEmail: a.notifyEmail }
      }
    />
  );
}

export default function DashboardAssistentPage() {
  return (
    <Suspense>
      <Setup />
    </Suspense>
  );
}
