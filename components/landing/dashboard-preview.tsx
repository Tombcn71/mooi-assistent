"use client";

import { useState } from "react";
import {
  ArrowUp,
  BarChart3,
  CircleHelp,
  Globe,
  Inbox,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Dict } from "@/lib/i18n";
import { SectionHeading } from "./section-heading";

const periodData = [
  { conversations: 18, goals: 5, convDelta: 9, goalDelta: 4, line: "0,40 20,34 40,38 60,26 80,30 100,18" },
  { conversations: 128, goals: 34, convDelta: 18, goalDelta: 12, line: "0,42 20,38 40,40 60,28 80,32 100,14" },
  { conversations: 512, goals: 141, convDelta: 22, goalDelta: 15, line: "0,44 20,36 40,32 60,26 80,20 100,8" },
];

const navIcons = [Inbox, LayoutDashboard, Sparkles, BarChart3, CircleHelp];

export function DashboardPreview({ t }: { t: Dict }) {
  const d = t.dashboard;
  const [period, setPeriod] = useState(1);
  const p = periodData[period];

  return (
    <section id="dashboard" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow={d.eyebrow}
        title={d.title}
        description={d.description}
      />

      <div className="mt-14 overflow-hidden rounded-3xl border bg-muted/30 shadow-2xl shadow-brand/5">
        <div className="grid md:grid-cols-[14rem_1fr]">
          <aside className="hidden border-r bg-background/60 p-5 md:block">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-muted font-bold">Y</span>
              <div>
                <p className="text-sm font-semibold">Your brand</p>
                <p className="text-xs text-muted-foreground">yourcompany.com</p>
              </div>
            </div>
            <nav className="mt-8 space-y-1">
              {d.nav.map((label, i) => {
                const Icon = navIcons[i];
                const active = i === 1;
                return (
                <div
                  key={label}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground",
                    active && "bg-card font-medium text-foreground shadow-xs",
                  )}
                >
                  <Icon className="size-4" /> {label}
                </div>
                );
              })}
            </nav>
          </aside>

          <div className="space-y-5 p-5 sm:p-8">
            <div className="flex flex-col gap-4 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-soft text-2xl font-bold text-brand">
                  M
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{d.greeting}</p>
                  <p className="text-xl font-bold sm:text-2xl">{d.ready}</p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-medium text-emerald-600 dark:text-emerald-400">
                      <span className="size-1.5 rounded-full bg-emerald-500" /> {d.live}
                    </span>
                    {d.channelActive}
                  </p>
                </div>
              </div>
              <div role="tablist" className="flex w-fit rounded-full bg-muted p-1 text-xs font-medium uppercase">
                {d.periods.map((label, k) => (
                  <button
                    key={label}
                    role="tab"
                    aria-selected={k === period}
                    onClick={() => setPeriod(k)}
                    className={cn(
                      "rounded-full px-3 py-1.5 transition-colors",
                      k === period ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div className="rounded-2xl border bg-card p-5">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{d.conversations}</p>
                <p className="mt-3 text-4xl font-bold">{p.conversations}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowUp className="size-3 text-emerald-600" />
                  <span className="font-semibold text-emerald-600">{p.convDelta}%</span> {d.vsPrevious}
                </p>
                <svg viewBox="0 0 100 50" className="mt-3 h-10 w-full" preserveAspectRatio="none" aria-hidden>
                  <polyline points={p.line} className="fill-none stroke-brand/60 stroke-2" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="rounded-2xl border bg-card p-5">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{d.goals}</p>
                <p className="mt-3 text-4xl font-bold">{p.goals}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowUp className="size-3 text-emerald-600" />
                  <span className="font-semibold text-emerald-600">{p.goalDelta}%</span> {d.vsPrevious}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">{d.goalsHint}</p>
              </div>
              <div className="rounded-2xl border bg-card p-5">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{d.liveNow}</p>
                <p className="mt-3 text-4xl font-bold">3</p>
                <p className="mt-1 text-xs text-muted-foreground">{d.activeConversations}</p>
              </div>
            </div>

            <div className="rounded-2xl border bg-card">
              <div className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{d.channel}</p>
                  <p className="text-lg font-semibold">{d.channelStatus}</p>
                </div>
                <span className="rounded-lg border px-3 py-1.5 text-xs text-muted-foreground">{d.manage}</span>
              </div>
              <div className="flex items-center gap-4 border-t px-5 py-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-muted">
                  <Globe className="size-5" />
                </span>
                <div className="flex-1">
                  <p className="font-medium">{d.website}</p>
                  <p className="text-sm text-muted-foreground">{d.handling}</p>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold text-emerald-600 sm:flex dark:text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-500" /> {d.active}
                </span>
                <div className="text-right">
                  <p className="text-xl font-bold">{p.conversations}</p>
                  <p className="text-xs text-muted-foreground">{d.conversationsLower}</p>
                </div>
              </div>
              <ul className="divide-y border-t">
                {d.recent.map((r) => (
                  <li key={r.text} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
                    <span className="text-muted-foreground">&ldquo;{r.text}&rdquo;</span>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {r.result}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
