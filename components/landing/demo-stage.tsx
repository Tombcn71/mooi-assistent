"use client";

import { useState } from "react";
import type { Dict, Locale } from "@/lib/i18n";
import type { DemoData } from "@/lib/demo/types";
import { DemoChat } from "./demo-chat";

const DEFAULT_BRAND = "#2d7a68";

function mix(hex: string, ratio: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * ratio));
  return `#${ch.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** Colours of the prospect's brand, applied as CSS variables (set at runtime, so no inline style in the markup). */
export function themeVars(brand: string | null) {
  const hex = brand && /^#[0-9a-f]{6}$/i.test(brand) ? brand : DEFAULT_BRAND;
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  return {
    "--demo-brand": hex,
    "--demo-light": mix(hex, 0.28),
    "--demo-soft": mix(hex, 0.88),
    "--demo-on": lum > 0.62 ? "#111827" : "#ffffff",
  };
}

// A question about costs never leads: information about the business comes first.
const isAboutCost = (q: string) => /tarie|prijs|prijz|kost|precio|tarifa|price|pricing|cost|fees|rates|honorar/i.test(q);

export function DemoStage({
  data,
  lang,
  d,
}: {
  data: DemoData;
  lang: Locale;
  d: Dict["demo"];
}) {
  const [heroOk, setHeroOk] = useState(true);
  const [logoOk, setLogoOk] = useState(true);
  const { site } = data;
  const showHero = Boolean(site.heroImage) && heroOk;
  return (
    <div
      ref={(el) => {
        if (el) for (const [k, v] of Object.entries(themeVars(data.brand))) el.style.setProperty(k, v);
      }}
      className="fixed inset-0 z-[60] overflow-hidden bg-white text-white"
    >
      {data.screenshot ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.screenshotMobile ?? data.screenshot}
            alt={site.name}
            className="absolute inset-0 size-full object-cover object-top md:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.screenshot}
            alt=""
            className="absolute inset-0 hidden size-full object-cover object-left-top md:block"
          />
        </>
      ) : (
        <>
          {showHero ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={site.heroImage}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setHeroOk(false)}
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-linear-to-br from-(--demo-brand) to-ink" />
          )}
          <div className="absolute inset-0 bg-black/55" />
          <header className="relative flex items-center gap-3 px-5 py-4 sm:px-10">
            {site.logo && logoOk && (
              <span className="flex h-11 items-center rounded-lg bg-white px-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={site.logo}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setLogoOk(false)}
                  className="max-h-8 w-auto"
                />
              </span>
            )}
            <span className="text-lg font-semibold">{site.name}</span>
          </header>
          <section className="relative mx-auto max-w-4xl px-5 pt-16 sm:px-10 md:pt-28">
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">{site.headline}</h1>
            {site.subhead && <p className="mt-6 max-w-2xl text-lg text-pretty text-white/85 sm:text-xl">{site.subhead}</p>}
          </section>
        </>
      )}

      <DemoChat
        key={site.url}
        name={site.name}
        assistantName={data.assistantName}
        greeting={data.greeting}
        quickReplies={[...data.quickReplies].sort((a, b) => Number(isAboutCost(a)) - Number(isAboutCost(b)))}
        knowledge={data.knowledge}
        lang={lang}
        labels={d.chat}
      />
    </div>
  );
}
