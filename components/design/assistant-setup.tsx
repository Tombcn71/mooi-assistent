"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, FileText, Globe2, Loader2, Sparkles, Trash2, Upload } from "lucide-react";
import { Link } from "./link";
import { CalendarSetup } from "./calendar-setup";
import { toast } from "./toast";
import { SITE_URL } from "@/lib/site";

export type AssistantView = {
  key: string;
  siteUrl: string;
  name: string;
  assistantName: string;
  position: "left" | "right";
  prices: string;
  notifyEmail: string;
};

type Patch = { position?: "left" | "right"; assistantName?: string; prices?: string; notifyEmail?: string };

/** Customers always load the widget from the live site, wherever the dashboard is opened. */
const SITE = SITE_URL;

async function patchAssistant(body: Patch): Promise<AssistantView | null> {
  const res = await fetch("/api/assistant", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const json = (await res.json().catch(() => null)) as { assistant?: AssistantView | null } | null;
  return res.ok && json?.assistant ? json.assistant : null;
}

const ERRORS: Record<string, string> = {
  size: "Este archivo es demasiado grande (máximo 5 MB).",
  type: "No puedo leer este tipo de archivo.",
  empty: "Este archivo no tiene texto que pueda leer (¿es un escaneo?).",
  full: "Has llegado al número máximo de documentos.",
  read: "No he podido leer este archivo.",
  rate: "Un momento. Vuelve a intentarlo enseguida.",
};

type DocFile = { id: string; name: string; chars: number };

/** Entrena a Klerk: the website, the prices, the documents. */
export function TrainSetup({ initial }: { initial: AssistantView | null }) {
  const [assistant, setAssistant] = useState<AssistantView | null>(initial);
  const [url, setUrl] = useState(initial?.siteUrl ?? "");
  const [reading, setReading] = useState<"idle" | "reading" | "failed">("idle");
  const [prices, setPrices] = useState(initial?.prices ?? "");
  const [pricesState, setPricesState] = useState<"idle" | "reading" | "saved" | "error">("idle");
  const [pricesNote, setPricesNote] = useState("");
  const [docs, setDocs] = useState<DocFile[]>([]);
  const [docBusy, setDocBusy] = useState(false);
  const priceInput = useRef<HTMLInputElement>(null);
  const docInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!initial) return;
    let alive = true;
    fetch("/api/assistant/documents")
      .then((r) => (r.ok ? (r.json() as Promise<{ files: DocFile[] }>) : null))
      .then((j) => alive && j && setDocs(j.files))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [initial]);

  async function read(e?: React.FormEvent) {
    e?.preventDefault();
    if (!url.trim() || reading === "reading") return;
    setReading("reading");
    try {
      const res = await fetch("/api/assistant", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url }) });
      const json = (await res.json().catch(() => null)) as { assistant?: AssistantView } | null;
      if (res.ok && json?.assistant) {
        setAssistant(json.assistant);
        setReading("idle");
        toast(`Klerk ya conoce ${json.assistant.name}.`);
        return;
      }
    } catch {
      // falls through
    }
    setReading("failed");
    toast("No he podido leer esa web. Revisa la dirección y vuelve a intentarlo.", "error");
  }

  async function uploadPrices(file: File) {
    setPricesState("reading");
    setPricesNote("");
    const form = new FormData();
    form.set("file", file);
    const res = await fetch("/api/assistant/prices", { method: "POST", body: form }).catch(() => null);
    const json = (await res?.json().catch(() => null)) as { lines?: string[]; error?: string } | null;
    if (!res?.ok || !json?.lines) {
      setPricesState("error");
      toast(ERRORS[json?.error ?? "read"] ?? ERRORS.read, "error");
      return;
    }
    if (json.lines.length === 0) {
      setPricesState("error");
      toast("No he encontrado precios en este archivo. Revísalo o escríbelos aquí abajo.", "error");
      return;
    }
    setPrices((p) => [p.trim(), ...json.lines!].filter(Boolean).join("\n"));
    setPricesState("idle");
    setPricesNote(`${json.lines.length} precios encontrados. Revísalos aquí abajo y pulsa Guardar.`);
    toast(`${json.lines.length} precios encontrados. Revísalos y pulsa Guardar.`);
  }

  async function savePrices() {
    const a = await patchAssistant({ prices });
    if (a) {
      setAssistant(a);
      setPricesState("saved");
      setPricesNote("");
      toast("Tus precios se han guardado.");
    } else {
      setPricesState("error");
      toast("No se ha podido guardar. Vuelve a intentarlo.", "error");
    }
  }

  async function uploadDocs(files: FileList) {
    setDocBusy(true);
    for (const file of Array.from(files)) {
      const form = new FormData();
      form.set("file", file);
      const res = await fetch("/api/assistant/documents", { method: "POST", body: form }).catch(() => null);
      const json = (await res?.json().catch(() => null)) as { files?: DocFile[]; error?: string } | null;
      if (res?.ok && json?.files) {
        setDocs(json.files);
        toast(`${file.name} añadido. Klerk ya lo conoce.`);
      } else {
        toast(`${file.name}: ${ERRORS[json?.error ?? "read"] ?? ERRORS.read}`, "error");
        break;
      }
    }
    setDocBusy(false);
  }

  async function removeDoc(id: string) {
    const res = await fetch(`/api/assistant/documents?id=${id}`, { method: "DELETE" });
    const json = (await res.json().catch(() => null)) as { files?: DocFile[] } | null;
    if (res.ok && json?.files) {
      setDocs(json.files);
      toast("Documento eliminado.");
    }
  }

  return (
    <div className="setup-stack">
      <article className="saas-card setup-card">
        <div className="card-heading">
          <div>
            <h2>1. Tu web</h2>
            <p>Klerk lee tu web y después sabe todo lo que preguntan tus visitantes.</p>
          </div>
          <Globe2 size={20} />
        </div>
        <form className="setup-form" onSubmit={read}>
          <input
            type="text"
            inputMode="url"
            placeholder="www.tuempresa.es"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-label="Dirección web"
            disabled={reading === "reading"}
          />
          <button className="button button-dark" type="submit" disabled={reading === "reading" || !url.trim()}>
            {reading === "reading" ? (
              <>
                <Loader2 size={16} className="spin" /> Klerk está leyendo tu web…
              </>
            ) : assistant ? (
              "Volver a leer"
            ) : (
              <>
                <Sparkles size={16} /> Entrena a Klerk
              </>
            )}
          </button>
        </form>
        {reading === "reading" && <p className="setup-note">Tarda más o menos un minuto. Puedes dejar esta ventana abierta.</p>}
        {assistant && reading !== "reading" && (
          <p className="setup-note">
            <Check size={14} /> Klerk ya conoce {assistant.name}.
          </p>
        )}
      </article>

      {assistant && (
        <>
          <article className="saas-card setup-card">
            <div className="card-heading">
              <div>
                <h2>2. Tus precios</h2>
                <p>Sube tu lista de precios o escríbelos. Klerk se los da a tus visitantes y calcula un presupuesto con ellos.</p>
              </div>
            </div>
            <div className="setup-form">
              <input
                ref={priceInput}
                type="file"
                accept=".pdf,.xlsx,.csv,.txt"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (f) void uploadPrices(f);
                }}
              />
              <button className="button button-outline" onClick={() => priceInput.current?.click()} disabled={pricesState === "reading"}>
                {pricesState === "reading" ? (
                  <>
                    <Loader2 size={15} className="spin" /> Klerk está leyendo tu archivo…
                  </>
                ) : (
                  <>
                    <Upload size={15} /> Subir lista de precios
                  </>
                )}
              </button>
              <small className="setup-hint">PDF, Excel o CSV</small>
            </div>
            <textarea
              className="setup-textarea"
              rows={7}
              value={prices}
              maxLength={6000}
              placeholder={"Cuentas anuales autónomo: 450 €\nDeclaración trimestral de IVA: 85 €\nAsesoría por hora: 95 €"}
              onChange={(e) => {
                setPrices(e.target.value);
                setPricesState("idle");
              }}
              aria-label="Tus precios"
            />
            <small className="setup-hint">Un servicio por línea: el nombre, dos puntos y el precio.</small>
            <div className="setup-form">
              <button className="button button-dark" onClick={() => void savePrices()} disabled={pricesState === "reading"}>
                Guardar
              </button>
            </div>
            {pricesNote && <p className="setup-note">{pricesNote}</p>}
          </article>

          <article className="saas-card setup-card">
            <div className="card-heading">
              <div>
                <h2>3. Tus documentos</h2>
                <p>Un folleto, tus condiciones, tu forma de trabajar. Klerk los lee y los usa en sus respuestas.</p>
              </div>
              <FileText size={20} />
            </div>
            {docs.length > 0 && (
              <ul className="doc-list">
                {docs.map((d) => (
                  <li key={d.id}>
                    <FileText size={16} />
                    <span>{d.name}</span>
                    <button aria-label={`Eliminar ${d.name}`} onClick={() => void removeDoc(d.id)}>
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="setup-form">
              <input
                ref={docInput}
                type="file"
                accept=".pdf,.txt"
                multiple
                hidden
                onChange={(e) => {
                  const f = e.target.files;
                  if (f && f.length > 0) void uploadDocs(f);
                  e.target.value = "";
                }}
              />
              <button className="button button-outline" onClick={() => docInput.current?.click()} disabled={docBusy}>
                {docBusy ? (
                  <>
                    <Loader2 size={15} className="spin" /> Klerk está leyendo…
                  </>
                ) : (
                  <>
                    <Upload size={15} /> Subir documento
                  </>
                )}
              </button>
              <small className="setup-hint">PDF o archivo de texto, máximo 5 MB</small>
            </div>
          </article>
        </>
      )}
    </div>
  );
}

/** Agenda & website: where requests go, the agenda, the line for the website. */
export function ConnectSetup({ initial }: { initial: AssistantView | null }) {
  const [assistant, setAssistant] = useState<AssistantView | null>(initial);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState(initial?.assistantName ?? "");
  const [email, setEmail] = useState(initial?.notifyEmail ?? "");

  if (!assistant) {
    return (
      <article className="saas-card setup-card">
        <div className="card-heading">
          <div>
            <h2>Primero, entrena a Klerk</h2>
            <p>Klerk tiene que conocer tu web antes de poder conectarlo.</p>
          </div>
        </div>
        <div className="setup-form">
          <Link className="button button-dark" to="/dashboard/entrenar">
            <Sparkles size={16} /> Entrena a Klerk
          </Link>
        </div>
      </article>
    );
  }

  const snippet = `<script src="${SITE}/widget.js" data-key="${assistant.key}" async></script>`;

  return (
    <div className="setup-stack">
      <article className="saas-card setup-card">
        <div className="card-heading">
          <div>
            <h2>1. ¿Adónde enviamos las solicitudes?</h2>
            <p>Recibirás cada solicitud y cita por correo. Si un correo llega a spam, márcalo como seguro.</p>
          </div>
        </div>
        <div className="setup-form">
          <input
            type="email"
            value={email}
            placeholder="info@tuempresa.es"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            aria-label="Correo para solicitudes"
          />
          <button
            className="button button-dark"
            onClick={async () => {
              const a = await patchAssistant({ notifyEmail: email });
              if (a) setAssistant(a);
              toast(a ? "Tu correo se ha guardado." : "Este correo no es válido. Revísalo y vuelve a intentarlo.", a ? "ok" : "error");
            }}
          >
            Guardar
          </button>
        </div>
      </article>

      <CalendarSetup />

      <article className="saas-card setup-card">
        <div className="card-heading">
          <div>
            <h2>3. Pon a Klerk en tu web</h2>
            <p>Pega esta línea en tu web, justo antes del cierre del body. Klerk aparecerá flotando sobre tu página.</p>
          </div>
        </div>
        <div className="install-code">
          <code>{snippet}</code>
          <button
            className="button button-outline"
            onClick={() => {
              void navigator.clipboard.writeText(snippet);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            {copied ? (
              <>
                <Check size={15} /> Copiado
              </>
            ) : (
              <>
                <Copy size={15} /> Copiar
              </>
            )}
          </button>
        </div>

        <div className="setup-options">
          <div>
            <strong>¿Dónde va el botón en el ordenador?</strong>
            <div className="segmented" role="group" aria-label="Posición del botón">
              {(["left", "right"] as const).map((side) => (
                <button
                  key={side}
                  className={assistant.position === side ? "active" : ""}
                  onClick={async () => {
                    const a = await patchAssistant({ position: side });
                    if (a) setAssistant(a);
                    toast(a ? "La posición del botón se ha guardado." : "No se ha podido guardar.", a ? "ok" : "error");
                  }}
                  aria-pressed={assistant.position === side}
                >
                  {side === "left" ? "Abajo a la izquierda" : "Abajo a la derecha"}
                </button>
              ))}
            </div>
            <small>En el móvil, el botón siempre va en el centro.</small>
          </div>
          <div>
            <strong>Nombre en el botón</strong>
            <div className="setup-form">
              <input
                type="text"
                value={name}
                placeholder="Klerk"
                maxLength={40}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                aria-label="Nombre del asistente"
              />
              <button
                className="button button-outline"
                onClick={async () => {
                  const a = await patchAssistant({ assistantName: name });
                  if (a) setAssistant(a);
                  toast(a ? "El nombre del botón se ha guardado." : "No se ha podido guardar.", a ? "ok" : "error");
                }}
              >
                Guardar
              </button>
            </div>
            <small>El botón dice: &ldquo;Pregunta a {name.trim() || "Klerk"}&rdquo;.</small>
          </div>
        </div>
      </article>
    </div>
  );
}
