import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageData } from '../../types';
import { ContentSections } from '../SectionContentRenderer';
import { ArrowLink, Button, ContactBand, Faq, LinkList, NextSteps, WorldHero } from '../ui';
import { SituationFinder } from '../SituationFinder';
import { SITUATIONS, getNextSteps, getWorld } from '../../data/journeys';
import { getPageBySlug } from '../../data/pagesData';
import { articlesForCategory, getArticles, getCategories, readingTime } from '../../lib/content';
import { StandardPageTemplate } from './StandardPageTemplate';
import { archivPages } from '../../data/pages/archivPages';
import { WORLD_THEMES } from '../../lib/worlds';

/* ==========================================================================
   Themenwelt «Ihre Situation» – grosser typografischer Index auf Primary Blue
   ========================================================================== */
const ThemenHub: React.FC<{ page: PageData }> = ({ page }) => {
  const topics = SITUATIONS.filter((s) => s.topic.startsWith('/themen/'));
  return (
    <>
      <WorldHero
        theme={WORLD_THEMES.themen}
        breadcrumbs={page.breadcrumbs}
        kicker="Ihre Situation"
        title={<>Was erleben Sie gerade <span className="mark mark-soft">am Arbeitsplatz?</span></>}
        lead="Krise ist nicht gleich Krise. Wählen Sie das Thema, das Ihrer Situation am nächsten kommt. Jede Seite erklärt, woran Sie die Situation erkennen, wie sie sich einordnen lässt und was Ihnen jetzt helfen kann."
        actions={<Button href="/kontakt/" variant="onDark">Beratung anfragen</Button>}
        size="lg"
      >
        <ul className="mt-16 border-t-2 border-white sm:mt-24">
          {topics.map((s, i) => (
            <li key={s.id} className="border-b border-white/30">
              <a href={s.topic} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 sm:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)_auto] sm:py-8">
                <span className="font-display text-[1.75rem] text-sky-blue">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-h2 text-white">
                  <span className="bg-[linear-gradient(rgb(189_229_255/0.35),rgb(189_229_255/0.35))] bg-no-repeat bg-[length:0%_0.35em] bg-[position:0_88%] transition-[background-size] duration-300 group-hover:bg-[length:100%_0.35em]">{getPageBySlug(s.topic)?.h1.replace(' am Arbeitsplatz', '')}</span>
                </span>
                <span className="col-span-2 col-start-2 text-on-dark-subtle sm:col-span-1 sm:col-start-auto">{s.statement}</span>
                <ArrowUpRight aria-hidden="true" className="hidden size-7 text-white transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:block" />
              </a>
            </li>
          ))}
        </ul>
      </WorldHero>
      <section className="on-sky bg-sky-blue text-deep-blue">
        <div className="container-wide section-y-sm grid gap-8 lg:grid-cols-12 lg:items-center">
          <p className="font-display text-h2 lg:col-span-7">Nichts davon passt genau – oder mehreres gleichzeitig? Das ist häufig.</p>
          <div className="lg:col-span-4 lg:col-start-9 space-y-4">
            <p>Sie müssen Ihre Situation nicht selbst einordnen, bevor Sie sich melden.</p>
            <div className="flex flex-col gap-2">
              <ArrowLink href="/hilfe/bin-ich-hier-richtig/">Bin ich hier richtig?</ArrowLink>
              <ArrowLink href="/hilfe/erste-orientierung/">Erste Orientierung</ArrowLink>
            </div>
          </div>
        </div>
      </section>
      {page.faqs && page.faqs.length > 0 && (
        <section className="section-y-sm"><div className="container-wide"><Faq faqs={page.faqs} /></div></section>
      )}
      <ContactBand />
    </>
  );
};

/* ==========================================================================
   Themenwelt «Wissen» – Magazin
   ========================================================================== */
const WissenHub: React.FC<{ page: PageData }> = ({ page }) => {
  const categories = getCategories();
  const articles = getArticles().filter((a) => !a.isLegacy);
  const [lead, ...rest] = articles;
  const legacy = archivPages.filter((p) => p.pageType === 'Blogartikel');
  return (
    <>
      <WorldHero
        theme={WORLD_THEMES.wissen}
        breadcrumbs={page.breadcrumbs}
        kicker="Wissen"
        title={<>Verstehen, <span className="mark">was passiert.</span></>}
        lead={page.lead}
        size="lg"
      />

      <section className="section-y-sm" aria-labelledby="beitraege">
        <div className="container-wide">
          <h2 id="beitraege" className="sr-only">Ratgeber und Fachbeiträge</h2>
          <a href={lead.slug} className="group grid gap-10 border-t-2 border-deep-blue pt-10 lg:grid-cols-12 lg:items-end">
            <div className="bg-surface-impact lg:col-span-6">
              <img src="/img/illustrations/20_wissen_uebersicht_illustration_b.webp" alt="" loading="eager" className="w-full mix-blend-multiply" />
            </div>
            <div className="lg:col-span-6">
              <p className="text-label font-bold text-primary-blue">Fachbeitrag · {readingTime(lead)}</p>
              <h3 className="mt-4 font-display text-h1 text-ink"><span className="bg-[linear-gradient(var(--color-marker),var(--color-marker))] bg-no-repeat bg-[length:0%_0.3em] bg-[position:0_88%] transition-[background-size] duration-500 group-hover:bg-[length:100%_0.3em]">{lead.h1}</span></h3>
              <p className="mt-6 text-lead text-subtle">{lead.metaDescription}</p>
            </div>
          </a>
          <ul className="mt-16 grid gap-x-10 border-t border-line md:grid-cols-2">
            {rest.map((a) => (
              <li key={a.slug} className="border-b border-line">
                <a href={a.slug} className="group flex items-start justify-between gap-6 py-8">
                  <span>
                    <span className="block text-label font-bold text-primary-blue">Fachbeitrag · {readingTime(a)}</span>
                    <span className="mt-3 block font-display text-statement text-ink group-hover:text-primary-blue">{a.h1}</span>
                    <span className="mt-3 block text-small text-subtle line-clamp-2">{a.metaDescription}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="mt-8 size-5 shrink-0 text-deep-blue" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y-sm bg-deep-blue on-dark text-white" aria-labelledby="kategorien">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="kategorien" className="font-display text-h2 text-white">Wissen nach Thema</h2>
            <p className="mt-4 text-on-dark-subtle">Definitionen, Zahlen und Studien aus der Schweiz – mit Quellenangaben.</p>
          </div>
          <div className="lg:col-span-8">
            <LinkList tone="light" numbered columns={2} items={categories.map((c) => ({ url: c.slug, title: c.h1 }))} />
          </div>
        </div>
      </section>

      <section className="section-y-sm bg-paper" aria-labelledby="impulse">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="impulse" className="font-display text-h2">Impulse</h2>
            <p className="mt-4 text-subtle">Erfahrungsberichte und Gastbeiträge aus der bisherigen Rubrik «Impulse».</p>
          </div>
          <div className="lg:col-span-8">
            <LinkList size="lg" items={legacy.map((a) => ({ url: a.slug, title: a.h1, meta: readingTime(a), description: '' }))} />
          </div>
        </div>
      </section>

      {page.sections.length > 0 && (
        <section className="section-y-sm">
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
   Bereichsübersicht (Über uns u. a.)
   ========================================================================== */
const GenericOverview: React.FC<{ page: PageData }> = ({ page }) => {
  const world = getWorld(page.slug);
  const theme = WORLD_THEMES[world];
  const children = page.internalLinks.filter((l) => l.url !== page.slug);
  return (
    <>
      <WorldHero theme={theme} breadcrumbs={page.breadcrumbs} kicker={theme.label} title={page.h1} lead={page.lead} size="lg"
        aside={world === 'ueber' ? <div className="bg-sky-blue"><img src="/img/illustrations/50_ueber_mission_und_vision_illustration.webp" alt="" className="w-full mix-blend-multiply" /></div> : undefined}
      />
      <section className="section-y-sm" aria-labelledby="bereich-inhalte">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <h2 id="bereich-inhalte" className="font-display text-h2 lg:col-span-4">In diesem Bereich</h2>
          <div className="lg:col-span-8"><LinkList numbered size="lg" items={children.map((l) => ({ url: l.url }))} /></div>
        </div>
      </section>
      <section className="section-y-sm bg-paper">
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
   Wissenskategorie
   ========================================================================== */
const CategoryPage: React.FC<{ page: PageData }> = ({ page }) => {
  const articles = articlesForCategory(page);
  const extra = articles.length > 0 ? (
    <section className="section-y-sm bg-surface-impact" aria-labelledby="kategorie-beitraege">
      <div className="container-wide grid gap-10 lg:grid-cols-12">
        <h2 id="kategorie-beitraege" className="font-display text-h2 lg:col-span-4">Beiträge zum Thema</h2>
        <div className="lg:col-span-8"><LinkList size="lg" items={articles.map((a) => ({ url: a.slug, title: a.h1, meta: readingTime(a) }))} /></div>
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
   Hilfe-Hub (/hilfe/)
   ========================================================================== */
const HELP_GROUPS = [
  { title: 'Orientierung', links: ['/hilfe/erste-orientierung/', '/hilfe/bin-ich-hier-richtig/', '/hilfe/soforthilfe/'] },
  { title: 'Ablauf und Vorbereitung', links: ['/hilfe/so-funktioniert-die-unterstuetzung/', '/hilfe/dokumentation-und-gespraeche/'] },
  { title: 'Sicherheit und Vertrauen', links: ['/hilfe/kosten/', '/hilfe/vertraulichkeit-und-datenschutz/', '/hilfe/grenzen-und-notfaelle/'] },
];

export const HelpHubTemplate: React.FC<{ page: PageData }> = ({ page }) => (
  <>
    <WorldHero
      theme={WORLD_THEMES.hilfe}
      breadcrumbs={page.breadcrumbs}
      kicker="Hilfe finden"
      title={<>Hilfe finden, wenn die Arbeit <span className="mark mark-white">zur Belastung</span> wird.</>}
      lead={page.lead}
      actions={<><Button href="/kontakt/" variant="onSky">Beratung anfragen</Button><Button href="#wegweiser" variant="secondary" arrow={false}>Situation einordnen</Button></>}
      size="lg"
    />
    <section className="section-y-sm" aria-labelledby="hilfe-gruppen">
      <div className="container-wide">
        <h2 id="hilfe-gruppen" className="sr-only">Alles zum Hilfe-Angebot</h2>
        <div className="grid gap-12 lg:grid-cols-3">
          {HELP_GROUPS.map((g, i) => (
            <div key={g.title}>
              <p className="font-display text-figure text-sky-blue leading-none" aria-hidden="true">{i + 1}</p>
              <h3 className="mt-2 font-display text-statement">{g.title}</h3>
              <LinkList className="mt-6" items={g.links.map((u) => ({ url: u, description: '' }))} />
            </div>
          ))}
        </div>
      </div>
    </section>
    <section id="wegweiser" className="bg-sky-blue section-y scroll-mt-28" aria-labelledby="wegweiser-titel">
      <div className="container-wide"><SituationFinder /></div>
    </section>
    {page.faqs && page.faqs.length > 0 && (
      <section className="section-y-sm"><div className="container-wide"><Faq faqs={page.faqs} /></div></section>
    )}
    <ContactBand />
  </>
);
