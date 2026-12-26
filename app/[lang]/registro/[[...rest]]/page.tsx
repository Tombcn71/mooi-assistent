import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Page } from "@/components/design/pages/registro";
import { hasLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Crear cuenta — Klerk IA",
  description: "Crea tu espacio de trabajo de Klerk IA y pruébalo 14 días gratis.",
  robots: { index: false, follow: false },
};

async function Content({ params }: { params: PageProps<"/[lang]/registro/[[...rest]]">["params"] }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <Page lang={lang} />;
}

// The address can carry Clerk's own steps (/inloggen/factor-one), so the page is rendered per request.
export default function RegistroPage(props: PageProps<"/[lang]/registro/[[...rest]]">) {
  return (
    <Suspense>
      <Content params={props.params} />
    </Suspense>
  );
}
