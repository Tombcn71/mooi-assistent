import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { PageFooter, PageHeader } from "@/components/home/page-shell";
import { DemoApp } from "@/components/landing/demo-app";

export async function generateMetadata({ params }: PageProps<"/[lang]/demo">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { ...getDictionary(lang).demo.meta, robots: { index: false, follow: false } };
}

export default async function DemoPage({ params }: PageProps<"/[lang]/demo">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <PageHeader lang={lang} />
      <main className="flex-1">
        <DemoApp t={t} lang={lang} />
      </main>
      <PageFooter lang={lang} />
    </>
  );
}
