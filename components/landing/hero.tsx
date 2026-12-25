import type { Dict, Locale } from "@/lib/i18n";
import { HeroDemoForm } from "./hero-demo-form";

export function Hero({ t, lang }: { t: Dict; lang: Locale }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-36">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          {t.hero.titleA} <span className="text-brand">{t.hero.titleB}</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">{t.hero.body}</p>
        <div className="mt-12 flex w-full flex-col items-center">
          <HeroDemoForm
            lang={lang}
            label={t.hero.tryPlaceholder}
            placeholder={t.hero.tryPlaceholder}
            button={t.hero.tryButton}
          />
        </div>
      </div>
    </section>
  );
}
