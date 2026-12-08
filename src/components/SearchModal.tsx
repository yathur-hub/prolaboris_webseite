import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchPages } from '../data/pagesData';
import { SITUATIONS } from '../data/journeys';

/** Volltextsuche als ruhiger Dialog. Ergebnisse sind echte Links. */
export const SearchModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const results = useMemo(() => (query.trim().length >= 2 ? searchPages(query).slice(0, 12) : []), [query]);

  useEffect(() => {
    if (!isOpen) return;
    lastFocus.current = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const els = dialogRef.current.querySelectorAll<HTMLElement>('input, a, button');
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      setQuery('');
      lastFocus.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[10vh]" role="presentation">
      <div className="absolute inset-0 bg-deep-blue/40 animate-fade-in" onClick={onClose} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Website durchsuchen"
        className="relative flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-canvas shadow-overlay animate-sheet-in"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) onClose();
        }}
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search aria-hidden="true" className="size-5 text-action" />
          <label htmlFor="site-search" className="sr-only">
            Suchbegriff
          </label>
          <input
            ref={inputRef}
            id="site-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="z. B. Mobbing, Kosten, Gespräch vorbereiten"
            className="w-full bg-transparent text-[1.0625rem] text-body placeholder:text-faint focus:outline-none"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-3 text-small font-semibold text-action hover:bg-surface-brand"
          >
            Schliessen <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4" aria-live="polite">
          {query.trim().length < 2 ? (
            <div>
              <p className="text-small font-semibold text-ink">Häufig gesucht</p>
              <ul className="mt-2 border-t border-line">
                {SITUATIONS.slice(0, 5).map((s) => (
                  <li key={s.id} className="border-b border-line">
                    <a href={s.topic} className="flex items-center justify-between py-3 text-body hover:text-action">
                      {s.label}
                      <ArrowRight aria-hidden="true" className="size-4 text-action" />
                    </a>
                  </li>
                ))}
                <li className="border-b border-line">
                  <a href="/hilfe/kosten/" className="flex items-center justify-between py-3 text-body hover:text-action">
                    Was kostet die Beratung?
                    <ArrowRight aria-hidden="true" className="size-4 text-action" />
                  </a>
                </li>
              </ul>
            </div>
          ) : results.length === 0 ? (
            <div className="py-6">
              <p className="font-semibold text-ink">Keine Treffer für «{query}».</p>
              <p className="mt-1 text-small text-subtle">
                Versuchen Sie einen allgemeineren Begriff – oder{' '}
                <a href="/kontakt/" className="link">
                  fragen Sie uns direkt
                </a>
                .
              </p>
            </div>
          ) : (
            <>
              <p className="text-small text-subtle">
                {results.length} {results.length === 1 ? 'Seite' : 'Seiten'} gefunden
              </p>
              <ul className="mt-2 border-t border-line">
                {results.map((p) => (
                  <li key={p.slug} className="border-b border-line">
                    <a href={p.slug} className="group block py-3.5">
                      <span className="block font-display text-[1.375rem] leading-snug text-ink group-hover:text-primary-blue">{p.h1}</span>
                      <span className="mt-1 block text-small text-subtle line-clamp-2">{p.metaDescription || p.lead}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
