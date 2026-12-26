import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Calculator,
  CalendarDays,
  Check,
  CircleHelp,
  FileText,
  Globe,
  GraduationCap,
  Wrench,
  MessageSquare,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { PlatformMarquee } from "./platform-marquee";
import { homeCopy, sectorHref } from "@/lib/i18n/home";
import { ChatWidget } from "@/components/landing/chat-widget";
import { getDictionary } from "@/lib/i18n";
import { HeroUrlForm } from "./hero-url-form";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { localePath } from "@/lib/i18n/path";

const sectorIcons = [Calculator, Briefcase, GraduationCap, Wrench];
const stepIcons = [Globe, Sparkles, MessageSquare];
const featureIcons = [MessageSquare, CalendarDays, FileText];

export function HomePage({ lang }: { lang: Locale }) {
  const c = homeCopy[lang];
  const t = getDictionary(lang);

  return (
    <>
      <div className="site-shell">
        <SiteHeader copy={c} lang={lang} />
        <main>
          <section className="hero hero-centered">
            <div className="container">
              <div className="eyebrow hero-eyebrow">
                <span className="status-dot" /> {c.hero.eyebrow}
              </div>
              <h1>
                {c.hero.titleA}
                <br />
                {c.hero.titleB} <span><em>{c.hero.titleC}</em></span>
              </h1>
              <p className="hero-description">{c.hero.body}</p>
              <HeroUrlForm copy={c.hero} lang={lang} />
              <p className="url-demo-caption">
                {c.hero.caption} <span>{c.hero.captionFree}</span>
              </p>
              <div className="trial-note">
                <Check size={13} />
                {c.hero.note[0]} <span /> {c.hero.note[1]}
              </div>
            </div>
          </section>

          <section id="para-quien" className="container sector-pills-section">
            <h2>
              {c.sectorPills.titleA}
              <br />
              {c.sectorPills.titleB} <em>{c.sectorPills.titleC}</em>
            </h2>
            <div className="sector-pills">
              {c.sectors.items.map((sector, i) => {
                const Icon = sectorIcons[i] ?? Briefcase;
                return (
                  <Link key={sector.slug} href={sectorHref(lang, sector.slug)} className="sector-pill">
                    <Icon size={20} />
                    {sector.name}
                    <ArrowUpRight size={15} />
                  </Link>
                );
              })}
            </div>
          </section>

          <section id="funciones" className="section features-section container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="small-line" /> {c.features.eyebrow}
                </div>
                <h2>
                  {c.features.titleA}
                  <br />
                  {c.features.titleB} <em>{c.features.titleC}</em>
                </h2>
              </div>
              <p>
                {c.features.body[0]}
                <br />
                {c.features.body[1]}
                <br />
                {c.features.body[2]}
              </p>
            </div>
            <div className="feature-grid">
              {c.features.cards.map((card, i) => {
                const Icon = featureIcons[i] ?? MessageSquare;
                return (
                  <article className="feature-card" key={card.titleA}>
                    <div className="feature-icon">
                      <Icon size={22} />
                    </div>
                    <h3>
                      {card.titleA}
                      <br />
                      {card.titleB}
                    </h3>
                    <p>{card.body}</p>
                    {i === 0 && (
                      <div className="feature-mini conversation-mini">
                        <span>{card.miniQ}</span>
                        <div>
                          <Sparkles size={14} /> {card.miniA}
                        </div>
                      </div>
                    )}
                    {i === 1 && (
                      <div className="feature-mini calendar-mini">
                        <div>
                          <CalendarDays size={16} />
                          <strong>{card.miniTitle}</strong>
                          <Check size={14} />
                        </div>
                        <span>{card.miniSub}</span>
                        <div className="calendar-times">
                          <span>09:00</span>
                          <span className="time-active">
                            10:00 <Check size={10} />
                          </span>
                          <span>11:00</span>
                        </div>
                      </div>
                    )}
                    {i === 2 && (
                      <div className="feature-mini lead-mini">
                        <div className="lead-avatar">JV</div>
                        <div>
                          <strong>{card.miniTitle}</strong>
                          <span>{card.miniSub}</span>
                        </div>
                        <Check size={14} />
                      </div>
                    )}
                    <span className="feature-label">
                      {card.label} {i === 0 ? <span className="status-dot" /> : <ArrowUpRight size={13} />}
                    </span>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="como-funciona" className="how-section">
            <div className="container">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">
                    <span className="small-line" /> {c.how.eyebrow}
                  </div>
                  <h2>
                    {c.how.titleA} <em>{c.how.titleB}</em>
                  </h2>
                </div>
                <a className="text-link" href="#website-demo">
                  {c.how.link} <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="steps-grid">
                {c.how.steps.map((step, i) => {
                  const Icon = stepIcons[i] ?? Globe;
                  return (
                    <article className="step" key={step.title}>
                      <div className="step-top">
                        <span>{`0${i + 1}`}</span>
                        <Icon size={20} />
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </article>
                  );
                })}
              </div>
              <div className="setup-note">
                <ShieldCheck size={16} />
                <span>{c.how.note}</span>
              </div>
            </div>
          </section>
          <section className="section fits-section container">
            <div className="fits-heading">
              <div className="eyebrow">
                <span className="small-line" /> {c.fits.eyebrow}
              </div>
              <h2>{c.fits.title}</h2>
              <p>{c.fits.body}</p>
            </div>
            <PlatformMarquee />
          </section>

          <section className="dashboard-section">
            <div className="container dashboard-grid">
              <div className="dashboard-copy">
                <div className="eyebrow">
                  <span className="small-line" /> {c.dashboard.eyebrow}
                </div>
                <h2>
                  {c.dashboard.titleA}
                  <br />
                  <em>{c.dashboard.titleB}</em>
                </h2>
                <p>{c.dashboard.body}</p>
                <div className="dashboard-points">
                  {c.dashboard.points.map((point) => (
                    <span key={point}>
                      <Check size={15} /> {point}
                    </span>
                  ))}
                </div>
                <Link className="button button-lime" href={localePath(lang, "#website-demo")}>
                  {c.dashboard.button} <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="dashboard-preview">
                <div className="dashboard-title">
                  <div>
                    <span className="dashboard-greeting">{c.dashboard.greetingLabel}</span>
                    <strong>
                      {c.dashboard.hello} <span>☀</span>
                    </strong>
                    <span>{c.dashboard.sub}</span>
                  </div>
                  <span className="dashboard-live">
                    <i /> {c.dashboard.live}
                  </span>
                </div>
                <div className="dashboard-stats">
                  {c.dashboard.stats.map((stat, i) => (
                    <div key={stat.label}>
                      <span>{stat.label}</span>
                      <strong>
                        {stat.value} {i === 0 ? <MessageSquare size={19} /> : <Check size={19} />}
                      </strong>
                      <small>{stat.sub}</small>
                    </div>
                  ))}
                </div>
                <div className="activity-title">
                  {c.dashboard.activityTitle} <span>{c.dashboard.today}</span>
                </div>
                {c.dashboard.activity.map((item, i) => (
                  <div className="activity" key={item.title}>
                    <span>{i === 0 ? <CalendarDays size={14} /> : <FileText size={14} />}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.sub}</small>
                    </div>
                    <b>{item.badge}</b>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="preguntas" className="section faq-section container">
            <div>
              <div className="eyebrow">
                <span className="small-line" /> {c.faq.eyebrow}
              </div>
              <h2>
                {c.faq.titleA}
                <br />
                <em>{c.faq.titleB}</em>
              </h2>
              <p>
                {c.faq.bodyA}
                <br />
                {c.faq.bodyB}
              </p>
              <div className="faq-symbol">
                <CircleHelp size={29} />
              </div>
            </div>
            <div className="faq-list">
              {c.faq.items.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <Plus size={17} />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="final-section container">
            <div className="final-cta">
              <div className="eyebrow">
                <span className="status-dot" /> {c.final.eyebrow}
              </div>
              <h2>
                {c.final.titleA}
                <br />
                <em>{c.final.titleB}</em>
              </h2>
              <Link className="button button-dark" href={localePath(lang, "#website-demo")}>
                {c.final.button} <ArrowUpRight size={17} />
              </Link>
              <span className="final-note">{c.final.note}</span>
              <div className="cta-decoration" aria-hidden="true">
                <MessageSquare />
              </div>
            </div>
          </section>
        </main>
        <SiteFooter lang={lang} />
      </div>
      <ChatWidget t={t} lang={lang} />
    </>
  );
}
