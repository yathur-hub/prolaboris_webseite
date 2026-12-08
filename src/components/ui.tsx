import React, { useId } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Phone } from 'lucide-react';
import { ALL_PAGES, getPageBySlug } from '../data/pagesData';
import { EMERGENCY } from '../data/site';
import type { NextStep } from '../data/journeys';

/* ==========================================================================
   Button – eine Komponente, vier Varianten (Brand Manual Kap. 7)
   primary   – wichtigste Handlung (Primary Blue, 7.0:1)
   emotional – Spenden / Mitmachen (Coral mit dunklem Text, 4.7:1)
   secondary – ergänzende Handlung (Kontur)
   onDark    – auf Deep-Blue-Flächen
   ========================================================================== */

type ButtonVariant = 'primary' | 'emotional' | 'secondary' | 'onDark' | 'onDarkSecondary';

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold text-[1rem] leading-tight ' +
  'min-h-12 px-6 py-3 transition-colors duration-150 ease-[var(--ease-calm)] select-none ' +
  'disabled:opacity-60 disabled:cursor-not-allowed';

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-action text-white hover:bg-action-hover',
  emotional: 'bg-emotional text-body hover:bg-emotional-hover',
  secondary: 'bg-canvas text-action ring-1 ring-inset ring-action/40 hover:ring-action hover:bg-action-soft',
  onDark: 'bg-white text-deep-blue hover:bg-sky-blue',
  onDarkSecondary: 'text-white ring-1 ring-inset ring-white/50 hover:ring-white hover:bg-white/10',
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

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  href,
  children,
  className = '',
  arrow = false,
  type = 'button',
  onClick,
  disabled,
}) => {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden="true" className="size-4 shrink-0" />}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
};

/** Textlink mit Pfeil – für «weiter»-Aktionen innerhalb von Inhalten */
export const ArrowLink: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({
  href,
  children,
  className = '',
}) => (
  <a href={href} className={`group inline-flex items-center gap-1.5 font-semibold text-action hover:text-action-hover ${className}`}>
    <span className="underline decoration-action/30 underline-offset-4 group-hover:decoration-current">{children}</span>
    <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
  </a>
);

/* ==========================================================================
   Breadcrumb – Orientierung «Wo bin ich?»
   ========================================================================== */

export const Breadcrumb: React.FC<{ items?: { title: string; url: string }[] }> = ({ items }) => {
  if (!items || items.length < 2) return null;
  return (
    <nav aria-label="Brotkrumen" className="text-meta text-subtle">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.url + i} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-faint" />}
              {last ? (
                <span aria-current="page" className="text-body line-clamp-1">
                  {item.title}
                </span>
              ) : (
                <a href={item.url} className="hover:text-action hover:underline underline-offset-4">
                  {item.title}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

/* ==========================================================================
   PageHeader – ein einheitlicher Seitenkopf für alle Templates
   ========================================================================== */

interface PageHeaderProps {
  breadcrumbs?: { title: string; url: string }[];
  kicker?: string;
  title: string;
  lead?: string;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  tone?: 'brand' | 'plain' | 'warm';
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  breadcrumbs,
  kicker,
  title,
  lead,
  meta,
  actions,
  aside,
  tone = 'brand',
}) => {
  const bg = tone === 'brand' ? 'bg-surface-brand' : tone === 'warm' ? 'bg-surface-warm' : 'bg-canvas';
  return (
    <header className={`${bg} border-b border-line`}>
      <div className="container-wide pt-6 pb-12 sm:pt-8 sm:pb-16">
        <Breadcrumb items={breadcrumbs} />
        <div className={`mt-8 sm:mt-12 grid gap-10 ${aside ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-3xl'}>
            {kicker && <p className="kicker mb-4">{kicker}</p>}
            <h1 className="text-h1 font-bold">{title}</h1>
            {lead && <p className="mt-6 text-lead text-body max-w-[62ch]">{lead}</p>}
            {meta && <div className="mt-6 text-small text-subtle">{meta}</div>}
            {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </header>
  );
};

/* ==========================================================================
   SectionHeading – Überschrift + optionale Einleitung
   ========================================================================== */

export const SectionHeading: React.FC<{
  kicker?: string;
  title: string;
  intro?: string;
  id?: string;
  className?: string;
  as?: 'h2' | 'h3';
}> = ({ kicker, title, intro, id, className = '', as = 'h2' }) => {
  const H = as;
  return (
    <div className={`max-w-3xl ${className}`}>
      {kicker && <p className="kicker mb-3">{kicker}</p>}
      <H id={id} className={as === 'h2' ? 'text-h2 font-bold' : 'text-h3 font-semibold'}>
        {title}
      </H>
      {intro && <p className="mt-4 text-lead text-subtle">{intro}</p>}
    </div>
  );
};

/* ==========================================================================
   LinkList – redaktionelle Liste statt Kartenraster.
   Beschreibung wird automatisch aus der Zielseite ergänzt, falls nicht gesetzt.
   ========================================================================== */

export interface LinkListItem {
  url: string;
  title?: string;
  description?: string;
  meta?: string;
}

export function resolveLink(item: LinkListItem): Required<Pick<LinkListItem, 'url' | 'title'>> & LinkListItem {
  const target = getPageBySlug(item.url);
  const title = item.title || target?.h1 || target?.title.replace(/ \| Pro Laboris$/, '') || item.url;
  const description = item.description ?? target?.metaDescription;
  return { ...item, title, description };
}

export const LinkList: React.FC<{
  items: LinkListItem[];
  columns?: 1 | 2;
  size?: 'md' | 'lg';
  className?: string;
}> = ({ items, columns = 1, size = 'md', className = '' }) => (
  <ul className={`grid ${columns === 2 ? 'md:grid-cols-2 md:gap-x-12' : ''} border-t border-line ${className}`}>
    {items.map((raw) => {
      const item = resolveLink(raw);
      return (
        <li key={item.url} className="border-b border-line">
          <a href={item.url} className="group flex items-start justify-between gap-6 py-5 sm:py-6">
            <span className="min-w-0">
              <span
                className={`block font-semibold text-ink group-hover:text-action transition-colors ${
                  size === 'lg' ? 'text-h3' : 'text-[1.125rem] leading-snug'
                }`}
              >
                {item.title}
              </span>
              {item.description && (
                <span className="mt-1.5 block text-small text-subtle line-clamp-2">{item.description}</span>
              )}
              {item.meta && <span className="mt-2 block text-meta text-subtle">{item.meta}</span>}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-action transition-transform duration-150 group-hover:translate-x-1"
            />
          </a>
        </li>
      );
    })}
  </ul>
);

/* ==========================================================================
   Notice – Hinweise (Notfall, Info). Keine Alarmfarben, sondern ruhige Klarheit.
   ========================================================================== */

export const EmergencyNotice: React.FC<{ compact?: boolean; className?: string }> = ({ compact, className = '' }) => (
  <aside
    aria-label="Hinweis für Notfälle"
    className={`rounded-md border-l-4 border-signal bg-surface-warm px-5 py-4 text-small text-body ${className}`}
  >
    <p className="font-semibold text-ink">Akute Gefahr für Sie oder andere?</p>
    <p className="mt-1">
      Pro Laboris ist keine Notfallstelle. Bitte wenden Sie sich sofort an{' '}
      {EMERGENCY.map((e, i) => (
        <React.Fragment key={e.number}>
          <a href={`tel:${e.number}`} className="font-semibold text-action underline underline-offset-4 whitespace-nowrap">
            {e.number}
          </a>{' '}
          ({e.label}){i < EMERGENCY.length - 1 ? ', ' : ''}
        </React.Fragment>
      ))}
      .
      {!compact && (
        <>
          {' '}
          <a href="/hilfe/grenzen-und-notfaelle/" className="link">
            Grenzen unseres Angebots &amp; Notfälle
          </a>
        </>
      )}
    </p>
  </aside>
);

export const InfoNote: React.FC<{ title?: string; children: React.ReactNode; className?: string }> = ({
  title,
  children,
  className = '',
}) => (
  <aside className={`rounded-md border-l-4 border-action bg-surface-brand px-5 py-4 text-small text-body ${className}`}>
    {title && <p className="font-semibold text-ink">{title}</p>}
    <div className={title ? 'mt-1' : ''}>{children}</div>
  </aside>
);

/* ==========================================================================
   Accordion (FAQ) – native <details>, tastatur- und screenreadertauglich
   ========================================================================== */

export const Faq: React.FC<{ faqs: { question: string; answer: string }[]; title?: string; id?: string }> = ({
  faqs,
  title = 'Häufige Fragen',
  id = 'haeufige-fragen',
}) => {
  if (!faqs || faqs.length === 0) return null;
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-h2 font-bold">
        {title}
      </h2>
      <div className="mt-8 border-t border-line">
        {faqs.map((faq, i) => (
          <details key={i} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.125rem] font-semibold leading-snug text-ink hover:text-action [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <ChevronDown
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-action transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <div className="pb-6 pr-10 text-body max-w-[68ch]">
              <LinkifiedText text={faq.answer} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

/* ==========================================================================
   LinkifiedText – wandelt Seitenverweise wie «Seite "Kosten"» in echte Links um.
   Viele Inhalte verweisen textlich auf andere Seiten; so werden sie klickbar
   (kontextbezogene interne Verlinkung ohne Inhaltsänderung).
   ========================================================================== */


const TITLE_INDEX: { label: string; url: string }[] = (() => {
  const idx: { label: string; url: string }[] = [];
  for (const p of ALL_PAGES) {
    const short = p.title.replace(/ \| .*$/, '');
    idx.push({ label: short, url: p.slug });
  }
  // Häufige Kurzbezeichnungen in Texten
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
  // Muster: Seite "X" / Seiten "X" / Bereich "X" / «X»
  const re = /(Seiten?|Bereich|Wissen-Bereich)\s+["„“«]([^"„“»]{2,80})["“”»]/g;
  const parts: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    const url = findPageByLabel(m[2]);
    if (!url) continue;
    parts.push(text.slice(last, m.index));
    parts.push(
      <React.Fragment key={k++}>
        {m[1]}{' '}
        <a href={url} className="link">
          «{m[2]}»
        </a>
      </React.Fragment>,
    );
    last = m.index + m[0].length;
  }
  if (parts.length === 0) return <>{text}</>;
  parts.push(text.slice(last));
  return <>{parts}</>;
};

/* ==========================================================================
   NextSteps – handlungsorientierter Seitenabschluss («Ihr nächster Schritt»)
   ========================================================================== */

export const NextSteps: React.FC<{ steps: NextStep[]; title?: string; intro?: string }> = ({
  steps,
  title = 'Wie geht es für Sie weiter?',
  intro = 'Sie entscheiden selbst, wie weit Sie gehen möchten. Jeder dieser Schritte ist freiwillig.',
}) => {
  const id = useId();
  if (steps.length === 0) return null;
  return (
    <section aria-labelledby={id} className="bg-surface-brand">
      <div className="container-wide section-y-sm">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id={id} className="text-h2 font-bold">
              {title}
            </h2>
            <p className="mt-4 text-body text-subtle">{intro}</p>
          </div>
          <ol className="lg:col-span-8 grid gap-4 sm:grid-cols-3">
            {steps.map((step, i) => {
              const target = resolveLink({ url: step.url });
              const isAct = step.kind === 'act';
              const isSupport = step.kind === 'support';
              return (
                <li key={step.url}>
                  <a
                    href={step.url}
                    className={`group flex h-full flex-col justify-between gap-6 rounded-lg p-6 transition-colors duration-150 ${
                      isAct
                        ? 'bg-action text-white hover:bg-action-hover'
                        : isSupport
                          ? 'bg-emotional text-body hover:bg-emotional-hover'
                          : 'bg-canvas text-body ring-1 ring-inset ring-line hover:ring-action'
                    }`}
                  >
                    <span>
                      <span className={`block text-meta font-semibold ${isAct ? 'text-sky-blue' : isSupport ? 'text-body' : 'text-subtle'}`}>
                        {`Schritt ${i + 1}`}
                      </span>
                      <span className={`mt-2 block text-[1.125rem] font-semibold leading-snug ${isAct ? 'text-white' : isSupport ? 'text-body' : 'text-ink'}`}>
                        {step.kind === 'deepen' ? target.title : step.title}
                      </span>
                      <span className={`mt-2 block text-small ${isAct ? 'text-on-dark-subtle' : isSupport ? 'text-body' : 'text-subtle'}`}>
                        {step.text}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={`size-5 transition-transform duration-150 group-hover:translate-x-1 ${isAct ? 'text-white' : isSupport ? 'text-body' : 'text-action'}`}
                    />
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

/* ==========================================================================
   ContactBand – ruhige, wiederkehrende Einladung zum nächsten Schritt
   ========================================================================== */

export const ContactBand: React.FC<{
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}> = ({
  title = 'Sie müssen Ihre Situation nicht allein einordnen.',
  text = 'Schildern Sie uns in ein paar Sätzen, was Sie beschäftigt. Die Erstberatung ist kostenlos, vertraulich und unabhängig von Ihrem Arbeitgeber.',
  primary = { label: 'Beratung anfragen', href: '/kontakt/' },
  secondary = { label: 'So läuft es ab', href: '/hilfe/so-funktioniert-die-unterstuetzung/' },
}) => (
  <section className="on-dark bg-surface-inverse text-white" aria-label="Kontakt aufnehmen">
    <div className="container-wide section-y-sm grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <h2 className="text-h2 font-bold text-white">{title}</h2>
        <p className="mt-4 text-lead text-on-dark-subtle max-w-[60ch]">{text}</p>
      </div>
      <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
        <Button variant="onDark" href={primary.href} arrow>
          {primary.label}
        </Button>
        {secondary && (
          <Button variant="onDarkSecondary" href={secondary.href}>
            {secondary.label}
          </Button>
        )}
      </div>
    </div>
  </section>
);

/* ==========================================================================
   PhoneLink – für Notfall-Leiste
   ========================================================================== */
export const PhoneLink: React.FC<{ number: string; label: string; className?: string }> = ({ number, label, className = '' }) => (
  <a href={`tel:${number}`} className={`inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 ${className}`}>
    <Phone aria-hidden="true" className="size-3.5" />
    <span>
      {number} <span className="sr-only">{label}</span>
    </span>
  </a>
);

/* ==========================================================================
   Logo – AVIF mit PNG-Fallback (Quelle: «Pro Laboris Logo transparent», 258×36 px)
   ========================================================================== */
export const Logo: React.FC<{ className?: string }> = ({ className = 'h-5 sm:h-6 w-auto' }) => (
  <picture>
    <source srcSet="/logo.avif" type="image/avif" />
    <img src="/logo.png" alt="Pro Laboris" width={172} height={24} className={className} />
  </picture>
);
