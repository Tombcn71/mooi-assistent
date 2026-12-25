"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Dict, Locale } from "@/lib/i18n";
import type { SectorSlug } from "@/lib/i18n/sectors";

/** Hamburger menu for small screens; the desktop nav is hidden below `md`. */
export function MobileMenu({
  t,
  lang,
  sectors,
  otherLang,
  otherLangHref,
  otherLangLabel,
}: {
  t: Dict;
  lang: Locale;
  sectors: { slug: SectorSlug; name: string }[];
  otherLang: Locale;
  otherLangHref: string;
  otherLangLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const linkClass = "block py-3 text-lg font-medium";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="outline" size="icon-lg" aria-label="Menu" className="md:hidden" />}
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 overflow-y-auto p-6 pt-16 data-[side=right]:w-full data-[side=right]:sm:max-w-sm">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav className="flex flex-col divide-y divide-foreground">
          {t.nav.links.map((l) => (
            <Link key={l.href} href={`/${lang}${l.href}`} onClick={close} className={linkClass}>
              {l.label}
            </Link>
          ))}
          <div className="py-3">
            <p className="text-sm font-semibold tracking-wide uppercase">{t.sectors.label}</p>
            {sectors.map((s) => (
              <Link
                key={s.slug}
                href={`/${lang}/sectores/${s.slug}`}
                onClick={close}
                className="block py-2 text-base"
              >
                {s.name}
              </Link>
            ))}
          </div>
          <Link href={otherLangHref} hrefLang={otherLang} lang={otherLang} onClick={close} className={`${linkClass} flex items-center gap-2`}>
            <Globe className="size-5" />
            {otherLangLabel}
          </Link>
        </nav>
        <div className="mt-6 flex flex-col gap-3">
          <Button nativeButton={false} size="lg" className="h-12 text-base" render={<a href="#" onClick={close} />}>
            {t.nav.cta}
          </Button>
          <Button nativeButton={false} variant="outline" size="lg" className="h-12 text-base" render={<a href="#" onClick={close} />}>
            {t.nav.login}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
