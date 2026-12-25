import { ArrowRight, AudioLines } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";

export function Cta({ t, content }: { t: Dict; content?: Dict["cta"] }) {
  const cta = content ?? t.cta;
  return (
    <section className="px-4 pb-24 sm:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-linear-to-br from-brand to-ink px-6 py-16 text-center text-white sm:px-16">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{cta.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white">{cta.body}</p>
        <Button nativeButton={false} size="lg" className="mt-8 h-12 bg-white px-6 [--shine:rgb(0_0_0/0.18)] text-base text-ink ring-1 ring-white hover:bg-ink hover:text-white" render={<a href="#" />}>
          {cta.button} <ArrowRight className="size-4" />
        </Button>
      </div>
    </section>
  );
}

export function Footer({ t, lang }: { t: Dict; lang: Locale }) {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
        <span className="flex items-center gap-2 text-lg font-bold tracking-tight whitespace-nowrap text-foreground">
            <span className="flex size-6 items-center justify-center rounded-md bg-brand-glow text-white">
              <AudioLines className="size-3" />
            </span>
            Mooi Assistent
          </span>
          <p>{t.footer.tagline}</p>
        </div>
        <p>{t.footer.rights}</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {t.sectors.items.map((s) => (
            <Link key={s.slug} href={`/${lang}/sectores/${s.slug}`} className="hover:text-foreground">
              {s.name}
            </Link>
          ))}
          {t.footer.links.map((l) => (
            <a key={l} href="#" className="hover:text-foreground">
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
