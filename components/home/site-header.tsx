"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NavSectors } from "@/components/design/nav-sectors";
import type { Locale } from "@/lib/i18n";
import type { HomeCopy } from "@/lib/i18n/home";
import { Logo } from "./logo";
import { AuthActions } from "./auth-actions";
import { localePath } from "@/lib/i18n/path";

export function SiteHeader({ copy, lang }: { copy: HomeCopy; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo href={localePath(lang)} label={copy.ariaHome} />
        <nav className={open ? "main-nav is-open" : "main-nav"}>
          {copy.nav.map((item) =>
            item.id === "para-quien" ? (
              <NavSectors key={item.id} onNavigate={close} />
            ) : (
              <Link key={item.id} href={localePath(lang, `#${item.id}`)} onClick={close}>
                {item.label}
              </Link>
            ),
          )}
          <Link href={localePath(lang, "/precios")} onClick={close}>
            {copy.prices}
          </Link>
          <Link href={localePath(lang, "/contacto")} onClick={close}>
            {copy.contact}
          </Link>
        </nav>
        <div className="header-actions">
          <AuthActions lang={lang} login={copy.login} />
          <Link className="button button-dark header-cta" href={localePath(lang, "#website-demo")}>
            {copy.tryFree} <ArrowUpRight size={15} />
          </Link>
          <button
            className="mobile-toggle"
            aria-label={open ? copy.menuClose : copy.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
