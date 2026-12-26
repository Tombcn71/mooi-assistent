"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Globe } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { HomeCopy } from "@/lib/i18n/home";
import { localePath } from "@/lib/i18n/path";

export function HeroUrlForm({ copy, lang }: { copy: HomeCopy["hero"]; lang: Locale }) {
  const router = useRouter();
  const [url, setUrl] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = url.trim();
    if (!value) return;
    router.push(localePath(lang, `/demo?url=${encodeURIComponent(value)}`));
  }

  return (
    <form className="website-url-form" id="website-demo" onSubmit={submit}>
      <Globe size={18} />
      <input
        aria-label={copy.urlLabel}
        placeholder={copy.urlPlaceholder}
        value={url}
        inputMode="url"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        required
        onChange={(e) => setUrl(e.target.value)}
      />
      <button className="button button-dark" type="submit">
        {copy.urlButton} <ArrowUpRight size={16} />
      </button>
    </form>
  );
}
