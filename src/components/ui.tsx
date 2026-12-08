import React, { useId } from 'react';
import { ArrowRight, ArrowUpRight, Phone, Plus } from 'lucide-react';
import { ALL_PAGES, getPageBySlug } from '../data/pagesData';
import { EMERGENCY } from '../data/site';
import type { NextStep } from '../data/journeys';
import type { WorldTheme } from '../lib/worlds';

/* ==========================================================================
   Design System V2 «Markiert» – Komponenten
   ========================================================================== */

/* ---------- Button ---------- */
type ButtonVariant = 'primary' | 'emotional' | 'secondary' | 'onDark' | 'onDarkSecondary' | 'onSky';

const buttonBase =
  'group/btn relative inline-flex items-center justify-between gap-6 font-semibold text-[1rem] leading-tight ' +
  'min-h-14 pl-6 pr-5 py-3.5 transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-calm)] select-none ' +
  'disabled:opacity-60 disabled:cursor-not-allowed';

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-primary-blue text-white hover:bg-deep-blue',
  emotional: 'bg-emotional text-body hover:bg-emotional-hover',
  secondary: 'bg-transparent text-deep-blue shadow-[inset_0_0_0_1.5px_var(--color-deep-blue)] hover:bg-deep-blue hover:text-white',
  onDark: 'bg-white text-deep-blue hover:bg-sky-blue',
  onDarkSecondary: 'text-white shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.6)] hover:shadow-[inset_0_0_0_1.5px_#fff] hover:bg-white/10',
  onSky: 'bg-deep-blue text-white hover:bg-primary-blue',
};

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  children: React.ReactNode;
  className?: string;
  arrow?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', href, children, className = '', arrow = true, type = 'button', onClick, disabled }) => {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight aria-hidden="true" className="size-[1.125rem] shrink-0 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1" />
      )}
    </>
  );
  if (href) return <a href={href} className={cls}>{content}</a>;
  return <button type={type} className={cls} onClick={onClick} disabled={disabled}>{content}</button>;
};

/** Textlink mit Pfeil und Markierung beim Hover */
export const ArrowLink: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({ href, children, className = '' }) => (
  <a href={href} className={`group inline-flex items-center gap-2 font-semibold text-current ${className}`}>
    <span className="bg-[linear-gradient(var(--color-marker),var(--color-marker))] bg-no-repeat bg-[length:100%_2px] bg-[position:0_100%] pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_0.45em]">
      {children}
    </span>
    <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
  </a>
);

/* ---------- Breadcrumb ---------- */
export const Breadcrumb: React.FC<{ items?: { title: string; url: string }[]; className?: string }> = ({ items, className = '' }) => {
  if (!items || items.length < 2) return null;
  return (
    <nav aria-label="Brotkrumen" className={`text-label font-medium ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.url + i} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {last ? (
                <span aria-current="page" className="line-clamp-1">{item.title}</span>
              ) : (
                <a href={item.url} className="underline decoration-current/40 underline-offset-4 hover:decoration-current">{item.title}</a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

/* ---------- WorldHero – Seitenkopf als vollflächiges Themenwelt-Feld ---------- */
interface WorldHeroProps {
  theme: WorldTheme;
  breadcrumbs?: { title: string; url: string }[];
  kicker?: string;
  title: React.ReactNode;
  lead?: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  meta?: React.ReactNode;
  size?: 'xl' | 'lg' | 'md';
  children?: React.ReactNode;
}

export const WorldHero: React.FC<WorldHeroProps> = ({ theme, breadcrumbs, kicker, title, lead, actions, aside, meta, size = 'lg', children }) => {
  const titleSize = size === 'xl' ? 'text-mega' : size === 'lg' ? 'text-display' : 'text-h1';
  return (
    <header className={`${theme.field} ${theme.text} ${theme.context} relative overflow-hidden`}>
      <div className="container-wide pt-8 pb-16 sm:pb-24">
        <Breadcrumb items={breadcrumbs} className="mb-14 sm:mb-24" />
        <div className={aside ? 'grid gap-12 lg:grid-cols-12 lg:items-end' : ''}>
          <div className={aside ? 'lg:col-span-8' : 'max-w-[68rem]'}>
            {kicker && <p className="kicker mb-6 rise">{kicker}</p>}
            <h1 className={`font-display ${titleSize} ${theme.text} rise-2`}>{title}</h1>
          </div>
          {aside && <div className="lg:col-span-4 rise-3">{aside}</div>}
        </div>
        {(lead || actions || meta) && (
          <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-12 rise-3">
            {lead && <p className={`text-lead ${theme.lead} lg:col-span-6 max-w-[56ch]`}>{lead}</p>}
            {(actions || meta) && (
              <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-5 lg:items-start lg:justify-end">
                {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
                {meta && <div className="text-small">{meta}</div>}
              </div>
            )}
          </div>
        )}
        {children}
      </div>
    </header>
  );
};

/* ---------- SectionHeading ---------- */
export const SectionHeading: React.FC<{ kicker?: string; title: React.ReactNode; intro?: string; id?: string; className?: string; as?: 'h2' | 'h3'; tone?: 'ink' | 'light' }> = ({
  kicker, title, intro, id, className = '', as = 'h2', tone = 'ink',
}) => {
  const H = as;
  return (
    <div className={`max-w-3xl ${className}`}>
      {kicker && <p className="kicker mb-5">{kicker}</p>}
      <H id={id} className={`font-display ${as === 'h2' ? 'text-h2' : 'text-statement'} ${tone === 'light' ? 'text-white' : 'text-ink'}`}>{title}</H>
      {intro && <p className={`mt-5 text-lead ${tone === 'light' ? 'text-on-dark-subtle' : 'text-subtle'} max-w-[52ch]`}>{intro}</p>}
    </div>
  );
};

/* ---------- LinkList – redaktioneller Index ---------- */
export interface LinkListItem { url: string; title?: string; description?: string; meta?: string }

export function resolveLink(item: LinkListItem): Required<Pick<LinkListItem, 'url' | 'title'>> & LinkListItem {
  const target = getPageBySlug(item.url);
  const title = item.title || target?.h1 || target?.title.replace(/ \| Pro Laboris$/, '') || item.url;
  const description = item.description ?? target?.metaDescription;
  return { ...item, title, description };
}

export const LinkList: React.FC<{ items: LinkListItem[]; columns?: 1 | 2; size?: 'md' | 'lg'; className?: string; numbered?: boolean; tone?: 'ink' | 'light' }> = ({
  items, columns = 1, size = 'md', className = '', numbered = false, tone = 'ink',
}) => {
  const light = tone === 'light';
  return (
    <ul className={`grid ${columns === 2 ? 'md:grid-cols-2 md:gap-x-10' : ''} border-t ${light ? 'border-white/50' : 'border-deep-blue'} ${className}`}>
      {items.map((raw, i) => {
        const item = resolveLink(raw);
        return (
          <li key={item.url} className={`border-b ${light ? 'border-white/25' : 'border-line'}`}>
            <a href={item.url} className={`group grid ${numbered ? 'grid-cols-[2.75rem_1fr_auto]' : 'grid-cols-[1fr_auto]'} items-start gap-x-4 py-5 sm:py-6`}>
              {numbered && <span className={`font-display text-[1.375rem] leading-none pt-1 ${light ? 'text-sky-blue' : 'text-primary-blue'}`}>{String(i + 1).padStart(2, '0')}</span>}
              <span className="min-w-0">
                <span className={`block ${size === 'lg' ? 'font-display text-statement' : 'font-semibold text-[1.125rem] leading-snug'} ${light ? 'text-white' : 'text-ink'}`}>
                  <span className="bg-[linear-gradient(var(--color-marker),var(--color-marker))] bg-no-repeat bg-[length:0%_0.4em] bg-[position:0_90%] transition-[background-size] duration-300 group-hover:bg-[length:100%_0.4em]">
                    {item.title}
                  </span>
                </span>
                {item.description && <span className={`mt-2 block text-small line-clamp-2 ${light ? 'text-on-dark-subtle' : 'text-subtle'}`}>{item.description}</span>}
                {item.meta && <span className={`mt-2 block text-label font-semibold ${light ? 'text-sky-blue' : 'text-primary-blue'}`}>{item.meta}</span>}
              </span>
              <ArrowUpRight aria-hidden="true" className={`mt-1 size-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${light ? 'text-white' : 'text-deep-blue'}`} />
            </a>
          </li>
        );
      })}
    </ul>
  );
};

/* ---------- Hinweise ---------- */
export const EmergencyNotice: React.FC<{ compact?: boolean; className?: string }> = ({ compact, className = '' }) => (
  <aside aria-label="Hinweis für Notfälle" className={`border-l-[6px] border-warm-yellow bg-surface-warm px-5 py-4 text-small text-body ${className}`}>
    <p className="font-bold text-ink">Akute Gefahr für Sie oder andere?</p>
    <p className="mt-1">
      Pro Laboris ist keine Notfallstelle. Bitte wenden Sie sich sofort an{' '}
      {EMERGENCY.map((e, i) => (
        <React.Fragment key={e.number}>
          <a href={`tel:${e.number}`} className="font-bold text-ink underline underline-offset-4 whitespace-nowrap">{e.number}</a> ({e.label}){i < EMERGENCY.length - 1 ? ', ' : ''}
        </React.Fragment>
      ))}
      .
      {!compact && (<>{' '}<a href="/hilfe/grenzen-und-notfaelle/" className="link">Grenzen &amp; Notfälle</a></>)}
    </p>
  </aside>
);

export const InfoNote: React.FC<{ title?: string; children: React.ReactNode; className?: string }> = ({ title, children, className = '' }) => (
  <aside className={`border-l-[6px] border-sky-blue bg-surface-brand px-5 py-4 text-small text-body ${className}`}>
    {title && <p className="font-bold text-ink">{title}</p>}
    <div className={title ? 'mt-1' : ''}>{children}</div>
  </aside>
);

/* ---------- FAQ ---------- */
export const Faq: React.FC<{ faqs: { question: string; answer: string }[]; title?: string; id?: string; intro?: string }> = ({
  faqs, title = 'Häufige Fragen', id = 'haeufige-fragen', intro,
}) => {
  if (!faqs || faqs.length === 0) return null;
  return (
    <section aria-labelledby={id} className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 id={id} className="font-display text-h2">{title}</h2>
        {intro && <p className="mt-4 text-subtle">{intro}</p>}
      </div>
      <div className="lg:col-span-8 border-t border-deep-blue">
        {faqs.map((faq, i) => (
          <details key={i} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[1.1875rem] font-semibold leading-snug text-ink hover:text-primary-blue [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <Plus aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary-blue transition-transform duration-300 ease-[var(--ease-out-expo)] group-open:rotate-45" />
            </summary>
            <div className="pb-7 pr-12 text-body max-w-[66ch]"><LinkifiedText text={faq.answer} /></div>
          </details>
        ))}
      </div>
    </section>
  );
};

/* ---------- LinkifiedText – Seitenverweise im Text werden Links ---------- */
const TITLE_INDEX: { label: string; url: string }[] = (() => {
  const idx = ALL_PAGES.map((p) => ({ label: p.title.replace(/ \| .*$/, ''), url: p.slug }));
  idx.push({ label: 'Über Pro Laboris', url: '/ueber-uns/' });
  idx.push({ label: 'Soforthilfe – nächste Schritte', url: '/hilfe/soforthilfe/' });
  idx.push({ label: 'Grenzen des Angebots & Notfälle', url: '/hilfe/grenzen-und-notfaelle/' });
  idx.push({ label: 'Team & Fachnetzwerk', url: '/ueber-uns/team-und-fachnetzwerk/' });
  idx.push({ label: 'Datenschutz', url: '/ueber-uns/datenschutz/' });
  return idx;
})();

function findPageByLabel(label: string): string | undefined {
  const l = label.trim().toLowerCase();
  return (
    TITLE_INDEX.find((t) => t.label.toLowerCase() === l)?.url ||
    TITLE_INDEX.find((t) => t.label.toLowerCase().startsWith(l) || l.startsWith(t.label.toLowerCase()))?.url
  );
}

export const LinkifiedText: React.FC<{ text: string }> = ({ text }) => {
  const re = /(Seiten?|Bereich|Wissen-Bereich)\s+["„“«]([^"„“»]{2,80})["“”»]/g;
  const parts: React.ReactNode[] = [];
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(text))) {
    const url = findPageByLabel(m[2]);
    if (!url) continue;
    parts.push(text.slice(last, m.index));
    parts.push(<React.Fragment key={k++}>{m[1]}{' '}<a href={url} className="link">«{m[2]}»</a></React.Fragment>);
    last = m.index + m[0].length;
  }
  if (parts.length === 0) return <>{text}</>;
  parts.push(text.slice(last));
  return <>{parts}</>;
};

/* ---------- NextSteps – «Wegmarken»: drei Punkte auf einer Linie ---------- */
export const NextSteps: React.FC<{ steps: NextStep[]; title?: string; intro?: string }> = ({
  steps, title = 'Wie geht es für Sie weiter?', intro = 'Sie entscheiden selbst, wie weit Sie gehen möchten. Jeder dieser Schritte ist freiwillig.',
}) => {
  const id = useId();
  if (steps.length === 0) return null;
  return (
    <section aria-labelledby={id} className="on-dark bg-deep-blue text-white">
      <div className="container-wide section-y-sm">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id={id} className="font-display text-h2 text-white lg:col-span-7">{title}</h2>
          <p className="text-on-dark-subtle lg:col-span-4 lg:col-start-9">{intro}</p>
        </div>
        <ol className="relative mt-14 grid md:grid-cols-3 md:gap-8">
          <span aria-hidden="true" className="absolute left-[1.375rem] top-0 bottom-0 w-px bg-white/30 md:left-0 md:right-0 md:top-[1.375rem] md:bottom-auto md:h-px md:w-auto" />
          {steps.map((step, i) => {
            const target = resolveLink({ url: step.url });
            const isAct = step.kind === 'act';
            const isSupport = step.kind === 'support';
            return (
              <li key={step.url} className="relative pb-10 pl-16 md:pb-0 md:pl-0 md:pt-16">
                <span aria-hidden="true" className={`absolute left-0 top-0 flex size-11 items-center justify-center rounded-full font-display text-[1.25rem] ${isAct ? 'bg-sky-blue text-deep-blue' : isSupport ? 'bg-emotional text-body' : 'bg-deep-blue text-white ring-1 ring-white/60'}`}>
                  {i + 1}
                </span>
                <a href={step.url} className="group block">
                  <span className="block text-label font-bold text-sky-blue">{isAct ? 'Handeln' : isSupport ? 'Unterstützen' : step.kind === 'deepen' ? 'Vertiefen' : 'Verstehen'}</span>
                  <span className="mt-3 block font-display text-statement text-white">
                    <span className="bg-[linear-gradient(rgb(189_229_255/0.35),rgb(189_229_255/0.35))] bg-no-repeat bg-[length:0%_0.4em] bg-[position:0_90%] transition-[background-size] duration-300 group-hover:bg-[length:100%_0.4em]">
                      {step.kind === 'deepen' ? target.title : step.title}
                    </span>
                  </span>
                  <span className="mt-3 block text-small text-on-dark-subtle max-w-[34ch]">{step.text}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-small font-semibold text-white">
                    {isAct ? 'Jetzt anfragen' : 'Weiter'} <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

/* ---------- ContactBand – Einladung auf Primary Blue ---------- */
export const ContactBand: React.FC<{ title?: React.ReactNode; text?: string; primary?: { label: string; href: string }; secondary?: { label: string; href: string } }> = ({
  title = <>Sie müssen Ihre Situation <span className="mark mark-soft">nicht allein</span> einordnen.</>,
  text = 'Schildern Sie uns in ein paar Sätzen, was Sie beschäftigt. Die Erstberatung ist kostenlos, vertraulich und unabhängig von Ihrem Arbeitgeber.',
  primary = { label: 'Beratung anfragen', href: '/kontakt/' },
  secondary = { label: 'So läuft es ab', href: '/hilfe/so-funktioniert-die-unterstuetzung/' },
}) => (
  <section className="on-color bg-primary-blue text-white" aria-label="Kontakt aufnehmen">
    <div className="container-wide section-y-sm grid gap-10 lg:grid-cols-12 lg:items-end">
      <h2 className="font-display text-h1 text-white lg:col-span-8">{title}</h2>
      <div className="lg:col-span-4 space-y-6">
        <p className="text-on-dark-subtle">{text}</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="onDark" href={primary.href}>{primary.label}</Button>
          {secondary && <Button variant="onDarkSecondary" href={secondary.href} arrow={false}>{secondary.label}</Button>}
        </div>
      </div>
    </div>
  </section>
);

/* ---------- PhoneLink ---------- */
export const PhoneLink: React.FC<{ number: string; label: string; className?: string }> = ({ number, label, className = '' }) => (
  <a href={`tel:${number}`} className={`inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 ${className}`}>
    <Phone aria-hidden="true" className="size-3.5" />
    <span>{number} <span className="sr-only">{label}</span></span>
  </a>
);

/* ---------- Logo ---------- */
export const Logo: React.FC<{ className?: string }> = ({ className = 'h-5 sm:h-6 w-auto' }) => (
  <picture>
    <source srcSet="/logo.avif" type="image/avif" />
    <img src="/logo.png" alt="Pro Laboris" width={172} height={24} className={className} />
  </picture>
);
