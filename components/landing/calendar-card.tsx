"use client";

import { CalendarPlus } from "lucide-react";
import type { Appointment } from "@/lib/demo/appointment";

const stamp = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");

function googleUrl(a: Appointment): string {
  const q = new URLSearchParams({ action: "TEMPLATE", text: a.title, dates: `${stamp(a.start)}/${stamp(a.end)}`, details: a.details });
  if (a.location) q.set("location", a.location);
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

const esc = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

function icsFile(a: Appointment): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Klerk IA//ES",
    "BEGIN:VEVENT",
    `UID:${stamp(a.start)}-${Math.random().toString(36).slice(2)}@klerk-ia`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(a.start)}`,
    `DTEND:${stamp(a.end)}`,
    `SUMMARY:${esc(a.title)}`,
    a.details ? `DESCRIPTION:${esc(a.details)}` : "",
    a.location ? `LOCATION:${esc(a.location)}` : "",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Afspraak",
    "TRIGGER:-PT60M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");
}

function downloadIcs(a: Appointment) {
  const url = URL.createObjectURL(new Blob([icsFile(a)], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "cita.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** The appointment as a card: one tap puts it in the visitor's own calendar (an iPhone or Mac gets a calendar file, the rest Google Calendar). */
export function CalendarCard({ appointment }: { appointment: Appointment }) {
  const start = new Date(appointment.start);
  const day = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", weekday: "long", day: "numeric", month: "long" }).format(start);
  const time = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" }).format(start);
  return (
    <div className="max-w-[88%] rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Cita</p>
      <p className="mt-1 text-base font-semibold text-ink first-letter:uppercase">{day}</p>
      <p className="text-sm text-ink">{time} h</p>
      <button
        type="button"
        onClick={() => {
          if (/iPhone|iPad|Macintosh/i.test(navigator.userAgent)) downloadIcs(appointment);
          else window.open(googleUrl(appointment), "_blank", "noopener");
        }}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-(--demo-brand) px-4 py-2.5 text-sm font-semibold text-(--demo-on) transition hover:brightness-110"
      >
        <CalendarPlus className="size-4" /> Añadir a mi agenda
      </button>
      <button type="button" onClick={() => downloadIcs(appointment)} className="mt-2 w-full text-center text-xs text-muted-foreground underline">
        ¿Outlook u otro programa? Descarga el archivo
      </button>
    </div>
  );
}
