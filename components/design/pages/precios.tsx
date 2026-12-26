"use client";

import { NavSectors } from "@/components/design/nav-sectors";
import { PricingFaq } from "@/components/design/pricing-faq";
import { SupportLinks } from "@/components/design/public-support";
import { Link, useLang } from "@/components/design/link";
import { AuthActions } from "@/components/home/auth-actions";
import { useState } from "react";
import { ArrowUpRight, Menu, MessageSquare, X } from "lucide-react";
import { Billing } from "@/components/design/saas-screens";


function PricingPage() {
  const lang = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site-shell public-pricing">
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
            <Link to="/" hash="como-funciona">
              Cómo funciona
            </Link>
            <NavSectors />
            <Link to="/precios" aria-current="page" onClick={() => setMenuOpen(false)}>
              Precios
            </Link>
            <Link to="/contacto" onClick={() => setMenuOpen(false)}>
              Contacto
            </Link>
            <Link to="/" hash="preguntas">
              Preguntas
            </Link>
          </nav>
          <div className="header-actions">
            <AuthActions lang={lang} login="Acceder" />
            <Link to="/" hash="website-demo" className="button button-dark header-cta">
              Prueba gratis <ArrowUpRight size={15} />
            </Link>
            <button
              className="mobile-toggle"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <main className="container public-pricing-main">
        <div className="public-pricing-intro">
          <div className="eyebrow">UNA WEB MÁS INTELIGENTE. UN PLAN A TU MEDIDA.</div>
          <h1>
            Más ayuda para tus visitantes.
            <br />
            <em>Margen para crecer.</em>
          </h1>
          <p>
            Cada plan lo incluye todo: responder preguntas, citas, presupuestos y conversaciones por voz. Solo eliges el número
            de conversaciones que encaja con tu negocio.
          </p>
        </div>
        <Billing publicPage />
        <p className="pricing-more">
          ¿Necesitas más conversaciones? <Link to="/contacto">Contáctanos</Link>.
        </p>
        <PricingFaq />
        <section className="public-pricing-help">
          <h2>¿Quieres ver primero cómo encaja Klerk en tu web?</h2>
          <p>Escribe la URL de tu web en la página de inicio y ve a Klerk en tu propia web.</p>
          <Link to="/" hash="website-demo" className="button button-dark">
            Míralo en tu web <ArrowUpRight size={16} />
          </Link>
        </section>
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
          <p>
            Un asistente web inteligente.
            <br />
            Más ayuda para tus visitantes.
          </p>
          <Link to="/">Inicio</Link>
          <Link to="/precios">Precios</Link>
          <Link to="/" hash="website-demo">Prueba gratis</Link>
        </div>
        <SupportLinks />
      </footer>
    </div>
  );
}

export const Page = PricingPage;
