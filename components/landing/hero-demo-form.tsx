"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Globe, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export function HeroDemoForm({
  lang,
  label,
  placeholder,
  button,
}: {
  lang: Locale;
  label: string;
  placeholder: string;
  button: string;
}) {
  const router = useRouter();
  const [url, setUrl] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = url.trim();
    if (!value) return;
    router.push(`/${lang}/demo?url=${encodeURIComponent(value)}`);
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center">
      <form
        onSubmit={submit}
        className="flex w-full flex-col gap-2 rounded-3xl border-2 border-brand/30 bg-background p-3 shadow-lg shadow-brand/10 ring-4 ring-brand-soft/60 transition focus-within:border-brand focus-within:ring-brand-soft sm:flex-row sm:items-center sm:rounded-full sm:p-2 sm:pl-5"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 px-2 sm:px-0">
          <Globe className="size-5 shrink-0 text-brand" />
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={placeholder}
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-label={label}
            className="h-12 min-w-0 flex-1 bg-transparent px-1 text-sm outline-none sm:text-base placeholder:text-muted-foreground"
          />
        </div>
        <button
          type="submit"
          className="group relative flex h-12 w-full shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-brand to-brand-glow px-6 text-base font-semibold whitespace-nowrap text-white shadow-md transition hover:brightness-105 sm:w-auto"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-linear-to-r from-transparent via-white/45 to-transparent motion-reduce:hidden"
          />
          <Sparkles className="relative size-4" />
          <span className="relative">{button}</span>
        </button>
      </form>

    </div>
  );
}
