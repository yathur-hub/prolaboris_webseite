import React from 'react';
import { PageData } from '../../types';
import { ContentSections, slugify } from '../SectionContentRenderer';
import { Button, EmergencyNotice, Faq, LinkList, NextSteps, WorldHero } from '../ui';
import { getNextSteps, getSituationForSlug, getWorld, WorldId } from '../../data/journeys';
import { WORLD_THEMES } from '../../lib/worlds';
import { SITE } from '../../data/site';

/**
 * Page Archetypes V2 (docs/website-redesign-v2/08_page_archetypes.md)
 *  situation  – Themenseiten: Primary-Blue-Statement → «Kurz gesagt» auf Sky → Lektüre → Wegmarken
 *  help       – Hilfe/Beratung: Sky-Kopf, schmale Lesespalte, ständige Beratungs-Spalte
 *  org        – Organisation: Deep-Blue-Kopf mit Illustration im Duoton, Inhaltsverzeichnis
 *  support    – Förderung: Warm-Yellow-Kopf, Spenden-Spalte
 *  reference  – Wissen-Kategorie & Rechtliches: Paper-Kopf, ruhiges Lesen
 */

export const WORLD_LABEL: Record<WorldId, string> = Object.fromEntries(
  Object.entries(WORLD_THEMES).map(([k, v]) => [k, v.label]),
) as Record<WorldId, string>;

export type Archetype = 'situation' | 'help' | 'org' | 'support' | 'reference';

export function archetypeFor(page: PageData): Archetype {
  const w = getWorld(page.slug);
  if (w === 'themen') return 'situation';
  if (w === 'hilfe') return 'help';
  if (w === 'ueber') return 'org';
  if (w === 'unterstuetzen') return 'support';
  return 'reference';
}

/** Inhaltsverzeichnis – Desktop sticky, Mobile aufklappbar */
export const TableOfContents: React.FC<{ titles: string[] }> = ({ titles }) => {
  if (titles.length < 3) return null;
  const list = (
    <ol className="border-t-2 border-deep-blue">
      {titles.map((t, i) => (
        <li key={t} className="border-b border-line">
          <a href={`#${slugify(t)}`} className="grid grid-cols-[1.75rem_1fr] gap-2 py-2.5 text-small text-body hover:text-primary-blue">
            <span className="font-display text-primary-blue">{i + 1}</span>
            <span>{t}</span>
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <>
      <details className="lg:hidden border-y-2 border-deep-blue py-4">
        <summary className="cursor-pointer font-bold text-ink">Inhalt dieser Seite</summary>
        <div className="mt-4">{list}</div>
      </details>
      <nav aria-label="Inhalt dieser Seite" className="hidden lg:block sticky top-36">
        <p className="mb-3 text-label font-bold text-ink">Auf dieser Seite</p>
        {list}
      </nav>
    </>
  );
};

/** «Kurz gesagt» – Level 1 auf Situationsseiten, vollflächig auf Sky */
const InBrief: React.FC<{ slug: string }> = ({ slug }) => {
  const s = getSituationForSlug(slug);
  if (!s || s.topic !== slug) return null;
  return (
    <section aria-labelledby="kurz-gesagt" className="on-sky bg-sky-blue text-deep-blue">
      <div className="container-wide section-y-sm grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="kurz-gesagt" className="kicker">Kurz gesagt</h2>
          <p className="mt-6 font-display text-h2">{s.framing}</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-label font-bold">Typische Anzeichen</p>
          <ol className="mt-4 border-t-2 border-deep-blue">
            {s.signs.map((x, i) => (
              <li key={x} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-deep-blue/25 py-5">
                <span className="font-display text-[1.75rem] text-primary-blue">0{i + 1}</span>
                <span className="text-index font-medium">{x}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-small">
            Unten finden Sie eine ausführliche Einordnung. Sie können aber auch direkt{' '}
            <a href={`/kontakt/?anliegen=${s.id}`} className="font-bold underline underline-offset-4">eine kostenlose Beratung anfragen</a>.
          </p>
        </div>
      </div>
    </section>
  );
};

/** Ständige Beratungs-Spalte auf Hilfeseiten */
const HelpRail: React.FC = () => (
  <aside aria-label="Beratung anfragen" className="on-dark sticky top-36 bg-deep-blue p-8 text-white">
    <p className="font-display text-statement text-white">Lieber direkt mit jemandem sprechen?</p>
    <p className="mt-4 text-small text-on-dark-subtle">Kostenlos, vertraulich und unabhängig von Ihrem Arbeitgeber. {SITE.responseTime}</p>
    <Button href="/kontakt/" variant="onDark" className="mt-6 w-full">Beratung anfragen</Button>
  </aside>
);

/** Spenden-Spalte auf Förderseiten */
const SupportRail: React.FC = () => (
  <aside aria-label="Spenden" className="sticky top-36 bg-warm-yellow p-8 text-body">
    <p className="font-display text-statement text-deep-blue">Ihr Beitrag ermöglicht kostenlose Orientierung.</p>
    <p className="mt-4 text-small">Spendenkonto {SITE.donation.bank}</p>
    <p className="font-bold tracking-wide">{SITE.donation.iban}</p>
    <Button href="/unterstuetzen/spenden/" variant="emotional" className="mt-6 w-full">Jetzt spenden</Button>
  </aside>
);

interface StandardPageTemplateProps {
  page: PageData;
  extra?: React.ReactNode;
  kicker?: string;
}

export const StandardPageTemplate: React.FC<StandardPageTemplateProps> = ({ page, extra, kicker }) => {
  const world = getWorld(page.slug);
  const theme = WORLD_THEMES[world];
  const type = archetypeFor(page);
  const situation = getSituationForSlug(page.slug);
  const showSafety = page.hasEmergencyNotice || (situation?.safetyNote && situation.topic === page.slug);
  const related = page.internalLinks.filter((l) => l.url !== '/kontakt/' && l.url !== page.slug);
  const steps = getNextSteps(page.slug);
  const intro = page.ctaBlock?.text && page.ctaBlock.text.length < 260 ? page.ctaBlock.text : undefined;
  const titles = page.sections.map((s) => s.title);
  const illustration = page.headerImage && !page.headerImage.url.includes('10_themen_illustration_abstrakt') ? page.headerImage : undefined;

  const actions =
    type === 'situation' ? (
      <>
        <Button href={`/kontakt/?anliegen=${situation?.id ?? ''}`} variant="onDark">Beratung anfragen</Button>
        <Button href="/hilfe/so-funktioniert-die-unterstuetzung/" variant="onDarkSecondary" arrow={false}>So läuft es ab</Button>
      </>
    ) : type === 'help' ? (
      <Button href="/kontakt/" variant="onSky">Beratung anfragen</Button>
    ) : type === 'support' && page.slug !== '/unterstuetzen/spenden/' ? (
      <Button href="/unterstuetzen/spenden/" variant="onSky">Jetzt spenden</Button>
    ) : null;

  const aside = type === 'situation' && situation && situation.topic === page.slug ? (
    <blockquote className="border-l-[6px] border-sky-blue pl-6">
      <p className="font-display text-statement italic text-white">«{situation.statement}»</p>
      <footer className="mt-3 text-small text-on-dark-subtle">So beschreiben viele ihre Lage, bevor sie sich melden.</footer>
    </blockquote>
  ) : illustration && (type === 'org' || type === 'help' || type === 'support') ? (
    <div className={type === 'org' ? 'bg-sky-blue' : 'bg-white/60'}>
      <img src={illustration.url} alt={illustration.alt} loading="eager" decoding="async" className="w-full mix-blend-multiply" />
    </div>
  ) : undefined;

  const rail = type === 'help' ? <HelpRail /> : type === 'support' ? <SupportRail /> : null;

  return (
    <>
      <WorldHero
        theme={theme}
        breadcrumbs={page.breadcrumbs}
        kicker={kicker ?? theme.label}
        title={page.h1}
        lead={page.lead}
        actions={actions}
        aside={aside}
        size={type === 'situation' ? 'lg' : type === 'reference' ? 'md' : 'md'}
      />

      {type === 'situation' && <InBrief slug={page.slug} />}

      <div className="container-wide section-y-sm">
        <div className="grid gap-12 lg:grid-cols-12">
          {rail ? (
            <>
              <div className="lg:col-span-7 space-y-12">
                {showSafety && <EmergencyNotice />}
                <TableOfContents titles={titles} />
                <ContentSections sections={page.sections} />
              </div>
              <div className="lg:col-span-4 lg:col-start-9">{rail}</div>
            </>
          ) : (
            <>
              <aside className="lg:col-span-3"><TableOfContents titles={titles} /></aside>
              <div className="lg:col-span-8 lg:col-start-5 space-y-12">
                {showSafety && <EmergencyNotice />}
                <ContentSections sections={page.sections} />
              </div>
            </>
          )}
        </div>
      </div>

      {extra}

      {page.faqs && page.faqs.length > 0 && (
        <section className="section-y-sm border-t-2 border-deep-blue">
          <div className="container-wide"><Faq faqs={page.faqs} /></div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section-y-sm bg-paper" aria-labelledby="passend-dazu">
          <div className="container-wide grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="passend-dazu" className="font-display text-h2">Passend dazu</h2>
              <p className="mt-4 text-subtle">Ausgewählte Seiten, die an dieses Thema anschliessen.</p>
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
