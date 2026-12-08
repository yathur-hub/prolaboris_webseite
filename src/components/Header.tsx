import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { PRIMARY_NAV, PRIMARY_CTA, NavEntry } from '../data/sitemapData';
import { SITUATIONS, AUDIENCES } from '../data/journeys';
import { EMERGENCY } from '../data/site';
import { useRouter } from '../lib/router';
import { Button, Logo } from './ui';

const isActive = (entry: NavEntry, path: string) => path === entry.url || path.startsWith(entry.url);

/* Notfall-Leiste */
const EmergencyStrip: React.FC = () => (
  <div className="on-dark bg-deep-blue text-white text-label">
    <div className="container-wide flex min-h-9 flex-wrap items-center justify-between gap-x-6 py-1">
      <p className="flex flex-wrap items-center gap-x-1.5">
        <span className="font-bold">Akute Gefahr?</span>
        <span className="text-on-dark-subtle hidden sm:inline">Sofort Hilfe:</span>
        {EMERGENCY.map((e, i) => (
          <span key={e.number} className="whitespace-nowrap">
            <a href={`tel:${e.number}`} className="inline-flex min-h-7 items-center px-1 font-bold underline decoration-white/40 underline-offset-4 hover:decoration-white">{e.number}</a>
            <span className="hidden md:inline text-on-dark-subtle">{e.label}</span>
            {i < EMERGENCY.length - 1 && <span aria-hidden="true" className="text-white/40"> ·</span>}
          </span>
        ))}
      </p>
      <a href="/hilfe/grenzen-und-notfaelle/" className="hidden md:inline text-on-dark-subtle underline decoration-white/30 underline-offset-4 hover:text-white">
        Pro Laboris ist keine Notfallstelle
      </a>
    </div>
  </div>
);

/* Desktop-Panel – vollbreiter Sky-Blue-«Vorhang» mit kuratiertem Index */
const NavPanel: React.FC<{ entry: NavEntry; id: string; onClose: () => void }> = ({ entry, id, onClose }) => {
  if (!entry.panel) return null;
  const { intro, links, footerLink } = entry.panel;
  return (
    <div id={id} className="on-sky absolute inset-x-0 top-full z-50 bg-sky-blue text-deep-blue shadow-overlay animate-sheet-in">
      <div className="container-wide grid gap-10 py-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-statement">{intro}</p>
          <a href={footerLink.url} onClick={onClose} className="mt-6 inline-flex items-center gap-2 font-semibold underline decoration-deep-blue/40 underline-offset-4 hover:decoration-deep-blue">
            {footerLink.title} <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <ul className={`lg:col-span-8 grid border-t border-deep-blue ${links.length > 4 ? 'md:grid-cols-2 md:gap-x-10' : ''}`}>
          {links.map((l) => (
            <li key={l.url} className="border-b border-deep-blue/20">
              <a href={l.url} onClick={onClose} className="group flex items-start justify-between gap-6 py-4">
                <span>
                  <span className="block font-display text-[1.5rem] leading-tight">
                    <span className="bg-[linear-gradient(#fff,#fff)] bg-no-repeat bg-[length:0%_0.4em] bg-[position:0_90%] transition-[background-size] duration-300 group-hover:bg-[length:100%_0.4em]">{l.title}</span>
                  </span>
                  {l.description && <span className="mt-1 block text-small">{l.description}</span>}
                </span>
                <ArrowRight aria-hidden="true" className="mt-2 size-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* Mobile-Navigation – vollflächiges Deep-Blue-Feld, Situation zuerst */
const MobileNav: React.FC<{ open: boolean; onClose: () => void; onOpenSearch: () => void; path: string }> = ({ open, onClose, onOpenSearch, path }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a, button');
        const first = f[0]; const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
      <div ref={panelRef} className="on-dark absolute inset-0 overflow-y-auto bg-deep-blue text-white animate-fade-in">
        <div className="container-wide flex h-16 items-center justify-between border-b border-white/20">
          <span className="font-display text-[1.375rem]">Menü</span>
          <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-2 px-2 font-semibold">
            Schliessen <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div className="container-wide space-y-12 py-8">
          <Button href={PRIMARY_CTA.url} variant="onDark" className="w-full">{PRIMARY_CTA.title}</Button>
          <section aria-labelledby="mnav-situation">
            <h2 id="mnav-situation" className="kicker text-white">Was beschäftigt Sie?</h2>
            <ul className="mt-5 border-t border-white/40">
              {SITUATIONS.map((s, i) => (
                <li key={s.id} className="border-b border-white/20">
                  <a href={s.topic} aria-current={path === s.topic ? 'page' : undefined} className="grid min-h-14 grid-cols-[2.25rem_1fr_auto] items-center gap-2 py-3">
                    <span className="font-display text-sky-blue">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display text-[1.375rem] leading-tight">{s.label}</span>
                    <ArrowRight aria-hidden="true" className="size-4 text-sky-blue" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="mnav-bereiche">
            <h2 id="mnav-bereiche" className="kicker text-white">Bereiche</h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {PRIMARY_NAV.map((n) => (
                <li key={n.url} className="border-b border-white/20">
                  <a href={n.url} aria-current={isActive(n, path) ? 'true' : undefined} className="block py-3.5">
                    <span className="block font-semibold">{n.title}</span>
                    <span className="block text-label text-on-dark-subtle">{n.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="mnav-andere">
            <h2 id="mnav-andere" className="text-small font-bold">Für Angehörige, Fachpersonen und Fördernde</h2>
            <ul className="mt-3 space-y-2">
              {AUDIENCES.map((a) => (
                <li key={a.id}><a href={a.links[0].url} className="link text-small">{a.statement}</a></li>
              ))}
            </ul>
          </section>
          <button type="button" onClick={() => { onClose(); onOpenSearch(); }} className="flex min-h-14 w-full items-center gap-3 px-4 text-left shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.6)]">
            <Search aria-hidden="true" className="size-5" /> Website durchsuchen
          </button>
        </div>
      </div>
    </div>
  );
};

export const Header: React.FC<{ onOpenSearch: () => void }> = ({ onOpenSearch }) => {
  const { path } = useRouter();
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpenPanel(null); setMobileOpen(false); }, [path]);

  useEffect(() => {
    if (!openPanel) return;
    const onDown = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenPanel(null); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const trigger = document.querySelector<HTMLElement>(`[data-nav-trigger="${openPanel}"]`);
        setOpenPanel(null); trigger?.focus();
      }
    };
    document.addEventListener('mousedown', onDown); window.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); window.removeEventListener('keydown', onKey); };
  }, [openPanel]);

  const linkCls = (active: boolean, open = false) =>
    `relative inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-3 text-[0.96875rem] font-semibold text-deep-blue transition-colors hover:text-primary-blue ${
      active || open ? 'after:absolute after:inset-x-3 after:bottom-2 after:h-[0.4rem] after:bg-sky-blue after:-z-10' : ''
    }`;

  return (
    <>
      <a href="#main" className="skip-link">Zum Inhalt springen</a>
      <header role="banner" className="sticky top-0 z-40">
        <EmergencyStrip />
        <div ref={navRef} className="relative bg-canvas border-b border-deep-blue/15">
          <div className="container-wide flex h-16 xl:h-20 items-center justify-between gap-6">
            <a href="/" className="shrink-0 py-2" aria-label="Pro Laboris – zur Startseite"><Logo /></a>
            <nav aria-label="Hauptnavigation" className="hidden xl:block">
              <ul className="flex items-center gap-1 isolate">
                {PRIMARY_NAV.map((entry) => {
                  const active = isActive(entry, path);
                  const panelId = `panel-${entry.url.replace(/\W/g, '')}`;
                  if (entry.panel) {
                    const open = openPanel === entry.url;
                    return (
                      <li key={entry.url}>
                        <button type="button" data-nav-trigger={entry.url} aria-expanded={open} aria-controls={panelId} onClick={() => setOpenPanel(open ? null : entry.url)} className={linkCls(active, open)}>
                          {entry.title}
                          <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                          {active && <span className="sr-only">(aktueller Bereich)</span>}
                        </button>
                      </li>
                    );
                  }
                  return (
                    <li key={entry.url}>
                      <a href={entry.url} aria-current={active ? 'true' : undefined} className={linkCls(active)}>{entry.title}</a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <button type="button" onClick={onOpenSearch} className="inline-flex size-11 items-center justify-center text-deep-blue hover:bg-surface-brand" aria-label="Website durchsuchen" title="Suche (Ctrl + K)">
                <Search aria-hidden="true" className="size-5" />
              </button>
              <span className="hidden sm:block">
                <Button href={PRIMARY_CTA.url} variant="onSky" className="!min-h-11 !pl-5 !pr-4 !gap-4">{PRIMARY_CTA.title}</Button>
              </span>
              <button type="button" onClick={() => setMobileOpen(true)} className="xl:hidden inline-flex min-h-11 items-center gap-2 px-3 font-semibold text-deep-blue shadow-[inset_0_0_0_1.5px_var(--color-deep-blue)]" aria-label="Menü öffnen" aria-expanded={mobileOpen}>
                <Menu aria-hidden="true" className="size-5" /><span>Menü</span>
              </button>
            </div>
          </div>
          {PRIMARY_NAV.filter((e) => e.panel && openPanel === e.url).map((e) => (
            <NavPanel key={e.url} entry={e} id={`panel-${e.url.replace(/\W/g, '')}`} onClose={() => setOpenPanel(null)} />
          ))}
        </div>
      </header>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} onOpenSearch={onOpenSearch} path={path} />
    </>
  );
};
