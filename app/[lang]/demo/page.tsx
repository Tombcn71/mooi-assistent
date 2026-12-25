import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { Navbar } from "@/components/landing/navbar";
import { DemoApp } from "@/components/landing/demo-app";
import { Footer } from "@/components/landing/cta-footer";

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
      <Navbar t={t} lang={lang} path="/demo" />
      <main className="flex-1">
        <DemoApp t={t} lang={lang} />
      </main>
      <Footer t={t} lang={lang} />
    </>
  );
}
