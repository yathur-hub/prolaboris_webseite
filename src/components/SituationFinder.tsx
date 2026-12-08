import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SITUATIONS, AUDIENCES, Situation } from '../data/journeys';
import { Button, EmergencyNotice, resolveLink } from './ui';

/**
 * Wegweiser – intent-basierte Orientierung ohne Fragebogen-Zwang.
 * Eine Auswahl öffnet die passende «Situationskarte» mit:
 *   1. Wiedererkennen (Anzeichen) · 2. Einordnen (entlastender Satz)
 *   3. Weg: Situation verstehen → vertiefen → Beratung anfragen
 * Mobile: Inline-Disclosure unter der Auswahl. Desktop: zweispaltig.
 */

const SituationDetail: React.FC<{ s: Situation; headingId: string }> = ({ s, headingId }) => {
  const topic = resolveLink({ url: s.topic });
  const deepen = s.deepen.map((u) => resolveLink({ url: u }));
  return (
    <div className="space-y-7">
      <div>
        <p id={headingId} className="text-h3 font-semibold text-ink">
          «{s.statement}»
        </p>
        <p className="mt-4 text-body text-body">{s.framing}</p>
      </div>

      <div>
        <p className="text-small font-semibold text-ink">Was viele in dieser Situation erleben</p>
        <ul className="mt-3 space-y-2">
          {s.signs.map((sign) => (
            <li key={sign} className="relative pl-6 text-body">
              <span aria-hidden="true" className="absolute left-0 top-[0.72em] h-0.5 w-3 rounded bg-brand-coral" />
              {sign}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-small font-semibold text-ink">Ihr möglicher Weg</p>
        <ol className="mt-3 border-t border-line">
          <li className="border-b border-line">
            <a href={s.topic} className="group flex items-center justify-between gap-4 py-3.5">
              <span>
                <span className="block text-meta text-subtle">1 · Verstehen</span>
                <span className="block font-semibold text-ink group-hover:text-action">{topic.title}</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-action" />
            </a>
          </li>
          {deepen[0] && (
            <li className="border-b border-line">
              <a href={deepen[0].url} className="group flex items-center justify-between gap-4 py-3.5">
                <span>
                  <span className="block text-meta text-subtle">2 · Vertiefen</span>
                  <span className="block font-semibold text-ink group-hover:text-action">{deepen[0].title}</span>
                </span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-action" />
              </a>
            </li>
          )}
          <li className="border-b border-line">
            <a href="/hilfe/so-funktioniert-die-unterstuetzung/" className="group flex items-center justify-between gap-4 py-3.5">
              <span>
                <span className="block text-meta text-subtle">3 · Unterstützung verstehen</span>
                <span className="block font-semibold text-ink group-hover:text-action">So läuft die Beratung ab</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-action" />
            </a>
          </li>
        </ol>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button href={`/kontakt/?anliegen=${s.id}`} arrow>
          Beratung anfragen
        </Button>
        <span className="text-small text-subtle">Kostenlos · vertraulich · unabhängig vom Arbeitgeber</span>
      </div>

      {s.safetyNote && <EmergencyNotice compact />}
    </div>
  );
};

export const SituationFinder: React.FC<{ headingLevel?: 'h2' | 'h3'; showAudiences?: boolean }> = ({
  headingLevel = 'h2',
  showAudiences = true,
}) => {
  const [selected, setSelected] = useState<string | null>(null);
  const current = SITUATIONS.find((s) => s.id === selected);
  const H = headingLevel;

  return (
    <div>
      <div className="max-w-3xl">
        <H id="wegweiser-titel" className="text-h2 font-bold">
          Was beschreibt Ihre Situation am besten?
        </H>
        <p className="mt-4 text-lead text-subtle">
          Wählen Sie, was am ehesten zutrifft – es muss nicht genau passen. Sie erhalten eine erste Einordnung und sehen,
          wie es weitergehen kann.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <ul className="lg:col-span-5 space-y-2" aria-labelledby="wegweiser-titel">
          {SITUATIONS.map((s) => {
            const open = selected === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`situation-${s.id}`}
                  onClick={() => setSelected(open ? null : s.id)}
                  className={`flex w-full items-start justify-between gap-4 rounded-md px-5 py-4 text-left transition-colors duration-150 ${
                    open
                      ? 'bg-action text-white'
                      : 'bg-canvas text-body ring-1 ring-inset ring-line hover:ring-action hover:bg-surface-brand'
                  }`}
                >
                  <span className={`text-[1.0625rem] leading-snug ${open ? 'font-semibold' : ''}`}>{s.statement}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`mt-0.5 size-5 shrink-0 transition-transform duration-200 lg:-rotate-90 ${
                      open ? 'rotate-180 lg:rotate-[-90deg] text-white' : 'text-action'
                    }`}
                  />
                </button>
                {open && (
                  <div id={`situation-${s.id}`} className="lg:hidden mt-2 rounded-md bg-canvas p-5 ring-1 ring-inset ring-line">
                    <SituationDetail s={s} headingId={`situation-${s.id}-m`} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block lg:col-span-7">
          <div className="sticky top-32 rounded-lg bg-canvas p-8 ring-1 ring-inset ring-line" aria-live="polite">
            {current ? (
              <SituationDetail s={current} headingId={`situation-${current.id}-d`} />
            ) : (
              <div className="space-y-6">
                <img
                  src="/img/illustrations/02_betroffene_erste_orientierung_illustration_a.webp"
                  alt=""
                  loading="lazy"
                  className="w-full max-w-md rounded-md"
                />
                <p className="text-h3 font-semibold text-ink">Sie müssen Ihre Lage nicht schon genau benennen können.</p>
                <p className="text-body">
                  Wählen Sie links eine Aussage. Wenn nichts passt oder Sie unsicher sind, ist auch das ein guter Ausgangspunkt
                  für ein Erstgespräch.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAudiences && (
        <div className="mt-12 border-t border-line pt-8">
          <p className="text-small font-semibold text-ink">Sie fragen für jemand anderen oder in einer anderen Rolle?</p>
          <ul className="mt-4 grid gap-6 md:grid-cols-3">
            {AUDIENCES.map((a) => (
              <li key={a.id}>
                <p className="font-semibold text-ink">{a.statement}</p>
                <p className="mt-1 text-small text-subtle">{a.text}</p>
                <ul className="mt-2 space-y-1">
                  {a.links.map((l) => (
                    <li key={l.url}>
                      <a href={l.url} className="link text-small">
                        {l.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
