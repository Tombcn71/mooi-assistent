import type { Dict, Locale } from "@/lib/i18n";
import { HeroDemoForm } from "./hero-demo-form";

export function Hero({ t, lang }: { t: Dict; lang: Locale }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-36">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          <Highlighted text={t.hero.titleA} mark={t.hero.highlight} /> <span className="text-brand">{t.hero.titleB}</span>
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

/** Puts a hand-drawn yellow marker stroke under `mark` inside `text`. */
function Highlighted({ text, mark }: { text: string; mark: string }) {
  const i = text.indexOf(mark);
  if (i < 0) return <>{text}</>;
  // Punctuation right after the marked words stays on the same line as them.
  const rest = text.slice(i + mark.length);
  const tail = rest.match(/^[^\s]*/)?.[0] ?? "";
  return (
    <>
      {text.slice(0, i)}
      <span className="whitespace-nowrap">
        <span className="relative isolate inline-block">
          <svg
            aria-hidden
            viewBox="0 0 300 24"
            preserveAspectRatio="none"
            className="absolute bottom-[-0.08em] left-[-2%] -z-10 h-[0.42em] w-[104%] text-yellow-300"
          >
            <path
              d="M4 15 C 60 7, 120 5, 180 8 S 270 13, 296 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="14"
              strokeLinecap="round"
              pathLength={1}
              className="animate-draw [stroke-dasharray:1] motion-reduce:animate-none"
            />
          </svg>
          {mark}
        </span>
        {tail}
      </span>
      {rest.slice(tail.length)}
    </>
  );
}
