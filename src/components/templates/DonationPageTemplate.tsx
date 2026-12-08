import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PageData } from '../../types';
import { ContentSections } from '../SectionContentRenderer';
import { Faq, LinkList, NextSteps, WorldHero } from '../ui';
import { WORLD_THEMES } from '../../lib/worlds';
import { getNextSteps } from '../../data/journeys';
import { SITE } from '../../data/site';

/**
 * Spendenseite. Korrektur gegenüber Vorversion: Es wird die belegte IBAN der bisherigen Website
 * verwendet (vorher Platzhalter «CH89 0077 7000 1234 5678 9 / GKB»), keine unbelegte «100 %»-Aussage,
 * kein Begriff «Härtefall-Fonds» (siehe 92_offene_punkte_und_fachpruefung.txt, Punkt 3.4).
 */

const PURPOSES = ['Allgemeine Unterstützung', 'Direkte Fallhilfe', 'Härtefälle'];

const DonationBox: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.donation.ibanRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* Zwischenablage nicht verfügbar – IBAN bleibt markierbar */
    }
  };
  return (
    <div className="on-dark bg-deep-blue p-8 text-white sm:p-10">
      <h2 className="font-display text-h2 text-white">Spendenkonto</h2>
      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-label font-bold text-sky-blue">IBAN</dt>
          <dd className="mt-1 flex flex-wrap items-center gap-3">
            <span className="font-display text-[1.75rem] leading-tight tracking-wide text-white select-all">{SITE.donation.iban}</span>
            <button
              type="button"
              onClick={copy}
              className="inline-flex min-h-11 items-center gap-1.5 bg-sky-blue px-4 text-small font-bold text-deep-blue hover:bg-white"
            >
              {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
              {copied ? 'Kopiert' : 'IBAN kopieren'}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'IBAN in die Zwischenablage kopiert' : ''}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-label font-bold text-sky-blue">Kontoinhaberin</dt>
          <dd className="mt-1 text-white">{SITE.donation.beneficiary}</dd>
        </div>
        <div>
          <dt className="text-label font-bold text-sky-blue">Bank</dt>
          <dd className="mt-1 text-white">{SITE.donation.bank}</dd>
        </div>
      </dl>

      <fieldset className="mt-6">
        <legend className="text-small font-bold text-white">Zahlungszweck (optional im E-Banking angeben)</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {PURPOSES.map((p) => (
            <label
              key={p}
              className={`cursor-pointer rounded-md px-3.5 py-2 text-small font-semibold ring-1 ring-inset transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-action ${
                purpose === p ? 'bg-sky-blue text-deep-blue ring-sky-blue' : 'bg-transparent text-white ring-white/60 hover:ring-white'
              }`}
            >
              <input type="radio" name="zweck" value={p} checked={purpose === p} onChange={() => setPurpose(p)} className="sr-only" />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-6 text-small text-on-dark-subtle">
        Damit Ihre Spende ohne Gebührenabzug ankommt, sind ausschliesslich Zahlungen per E-Banking möglich.
      </p>
      <div className="mt-6 border-t border-white/25 pt-5">
        <p className="font-semibold text-white">Gönnerin oder Gönner werden</p>
        <p className="mt-1 text-small text-on-dark-subtle">Wir senden Ihnen jährlich einen Einzahlungsschein per E-Mail.</p>
        <a
          href={`mailto:${SITE.email}?subject=${encodeURIComponent('Gönnerschaft Pro Laboris')}`}
          className="mt-4 inline-flex min-h-14 w-full items-center justify-center bg-emotional px-6 font-semibold text-body hover:bg-emotional-hover"
        >
          Per E-Mail anmelden
        </a>
      </div>
    </div>
  );
};

export const DonationPageTemplate: React.FC<{ page: PageData }> = ({ page }) => {
  const related = page.internalLinks.filter((l) => l.url !== '/kontakt/');
  return (
    <>
      <WorldHero theme={WORLD_THEMES.unterstuetzen} breadcrumbs={page.breadcrumbs} kicker="Unterstützen" title={<>Spenden &amp; <span className="mark mark-white">Förderbeiträge</span></>} lead={page.lead} size="lg" />
      <div className="container-wide section-y-sm">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContentSections sections={page.sections} />
          </div>
          <aside className="lg:col-span-5 order-first lg:order-none lg:-mt-40 relative z-10" aria-label="Spendenkonto">
            <div className="lg:sticky lg:top-36">
              <DonationBox />
            </div>
          </aside>
        </div>
      </div>
      {page.faqs && page.faqs.length > 0 && (
        <section className="section-y-sm border-t-2 border-deep-blue">
          <div className="container-wide"><Faq faqs={page.faqs} /></div>
        </section>
      )}
      {related.length > 0 && (
        <section className="section-y-sm bg-paper" aria-labelledby="passend-dazu">
          <div className="container-wide grid gap-8 lg:grid-cols-12">
            <h2 id="passend-dazu" className="lg:col-span-4 font-display text-h2">
              Passend dazu
            </h2>
            <div className="lg:col-span-8">
              <LinkList items={related.map((l) => ({ url: l.url, title: l.title }))} />
            </div>
          </div>
        </section>
      )}
      <NextSteps steps={getNextSteps(page.slug)} title="Weitere Möglichkeiten" intro="Transparenz zur Mittelverwendung und weitere Förderwege." />
    </>
  );
};
