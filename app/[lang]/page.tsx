import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { HomePage as Landing } from "@/components/home/home-page";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <Landing lang={lang} />;
}
