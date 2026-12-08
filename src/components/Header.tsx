import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X, ArrowRight } from 'lucide-react';
import { PRIMARY_NAV, PRIMARY_CTA, NavEntry } from '../data/sitemapData';
import { SITUATIONS, AUDIENCES } from '../data/journeys';
import { EMERGENCY } from '../data/site';
import { useRouter } from '../lib/router';
import { Button, Logo } from './ui';

interface HeaderProps {
  onOpenSearch: () => void;
}

function isActive(entry: NavEntry, path: string) {
  return path === entry.url || path.startsWith(entry.url);
}

/* --------------------------------------------------------------------------
   Notfall-Leiste – immer sichtbar, ruhig, mit direkt wählbaren Nummern
   -------------------------------------------------------------------------- */
const EmergencyStrip: React.FC = () => (
  <div className="bg-deep-blue text-white text-meta on-dark">
    <div className="container-wide flex min-h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5">
      <p className="flex flex-wrap items-center gap-x-2">
        <span className="font-semibold">Akute Gefahr?</span>
        <span className="text-on-dark-subtle">Sofort Hilfe unter</span>
        {EMERGENCY.map((e, i) => (
          <span key={e.number} className="whitespace-nowrap">
            <a href={`tel:${e.number}`} className="inline-flex min-h-7 items-center px-1 font-semibold underline underline-offset-4 decoration-white/40 hover:decoration-white">
              {e.number}
            </a>
            <span className="hidden sm:inline text-on-dark-subtle"> {e.label}</span>
            {i < EMERGENCY.length - 1 && <span aria-hidden="true" className="text-white/40"> ·</span>}
          </span>
        ))}
      </p>
      <a href="/hilfe/grenzen-und-notfaelle/" className="hidden md:inline text-on-dark-subtle underline underline-offset-4 decoration-white/30 hover:text-white">
        Pro Laboris ist keine Notfallstelle
      </a>
    </div>
  </div>
);

/* --------------------------------------------------------------------------
   Desktop-Panel – kompakt, eine Spalte, max. 7 Einträge
   -------------------------------------------------------------------------- */
const NavPanel: React.FC<{ entry: NavEntry; id: string; onClose: () => void }> = ({ entry, id, onClose }) => {
  if (!entry.panel) return null;
  const { intro, links, footerLink } = entry.panel;
  return (
    <div
      id={id}
      className="absolute left-1/2 top-full z-50 mt-3 w-[26rem] -translate-x-1/2 rounded-lg bg-canvas p-2 shadow-overlay ring-1 ring-line animate-sheet-in"
    >
      <p className="px-4 pt-3 pb-2 text-small text-subtle">{intro}</p>
      <ul>
        {links.map((l) => (
          <li key={l.url}>
            <a
              href={l.url}
              onClick={onClose}
              className="group flex items-center justify-between gap-4 rounded-md px-4 py-2.5 hover:bg-surface-brand"
            >
              <span>
                <span className="block font-semibold text-ink group-hover:text-action">{l.title}</span>
                {l.description && <span className="block text-meta text-subtle mt-0.5">{l.description}</span>}
              </span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-action opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-1 border-t border-line px-4 py-3">
        <a href={footerLink.url} onClick={onClose} className="link text-small">
          {footerLink.title}
        </a>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
   Mobile-Navigation – eigenständige Logik: zuerst Situation, dann Bereiche
   -------------------------------------------------------------------------- */
const MobileNav: React.FC<{ open: boolean; onClose: () => void; onOpenSearch: () => void; path: string }> = ({
  open,
  onClose,
  onOpenSearch,
  path,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const first = panelRef.current?.querySelector<HTMLElement>('a, button');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>('a, button');
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
      <div className="absolute inset-0 bg-deep-blue/40 animate-fade-in" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className="absolute inset-x-0 top-0 max-h-dvh overflow-y-auto bg-canvas shadow-overlay animate-sheet-in"
      >
        <div className="container-wide flex h-16 items-center justify-between border-b border-line">
          <span className="font-semibold text-ink">Menü</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-semibold text-action hover:bg-surface-brand"
          >
            Schliessen <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="container-wide py-6 space-y-8">
          <Button href={PRIMARY_CTA.url} className="w-full" arrow>
            {PRIMARY_CTA.title}
          </Button>

          <section aria-labelledby="mnav-situation">
            <h2 id="mnav-situation" className="text-[1.125rem] font-bold">
              Was beschäftigt Sie?
            </h2>
            <ul className="mt-3 border-t border-line">
              {SITUATIONS.map((s) => (
                <li key={s.id} className="border-b border-line">
                  <a
                    href={s.topic}
                    aria-current={path === s.topic ? 'page' : undefined}
                    className="flex min-h-12 items-center justify-between gap-4 py-3 text-body aria-[current=page]:font-semibold aria-[current=page]:text-action"
                  >
                    <span>{s.label}</span>
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-action" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="mnav-bereiche">
            <h2 id="mnav-bereiche" className="text-[1.125rem] font-bold">
              Bereiche
            </h2>
            <ul className="mt-3 border-t border-line">
              {PRIMARY_NAV.map((n) => (
                <li key={n.url} className="border-b border-line">
                  <a
                    href={n.url}
                    aria-current={isActive(n, path) ? 'true' : undefined}
                    className="block py-3"
                  >
                    <span className="block font-semibold text-ink">{n.title}</span>
                    <span className="block text-meta text-subtle">{n.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="mnav-andere" className="rounded-lg bg-surface p-5">
            <h2 id="mnav-andere" className="text-small font-semibold text-ink">
              Für Angehörige, Fachpersonen und Fördernde
            </h2>
            <ul className="mt-2 space-y-1">
              {AUDIENCES.map((a) => (
                <li key={a.id}>
                  <a href={a.links[0].url} className="link text-small">
                    {a.statement}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex w-full min-h-12 items-center gap-3 rounded-md px-4 text-left text-subtle ring-1 ring-inset ring-line-strong"
          >
            <Search aria-hidden="true" className="size-5 text-action" />
            Website durchsuchen
          </button>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
   Header
   -------------------------------------------------------------------------- */
export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const { path } = useRouter();
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Bei Seitenwechsel alles schliessen
  useEffect(() => {
    setOpenPanel(null);
    setMobileOpen(false);
  }, [path]);

  // Panel: Klick ausserhalb / Escape schliesst
  useEffect(() => {
    if (!openPanel) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenPanel(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const trigger = document.querySelector<HTMLElement>(`[data-nav-trigger="${openPanel}"]`);
        setOpenPanel(null);
        trigger?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [openPanel]);

  return (
    <>
      <a href="#main" className="skip-link">
        Zum Inhalt springen
      </a>
      <header role="banner" className="sticky top-0 z-40 bg-canvas/95 backdrop-blur supports-[backdrop-filter]:bg-canvas/85 border-b border-line">
        <EmergencyStrip />
        <div className="container-wide flex h-16 xl:h-[4.75rem] items-center justify-between gap-6">
          <a href="/" className="shrink-0 py-2" aria-label="Pro Laboris – zur Startseite">
            <Logo />
          </a>

          {/* Desktop */}
          <nav ref={navRef} aria-label="Hauptnavigation" className="hidden xl:flex items-center gap-1">
            <ul className="flex items-center gap-1">
              {PRIMARY_NAV.map((entry) => {
                const active = isActive(entry, path);
                const panelId = `panel-${entry.url.replace(/\W/g, '')}`;
                if (entry.panel) {
                  const open = openPanel === entry.url;
                  return (
                    <li key={entry.url} className="relative">
                      <button
                        type="button"
                        data-nav-trigger={entry.url}
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenPanel(open ? null : entry.url)}
                        className={`inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 font-semibold transition-colors ${
                          active || open ? 'text-action' : 'text-ink hover:text-action'
                        }`}
                      >
                        {entry.title}
                        <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                        {active && <span className="sr-only">(aktueller Bereich)</span>}
                      </button>
                      {active && <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-[1.05rem] h-0.5 rounded bg-action" />}
                      {open && <NavPanel entry={entry} id={panelId} onClose={() => setOpenPanel(null)} />}
                    </li>
                  );
                }
                return (
                  <li key={entry.url} className="relative">
                    <a
                      href={entry.url}
                      aria-current={active ? 'true' : undefined}
                      className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-3.5 font-semibold transition-colors ${
                        active ? 'text-action' : 'text-ink hover:text-action'
                      }`}
                    >
                      {entry.title}
                    </a>
                    {active && <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-[1.05rem] h-0.5 rounded bg-action" />}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex size-11 items-center justify-center rounded-md text-ink hover:bg-surface-brand hover:text-action"
              aria-label="Website durchsuchen"
              title="Suche (Ctrl + K)"
            >
              <Search aria-hidden="true" className="size-5" />
            </button>
            <span className="hidden sm:block">
              <Button href={PRIMARY_CTA.url} className="!min-h-11 !px-5">
                {PRIMARY_CTA.title}
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-semibold text-ink ring-1 ring-inset ring-line hover:ring-action"
              aria-label="Menü öffnen"
              aria-expanded={mobileOpen}
            >
              <Menu aria-hidden="true" className="size-5" />
              <span>Menü</span>
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} onOpenSearch={onOpenSearch} path={path} />
    </>
  );
};
