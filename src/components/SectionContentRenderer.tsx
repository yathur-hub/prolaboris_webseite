import React from 'react';
import { ContentSection } from '../types';
import { LinkifiedText } from './ui';
import { TeamGrid } from './TeamGrid';
import { TEAM_MEMBERS, TeamMember } from '../data/teamData';

/**
 * Redaktioneller Renderer für Seiteninhalte.
 * Ersetzt das frühere Karten-/Icon-Raster durch eine ruhige, gut lesbare Typografie:
 * - Aufzählungen mit «Titel: Beschreibung» → Definitionsliste mit Trennlinien
 * - einfache Aufzählungen → Liste mit dezenten Markern
 * - nummerierte Schritte / Phasen → geordnete Liste
 * - «Zitate» → Blockzitat
 * - Abschnittstyp "warm" → ruhiger Hinweis-Kasten, "dark" → zentrale Erkenntnis
 */

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
}

type Chunk =
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'deflist'; items: { term: string; desc: string }[] }
  | { type: 'steps'; items: { term?: string; desc: string }[] };

const BULLET = /^\s*[•\-\*—–✔✓]\s+/;
const STEP = /^\s*(\d+[\.\)]|Phase\s+[IVX]+:|Schritt\s+\d+:)\s*/;
const TERM = /^([^:–—]{2,70}?)\s*[:–—]\s+(.+)$/;

function chunk(lines: string[]): Chunk[] {
  const out: Chunk[] = [];
  let bullets: string[] = [];
  let steps: string[] = [];

  const flushBullets = () => {
    if (!bullets.length) return;
    const parsed = bullets.map((b) => b.replace(BULLET, '').trim());
    const withTerms = parsed.map((b) => b.match(TERM));
    const termCount = withTerms.filter(Boolean).length;
    if (termCount >= Math.ceil(parsed.length * 0.6) && parsed.length > 1) {
      out.push({
        type: 'deflist',
        items: parsed.map((b, i) => {
          const m = withTerms[i];
          return m ? { term: m[1].trim(), desc: m[2].trim() } : { term: '', desc: b };
        }),
      });
    } else {
      out.push({ type: 'list', items: parsed });
    }
    bullets = [];
  };
  const flushSteps = () => {
    if (!steps.length) return;
    if (steps.length === 1) {
      out.push({ type: 'p', text: steps[0] });
    } else {
      out.push({
        type: 'steps',
        items: steps.map((s) => {
          const label = s.match(STEP)?.[1] ?? '';
          const rest = s.replace(STEP, '').trim();
          const m = rest.match(TERM);
          const phase = label.startsWith('Phase') || label.startsWith('Schritt') ? label.replace(/:$/, '') : '';
          if (m) return { term: phase ? `${phase}: ${m[1]}` : m[1], desc: m[2] };
          return { term: phase || undefined, desc: rest };
        }),
      });
    }
    steps = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    if (BULLET.test(line)) {
      flushSteps();
      bullets.push(line);
      continue;
    }
    if (STEP.test(line)) {
      flushBullets();
      steps.push(line);
      continue;
    }
    flushBullets();
    flushSteps();
    if (/^[«"„].{10,240}[»"“]$/.test(line)) {
      out.push({ type: 'quote', text: line.replace(/^[«"„]|[»"“]$/g, '') });
    } else {
      out.push({ type: 'p', text: line });
    }
  }
  flushBullets();
  flushSteps();
  return out;
}

function expandLines(content: string[]): string[] {
  const lines: string[] = [];
  for (const item of content) {
    if (item.includes('\n')) lines.push(...item.split('\n').map((l) => l.trim()).filter(Boolean));
    else lines.push(item);
  }
  return lines;
}

const ChunkView: React.FC<{ c: Chunk; inverse?: boolean }> = ({ c, inverse }) => {
  const text = inverse ? 'text-on-dark-subtle' : 'text-body';
  switch (c.type) {
    case 'p':
      return (
        <p className={`${text} max-w-[68ch]`}>
          <LinkifiedText text={c.text} />
        </p>
      );
    case 'quote':
      return (
        <blockquote className="border-l-4 border-sky-blue pl-5 text-lead font-medium text-ink max-w-[60ch]">
          «{c.text}»
        </blockquote>
      );
    case 'list':
      return (
        <ul className="space-y-2.5 max-w-[68ch]">
          {c.items.map((it, i) => (
            <li key={i} className={`relative pl-6 ${text}`}>
              <span aria-hidden="true" className="absolute left-0 top-[0.72em] h-0.5 w-3 rounded bg-action" />
              <LinkifiedText text={it} />
            </li>
          ))}
        </ul>
      );
    case 'deflist':
      return (
        <dl className="border-t border-line max-w-[68ch]">
          {c.items.map((it, i) => (
            <div key={i} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6">
              {it.term && <dt className="font-semibold text-ink">{it.term}</dt>}
              <dd className={`${text} ${it.term ? '' : 'sm:col-span-2'}`}>
                <LinkifiedText text={it.desc} />
              </dd>
            </div>
          ))}
        </dl>
      );
    case 'steps':
      return (
        <ol className="space-y-5 max-w-[68ch]">
          {c.items.map((it, i) => (
            <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-4">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-surface-brand font-semibold text-action"
              >
                {i + 1}
              </span>
              <div className="pt-1">
                {it.term && <p className="font-semibold text-ink">{it.term}</p>}
                <p className={text}>
                  <LinkifiedText text={it.desc} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
  }
};

function teamFromBullets(items: string[]): TeamMember[] {
  return items.map((clean, idx) => {
    const commaIdx = clean.indexOf(',');
    let name = clean;
    let title = '';
    let education = '';
    if (commaIdx !== -1) {
      name = clean.slice(0, commaIdx).trim();
      const rest = clean.slice(commaIdx + 1).trim();
      const dotIdx = rest.indexOf('.');
      if (dotIdx !== -1) {
        title = rest.slice(0, dotIdx).trim();
        education = rest.slice(dotIdx + 1).replace(/\.$/, '').trim();
      } else title = rest;
    }
    const first = name.split(' ')[0].toLowerCase();
    const match = TEAM_MEMBERS.find(
      (m) => m.name.toLowerCase().includes(first) || first.includes(m.name.toLowerCase().split(' ')[0]),
    );
    return {
      id: match?.id || `member-${idx}`,
      name: name || match?.name || 'Teammitglied',
      title: title || match?.title || '',
      education: education || match?.education || '',
      imageUrl: match?.imageUrl || '',
    };
  });
}

export const ContentSectionView: React.FC<{ section: ContentSection; headingLevel?: 2 | 3 }> = ({
  section,
  headingLevel = 2,
}) => {
  const id = slugify(section.title);
  const chunks = chunk(expandLines(section.content));
  const type = section.sectionType || 'default';
  const H = headingLevel === 2 ? 'h2' : 'h3';

  const isTeam =
    section.title.toLowerCase().includes('team') &&
    chunks.some((c) => c.type === 'list' && c.items.some((i) => /Case Manager|CEO|Fundraising Manager/.test(i)));

  const body = (
    <div className="space-y-5">
      {chunks.map((c, i) => {
        if (isTeam && (c.type === 'list' || c.type === 'deflist')) {
          const items = c.type === 'list' ? c.items : c.items.map((d) => (d.term ? `${d.term}: ${d.desc}` : d.desc));
          return <TeamGrid key={i} members={teamFromBullets(items)} />;
        }
        return <ChunkView key={i} c={c} inverse={type === 'dark'} />;
      })}
      {section.subsections?.map((sub) => (
        <div key={sub.title} className="pt-4">
          <h3 id={slugify(sub.title)} className="text-h3 font-semibold scroll-mt-28">
            {sub.title}
          </h3>
          <div className="mt-3 space-y-4">
            {chunk(expandLines(sub.content)).map((c, i) => (
              <ChunkView key={i} c={c} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  if (type === 'dark') {
    return (
      <section aria-labelledby={id} className="on-dark rounded-lg bg-surface-inverse p-7 sm:p-10 text-white">
        <H id={id} className="text-h3 sm:text-h2 font-bold text-white scroll-mt-28">
          {section.title}
        </H>
        <div className="mt-5">{body}</div>
      </section>
    );
  }

  if (type === 'warm') {
    return (
      <section aria-labelledby={id} className="rounded-lg border-l-4 border-signal bg-surface-warm p-6 sm:p-8">
        <H id={id} className="text-h3 font-bold scroll-mt-28">
          {section.title}
        </H>
        <div className="mt-4">{body}</div>
      </section>
    );
  }

  const sideImage = section.image && !isTeam;
  return (
    <section aria-labelledby={id} className={sideImage ? 'grid gap-8 lg:grid-cols-12 lg:items-start' : ''}>
      <div className={sideImage ? 'lg:col-span-8' : ''}>
        <H id={id} className={`${headingLevel === 2 ? 'text-h2' : 'text-h3'} font-bold scroll-mt-28`}>
          {section.title}
        </H>
        <div className="mt-5">{body}</div>
      </div>
      {sideImage && section.image && (
        <figure className="lg:col-span-4 hidden lg:block">
          <img
            src={section.image.url}
            alt={section.image.alt}
            loading="lazy"
            decoding="async"
            className="w-full rounded-lg bg-surface-brand"
          />
        </figure>
      )}
    </section>
  );
};

/** Alle Abschnitte einer Seite mit gleichmässigem Rhythmus */
export const ContentSections: React.FC<{ sections: ContentSection[] }> = ({ sections }) => (
  <div className="space-y-14 sm:space-y-16">
    {sections.map((s, i) => (
      <ContentSectionView key={i} section={s} />
    ))}
  </div>
);
