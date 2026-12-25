import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { loadDemo } from "@/lib/demo/store";
import { DemoStage } from "@/components/landing/demo-stage";

export const metadata: Metadata = { title: "Demo", robots: { index: false, follow: false } };

async function SharedDemo({ params }: { params: PageProps<"/[lang]/d/[id]">["params"] }) {
  const { lang, id } = await params;
  if (!hasLocale(lang)) notFound();
  const demo = await loadDemo(id);
  if (!demo) notFound();
  const locale: Locale = hasLocale(demo.lang) ? demo.lang : lang;
  return <DemoStage data={demo} lang={locale} d={getDictionary(locale).demo} />;
}

export default function SharedDemoPage({ params }: PageProps<"/[lang]/d/[id]">) {
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-background" />}>
      <SharedDemo params={params} />
    </Suspense>
  );
}
