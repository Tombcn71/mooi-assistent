import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Dict } from "@/lib/i18n";
import { ChatDemo } from "./chat-demo";

export function SectorHero({ g }: { g: Dict["gestoria"] }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        <div>
          <Badge variant="secondary" className="mb-6 gap-1.5 rounded-full border border-ink bg-white px-3 py-3 text-sm text-ink">
            <span className="size-1.5 rounded-full bg-brand" />
            {g.badge}
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {g.titleA} <span className="text-brand">{g.titleB}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">{g.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button nativeButton={false} size="lg" className="h-12 rounded-full px-7 text-base" render={<a href="#" />}>
              {g.primary} <ArrowRight className="size-4" />
            </Button>
            <Button nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-2 border-brand-glow bg-background px-7 text-base text-brand hover:bg-ink hover:text-white"
              render={<a href="#demo" />}
            >
              {g.secondary}
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {g.bullets.map((b) => (
              <li key={b} className="flex items-center gap-1.5">
                <Check className="size-4 text-brand" /> {b}
              </li>
            ))}
          </ul>
        </div>
        <div id="demo" className="relative scroll-mt-24">
          <ChatDemo chat={g.chat} />
        </div>
      </div>
    </section>
  );
}
