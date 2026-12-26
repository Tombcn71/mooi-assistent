"use client";

import { euro, plans as plansData } from "@/lib/pricing";
import { Link, useLang } from "./link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Sparkles,
} from "lucide-react";
import { Switch } from "./ui/switch";
import { ConnectSetup, TrainSetup, type AssistantView } from "./assistant-setup";

type Screen = "train" | "connect" | "billing";
const titles: Record<Screen, { title: string; subtitle: string }> = {
  train: {
    title: "Entrena a Klerk",
    subtitle: "Tu web, tus precios y tus documentos. Así Klerk lo sabe todo sobre tu negocio.",
  },
  connect: {
    title: "Conexiones",
    subtitle: "Conecta tu agenda y pon a Klerk en tu web.",
  },
  billing: {
    title: "Tu suscripción",
    subtitle: "Elige lo que te encaje. Puedes cancelar cuando quieras.",
  },
};

export function SaasScreen({
  screen,
  billing,
  assistant,
}: {
  screen: Screen;
  billing?: React.ComponentProps<typeof Billing>;
  assistant?: AssistantView | null;
}) {
  const info = titles[screen];
  return (
    <div className="dash">
      <header className="dash-head">
        <h1>{info.title}</h1>
        <p>{info.subtitle}</p>
      </header>
      {screen === "train" ? <TrainSetup initial={assistant ?? null} /> : screen === "connect" ? <ConnectSetup initial={assistant ?? null} /> : <Billing {...billing} />}
    </div>
  );
}

export type BillingAccount = {
  plan: string | null;
  interval: "month" | "year" | null;
  status: string | null;
  trialEnd: string | null;
  periodEnd: string | null;
  cancelAtPeriodEnd: boolean;
};

const dateText = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) : "";

export function Billing({
  publicPage = false,
  account = null,
  preselect,
  notice,
}: {
  publicPage?: boolean;
  account?: BillingAccount | null;
  preselect?: { plan: string; interval: "month" | "year" };
  notice?: "success" | "cancelled" | null;
}) {
  const lang = useLang();
  const [annual, setAnnual] = useState((account?.interval ?? preselect?.interval) === "year");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const running = account?.status === "trialing" || account?.status === "active" || account?.status === "past_due";
  const current = running ? account?.plan?.toLowerCase() : null;
  const highlight = (running ? current : preselect?.plan.toLowerCase()) ?? "crecimiento";
  const plans = plansData.map((p) => ({ name: p.name, price: annual ? p.yearly : p.monthly, desc: p.desc, perks: p.perks }));

  // Starts the checkout (new customers) or opens the Stripe portal (everyone with a subscription).
  async function go(path: "checkout" | "portal", plan?: string) {
    setBusy(plan ?? "portal");
    setError(false);
    try {
      const res = await fetch(`/api/stripe/${path}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ plan: plan?.toLowerCase(), interval: annual ? "year" : "month", lang }),
      });
      const json = (await res.json().catch(() => null)) as { url?: string } | null;
      if (json?.url) {
        window.location.assign(json.url);
        return;
      }
    } catch {
      // falls through to the message
    }
    setError(true);
    setBusy(null);
  }

  const statusPill =
    account?.status === "trialing"
      ? "Prueba gratis"
      : account?.status === "active"
        ? "Activa"
        : account?.status === "past_due"
          ? "Pago fallido"
          : null;

  return (
    <>
      {!publicPage && notice === "success" && (
        <div className="billing-current saas-card">
          <span className="welcome-icon">
            <CheckCircle2 size={22} />
          </span>
          <div>
            <strong>Bienvenido a Klerk.</strong>
            <p>Tu prueba ha empezado. Tu suscripción puede tardar unos segundos en aparecer aquí abajo.</p>
          </div>
        </div>
      )}
      {!publicPage && (
        <div className="billing-current saas-card">
          <span className="welcome-icon">
            <Sparkles size={22} />
          </span>
          {running && account ? (
            <>
              <div>
                <strong>
                  Klerk {plansData.find((p) => p.name.toLowerCase() === current)?.name ?? ""}
                  {account.interval === "year" ? " · anual" : " · mensual"}
                </strong>
                <p>
                  {account.status === "trialing"
                    ? `Tu prueba dura hasta el ${dateText(account.trialEnd)}. Después, tu suscripción empieza sola.`
                    : account.cancelAtPeriodEnd
                      ? `Tu suscripción termina el ${dateText(account.periodEnd)}.`
                      : `Tu próximo pago es el ${dateText(account.periodEnd)}.`}
                </p>
              </div>
              <span className="status-pill">{statusPill}</span>
              <button className="button button-outline" onClick={() => go("portal")} disabled={busy !== null}>
                Gestionar suscripción
              </button>
            </>
          ) : (
            <>
              <div>
                <strong>Empieza gratis con Klerk</strong>
                <p>Elige un plan y pruébalo 14 días gratis. Puedes cancelar cuando quieras.</p>
              </div>
              <span className="status-pill">Sin suscripción todavía</span>
            </>
          )}
        </div>
      )}
      {error && (
        <p className="pricing-disclaimer" role="alert">
          No ha funcionado. Vuelve a intentarlo en un momento o contacta con nosotros.
        </p>
      )}
      <div className="billing-toggle">
        <span>Mensual</span>
        <Switch checked={annual} onCheckedChange={setAnnual} aria-label="Pagar anualmente" />
        <span>
          Anual <b>2 meses gratis</b>
        </span>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => {
          const id = plan.name.toLowerCase();
          const recommended = id === highlight;
          return (
            <article className={`saas-card pricing-card ${recommended ? "recommended-plan" : ""}`} key={plan.name}>
              {recommended && (
                <span className="recommended-label">
                  {publicPage ? "EL MÁS ELEGIDO" : current === id ? "TU PLAN" : "EL MEJOR COMPAÑERO PARA TU OFICINA"}
                </span>
              )}
              <h2>{plan.name}</h2>
              <p>{publicPage && plan.name === "Crecimiento" ? "Más margen para tu web." : plan.desc}</p>
              <div className="plan-price">
                {plan.price} €
                <span>/ mes</span>
              </div>
              <small>
                {annual
                  ? `Con pago anual · ${euro(plansData.find((x) => x.name === plan.name)!.yearTotal)} al año`
                  : "Cancelable cada mes"}
              </small>
              {publicPage ? (
                <Link
                  to="/dashboard/suscripcion"
                  search={{ plan: id, interval: annual ? "year" : "month" }}
                  className={`button ${recommended ? "button-dark" : "button-outline"}`}
                >
                  Prueba {plan.name} gratis <ArrowUpRight size={16} />
                </Link>
              ) : (
                <button
                  className={`button ${recommended ? "button-dark" : "button-outline"}`}
                  onClick={() => (running ? go("portal") : go("checkout", plan.name))}
                  disabled={busy !== null || current === id}
                >
                  {current === id ? "Tu plan" : running ? `Cambiar a ${plan.name}` : `Empieza ${plan.name} gratis`}
                  {current !== id && <ArrowUpRight size={16} />}
                </button>
              )}
              <div className="plan-perks">
                {plan.perks.map((perk) => (
                  <span key={perk}>
                    <Check size={15} />
                    {perk}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <p className="pricing-disclaimer">IVA no incluido. Klerk es para empresas en España.</p>
      {!publicPage && (
        <article className="saas-card invoices-card">
          <div className="card-heading">
            <div>
              <h2>Facturas</h2>
              <p>Tu resumen de pagos.</p>
            </div>
            <CreditCard size={20} />
          </div>
          {running ? (
            <div className="invoice-empty">
              <FileText size={25} />
              <strong>Tus facturas y datos de pago</strong>
              <button className="text-link" onClick={() => go("portal")} disabled={busy !== null}>
                Verlas en tu gestión <ArrowUpRight size={15} />
              </button>
            </div>
          ) : (
            <div className="invoice-empty">
              <FileText size={25} />
              <strong>Todo limpio.</strong>
              <span>Tu prueba es gratis. Todavía no hay facturas.</span>
            </div>
          )}
        </article>
      )}
    </>
  );
}

