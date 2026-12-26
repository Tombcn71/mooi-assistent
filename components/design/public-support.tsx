"use client";

import { NavSectors } from "./nav-sectors";
import { Link } from "./link";
import { ArrowUpRight, Menu, X, MessageSquare } from "lucide-react";
import { useState, type ReactNode } from "react";

export function SupportLinks() {
  return (
    <nav className="support-links" aria-label="Contacto e información legal">
      <Link to="/contacto">Contacto</Link>
      <Link to="/privacidad">Privacidad</Link>
      <Link to="/condiciones">Condiciones</Link>
    </nav>
  );
}

export function supportHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Klerk IA` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Klerk IA` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export function PublicSupport({
  title,
  intro,
  legal = false,
  children,
}: {
  title: string;
  intro: string;
  legal?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Página de inicio de Klerk IA">
            <span className="brand-icon">
              <MessageSquare size={23} strokeWidth={2.1} />
              <span />
            </span>
            <span>
              klerk<span className="brand-ai">IA</span>
              <span className="brand-period">.</span>
            </span>
          </Link>
          <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
            <Link to="/" hash="funciones">
              Qué hace Klerk
            </Link>
            <NavSectors />
            <Link to="/precios">Precios</Link>
            <Link to="/contacto">Contacto</Link>
          </nav>
          <div className="header-actions">
            <Link to="/" hash="website-demo" className="button button-dark header-cta">
              Míralo en tu web <ArrowUpRight size={15} />
            </Link>
            <button
              className="mobile-toggle"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="container support-main">
        <div className="support-intro">
          <span className="eyebrow">
            {legal ? "CLARO Y TRANSPARENTE" : "HABLEMOS"}
          </span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        {children}
      </main>
      <footer className="site-footer container">
        <div className="footer-top">
          <Link to="/" className="brand">
            <span className="brand-icon">
              <MessageSquare size={23} strokeWidth={2.1} />
              <span />
            </span>
            <span>
              klerk<span className="brand-ai">IA</span>
              <span className="brand-period">.</span>
            </span>
          </Link>
          <Link to="/precios">Precios</Link>
          <Link to="/" hash="website-demo">
            Míralo en tu web
          </Link>
        </div>
        <SupportLinks />
      </footer>
    </div>
  );
}
