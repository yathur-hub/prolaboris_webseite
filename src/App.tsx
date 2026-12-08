import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { getPageBySlug } from './data/pagesData';
import { HomePageTemplate } from './components/HomePageTemplate';
import { StandardPageTemplate } from './components/templates/StandardPageTemplate';
import { OverviewPageTemplate, HelpHubTemplate } from './components/templates/OverviewPageTemplate';
import { ArticlePageTemplate } from './components/templates/ArticlePageTemplate';
import { ContactPageTemplate } from './components/templates/ContactPageTemplate';
import { DonationPageTemplate } from './components/templates/DonationPageTemplate';
import { Button, LinkList } from './components/ui';
import { RouterProvider, useRouter, useRouteAnnouncer } from './lib/router';
import { useDocumentMeta } from './lib/seo';
import { PageData } from './types';

// Separates Fundraising-Modul (inkl. Animationsbibliothek) nur bei Bedarf laden
const GrossspenderPageTemplate = lazy(() =>
  import('./components/templates/GrossspenderPageTemplate').then((m) => ({ default: m.GrossspenderPageTemplate })),
);

const NotFound: React.FC<{ path: string; onOpenSearch: () => void }> = ({ path, onOpenSearch }) => (
  <section className="container-wide section-y">
    <div className="max-w-2xl">
      <p className="kicker mb-4">Seite nicht gefunden</p>
      <h1 className="font-display text-display text-ink">Diese Seite gibt es <span className="mark">nicht (mehr).</span></h1>
      <p className="mt-6 text-lead">
        Die Adresse <code className="rounded bg-surface px-1.5 py-0.5 text-small">{path}</code> konnte nicht gefunden werden.
        Vielleicht hilft Ihnen einer dieser Einstiege weiter.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/" arrow>
          Zur Startseite
        </Button>
        <Button variant="secondary" onClick={onOpenSearch}>
          Website durchsuchen
        </Button>
      </div>
      <LinkList
        className="mt-12"
        items={[{ url: '/hilfe/' }, { url: '/themen/' }, { url: '/wissen/' }, { url: '/kontakt/', title: 'Beratung anfragen' }]}
      />
    </div>
  </section>
);

function renderTemplate(page: PageData, navigate: (s: string) => void) {
  if (page.slug === '/') return <HomePageTemplate page={page} />;
  if (page.slug === '/hilfe/') return <HelpHubTemplate page={page} />;
  if (page.pageType === 'Kontaktseite') return <ContactPageTemplate page={page} />;
  if (page.slug === '/unterstuetzen/spenden/') return <DonationPageTemplate page={page} />;
  if (page.slug === '/unterstuetzen/grossspender/') return (
      <Suspense fallback={<div className="container-wide section-y" aria-busy="true" />}>
        <GrossspenderPageTemplate page={page} onNavigate={navigate} />
      </Suspense>
    );
  if (page.pageType === 'Blogartikel') return <ArticlePageTemplate page={page} />;
  if (page.pageType === 'Übersichtsseite' || page.pageType === 'Kategorieseite') return <OverviewPageTemplate page={page} />;
  return <StandardPageTemplate page={page} />;
}

const Shell: React.FC = () => {
  const { path, navigate } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const page = getPageBySlug(path);

  useDocumentMeta(page, path);
  const announcement = useRouteAnnouncer(path, page?.h1 || 'Seite nicht gefunden');

  // Ctrl/Cmd + K öffnet die Suche
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-body font-sans antialiased">
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <div key={path} className="animate-fade-in">
          {page ? renderTemplate(page, navigate) : <NotFound path={path} onOpenSearch={() => setSearchOpen(true)} />}
        </div>
      </main>
      <Footer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
