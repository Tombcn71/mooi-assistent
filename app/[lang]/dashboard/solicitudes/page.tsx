import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { RequestCard } from "@/components/design/dashboard-views";
import { requestsFor } from "@/lib/requests";

export const metadata: Metadata = {
  title: "Solicitudes — Klerk IA",
  description: "Todas las citas y solicitudes que Klerk ha recogido para ti.",
  robots: { index: false, follow: false },
};

async function Requests() {
  const { userId } = await auth();
  const list = userId ? await requestsFor(userId) : [];
  return (
    <div className="dash">
      <header className="dash-head">
        <h1>Solicitudes</h1>
        <p>Todas las citas y solicitudes que Klerk ha recogido para ti.</p>
      </header>
      {list.length === 0 ? (
        <section className="dash-card">
          <p className="dash-empty">Todavía no hay solicitudes. En cuanto un visitante pida una cita o un presupuesto, aparecerá aquí.</p>
        </section>
      ) : (
        <div className="dash-list">
          {list.map((r) => (
            <RequestCard key={r.id} r={r} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardSolicitudesPage() {
  return (
    <Suspense>
      <Requests />
    </Suspense>
  );
}
