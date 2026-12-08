import React from 'react';
import { PageData } from '../../types';
import { ContentSections } from '../SectionContentRenderer';
import { Faq, LinkList, NextSteps, PageHeader } from '../ui';
import { TableOfContents } from './StandardPageTemplate';
import { getNextSteps, getSituationForSlug } from '../../data/journeys';
import { readingTime } from '../../lib/content';

/**
 * Wissensbeitrag (Level 3 – Vertiefung).
 * Redaktionelles Layout mit schmaler Lesespalte, Lesezeit, Inhaltsverzeichnis
 * und einem Abschluss, der zurück in die geführte Journey leitet.
 */
export const ArticlePageTemplate: React.FC<{ page: PageData }> = ({ page }) => {
  const situation = getSituationForSlug(page.slug);
  const related = page.internalLinks.filter((l) => l.url !== '/kontakt/');
  return (
    <>
      <PageHeader
        tone="plain"
        breadcrumbs={page.breadcrumbs}
        kicker={page.isLegacy ? 'Wissen · Impulse' : 'Wissen · Fachbeitrag'}
        title={page.h1}
        lead={page.lead}
        meta={
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            <span>{readingTime(page)}</span>
            {!page.isLegacy && <span>Mit Quellenangaben im Text</span>}
            {situation && (
              <a href={situation.topic} className="link">
                Zum Thema: {situation.label}
              </a>
            )}
          </span>
        }
      />

      <div className="container-wide section-y-sm">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <TableOfContents titles={page.sections.map((s) => s.title)} />
          </aside>
          <article className="lg:col-span-8 lg:col-start-5">
            <ContentSections sections={page.sections} />
            <p className="mt-14 border-t border-line pt-6 text-small text-subtle max-w-[68ch]">
              Dieser Beitrag dient der allgemeinen Orientierung und ersetzt keine rechtliche, medizinische oder
              psychologische Beratung im Einzelfall.
            </p>
          </article>
        </div>
      </div>

      {page.faqs && page.faqs.length > 0 && (
        <section className="section-y-sm border-t border-line">
          <div className="container-wide grid lg:grid-cols-12">
            <div className="lg:col-span-8 lg:col-start-5">
              <Faq faqs={page.faqs} />
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section-y-sm border-t border-line" aria-labelledby="weiterlesen">
          <div className="container-wide grid gap-8 lg:grid-cols-12">
            <h2 id="weiterlesen" className="lg:col-span-4 text-h2 font-bold">
              Weiterlesen
            </h2>
            <div className="lg:col-span-8">
              <LinkList items={related.map((l) => ({ url: l.url, title: l.title || undefined }))} />
            </div>
          </div>
        </section>
      )}

      <NextSteps steps={getNextSteps(page.slug)} />
    </>
  );
};
