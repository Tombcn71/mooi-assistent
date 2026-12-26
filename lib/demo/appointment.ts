// A concrete appointment as the chat hands it to the visitor's calendar. Times travel as UTC so every calendar agrees.

export type Appointment = {
  title: string;
  /** ISO UTC, e.g. 2026-03-12T13:00:00.000Z */
  start: string;
  end: string;
  details: string;
  location?: string;
};

const ZONE = "Europe/Madrid";

function offsetMs(utcMs: number): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: ZONE, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(new Date(utcMs));
  const g = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"), g("second")) - utcMs;
}

/** "2026-03-12T14:00" read as Madrid time, returned as UTC milliseconds; null when it is not a date. */
export function amsterdamToUtc(local: string): number | null {
  const m = local.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/);
  if (!m) return null;
  const guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  if (Number.isNaN(guess)) return null;
  const first = guess - offsetMs(guess);
  return guess - offsetMs(first);
}

/** Today as the model needs it to turn "donderdag om twee uur" into a date. */
export function todayLine(now = new Date()): string {
  const day = new Intl.DateTimeFormat("es-ES", { timeZone: ZONE, weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(now);
  const time = new Intl.DateTimeFormat("es-ES", { timeZone: ZONE, hour: "2-digit", minute: "2-digit" }).format(now);
  return `Today is ${day}, ${time} (Madrid time).`;
}
