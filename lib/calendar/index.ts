import { amsterdamToUtc } from "@/lib/demo/appointment";
import { accessToken, busyTimes, createEvent, type Busy, type NewEvent } from "./providers";
import { getConnection, type CalendarConnection } from "./store";

export type Slot = { start: string; label: string };

const pad = (n: number) => String(n).padStart(2, "0");
const DAY_FMT = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", weekday: "long", day: "numeric", month: "long" });
const TIME_FMT = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" });
const todayMadrid = (now: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(now); // YYYY-MM-DD

const overlaps = (busy: Busy[], start: number, end: number) => busy.some((b) => b.start < end && b.end > start);

/** Open times in the next two weeks, inside the owner's working days and hours; at most `perDay` per day, `days` days. */
export async function freeSlots(c: CalendarConnection, now = new Date(), days = 3, perDay = 3): Promise<Slot[]> {
  const { settings } = c;
  const horizon = new Date(now.getTime() + 15 * 86400000);
  const busy = await busyTimes(c.provider, await accessToken(c.provider, c.refreshToken), now, horizon);
  const minStart = now.getTime() + 2 * 3600000; // never offer a time that is almost now
  const step = Math.max(30, settings.minutes);
  const [y, m, d] = todayMadrid(now).split("-").map(Number);
  const out: Slot[] = [];
  let daysUsed = 0;
  for (let i = 0; i < 15 && daysUsed < days; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i, 12));
    const iso = day.getUTCDay() === 0 ? 7 : day.getUTCDay();
    if (!settings.days.includes(iso)) continue;
    const date = `${day.getUTCFullYear()}-${pad(day.getUTCMonth() + 1)}-${pad(day.getUTCDate())}`;
    const picked: Slot[] = [];
    for (let min = settings.startHour * 60; min + settings.minutes <= settings.endHour * 60 && picked.length < perDay; min += step) {
      const local = `${date}T${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
      const start = amsterdamToUtc(local);
      if (start === null || start < minStart) continue;
      if (overlaps(busy, start, start + settings.minutes * 60000)) continue;
      const when = new Date(start);
      picked.push({ start: local, label: `${DAY_FMT.format(when)} om ${TIME_FMT.format(when)}` });
    }
    if (picked.length > 0) {
      out.push(...picked);
      daysUsed++;
    }
  }
  return out;
}

/** Puts the appointment in the owner's calendar if the time is still free. */
export async function book(userId: string, event: NewEvent): Promise<"booked" | "taken" | "none"> {
  const c = await getConnection(userId);
  if (!c || c.settings.mode !== "direct") return "none";
  const token = await accessToken(c.provider, c.refreshToken);
  const start = Date.parse(event.start);
  const end = Date.parse(event.end);
  if ((await busyTimes(c.provider, token, new Date(start - 1), new Date(end + 1))).some((b) => b.start < end && b.end > start)) return "taken";
  await createEvent(c.provider, token, event);
  return "booked";
}
