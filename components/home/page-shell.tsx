import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/lib/i18n/home";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function PageHeader({ lang }: { lang: Locale }) {
  return (
    <div className="site-shell sticky top-0 z-30">
      <SiteHeader copy={homeCopy[lang]} lang={lang} />
    </div>
  );
}

export function PageFooter({ lang }: { lang: Locale }) {
  return (
    <div className="site-shell">
      <SiteFooter lang={lang} />
    </div>
  );
}
