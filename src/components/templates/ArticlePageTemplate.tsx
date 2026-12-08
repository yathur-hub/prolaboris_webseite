import React from 'react';
import { PageData } from '../../types';
import { ContentSections } from '../SectionContentRenderer';
import { Breadcrumb, Faq, LinkList, NextSteps } from '../ui';
import { TableOfContents } from './StandardPageTemplate';
import { getNextSteps, getSituationForSlug } from '../../data/journeys';
import { readingTime } from '../../lib/content';

/**
 * Archetyp «Wissensbeitrag» – Magazinlayout:
 * Serif-Titel über volle Breite, Vorspann in Serif, Metazeile zwischen Linien,
 * Inhaltsverzeichnis links, Lesespalte rechts.
 */
export const ArticlePageTemplate: React.FC<{ page: PageData }> = ({ page }) => {
  const situation = getSituationForSlug(page.slug);
  const related = page.internalLinks.filter((l) => l.url !== '/kontakt/');
  return (
    <>
      <header className="bg-paper">
        <div className="container-wide pt-8 pb-14 sm:pb-20">
          <Breadcrumb items={page.breadcrumbs} className="mb-14 text-subtle sm:mb-24" />
          <p className="kicker rise">{page.isLegacy ? 'Wissen · Impulse' : 'Wissen · Fachbeitrag'}</p>
          <h1 className="mt-6 max-w-[20ch] font-display text-display text-ink rise-2">{page.h1}</h1>
          <div className="mt-12 grid gap-8 border-t-2 border-deep-blue pt-8 lg:grid-cols-12 rise-3">
            <p className="font-display text-statement text-ink lg:col-span-8">{page.lead}</p>
            <dl className="grid grid-cols-2 gap-4 text-small lg:col-span-3 lg:col-start-10 lg:grid-cols-1">
              <div><dt className="text-label font-bold text-primary-blue">Lesezeit</dt><dd>{readingTime(page).replace(' Lesezeit', '')}</dd></div>
              {!page.isLegacy && <div><dt className="text-label font-bold text-primary-blue">Quellen</dt><dd>im Text angegeben</dd></div>}
              {situation && <div><dt className="text-label font-bold text-primary-blue">Zum Thema</dt><dd><a href={situation.topic} className="link">{situation.label}</a></dd></div>}
            </dl>
          </div>
        </div>
      </header>

      <div className="container-wide section-y-sm">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3"><TableOfContents titles={page.sections.map((s) => s.title)} /></aside>
          <article className="lg:col-span-8 lg:col-start-5">
            <ContentSections sections={page.sections} />
            <p className="mt-16 border-t-2 border-deep-blue pt-6 text-small text-subtle max-w-[68ch]">
              Dieser Beitrag dient der allgemeinen Orientierung und ersetzt keine rechtliche, medizinische oder psychologische Beratung im Einzelfall.
            </p>
          </article>
        </div>
      </div>

      {page.faqs && page.faqs.length > 0 && (
        <section className="section-y-sm bg-paper"><div className="container-wide"><Faq faqs={page.faqs} /></div></section>
      )}

      {related.length > 0 && (
        <section className="section-y-sm" aria-labelledby="weiterlesen">
          <div className="container-wide grid gap-10 lg:grid-cols-12">
            <h2 id="weiterlesen" className="font-display text-h2 lg:col-span-4">Weiterlesen</h2>
            <div className="lg:col-span-8"><LinkList size="lg" items={related.map((l) => ({ url: l.url, title: l.title || undefined }))} /></div>
          </div>
        </section>
      )}

      <NextSteps steps={getNextSteps(page.slug)} />
    </>
  );
};
