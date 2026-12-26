"use client";

import { NavSectors } from "./nav-sectors";
import { SectorChatDemo } from "./sector-chat-demo";
import { SupportLinks } from "./public-support";
import { Link, useLang } from "./link";
import { AuthActions } from "@/components/home/auth-actions";
import { ArrowUpRight, Check, MessageSquare, Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";

import { sectorPages, type SectorKey } from "./sector-data";

export function SectorLanding({ sector }: { sector: SectorKey }) {
  const data = sectorPages[sector];
  const lang = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site-shell sector-landing">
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
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
            <Link to="/" hash="funciones">
              Qué hace Klerk
            </Link>
            <NavSectors />
            <Link to="/precios">Precios</Link>
            <Link to="/contacto">Contacto</Link>
          </nav>
          <div className="header-actions">
            <AuthActions lang={lang} login="Acceder" />
            <Link to="/" hash="website-demo" className="button button-dark header-cta">
              Míralo en tu web <ArrowUpRight size={15} />
            </Link>
            <button
              className="mobile-toggle"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="container sector-landing-hero">
          <div>
            <div className="eyebrow">KLERK PARA {data.name.toUpperCase()}</div>
            <h1>
              {data.title}
              <br />
              <em>{data.emphasis}</em>
            </h1>
            <p>{data.description}</p>
            <Link to="/" hash="website-demo" className="button button-dark">
              Míralo en tu web <ArrowUpRight size={16} />
            </Link>
            <small>Escribe la URL de tu web y ve a Klerk en tu propia web en menos de un minuto. Sin cuenta.</small>
          </div>
          <aside className="sector-conversation" aria-label="Conversación de ejemplo">
            <div className="sector-conversation-header">
              <Sparkles size={22} aria-label="Asistente de IA" />
              <div>
                <strong>Tu asistente web inteligente</strong>
                <small>Primera conversación · {data.name}</small>
              </div>
            </div>
            <SectorChatDemo
              turns={data.intake}
              lead={data.lead}
            />
          </aside>
        </section>
        <section className="container sector-usecases">
          <div className="eyebrow">DE LA PRIMERA PREGUNTA AL SIGUIENTE PASO</div>
          <h2>Así ayuda Klerk a los visitantes de tu web.</h2>
          <div className="sector-usecase-grid">
            {data.examples.map(([title, text]) => (
              <article key={title}>
                <span className="check-circle">
                  <Check size={18} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="sector-boundary">{data.boundary}</p>
        </section>
        <section className="container">
          <div className="public-pricing-help">
            <h2>Mira a Klerk en tu web.</h2>
            <p>
              Empieza con la URL de tu web y en menos de un minuto verás cómo funciona Klerk en ella.
            </p>
            <Link to="/" hash="website-demo" className="button button-dark">
              Míralo en tu web <ArrowUpRight size={16} />
            </Link>
            <Link to="/precios" className="text-link sector-pricing-link">
              Ver los planes <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <div className="sector-footer-links">
          <Link to="/">Inicio</Link>
          <Link to="/gestorias">Gestorías</Link>
          <Link to="/consultorias">Consultorías</Link>
          <Link to="/formacion">Centros de formación</Link>
          <Link to="/instaladores">Empresas instaladoras</Link>
          <Link to="/precios">Precios</Link>
        </div>
        <div className="footer-bottom">
          <span>Klerk IA · Un asistente inteligente en tu web.</span>
        </div>
        <SupportLinks />
      </footer>
    </div>
  );
}
