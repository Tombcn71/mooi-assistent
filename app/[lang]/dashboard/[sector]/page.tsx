import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/lib/i18n";
import { DashboardApp } from "@/components/dashboard/dashboard-app";
import { sectors } from "@/components/dashboard/sample-data";

export const metadata: Metadata = {
  title: "Dashboard (prototype) · Mooi Assistent",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return locales.flatMap((lang) => sectors.map((s) => ({ lang, sector: s.key })));
}

async function Dashboard({ params }: { params: PageProps<"/[lang]/dashboard/[sector]">["params"] }) {
  const { lang, sector } = await params;
  const data = sectors.find((s) => s.key === sector);
  if (!hasLocale(lang) || !data) notFound();
  return <DashboardApp data={data} />;
}

export default function DashboardPage({ params }: PageProps<"/[lang]/dashboard/[sector]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <Dashboard params={params} />
    </Suspense>
  );
}
