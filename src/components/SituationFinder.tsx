import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITUATIONS, AUDIENCES, Situation } from '../data/journeys';
import { Button, EmergencyNotice, resolveLink } from './ui';

/**
 * Wegweiser V2 – typografischer Index statt Kartenraster.
 * Acht Ich-Aussagen als nummerierte Zeilen; die Auswahl öffnet eine «Wegkarte»:
 * Ich-Aussage → Einordnung → Anzeichen → Weg in drei Wegmarken → Beratung anfragen.
 * Desktop: Index links, Wegkarte rechts (sticky). Mobile: Wegkarte direkt unter der Auswahl.
 */

const Waypoints: React.FC<{ s: Situation }> = ({ s }) => {
  const topic = resolveLink({ url: s.topic });
  const deepen = s.deepen[0] ? resolveLink({ url: s.deepen[0] }) : null;
  const points = [
    { label: 'Verstehen', title: topic.title, url: s.topic },
    ...(deepen ? [{ label: 'Vertiefen', title: deepen.title, url: deepen.url }] : []),
    { label: 'Ablauf kennen', title: 'So läuft die Beratung ab', url: '/hilfe/so-funktioniert-die-unterstuetzung/' },
  ];
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute left-[0.6875rem] top-3 bottom-3 w-px bg-deep-blue/30" />
      {points.map((p, i) => (
        <li key={p.url} className="relative pl-10">
          <span aria-hidden="true" className="absolute left-0 top-4 flex size-[1.375rem] items-center justify-center rounded-full bg-sky-blue font-display text-[0.8125rem] text-deep-blue">{i + 1}</span>
          <a href={p.url} className="group flex items-center justify-between gap-4 py-3">
            <span>
              <span className="block text-label font-bold text-primary-blue">{p.label}</span>
              <span className="block font-semibold text-ink group-hover:underline underline-offset-4">{p.title}</span>
            </span>
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-deep-blue transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </li>
      ))}
    </ol>
  );
};

const SituationDetail: React.FC<{ s: Situation; headingId: string }> = ({ s, headingId }) => (
  <div className="space-y-8">
    <div>
      <p className="text-label font-bold text-primary-blue">Ihre Wegkarte</p>
      <p id={headingId} className="mt-3 font-display text-statement italic text-ink">«{s.statement}»</p>
      <p className="mt-5 text-body">{s.framing}</p>
    </div>
    <div>
      <p className="text-small font-bold text-ink">Was viele in dieser Situation erleben</p>
      <ul className="mt-3 space-y-2">
        {s.signs.map((sign) => (
          <li key={sign} className="relative pl-6 text-body">
            <span aria-hidden="true" className="absolute left-0 top-[0.72em] h-[3px] w-3 bg-brand-coral" />{sign}
          </li>
        ))}
      </ul>
    </div>
    <div>
      <p className="text-small font-bold text-ink">Ihr möglicher Weg</p>
      <div className="mt-2"><Waypoints s={s} /></div>
    </div>
    <div className="space-y-3 border-t border-line pt-6">
      <Button href={`/kontakt/?anliegen=${s.id}`} className="w-full sm:w-auto">Beratung anfragen</Button>
      <p className="text-small text-subtle">Kostenlos · vertraulich · unabhängig vom Arbeitgeber</p>
    </div>
    {s.safetyNote && <EmergencyNotice compact />}
  </div>
);

export const SituationFinder: React.FC<{ headingLevel?: 'h2' | 'h3'; showAudiences?: boolean }> = ({ headingLevel = 'h2', showAudiences = true }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const current = SITUATIONS.find((s) => s.id === selected);
  const H = headingLevel;

  return (
    <div className="on-sky text-deep-blue">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <H id="wegweiser-titel" className="font-display text-display text-deep-blue lg:col-span-8">
          Was beschreibt Ihre Situation <span className="mark mark-white">am besten?</span>
        </H>
        <p className="text-lead lg:col-span-4">
          Wählen Sie, was am ehesten zutrifft – es muss nicht genau passen. Sie erhalten eine erste Einordnung und sehen, wie es weitergehen kann.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <ul className="lg:col-span-7 border-t-2 border-deep-blue" aria-labelledby="wegweiser-titel">
          {SITUATIONS.map((s, i) => {
            const open = selected === s.id;
            return (
              <li key={s.id} className="border-b border-deep-blue/25">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`situation-${s.id}`}
                  onClick={() => setSelected(open ? null : s.id)}
                  className={`group grid w-full grid-cols-[2.5rem_1fr_auto] items-start gap-3 px-0 py-5 text-left transition-[background-color,color,padding] duration-300 ease-[var(--ease-out-expo)] sm:grid-cols-[3.5rem_1fr_auto] sm:py-6 ${
                    open ? 'bg-deep-blue px-4 text-white sm:px-6' : 'hover:bg-white/45 hover:px-4 sm:hover:px-6'
                  }`}
                >
                  <span className={`font-display text-[1.5rem] leading-none pt-1 sm:text-[2rem] ${open ? 'text-sky-blue' : 'text-primary-blue'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`text-index ${open ? 'font-semibold' : 'font-medium'}`}>{s.statement}</span>
                  <ArrowRight aria-hidden="true" className={`mt-1.5 size-6 shrink-0 transition-transform duration-300 ${open ? 'rotate-90 lg:rotate-0 lg:translate-x-1' : 'group-hover:translate-x-1'}`} />
                </button>
                {open && (
                  <div id={`situation-${s.id}`} className="lg:hidden bg-white p-6 text-body animate-reveal">
                    <SituationDetail s={s} headingId={`situation-${s.id}-m`} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block lg:col-span-5">
          <div className="sticky top-36" aria-live="polite">
            {current ? (
              <div key={current.id} className="border-t-[6px] border-deep-blue bg-white p-9 text-body shadow-overlay animate-reveal">
                <SituationDetail s={current} headingId={`situation-${current.id}-d`} />
              </div>
            ) : (
              <div className="on-dark bg-deep-blue p-9 text-white">
                <p className="font-display text-statement text-white">Sie müssen Ihre Lage nicht schon genau <span className="mark mark-soft">benennen können.</span></p>
                <p className="mt-5 text-on-dark-subtle">Wählen Sie eine Aussage. Wenn nichts passt oder Sie unsicher sind, ist auch das ein guter Ausgangspunkt für ein Erstgespräch.</p>
                <div className="mt-8 bg-sky-blue"><img src="/img/illustrations/02_betroffene_erste_orientierung_illustration_a.webp" alt="" loading="lazy" className="w-full mix-blend-multiply" /></div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAudiences && (
        <div className="mt-20 grid gap-8 border-t-2 border-deep-blue pt-8 md:grid-cols-4">
          <p className="font-display text-statement md:col-span-1">In einer anderen Rolle?</p>
          {AUDIENCES.map((a) => (
            <div key={a.id}>
              <p className="font-bold">{a.statement}</p>
              <p className="mt-2 text-small">{a.text}</p>
              <ul className="mt-3 space-y-1">
                {a.links.map((l) => (<li key={l.url}><a href={l.url} className="text-small font-semibold underline decoration-deep-blue/40 underline-offset-4 hover:decoration-deep-blue">{l.title}</a></li>))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
