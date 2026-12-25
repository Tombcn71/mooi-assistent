import { BellOff, CalendarCheck, Clock, Inbox, MessageCircleQuestion, Moon, type LucideIcon } from "lucide-react";
import type { Dict } from "@/lib/i18n";

const painIcons: LucideIcon[] = [Moon, MessageCircleQuestion, Inbox];
const solutionIcons: LucideIcon[] = [BellOff, CalendarCheck, Clock];

export function Recognize({ g }: { g: Dict["gestoria"] }) {
  return (
    <section className="border-y bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-balance sm:text-4xl">{g.recognize.title}</h2>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {g.recognize.items.map((item, i) => {
            const Icon = painIcons[i];
            return (
              <li key={item.title} className="rounded-2xl border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Solution({ g }: { g: Dict["gestoria"] }) {
  return (
    <section className="px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-linear-to-br from-brand to-ink px-6 py-20 text-white sm:px-12">
        <h2 className="text-center text-3xl font-bold tracking-tight text-balance sm:text-4xl">{g.solution.title}</h2>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {g.solution.items.map((item, i) => {
            const Icon = solutionIcons[i];
            return (
              <li key={item.title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-coral">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-white/75">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
