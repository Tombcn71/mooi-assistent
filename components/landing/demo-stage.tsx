"use client";

import { useState } from "react";
import type { Dict, Locale } from "@/lib/i18n";
import type { DemoData } from "@/lib/demo/types";
import { DemoChat } from "./demo-chat";

/** The demo is always shown in black and white, whatever the colours of the site it was made from. */
const themeVars = {
  "--demo-brand": "#000000",
  "--demo-light": "#000000",
  "--demo-soft": "#ffffff",
  "--demo-on": "#ffffff",
};

export function DemoStage({
  data,
  lang,
  d,
}: {
  data: DemoData;
  lang: Locale;
  d: Dict["demo"];
}) {
  const [logoOk, setLogoOk] = useState(true);
  const { site } = data;
  return (
    <div
      ref={(el) => {
        if (el) for (const [k, v] of Object.entries(themeVars)) el.style.setProperty(k, v);
      }}
      className="fixed inset-0 z-[60] overflow-hidden bg-white text-white"
    >
      {data.screenshot ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.screenshotMobile ?? data.screenshot}
            alt={site.name}
            className="absolute inset-0 size-full object-cover object-top grayscale md:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.screenshot}
            alt=""
            className="absolute inset-0 hidden size-full object-cover object-left-top grayscale md:block"
          />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-ink" />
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
            {site.subhead && <p className="mt-6 max-w-2xl text-lg text-pretty text-white sm:text-xl">{site.subhead}</p>}
          </section>
        </>
      )}

      <DemoChat
        key={site.url}
        name={site.name}
        greeting={data.greeting}
        quickReplies={data.quickReplies}
        knowledge={data.knowledge}
        lang={lang}
        labels={d.chat}
      />
    </div>
  );
}
