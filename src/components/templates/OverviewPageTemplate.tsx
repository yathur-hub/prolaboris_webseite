import React from 'react';
import { PageData } from '../../types';
import { ContentSections } from '../SectionContentRenderer';
import { ArrowLink, Button, ContactBand, Faq, LinkList, NextSteps, PageHeader, SectionHeading } from '../ui';
import { SituationFinder } from '../SituationFinder';
import { SITUATIONS, getNextSteps, getWorld } from '../../data/journeys';
import { getPageBySlug } from '../../data/pagesData';
import { articlesForCategory, getArticles, getCategories, readingTime } from '../../lib/content';
import { StandardPageTemplate, WORLD_LABEL } from './StandardPageTemplate';
import { archivPages } from '../../data/pages/archivPages';

/* ==========================================================================
   Themenwelt «Ihre Situation» (/themen/)
   ========================================================================== */
const ThemenHub: React.FC<{ page: PageData }> = ({ page }) => (
  <>
    <PageHeader
      breadcrumbs={page.breadcrumbs}
      kicker="Ihre Situation"
      title="Was erleben Sie gerade am Arbeitsplatz?"
      lead="Krise ist nicht gleich Krise. Wählen Sie das Thema, das Ihrer Situation am nächsten kommt. Jede Seite erklärt, woran Sie die Situation erkennen, wie sie sich einordnen lässt und was Ihnen jetzt helfen kann."
      actions={
        <Button href="/kontakt/" arrow>
          Beratung anfragen
        </Button>
      }
    />
    <section className="section-y-sm" aria-labelledby="themen-liste">
      <div className="container-wide grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="themen-liste" className="text-h2 font-bold">
            Sieben Situationen, ein Ziel: Klarheit
          </h2>
          <p className="mt-4 text-body text-subtle">
            Oft verwischen die Grenzen zwischen einem normalen Konflikt, schlechter Führung und systematischem Druck.
            Themen überschneiden sich häufig – unsere Beratung berücksichtigt alle Facetten.
          </p>
        </div>
        <div className="lg:col-span-8">
          <LinkList
            size="lg"
            items={SITUATIONS.filter((s) => s.topic.startsWith('/themen/')).map((s) => ({
              url: s.topic,
              title: getPageBySlug(s.topic)?.h1,
              description: s.statement,
            }))}
          />
          <div className="mt-8 rounded-lg bg-surface-brand p-6">
            <p className="font-semibold text-ink">Nichts davon passt genau – oder mehreres gleichzeitig?</p>
            <p className="mt-1 text-body">
              Das ist häufig. Sie müssen Ihre Situation nicht selbst einordnen, bevor Sie sich melden.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <ArrowLink href="/hilfe/bin-ich-hier-richtig/">Bin ich hier richtig?</ArrowLink>
              <ArrowLink href="/hilfe/erste-orientierung/">Erste Orientierung</ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
    {page.faqs && page.faqs.length > 0 && (
      <section className="section-y-sm border-t border-line">
        <div className="container-wide grid lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-5">
            <Faq faqs={page.faqs} />
          </div>
        </div>
      </section>
    )}
    <ContactBand />
  </>
);

/* ==========================================================================
   Themenwelt «Wissen» (/wissen/)
   ========================================================================== */
const WissenHub: React.FC<{ page: PageData }> = ({ page }) => {
  const categories = getCategories();
  const articles = getArticles().filter((a) => !a.isLegacy);
  const legacy = archivPages.filter((p) => p.pageType === 'Blogartikel');
  return (
    <>
      <PageHeader
        breadcrumbs={page.breadcrumbs}
        kicker="Wissen"
        title={page.h1}
        lead={page.lead}
        aside={
          <img
            src="/img/illustrations/20_wissen_uebersicht_illustration_a.webp"
            alt=""
            className="w-full max-w-md mx-auto rounded-lg"
          />
        }
      />

      <section className="section-y-sm" aria-labelledby="beitraege">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="beitraege"
              title="Ratgeber und Fachbeiträge"
              intro="Ausführliche Beiträge zu häufigen Fragen – verständlich erklärt und mit Quellenangaben."
            />
          </div>
          <div className="lg:col-span-8">
            <LinkList items={articles.map((a) => ({ url: a.slug, title: a.h1, description: a.metaDescription, meta: readingTime(a) }))} />
          </div>
        </div>
      </section>

      <section className="section-y-sm bg-surface" aria-labelledby="kategorien">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="kategorien"
              title="Wissen nach Thema"
              intro="Themenseiten mit Definitionen, Zahlen und Studien aus der Schweiz."
            />
          </div>
          <div className="lg:col-span-8">
            <LinkList columns={2} items={categories.map((c) => ({ url: c.slug, title: c.h1 }))} />
          </div>
        </div>
      </section>

      <section className="section-y-sm" aria-labelledby="impulse">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="impulse"
              title="Impulse"
              intro="Erfahrungsberichte und Gastbeiträge aus der bisherigen Rubrik «Impulse»."
            />
          </div>
          <div className="lg:col-span-8">
            <LinkList items={legacy.map((a) => ({ url: a.slug, title: a.h1, meta: readingTime(a) }))} />
          </div>
        </div>
      </section>

      {page.sections.length > 0 && (
        <section className="section-y-sm border-t border-line">
          <div className="container-wide grid lg:grid-cols-12">
            <div className="lg:col-span-8 lg:col-start-5">
              <ContentSections sections={page.sections.filter((s) => !/Themenkategorien/i.test(s.title))} />
            </div>
          </div>
        </section>
      )}

      <NextSteps steps={getNextSteps(page.slug)} />
    </>
  );
};

/* ==========================================================================
   Generische Bereichsübersicht (Über uns u. a.)
   ========================================================================== */
const GenericOverview: React.FC<{ page: PageData }> = ({ page }) => {
  const world = getWorld(page.slug);
  const children = page.internalLinks.filter((l) => l.url !== page.slug);
  return (
    <>
      <PageHeader breadcrumbs={page.breadcrumbs} kicker={WORLD_LABEL[world]} title={page.h1} lead={page.lead} />
      <section className="section-y-sm" aria-labelledby="bereich-inhalte">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="bereich-inhalte" className="text-h2 font-bold">
              In diesem Bereich
            </h2>
          </div>
          <div className="lg:col-span-8">
            <LinkList items={children.map((l) => ({ url: l.url }))} />
          </div>
        </div>
      </section>
      <section className="section-y-sm border-t border-line">
        <div className="container-wide grid lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-5">
            <ContentSections sections={page.sections.filter((s) => !/Überblick über den Bereich/i.test(s.title))} />
          </div>
        </div>
      </section>
      <NextSteps steps={getNextSteps(page.slug)} />
    </>
  );
};

/* ==========================================================================
   Wissenskategorie – Standardseite + Beitragsliste
   ========================================================================== */
const CategoryPage: React.FC<{ page: PageData }> = ({ page }) => {
  const articles = articlesForCategory(page);
  const extra =
    articles.length > 0 ? (
      <section className="section-y-sm bg-surface" aria-labelledby="kategorie-beitraege">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="kategorie-beitraege" className="text-h2 font-bold">
              Beiträge zum Thema
            </h2>
          </div>
          <div className="lg:col-span-8">
            <LinkList items={articles.map((a) => ({ url: a.slug, title: a.h1, meta: readingTime(a) }))} />
          </div>
        </div>
      </section>
    ) : undefined;
  return <StandardPageTemplate page={page} extra={extra} kicker="Wissen · Thema" />;
};

export const OverviewPageTemplate: React.FC<{ page: PageData }> = ({ page }) => {
  if (page.slug === '/themen/') return <ThemenHub page={page} />;
  if (page.slug === '/wissen/') return <WissenHub page={page} />;
  if (page.pageType === 'Kategorieseite') return <CategoryPage page={page} />;
  return <GenericOverview page={page} />;
};

/* ==========================================================================
   Hilfe-Hub (/hilfe/) – Einstieg für Betroffene
   ========================================================================== */
const HELP_GROUPS = [
  {
    title: 'Orientierung',
    links: ['/hilfe/erste-orientierung/', '/hilfe/bin-ich-hier-richtig/', '/hilfe/soforthilfe/'],
  },
  {
    title: 'Ablauf und Vorbereitung',
    links: ['/hilfe/so-funktioniert-die-unterstuetzung/', '/hilfe/dokumentation-und-gespraeche/'],
  },
  {
    title: 'Sicherheit und Vertrauen',
    links: ['/hilfe/kosten/', '/hilfe/vertraulichkeit-und-datenschutz/', '/hilfe/grenzen-und-notfaelle/'],
  },
];

export const HelpHubTemplate: React.FC<{ page: PageData }> = ({ page }) => (
  <>
    <PageHeader
      breadcrumbs={page.breadcrumbs}
      kicker="Hilfe finden"
      title={page.h1}
      lead={page.lead}
      actions={
        <>
          <Button href="/kontakt/" arrow>
            Beratung anfragen
          </Button>
          <Button href="#wegweiser" variant="secondary">
            Situation einordnen
          </Button>
        </>
      }
      aside={
        <img
          src="/img/illustrations/05_betroffene_so_funktioniert_die_unterstuetzung_illustration.webp"
          alt=""
          className="w-full max-w-md mx-auto rounded-lg"
        />
      }
    />

    <section className="section-y-sm" aria-labelledby="hilfe-gruppen">
      <div className="container-wide">
        <h2 id="hilfe-gruppen" className="sr-only">
          Alles zum Hilfe-Angebot
        </h2>
        <div className="grid gap-12 lg:grid-cols-3">
          {HELP_GROUPS.map((g) => (
            <div key={g.title}>
              <h3 className="text-h3 font-bold">{g.title}</h3>
              <LinkList className="mt-5" items={g.links.map((u) => ({ url: u }))} />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="wegweiser" className="section-y bg-surface scroll-mt-24" aria-labelledby="wegweiser-titel">
      <div className="container-wide">
        <SituationFinder />
      </div>
    </section>

    {page.faqs && page.faqs.length > 0 && (
      <section className="section-y-sm">
        <div className="container-wide grid lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-5">
            <Faq faqs={page.faqs} />
          </div>
        </div>
      </section>
    )}
    <ContactBand />
  </>
);
