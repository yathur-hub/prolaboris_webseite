import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

/**
 * Minimaler Client-Router.
 * - Interne Links sind echte <a href>-Elemente (crawlbar, Mittelklick, Kontextmenü, Screenreader).
 * - Ein globaler Click-Handler übernimmt Same-Origin-Links ohne Modifier-Taste.
 * - Nach jedem Seitenwechsel wird der Fokus auf <main> gesetzt (WCAG 2.4.3) und eine
 *   Statusmeldung für Screenreader ausgegeben.
 */

export function normalizePath(path: string): string {
  const [p, hash] = path.split('#');
  let clean = p || '/';
  if (clean.length > 1 && !clean.endsWith('/')) clean = `${clean}/`;
  return hash ? `${clean}#${hash}` : clean;
}

interface RouterValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} });

export const useRouter = () => useContext(RouterContext);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const next = normalizePath(url.pathname);
    const hash = url.hash;
    if (next === normalizePath(window.location.pathname) && hash) {
      window.history.pushState({}, '', next + hash);
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.history.pushState({}, '', next + url.search + hash);
    setPath(next);
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo({ top: 0 });
    }
  }, []);

  // Browser zurück / vor
  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Globale Link-Übernahme
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      if (/^(mailto:|tel:|https?:\/\/)/.test(href) && !href.startsWith(window.location.origin)) return;
      if (href.startsWith('#')) return; // native Sprungmarke
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      // Statische Dateien nicht abfangen
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return;
      e.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
};

/** Fokus-Management + Ansage bei Seitenwechsel */
export function useRouteAnnouncer(path: string, title: string) {
  const [message, setMessage] = useState('');
  const first = React.useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const main = document.getElementById('main');
    main?.focus({ preventScroll: true });
    setMessage(`Seite geladen: ${title}`);
  }, [path, title]);
  return message;
}
