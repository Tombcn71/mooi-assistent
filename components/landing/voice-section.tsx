import { Hand, Smartphone, Timer } from "lucide-react";
import type { Dict } from "@/lib/i18n";

const icons = [Hand, Timer, Smartphone];

export function VoiceSection({ t }: { t: Dict }) {
  const v = t.voice;
  return (
    <section id="voice" className="scroll-mt-16 bg-ink py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-coral uppercase">{v.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{v.title}</h2>
          <p className="mt-4 text-lg text-white/70">{v.body}</p>
        </div>
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {v.points.map((p, i) => {
            const Icon = icons[i];
            return (
              <li key={p.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="flex size-10 items-center justify-center rounded-lg bg-white/10 text-coral">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold">{p.title}</h3>
                <p className="mt-2 text-white/70">{p.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
