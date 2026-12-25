import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Dict } from "@/lib/i18n";
import { SectionHeading } from "./section-heading";

export function Faq({ t, content }: { t: Dict; content?: Dict["faq"] }) {
  const faq = content ?? t.faq;
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-16 px-4 pb-24 sm:px-6">
      <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
      <Accordion className="mt-12">
        {faq.items.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger className="text-base">{f.q}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
