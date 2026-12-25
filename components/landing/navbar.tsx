import { sectorMenu } from "@/lib/i18n/sectors";
import Link from "next/link";
import { AudioLines, ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { localeLabels, locales, type Dict, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Navbar({ t, lang, path = "" }: { t: Dict; lang: Locale; path?: string }) {
  const [before, after] = [t.nav.links.slice(0, 3), t.nav.links.slice(3)];
  const linkClass = "whitespace-nowrap transition-colors hover:text-foreground";

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href={`/${lang}`} className="flex items-center gap-2 text-xl font-bold tracking-tight sm:gap-2.5 sm:text-2xl">
          <span className="flex size-6 items-center justify-center rounded-md bg-brand-glow text-white sm:size-7 sm:rounded-lg">
            <AudioLines className="size-3.5 sm:size-4" />
          </span>
          Mooi Assistent
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex xl:gap-8">
          {before.map((l) => (
            <Link key={l.href} href={`/${lang}${l.href}`} className={linkClass}>
              {l.label}
            </Link>
          ))}
          <div className="group relative">
            <button className={cn("flex items-center gap-1", linkClass)}>
              {t.sectors.label}
              <ChevronDown className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
            </button>
            <div className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="w-64 rounded-xl border bg-popover p-2 text-popover-foreground shadow-lg">
                {sectorMenu[lang].map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${lang}/sectores/${s.slug}`}
                    className="block rounded-lg px-3 py-2.5 hover:bg-brand-soft"
                  >
                    <span className="block text-sm font-medium text-foreground">{s.name}</span>
                    <span className="block text-xs text-muted-foreground">{s.description}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {after.map((l) => (
            <Link key={l.href} href={`/${lang}${l.href}`} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {locales.length > 1 && (
            <div className="flex items-center gap-1 text-sm">
              <Globe className="hidden size-4 text-muted-foreground sm:block" />
              {locales.map((l) => (
                <Link
                  key={l}
                  href={`/${l}${path}`}
                  hrefLang={l}
                  aria-current={l === lang ? "true" : undefined}
                  className={cn(
                    "rounded-md px-1.5 py-1 font-medium transition-colors",
                    l === lang ? "bg-brand-soft text-ink" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {localeLabels[l]}
                </Link>
              ))}
            </div>
          )}
          <Button nativeButton={false}
            variant="outline"
            size="lg"
            className="hidden border-brand-glow text-brand hover:bg-brand-soft sm:inline-flex"
            render={<Link href={`/${lang}/demo`} />}
          >
            {t.nav.demo}
          </Button>
          <Button nativeButton={false} variant="ghost" size="lg" className="hidden xl:inline-flex" render={<a href="#" />}>
            {t.nav.login}
          </Button>
          <Button nativeButton={false} size="lg" render={<a href="#" />}>
            {t.nav.cta}
          </Button>
        </div>
      </div>
    </header>
  );
}
