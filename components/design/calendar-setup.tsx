"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Check, Loader2 } from "lucide-react";
import { toast } from "./toast";

type Settings = { days: number[]; startHour: number; endHour: number; minutes: number; mode: "direct" | "ask" };
type View = {
  connection: { provider: "google" | "microsoft"; account: string; settings: Settings } | null;
  available: { google: boolean; microsoft: boolean };
};

const DAYS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];
const MINUTES = [15, 30, 45, 60, 90, 120];
const NAME = { google: "Google Calendar", microsoft: "Outlook" } as const;

const outcome = () => new URLSearchParams(window.location.search).get("agenda");

/** Connect the agenda and choose three things: which days and hours, how long, and whether Klerk books straight away. */
export function CalendarSetup() {
  const [view, setView] = useState<View | null>(null);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [busy, setBusy] = useState(false);
  const flag = useSyncExternalStore(() => () => {}, outcome, () => null);

  useEffect(() => {
    let alive = true;
    fetch("/api/calendar")
      .then((r) => (r.ok ? (r.json() as Promise<View>) : null))
      .then((v) => {
        if (!alive || !v) return;
        setView(v);
        setSettings(v.connection?.settings ?? null);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  async function save() {
    if (!settings) return;
    setBusy(true);
    const res = await fetch("/api/calendar", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(settings) });
    setBusy(false);
    toast(res.ok ? "Los ajustes de tu agenda se han guardado." : "No se ha podido guardar. Vuelve a intentarlo.", res.ok ? "ok" : "error");
  }

  async function disconnect() {
    setBusy(true);
    const res = await fetch("/api/calendar", { method: "DELETE" });
    setBusy(false);
    if (res.ok) {
      setView((await res.json()) as View);
      setSettings(null);
      toast("Tu agenda se ha desconectado.");
    }
  }

  const change = (patch: Partial<Settings>) => setSettings((s) => (s ? { ...s, ...patch } : s));

  return (
    <article className="saas-card setup-card">
      <div className="card-heading">
        <div>
          <h2>2. Conecta tu agenda</h2>
          <p>Klerk ve cuándo estás libre y pone las citas directamente en tu agenda.</p>
        </div>
      </div>

      {flag === "conectada" && (
        <p className="setup-note">
          <Check size={14} /> Tu agenda está conectada.
        </p>
      )}
      {flag === "error" && (
        <p className="setup-note" role="alert">
          No se ha podido conectar. Vuelve a intentarlo.
        </p>
      )}

      {!view && <p className="setup-note">Cargando…</p>}

      {view && !view.connection && (
        <div className="setup-form">
          {(["google", "microsoft"] as const).map((p) =>
            view.available[p] ? (
              <a key={p} className="button button-dark" href={`/api/calendar/connect/${p}`}>
                Conectar {NAME[p]}
              </a>
            ) : (
              <button key={p} className="button button-outline" disabled>
                {NAME[p]} llegará pronto
              </button>
            ),
          )}
        </div>
      )}

      {view?.connection && settings && (
        <div className="setup-options">
          <p className="setup-note">
            <Check size={14} /> Conectada: {NAME[view.connection.provider]}
            {view.connection.account ? ` (${view.connection.account})` : ""}
          </p>
          <div>
            <strong>¿Qué días puede Klerk dar citas?</strong>
            <div className="segmented" role="group" aria-label="Días laborables">
              {DAYS.map((label, i) => (
                <button
                  key={label}
                  className={settings.days.includes(i + 1) ? "active" : ""}
                  aria-pressed={settings.days.includes(i + 1)}
                  onClick={() => {
                    const day = i + 1;
                    const days = settings.days.includes(day) ? settings.days.filter((d) => d !== day) : [...settings.days, day];
                    if (days.length > 0) change({ days: days.sort() });
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <strong>¿En qué horario?</strong>
            <div className="setup-form">
              <select className="setup-select" value={settings.startHour} onChange={(e) => change({ startHour: Number(e.target.value) })} aria-label="Desde">
                {Array.from({ length: 23 }, (_, h) => (
                  <option key={h} value={h} disabled={h >= settings.endHour}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
              <select className="setup-select" value={settings.endHour} onChange={(e) => change({ endHour: Number(e.target.value) })} aria-label="Hasta">
                {Array.from({ length: 24 }, (_, i) => i + 1).map((h) => (
                  <option key={h} value={h} disabled={h <= settings.startHour}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <strong>¿Cuánto dura una cita?</strong>
            <select className="setup-select" value={settings.minutes} onChange={(e) => change({ minutes: Number(e.target.value) })} aria-label="Duración">
              {MINUTES.map((m) => (
                <option key={m} value={m}>
                  {m} minutos
                </option>
              ))}
            </select>
          </div>
          <div>
            <strong>¿Qué hace Klerk con una cita?</strong>
            <div className="segmented" role="group" aria-label="Programar">
              <button className={settings.mode === "direct" ? "active" : ""} aria-pressed={settings.mode === "direct"} onClick={() => change({ mode: "direct" })}>
                Reservar directamente
              </button>
              <button className={settings.mode === "ask" ? "active" : ""} aria-pressed={settings.mode === "ask"} onClick={() => change({ mode: "ask" })}>
                Preguntarme primero
              </button>
            </div>
            <small>Con &ldquo;preguntarme primero&rdquo; recibes un aviso y tú pones la cita en tu agenda.</small>
          </div>
          <div className="setup-form">
            <button className="button button-dark" onClick={() => void save()} disabled={busy}>
              {busy ? <Loader2 size={15} className="spin" /> : "Guardar"}
            </button>
            <button className="button button-outline" onClick={() => void disconnect()} disabled={busy}>
              Desconectar agenda
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
