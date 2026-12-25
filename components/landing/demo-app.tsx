"use client";

import { useEffect, useState } from "react";
import { Globe, Loader2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Dict, Locale } from "@/lib/i18n";
import type { DemoResponse } from "@/lib/demo/types";
import { DemoStage } from "./demo-stage";

type ErrorKey = keyof Dict["demo"]["errors"];

export function DemoApp({ t, lang }: { t: Dict; lang: Locale }) {
  const d = t.demo;
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [data, setData] = useState<DemoResponse | null>(null);

  useEffect(() => {
    if (!loading) return;
    const id = setInterval(() => setStep((s) => Math.min(s + 1, d.steps.length - 1)), 3500);
    return () => clearInterval(id);
  }, [loading, d.steps.length]);

  function create(e: React.FormEvent) {
    e.preventDefault();
    void start(url);
  }


  async function start(value: string) {
    if (!value.trim() || loading) return;
    setUrl(value);
    setError(null);
    setStep(0);
    setLoading(true);
    let leaving = false;
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: value, lang }),
      });
      const json = (await res.json()) as DemoResponse & { error?: ErrorKey };
      if (!res.ok) {
        setError(json.error && json.error in d.errors ? json.error : "server");
      } else {
        if (json.shareUrl) {
          // Straight to the demo: the short link is simply the address in the browser bar.
          leaving = true;
          window.location.replace(json.shareUrl);
          return;
        }
        setData(json);
      }
    } catch {
      setError("server");
    } finally {
      if (!leaving) setLoading(false);
    }
  }

  useEffect(() => {
    const fromHero = new URLSearchParams(window.location.search).get("url");
    if (!fromHero) return;
    const id = setTimeout(() => void start(fromHero), 0);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fallback when the demo could not be stored (no short link): show it right here.
  if (data) return <DemoStage data={data} lang={lang} d={d} />;

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(50%_60%_at_50%_20%,var(--color-blush),transparent)]"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-32">
        <Badge variant="secondary" className="mb-8 gap-1.5 rounded-full bg-brand-soft px-3 py-3 text-sm text-ink">
          <span className="size-1.5 rounded-full bg-brand" />
          {d.badge}
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">{d.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">{d.subtitle}</p>

        <form
          onSubmit={create}
          className="mt-10 flex w-full max-w-2xl flex-col gap-2 rounded-3xl border-2 border-brand/30 bg-background p-3 shadow-lg shadow-brand/10 ring-4 ring-brand-soft/60 transition focus-within:border-brand focus-within:ring-brand-soft sm:flex-row sm:items-center sm:rounded-full sm:p-2 sm:pl-5"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2 px-2 sm:px-0">
            <Globe className="size-5 shrink-0 text-brand" />
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t.hero.tryPlaceholder}
              inputMode="url"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              readOnly={loading}
              aria-label={t.hero.tryPlaceholder}
              className="h-12 min-w-0 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground sm:text-base"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="relative flex h-12 w-full shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-brand to-brand-glow px-6 text-base font-semibold whitespace-nowrap text-white shadow-md transition hover:brightness-105 sm:w-auto sm:min-w-[13.5rem]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-linear-to-r from-transparent via-white/45 to-transparent motion-reduce:hidden"
            />
            {loading ? <Loader2 className="relative size-5 animate-spin" /> : <Sparkles className="relative size-4" />}
            <span className="relative">{t.hero.tryButton}</span>
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-5 text-sm text-destructive">
            {d.errors[error]}
          </p>
        )}
        <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
          {loading ? d.steps[step] : d.hint}
        </p>
      </div>
    </section>
  );
}
