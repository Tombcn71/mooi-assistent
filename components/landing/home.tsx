import { getDictionary, type Locale } from "@/lib/i18n";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Workflow } from "./workflow";
import { VoiceSection } from "./voice-section";
import { HowItWorks } from "./how-it-works";
import { DashboardPreview } from "./dashboard-preview";
import { Faq } from "./faq";
import { ChatWidget } from "./chat-widget";
import { Cta, Footer } from "./cta-footer";

export function Home({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <>
      <Navbar t={t} lang={lang} />
      <main className="flex-1">
        <Hero t={t} lang={lang} />
        <Workflow t={t} />
        <VoiceSection t={t} />
        <DashboardPreview t={t} />
        <HowItWorks t={t} />
        <Faq t={t} />
        <Cta t={t} />
      </main>
      <Footer t={t} lang={lang} />
      <ChatWidget t={t} lang={lang} />
    </>
  );
}
