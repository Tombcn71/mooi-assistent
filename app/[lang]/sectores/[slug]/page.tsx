import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";
import { getSectorPage, sectorSlugs, type SectorSlug } from "@/lib/i18n/sectors";
import { Navbar } from "@/components/landing/navbar";
import { SectorHero } from "@/components/landing/sector-hero";
import { Recognize, Solution } from "@/components/landing/sector-sections";
import { Faq } from "@/components/landing/faq";
import { Cta, Footer } from "@/components/landing/cta-footer";

const isSlug = (value: string): value is SectorSlug => (sectorSlugs as string[]).includes(value);

export function generateStaticParams() {
  return locales.flatMap((lang) => sectorSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/sectores/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isSlug(slug)) return {};
  return getSectorPage(lang, slug).meta;
}

async function Sector({ params }: { params: PageProps<"/[lang]/sectores/[slug]">["params"] }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isSlug(slug)) notFound();
  const t = getDictionary(lang);
  const g = getSectorPage(lang, slug);

  return (
    <>
      <Navbar t={t} lang={lang} path={`/sectores/${slug}`} />
      <main className="flex-1">
        <SectorHero g={g} />
        <Recognize g={g} />
        <Solution g={g} />
        <div className="pt-24">
          <Faq t={t} content={g.faq} />
        </div>
        <Cta t={t} content={g.cta} />
      </main>
      <Footer t={t} lang={lang} />
    </>
  );
}

export default function SectorPage({ params }: PageProps<"/[lang]/sectores/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Sector params={params} />
    </Suspense>
  );
}
