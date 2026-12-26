import { Fragment } from "react";
import Link from "next/link";
import { ArrowDown, Check, Globe } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy, sectorHref } from "@/lib/i18n/home";
import { SupportLinks } from "@/components/design/public-support";
import { Logo } from "./logo";
import { localePath } from "@/lib/i18n/path";

export function SiteFooter({ lang }: { lang: Locale }) {
  const c = homeCopy[lang];
  return (
    <footer className="site-footer container">
      <nav className="sector-footer-links" aria-label={c.footer.sectorsLabel}>
        {c.sectors.items.map((s) => (
          <Link key={s.slug} href={sectorHref(lang, s.slug)}>
            {s.name}
          </Link>
        ))}
      </nav>
      <div className="footer-top">
        <Logo href={localePath(lang)} label={c.ariaHome} />
        <p>
          {c.footer.tagline[0]}
          <br />
          {c.footer.tagline[1]}
        </p>
        {c.footer.links.map((l, i) => (
          <Fragment key={l.id}>
            {i === 2 && <Link href={localePath(lang, "/precios")}>{c.prices}</Link>}
            <a href={localePath(lang, `#${l.id}`)}>{l.label}</a>
          </Fragment>
        ))}
        <a className="back-top" href="#">
          {c.footer.top} <ArrowDown size={13} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© Klerk IA</span>
        <span>
          <Globe size={13} /> {c.footer.made}
        </span>
        <span>
          {c.footer.language} <Check size={12} />
        </span>
      </div>
      <SupportLinks />
    </footer>
  );
}
