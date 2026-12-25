import type { Dict } from "@/lib/i18n";

export function HowItWorks({ t }: { t: Dict }) {
  return (
    <section id="how" className="scroll-mt-16 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-ink px-6 py-20 text-white sm:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide uppercase">{t.how.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.how.title}</h2>
        </div>
        <ol className="mt-16 grid gap-8 md:grid-cols-3">
          {t.how.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-white p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-white font-bold text-ink">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
