import React from 'react';
import { PageData } from '../types';
import { SituationFinder } from './SituationFinder';
import { ArrowLink, Button, ContactBand, Faq } from './ui';
import { SUPPORT_STEPS, TRUST_PRINCIPLES, NOT_OFFERED } from '../data/journeys';
import { SITE } from '../data/site';
import { getPageBySlug } from '../data/pagesData';
import { readingTime } from '../lib/content';
import { ArrowUpRight } from 'lucide-react';

const FEATURED = '/wissen/konflikt-oder-mobbing-der-unterschied/';
const MORE_ARTICLES = [
  '/wissen/emotionale-erschoepfung-erste-schritte/',
  '/wissen/gespraech-mit-vorgesetzten-vorbereiten/',
  '/wissen/arbeitsplatzbezogene-arbeitsunfaehigkeit-erklaert/',
];

export const HomePageTemplate: React.FC<{ page: PageData }> = ({ page }) => {
  const featured = getPageBySlug(FEATURED)!;
  const more = MORE_ARTICLES.map((u) => getPageBySlug(u)).filter(Boolean) as PageData[];

  return (
    <>
      {/* 1 · Statement */}
      <section className="on-dark relative bg-deep-blue text-white" aria-labelledby="hero-title">
        <div className="container-wide pt-10 pb-20 sm:pt-14 lg:pb-0">
          <p className="kicker rise">Kostenlos · unabhängig · interdisziplinär</p>
          <h1 id="hero-title" className="font-display text-mega mt-6 max-w-[19ch] text-white rise-2">
            Wenn der Arbeitsplatz zur Belastung wird, sind Sie <span className="mark mark-soft mark-draw">nicht allein.</span>
          </h1>
          <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 rise-3">
            <div className="lg:col-span-5 lg:pb-24">
              <p className="text-lead text-on-dark-subtle">
                Pro Laboris ist eine kostenlose, unabhängige Anlaufstelle für Arbeitnehmende in der Schweiz und in Liechtenstein.
                Wir helfen Ihnen, Ihre Situation einzuordnen – und vermitteln Sie bei Bedarf an passende Fachpersonen aus Recht,
                Psychologie oder Laufbahnberatung.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="/kontakt/" variant="onDark">Beratung anfragen</Button>
                <Button href="#wegweiser" variant="onDarkSecondary" arrow={false}>Erst einmal Orientierung finden</Button>
              </div>
              <ul className="mt-10 grid gap-4 border-t border-white/30 pt-5 text-small text-on-dark-subtle sm:grid-cols-3 sm:gap-0" aria-label="Unser Angebot in Kürze">
                <li className="sm:pr-3"><span className="block font-display text-[1.25rem] text-white">Kostenlos</span>keine Mitgliedschaft</li>
                <li className="sm:border-l sm:border-white/30 sm:px-3"><span className="block font-display text-[1.25rem] text-white">Vertraulich</span>Schweigepflicht</li>
                <li className="sm:border-l sm:border-white/30 sm:pl-3"><span className="block font-display text-[1.25rem] text-white">Unabhängig</span>vom Arbeitgeber</li>
              </ul>
            </div>
            <div className="hidden md:block lg:col-span-6 lg:col-start-7">
              <div className="relative z-10 bg-sky-blue lg:translate-y-32">
                <img
                  src="/img/illustrations/hero.webp"
                  alt="Illustration: Zwei Menschen sitzen sich in einem ruhigen Raum gegenüber und sprechen miteinander."
                  width={1400}
                  height={934}
                  fetchPriority="high"
                  className="w-full mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Wegweiser */}
      <section id="wegweiser" className="bg-sky-blue scroll-mt-28 pt-20 pb-24 lg:pt-56 lg:pb-32" aria-labelledby="wegweiser-titel">
        <div className="container-wide">
          <SituationFinder />
        </div>
      </section>

      {/* 3 · Ablauf als Wegmarken */}
      <section className="section-y" aria-labelledby="ablauf-titel">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 id="ablauf-titel" className="font-display text-h1 lg:col-span-7">
              Drei Schritte. Sie entscheiden <span className="mark">bei jedem</span>, wie es weitergeht.
            </h2>
            <p className="text-lead text-subtle lg:col-span-4 lg:col-start-9">Kein Formularmarathon und keine Verpflichtung. Ein paar Sätze genügen, um anzufangen.</p>
          </div>
          <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[2.6rem] hidden h-px bg-deep-blue md:block" />
            {SUPPORT_STEPS.map((step, i) => (
              <li key={step.title} className="relative">
                <span aria-hidden="true" className="relative inline-block bg-canvas pr-4 font-display text-figure text-primary-blue">{i + 1}</span>
                <h3 className="mt-6 text-h3 font-semibold">{step.title}</h3>
                <p className="mt-3 max-w-[38ch] text-body">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16 grid gap-px bg-line lg:grid-cols-2">
            <div className="bg-surface-brand p-8 sm:p-10">
              <h3 className="text-label font-bold text-primary-blue">Wie schnell wir uns melden</h3>
              <p className="mt-3 font-display text-statement text-ink">{SITE.responseTime}</p>
            </div>
            <div className="bg-paper p-8 sm:p-10">
              <h3 className="text-label font-bold text-primary-blue">Was Pro Laboris nicht ist</h3>
              <ul className="mt-3 space-y-1 font-display text-statement text-ink">
                {NOT_OFFERED.map((n) => (<li key={n}>{n.charAt(0).toUpperCase() + n.slice(1)}</li>))}
              </ul>
              <p className="mt-4 text-small text-subtle">Bei rechtlichem, psychologischem oder medizinischem Bedarf vermitteln wir Sie an passende Fachpersonen.</p>
              <ArrowLink href="/hilfe/grenzen-und-notfaelle/" className="mt-4 text-ink">Grenzen &amp; Notfälle</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4 · Zahlen als Farbblöcke (belegt) */}
      <section aria-labelledby="zahlen-titel" className="grid md:grid-cols-3">
        <h2 id="zahlen-titel" className="sr-only">Sie sind damit nicht allein – Zahlen aus der Schweiz</h2>
        <div className="flex min-h-[22rem] flex-col justify-between bg-warm-yellow p-8 text-body sm:p-12">
          <span className="font-display text-[clamp(3.25rem,1.6rem+4.4vw,6.5rem)] leading-none tracking-[-0.04em] text-deep-blue">850'000</span>
          <div><p className="font-semibold">Arbeitnehmende in der Schweiz (rund 17 %) fielen 2023 hochgerechnet wegen psychischer Probleme aus.</p><p className="mt-3 text-meta">Quelle: Ipsos, AXA Mind Health Survey 2023</p></div>
        </div>
        <div className="flex min-h-[22rem] flex-col justify-between bg-brand-coral p-8 text-body sm:p-12">
          <span className="font-display text-[clamp(3.25rem,1.6rem+4.4vw,6.5rem)] leading-none tracking-[-0.04em] text-body">57 %</span>
          <div><p className="font-semibold">dieser Fälle haben ihre Ursache in Kränkungen oder Konflikten am Arbeitsplatz.</p><p className="mt-3 text-meta">Quelle: Swica Medienmitteilung, Studie mit Workmed, 23.03.2022</p></div>
        </div>
        <div className="flex min-h-[22rem] flex-col justify-between bg-surface-impact p-8 text-body sm:p-12">
          <span className="font-display text-[clamp(3.25rem,1.6rem+4.4vw,6.5rem)] leading-none tracking-[-0.04em] text-deep-blue">CHF 0</span>
          <div><p className="font-semibold">kosten Erstberatung und Vermittlung für Sie. Ohne Mitgliedschaft.</p><a href="/hilfe/kosten/" className="mt-3 inline-block text-meta font-bold underline underline-offset-4">Mehr zu den Kosten</a></div>
        </div>
      </section>

      {/* 5 · Grundsätze als Manifest */}
      <section className="section-y bg-paper" aria-labelledby="grundsaetze-titel">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker">Unsere Grundsätze</p>
            <h2 id="grundsaetze-titel" className="font-display text-h2 mt-5">Worauf Sie sich verlassen können</h2>
            <p className="mt-6 text-subtle max-w-[40ch]">
              Pro Laboris ist ein gemeinnütziger Verein mit Sitz in Davos. Unser Team bringt Fachwissen aus Psychologie, Recht und weiteren Bereichen mit, ergänzt durch ein externes Netzwerk an Spezialistinnen und Spezialisten.
            </p>
            <ArrowLink href="/ueber-uns/team-und-fachnetzwerk/" className="mt-6 text-ink">Team &amp; Fachnetzwerk kennenlernen</ArrowLink>
          </div>
          <ul className="lg:col-span-8 border-t-2 border-deep-blue">
            {TRUST_PRINCIPLES.map((t) => (
              <li key={t.title} className="grid gap-3 border-b border-line py-7 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
                <h3 className="font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.625rem)] leading-[1.05] tracking-[-0.02em] text-ink">{t.title}.</h3>
                <p className="text-body">{t.text}</p>
                <a href={t.url} className="text-small font-bold text-primary-blue underline underline-offset-4">Mehr<span className="sr-only"> zu {t.title}</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 · Lesen – editorial */}
      <section className="section-y" aria-labelledby="wissen-titel">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-deep-blue pb-6">
            <h2 id="wissen-titel" className="font-display text-h2">Vertiefen, wenn Sie möchten</h2>
            <ArrowLink href="/wissen/" className="text-ink">Alle Beiträge und Themen</ArrowLink>
          </div>
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <a href={featured.slug} className="group lg:col-span-7 grid gap-8 sm:grid-cols-2 sm:items-end">
              <div className="bg-surface-impact"><img src="/img/illustrations/20_wissen_uebersicht_illustration_b.webp" alt="" loading="lazy" className="w-full mix-blend-multiply" /></div>
              <div>
                <p className="text-label font-bold text-primary-blue">Fachbeitrag · {readingTime(featured)}</p>
                <h3 className="mt-3 font-display text-h2 text-ink"><span className="bg-[linear-gradient(var(--color-marker),var(--color-marker))] bg-no-repeat bg-[length:0%_0.35em] bg-[position:0_88%] transition-[background-size] duration-300 group-hover:bg-[length:100%_0.35em]">{featured.h1}</span></h3>
                <p className="mt-4 text-subtle line-clamp-3">{featured.metaDescription}</p>
              </div>
            </a>
            <ul className="lg:col-span-5 border-t border-line lg:border-t-0">
              {more.map((a) => (
                <li key={a.slug} className="border-b border-line">
                  <a href={a.slug} className="group flex items-start justify-between gap-6 py-6">
                    <span>
                      <span className="block text-label font-bold text-primary-blue">{readingTime(a)}</span>
                      <span className="mt-2 block font-display text-statement text-ink group-hover:text-primary-blue">{a.h1}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="mt-6 size-5 shrink-0 text-deep-blue" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7 · FAQ */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="section-y-sm border-t border-line">
          <div className="container-wide"><Faq faqs={page.faqs} /></div>
        </section>
      )}

      {/* 8 · Einladung */}
      <ContactBand />

      {/* 9 · Sekundäre Zielgruppen */}
      <section className="section-y-sm" aria-labelledby="andere-titel">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <h2 id="andere-titel" className="font-display text-statement lg:col-span-3">Für Fachpersonen, Fördernde und Medien</h2>
          <div className="grid gap-10 md:grid-cols-3 lg:col-span-9">
            {[
              { t: 'Im Fachnetzwerk mitwirken', d: 'Fachpersonen aus Recht, Psychologie, Psychiatrie oder Laufbahnberatung, die Betroffene begleiten möchten.', l: 'Team & Fachnetzwerk', u: '/ueber-uns/team-und-fachnetzwerk/' },
              { t: 'Pro Laboris unterstützen', d: 'Spenden und Partnerschaften ermöglichen das kostenlose Angebot für Betroffene.', l: 'Fördermöglichkeiten', u: '/unterstuetzen/' },
              { t: 'Medienanfragen', d: 'Fakten zu Pro Laboris und Kontakt für Medienschaffende.', l: 'Medien', u: '/ueber-uns/medien/' },
            ].map((x) => (
              <div key={x.u} className="border-t-[0.4rem] border-sky-blue pt-5">
                <p className="font-bold text-ink">{x.t}</p>
                <p className="mt-2 text-small text-subtle">{x.d}</p>
                <ArrowLink href={x.u} className="mt-4 text-small text-ink">{x.l}</ArrowLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
