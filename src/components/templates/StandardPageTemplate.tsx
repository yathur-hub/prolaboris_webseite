import React from 'react';
import { PageData } from '../../types';
import { ContentSections, slugify } from '../SectionContentRenderer';
import { Button, EmergencyNotice, Faq, LinkList, NextSteps, PageHeader } from '../ui';
import { getNextSteps, getSituationForSlug, getWorld, WorldId } from '../../data/journeys';

/**
 * Standard-Template für Informations-, Themen-, Hilfe-, Vertrauens- und Organisationsseiten.
 * Aufbau (Progressive Disclosure):
 *   Seitenkopf → (Themenseite: «Kurz gesagt») → Inhaltsverzeichnis + Inhalt
 *   → Häufige Fragen → Passend dazu → Ihr nächster Schritt
 */

export const WORLD_LABEL: Record<WorldId, string> = {
  start: '',
  hilfe: 'Hilfe finden',
  themen: 'Ihre Situation',
  wissen: 'Wissen',
  unterstuetzen: 'Unterstützen',
  ueber: 'Über Pro Laboris',
  kontakt: 'Kontakt',
  rechtliches: 'Rechtliches',
};

/** Inhaltsverzeichnis – Desktop: sticky Seitenleiste, Mobile: aufklappbar */
export const TableOfContents: React.FC<{ titles: string[] }> = ({ titles }) => {
  if (titles.length < 3) return null;
  const list = (
    <ol className="space-y-1 border-l border-line">
      {titles.map((t) => (
        <li key={t}>
          <a
            href={`#${slugify(t)}`}
            className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-small text-subtle hover:border-action hover:text-action"
          >
            {t}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <>
      <details className="lg:hidden rounded-md bg-surface px-5 py-4">
        <summary className="cursor-pointer font-semibold text-ink">Inhalt dieser Seite</summary>
        <div className="mt-4">{list}</div>
      </details>
      <nav aria-label="Inhalt dieser Seite" className="hidden lg:block sticky top-32">
        <p className="mb-3 text-small font-semibold text-ink">Auf dieser Seite</p>
        {list}
      </nav>
    </>
  );
};

/** Level 1 auf Themenseiten: Wiedererkennen + Einordnen, bevor die Vertiefung beginnt */
const InBrief: React.FC<{ slug: string }> = ({ slug }) => {
  const s = getSituationForSlug(slug);
  if (!s || s.topic !== slug) return null;
  return (
    <section aria-labelledby="kurz-gesagt" className="rounded-lg bg-surface-brand p-6 sm:p-8">
      <h2 id="kurz-gesagt" className="text-h3 font-bold">
        Kurz gesagt
      </h2>
      <p className="mt-3 text-body">{s.framing}</p>
      <p className="mt-5 text-small font-semibold text-ink">Typische Anzeichen</p>
      <ul className="mt-2 space-y-1.5">
        {s.signs.map((x) => (
          <li key={x} className="relative pl-6">
            <span aria-hidden="true" className="absolute left-0 top-[0.72em] h-0.5 w-3 rounded bg-brand-coral" />
            {x}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-small text-subtle">
        Unten finden Sie eine ausführliche Einordnung. Sie können aber auch direkt{' '}
        <a href="/kontakt/" className="link">
          eine kostenlose Beratung anfragen
        </a>
        .
      </p>
    </section>
  );
};

interface StandardPageTemplateProps {
  page: PageData;
  /** Zusatzblock nach dem Inhalt (z. B. Beitragsliste einer Wissenskategorie) */
  extra?: React.ReactNode;
  kicker?: string;
}

export const StandardPageTemplate: React.FC<StandardPageTemplateProps> = ({ page, extra, kicker }) => {
  const world = getWorld(page.slug);
  const situation = getSituationForSlug(page.slug);
  const showSafety = page.hasEmergencyNotice || (situation?.safetyNote && situation.topic === page.slug);
  const isSupport = world === 'unterstuetzen';
  // Wiederholte, rein dekorative Illustration auf allen Themenseiten nicht im Kopf zeigen
  const headerImage =
    page.headerImage && !page.headerImage.url.includes('10_themen_illustration_abstrakt') ? page.headerImage : undefined;

  const actions =
    world === 'hilfe' || world === 'themen' ? (
      <>
        <Button href="/kontakt/" arrow>
          Beratung anfragen
        </Button>
        {world === 'themen' && (
          <Button href="/hilfe/so-funktioniert-die-unterstuetzung/" variant="secondary">
            So läuft die Unterstützung ab
          </Button>
        )}
      </>
    ) : isSupport && page.slug !== '/unterstuetzen/spenden/' ? (
      <Button href="/unterstuetzen/spenden/" variant="emotional" arrow>
        Jetzt spenden
      </Button>
    ) : null;

  const related = page.internalLinks.filter((l) => l.url !== '/kontakt/' && l.url !== page.slug);
  const steps = getNextSteps(page.slug);
  const intro = page.ctaBlock?.text && page.ctaBlock.text.length < 260 ? page.ctaBlock.text : undefined;

  return (
    <>
      <PageHeader
        breadcrumbs={page.breadcrumbs}
        kicker={kicker ?? WORLD_LABEL[world]}
        title={page.h1}
        lead={page.lead}
        actions={actions}
        tone={isSupport ? 'warm' : 'brand'}
        aside={
          headerImage ? (
            <img
              src={headerImage.url}
              alt={headerImage.alt}
              loading="eager"
              decoding="async"
              className="w-full max-w-md mx-auto rounded-lg"
            />
          ) : undefined
        }
      />

      <div className="container-wide section-y-sm">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3 lg:order-1 order-1">
            <TableOfContents titles={page.sections.map((s) => s.title)} />
          </aside>
          <div className="lg:col-span-8 lg:col-start-5 order-2 space-y-12">
            {showSafety && <EmergencyNotice />}
            <InBrief slug={page.slug} />
            <ContentSections sections={page.sections} />
          </div>
        </div>
      </div>

      {extra}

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
        <section className="section-y-sm border-t border-line" aria-labelledby="passend-dazu">
          <div className="container-wide grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="passend-dazu" className="text-h2 font-bold">
                Passend dazu
              </h2>
              <p className="mt-3 text-body text-subtle">Ausgewählte Seiten, die an dieses Thema anschliessen.</p>
            </div>
            <div className="lg:col-span-8">
              <LinkList items={related.map((l) => ({ url: l.url, title: l.title || undefined }))} columns={related.length > 4 ? 2 : 1} />
            </div>
          </div>
        </section>
      )}

      <NextSteps steps={steps} intro={intro} />
    </>
  );
};
