"use client";

import { Link, useLang } from "./link";
import { localePath } from "@/lib/i18n/path";
import { Toaster } from "./toast";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { CalendarCheck, CreditCard, ChevronUp, Globe2, LayoutDashboard, Menu, MessageSquare, Sparkles, X } from "lucide-react";

const navigation = [
  { to: "/dashboard", name: "Resumen", icon: LayoutDashboard },
  { to: "/dashboard/solicitudes", name: "Solicitudes", icon: CalendarCheck },
  { to: "/dashboard/entrenar", name: "Entrena a Klerk", icon: Sparkles },
  { to: "/dashboard/asistente", name: "Conexiones", icon: Globe2 },
] as const;

export function SaasLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/^\/(es|en|nl)(?=\/|$)/, "").replace(/\/$/, "") || "/dashboard";
  const [open, setOpen] = useState(false);
  const lang = useLang();
  return (
    <div className="saas-app">
      <aside className={`saas-sidebar ${open ? "sidebar-open" : ""}`}>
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
        <nav aria-label="Navegación del panel">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className={pathname === item.to ? "active" : ""} onClick={() => setOpen(false)}>
              <item.icon size={19} />
              {item.name}
            </Link>
          ))}
        </nav>
        {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && (
          <Suspense>
            <div className="sidebar-profile">
              <UserButton>
                <UserButton.MenuItems>
                  <UserButton.Link label="Suscripción" labelIcon={<CreditCard size={16} />} href={localePath(lang, "/dashboard/suscripcion")} />
                </UserButton.MenuItems>
              </UserButton>
              <span className="sidebar-profile-label" aria-hidden="true">
                <strong>Cuenta</strong>
                <small>Suscripción y cerrar sesión</small>
              </span>
              <ChevronUp size={18} aria-hidden="true" />
            </div>
          </Suspense>
        )}
      </aside>
      {open && <button className="sidebar-backdrop" aria-label="Cerrar navegación" onClick={() => setOpen(false)} />}
      <div className="saas-main">
        <header className="saas-topbar">
          <button className="saas-menu" aria-label={open ? "Cerrar navegación" : "Abrir navegación"} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>
        <div className="saas-content">{children}</div>
      </div>
      <Toaster />
    </div>
  );
}
