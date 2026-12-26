import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Page } from "@/components/design/pages/acceder";
import { hasLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Acceder — Klerk IA",
  description: "Accede a tu espacio de trabajo de Klerk IA.",
  robots: { index: false, follow: false },
};

async function Content({ params }: { params: PageProps<"/[lang]/acceder/[[...rest]]">["params"] }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <Page lang={lang} />;
}

// The address can carry Clerk's own steps (/inloggen/factor-one), so the page is rendered per request.
export default function AccederPage(props: PageProps<"/[lang]/acceder/[[...rest]]">) {
  return (
    <Suspense>
      <Content params={props.params} />
    </Suspense>
  );
}
