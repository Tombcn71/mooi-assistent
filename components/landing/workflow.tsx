import { CalendarCheck, Check } from "lucide-react";
import type { Dict } from "@/lib/i18n";

export function Workflow({ t }: { t: Dict }) {
  const w = t.workflow;
  return (
    <section id="workflow" className="scroll-mt-16 border-y bg-muted/30 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">{w.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{w.title}</h2>
          <ul className="mt-8 space-y-3">
            {w.tasks.map((task) => (
              <li key={task} className="flex items-center gap-3">
                <span className="flex size-6 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Check className="size-3.5" />
                </span>
                {task}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-xl shadow-brand/5">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <CalendarCheck className="size-5" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{w.cardLabel}</p>
              <p className="font-semibold">{w.cardTitle}</p>
            </div>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{w.when}</span> {w.whenText}
          </p>
          <ol className="mt-4 space-y-3">
            {w.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-xl border px-4 py-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium">{s.title}</p>
                  <p className="text-sm text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted-foreground">{w.footer}</p>
        </div>
      </div>
    </section>
  );
}
