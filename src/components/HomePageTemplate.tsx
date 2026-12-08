import React from 'react';
import { PageData } from '../types';
import { SituationFinder } from './SituationFinder';
import { Button, ArrowLink, ContactBand, Faq, LinkList, SectionHeading } from './ui';
import { SUPPORT_STEPS, TRUST_PRINCIPLES, NOT_OFFERED } from '../data/journeys';
import { SITE } from '../data/site';
import { getPageBySlug } from '../data/pagesData';
import { readingTime } from '../lib/content';

const FEATURED_ARTICLES = [
  '/wissen/konflikt-oder-mobbing-der-unterschied/',
  '/wissen/emotionale-erschoepfung-erste-schritte/',
  '/wissen/gespraech-mit-vorgesetzten-vorbereiten/',
  '/wissen/arbeitsplatzbezogene-arbeitsunfaehigkeit-erklaert/',
];

export const HomePageTemplate: React.FC<{ page: PageData }> = ({ page }) => {
  const articles = FEATURED_ARTICLES.map((u) => getPageBySlug(u)).filter(Boolean) as PageData[];

  return (
    <>
      {/* 1 · Positionierung + unmittelbare Handlung */}
      <section className="bg-surface-brand" aria-labelledby="hero-title">
        <div className="container-wide grid gap-12 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="kicker mb-5">Kostenlos · unabhängig · interdisziplinär</p>
            <h1 id="hero-title" className="text-display font-extrabold">
              {page.h1}
            </h1>
            <p className="mt-6 text-lead text-body max-w-[58ch]">
              Pro Laboris ist eine kostenlose, unabhängige Anlaufstelle für Arbeitnehmende in der Schweiz und in
              Liechtenstein. Wir helfen Ihnen, Ihre Situation einzuordnen – und vermitteln Sie bei Bedarf an passende
              Fachpersonen aus Recht, Psychologie oder Laufbahnberatung.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/kontakt/" arrow>
                Beratung anfragen
              </Button>
              <Button href="#wegweiser" variant="secondary">
                Erst einmal Orientierung finden
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-small text-subtle" aria-label="Unser Angebot in Kürze">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-impact-green" />
                Keine Kosten, keine Mitgliedschaft
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-impact-green" />
                Schweigepflicht
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-impact-green" />
                Unabhängig vom Arbeitgeber
              </li>
            </ul>
          </div>
          <div className="hidden md:block lg:col-span-5">
            <img
              src="/img/illustrations/hero.webp"
              alt="Illustration: Zwei Menschen sitzen sich in einem ruhigen Raum gegenüber und sprechen miteinander."
              width={1400}
              height={933}
              fetchPriority="high"
              className="w-full max-w-xl mx-auto"
            />
          </div>
        </div>
      </section>

      {/* 2 · Situationsbezogene Orientierung */}
      <section id="wegweiser" className="bg-surface section-y scroll-mt-24" aria-labelledby="wegweiser-titel">
        <div className="container-wide">
          <SituationFinder />
        </div>
      </section>

      {/* 3 · Unterstützungsangebot + Ablauf + Grenzen */}
      <section className="section-y" aria-labelledby="ablauf-titel">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              id="ablauf-titel"
              kicker="So helfen wir"
              title="Was nach Ihrer Anfrage passiert"
              intro="Kein Formularmarathon und keine Verpflichtung. Sie entscheiden bei jedem Schritt, wie es weitergeht."
            />
            <ol className="mt-10 space-y-8">
              {SUPPORT_STEPS.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-5">
                  <span
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-full bg-surface-brand text-h3 font-bold text-action"
                  >
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-h3 font-semibold">{step.title}</h3>
                    <p className="mt-2 text-body max-w-[56ch]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <ArrowLink href="/hilfe/so-funktioniert-die-unterstuetzung/">Den Ablauf im Detail ansehen</ArrowLink>
            </div>
          </div>

          <aside className="lg:col-span-5 lg:pt-24 space-y-6" aria-label="Gut zu wissen">
            <div className="rounded-lg bg-surface-brand p-7">
              <h3 className="text-[1.125rem] font-bold">Wie schnell wir uns melden</h3>
              <p className="mt-2 text-body">{SITE.responseTime}</p>
            </div>
            <div className="rounded-lg bg-surface p-7">
              <h3 className="text-[1.125rem] font-bold">Was Pro Laboris nicht ist</h3>
              <ul className="mt-3 space-y-2">
                {NOT_OFFERED.map((n) => (
                  <li key={n} className="relative pl-6 text-body">
                    <span aria-hidden="true" className="absolute left-0 top-[0.72em] h-0.5 w-3 rounded bg-faint" />
                    {n}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-small text-subtle">
                Bei rechtlichem, psychologischem oder medizinischem Bedarf vermitteln wir Sie an passende Fachpersonen.
              </p>
              <div className="mt-4">
                <ArrowLink href="/hilfe/grenzen-und-notfaelle/">Grenzen &amp; Notfälle</ArrowLink>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 4 · Vertrauen */}
      <section className="section-y border-t border-line" aria-labelledby="vertrauen-titel">
        <div className="container-wide">
          <SectionHeading id="vertrauen-titel" kicker="Unsere Grundsätze" title="Worauf Sie sich verlassen können" />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PRINCIPLES.map((t) => (
              <li key={t.title} className="border-t-2 border-sky-blue pt-6">
                <h3 className="text-h3 font-semibold">{t.title}</h3>
                <p className="mt-3 text-body text-subtle">{t.text}</p>
                <a href={t.url} className="link mt-4 inline-block text-small">
                  Mehr erfahren<span className="sr-only"> zu {t.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-small text-subtle max-w-3xl">
            Pro Laboris ist ein gemeinnütziger Verein mit Sitz in Davos. Unser Team bringt Fachwissen aus Psychologie,
            Recht und weiteren Bereichen mit, ergänzt durch ein externes Netzwerk an Spezialistinnen und Spezialisten.{' '}
            <a href="/ueber-uns/team-und-fachnetzwerk/" className="link">
              Team &amp; Fachnetzwerk kennenlernen
            </a>
          </p>
        </div>
      </section>

      {/* 5 · Warum frühe Orientierung zählt – belegte Zahlen */}
      <section className="bg-surface-impact section-y-sm" aria-labelledby="zahlen-titel">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <h2 id="zahlen-titel" className="text-h2 font-bold">
              Sie sind damit nicht allein
            </h2>
            <p className="mt-4 text-body text-subtle">
              Frühe Orientierung kann dazu beitragen, dass sich eine schwierige Situation nicht weiter zuspitzt.
            </p>
          </div>
          <dl className="lg:col-span-8 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="sr-only">Psychisch bedingte Ausfälle 2023</dt>
              <dd>
                <span className="block text-display font-extrabold text-deep-blue">850'000</span>
                <span className="mt-2 block text-body">
                  Arbeitnehmende in der Schweiz (rund 17 %) fielen 2023 hochgerechnet wegen psychischer Probleme aus.
                </span>
                <span className="mt-2 block text-meta text-subtle">Quelle: Ipsos, AXA Mind Health Survey 2023</span>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Ursache Konflikte am Arbeitsplatz</dt>
              <dd>
                <span className="block text-display font-extrabold text-deep-blue">57 %</span>
                <span className="mt-2 block text-body">
                  dieser Fälle haben ihre Ursache in Kränkungen oder Konflikten am Arbeitsplatz.
                </span>
                <span className="mt-2 block text-meta text-subtle">Quelle: Swica Medienmitteilung, Studie mit Workmed, 23.03.2022</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 6 · Vertiefung */}
      <section className="section-y" aria-labelledby="wissen-titel">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="wissen-titel"
              kicker="Wissen"
              title="Vertiefen, wenn Sie möchten"
              intro="Verständlich aufbereitete Fachbeiträge mit Quellenangaben – auch ohne Kontaktaufnahme."
            />
            <div className="mt-6">
              <ArrowLink href="/wissen/">Alle Beiträge und Themen</ArrowLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <LinkList items={articles.map((a) => ({ url: a.slug, title: a.h1, meta: readingTime(a) }))} />
          </div>
        </div>
      </section>

      {/* 7 · Häufige Fragen */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="section-y-sm border-t border-line">
          <div className="container-prose !max-w-4xl">
            <Faq faqs={page.faqs} />
          </div>
        </section>
      )}

      {/* 8 · Erneute Einladung */}
      <ContactBand />

      {/* 9 · Sekundäre Zielgruppen */}
      <section className="section-y-sm" aria-labelledby="andere-titel">
        <div className="container-wide">
          <h2 id="andere-titel" className="text-h3 font-bold">
            Für Fachpersonen, Fördernde und Medien
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            <div>
              <p className="font-semibold text-ink">Im Fachnetzwerk mitwirken</p>
              <p className="mt-2 text-small text-subtle">
                Fachpersonen aus Recht, Psychologie, Psychiatrie oder Laufbahnberatung, die Betroffene begleiten möchten.
              </p>
              <ArrowLink href="/ueber-uns/team-und-fachnetzwerk/" className="mt-3 text-small">
                Team &amp; Fachnetzwerk
              </ArrowLink>
            </div>
            <div>
              <p className="font-semibold text-ink">Pro Laboris unterstützen</p>
              <p className="mt-2 text-small text-subtle">
                Spenden und Partnerschaften ermöglichen das kostenlose Angebot für Betroffene.
              </p>
              <ArrowLink href="/unterstuetzen/" className="mt-3 text-small">
                Fördermöglichkeiten
              </ArrowLink>
            </div>
            <div>
              <p className="font-semibold text-ink">Medienanfragen</p>
              <p className="mt-2 text-small text-subtle">Fakten zu Pro Laboris und Kontakt für Medienschaffende.</p>
              <ArrowLink href="/ueber-uns/medien/" className="mt-3 text-small">
                Medien
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
