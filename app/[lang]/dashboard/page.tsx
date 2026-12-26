import type { Metadata } from "next";
import { Suspense } from "react";
import { auth, currentUser } from "@clerk/nextjs/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/components/design/link";
import { RequestCard, Stat, Status, type Step } from "@/components/design/dashboard-views";
import { getAssistantForUser } from "@/lib/assistants";
import { getAccount, hasAccess } from "@/lib/billing/accounts";
import { getConnection } from "@/lib/calendar/store";
import { monthCounts, requestsFor } from "@/lib/requests";

export const metadata: Metadata = {
  title: "Resumen — Klerk IA",
  description: "Lo que Klerk ha hecho por ti.",
  robots: { index: false, follow: false },
};

const daysLeft = (d: Date | null) => (d ? Math.max(0, Math.ceil((d.getTime() - Date.now()) / 86400000)) : 0);

async function Overview() {
  const { userId } = await auth();
  if (!userId) return null;
  const [user, account, assistant, calendar, counts, latest] = await Promise.all([
    currentUser(),
    getAccount(userId),
    getAssistantForUser(userId),
    getConnection(userId),
    monthCounts(userId),
    requestsFor(userId, 5),
  ]);
  const subscribed = hasAccess(account);
  const steps: Step[] = [
    { label: "Klerk todavía no conoce tu web", hint: "Escribe tu web y Klerk la leerá.", done: Boolean(assistant), to: "/dashboard/entrenar" },
    { label: "Todavía faltan tus precios", hint: "Para que Klerk pueda dar un precio.", done: Boolean(assistant?.prices.trim()), to: "/dashboard/entrenar" },
    { label: "Falta tu correo para las solicitudes", hint: "Sin él no sabrás cuándo entra algo.", done: Boolean(assistant?.notifyEmail), to: "/dashboard/asistente" },
    { label: "Tu agenda no está conectada", hint: "Así las citas entran solas en tu agenda.", done: Boolean(calendar), to: "/dashboard/asistente" },
  ];
  const ready = steps.every((s) => s.done);
  const name = user?.firstName;
  return (
    <div className="dash">
      <header className="dash-head">
        <h1>{name ? `Hola de nuevo, ${name}.` : "Hola de nuevo."}</h1>
        <p>{ready ? "Esto es lo que Klerk ha hecho por ti." : "Unos pasos más y Klerk estará listo."}</p>
      </header>

      {!subscribed ? (
        <Link className="dash-banner" to="/dashboard/suscripcion">
          <span>
            <strong>Empieza tu prueba gratis</strong>
            <small>14 días gratis. Cancela cuando quieras.</small>
          </span>
          <ArrowRight size={18} />
        </Link>
      ) : account?.status === "trialing" ? (
        <p className="dash-trial">Periodo de prueba: quedan {daysLeft(account.trialEnd)} días.</p>
      ) : null}

      <Status steps={steps} />

      <section className="dash-stats">
        <Stat label="Solicitudes" value={counts.requests} note="este mes" />
        <Stat label="Citas" value={counts.appointments} note="este mes" />
      </section>

      <section className="dash-card">
        <div className="dash-card-head">
          <h2>Últimas solicitudes</h2>
          {latest.length > 0 && (
            <Link className="dash-link" to="/dashboard/solicitudes">
              Ver todo <ArrowRight size={14} />
            </Link>
          )}
        </div>
        {latest.length === 0 ? (
          <p className="dash-empty">
            Todavía no hay solicitudes. En cuanto un visitante pida una cita o un presupuesto, aparecerá aquí.
          </p>
        ) : (
          <div className="dash-list">
            {latest.map((r) => (
              <RequestCard key={r.id} r={r} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default function DashboardIndexPage() {
  return (
    <Suspense>
      <Overview />
    </Suspense>
  );
}
