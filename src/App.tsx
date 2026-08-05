import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { getPageBySlug } from './data/pagesData';
import { HomePageTemplate } from './components/HomePageTemplate';
import { StandardPageTemplate } from './components/templates/StandardPageTemplate';
import { OverviewPageTemplate } from './components/templates/OverviewPageTemplate';
import { ArticlePageTemplate } from './components/templates/ArticlePageTemplate';
import { ContactPageTemplate } from './components/templates/ContactPageTemplate';
import { DonationPageTemplate } from './components/templates/DonationPageTemplate';
import { GrossspenderPageTemplate } from './components/templates/GrossspenderPageTemplate';
import { ShieldAlert, ArrowLeft, Search } from 'lucide-react';

export default function App() {
  const [currentSlug, setCurrentSlug] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync state with browser history (back/forward)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentSlug(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keyboard shortcut Ctrl+K or Cmd+K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Navigation handler
  const handleNavigate = (slug: string) => {
    // Normalize trailing slashes except for root
    const normalized = slug.length > 1 && !slug.endsWith('/') ? `${slug}/` : slug;
    setCurrentSlug(normalized);
    window.history.pushState({}, '', normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const page = getPageBySlug(currentSlug);

  // Update Document Title
  useEffect(() => {
    if (page) {
      document.title = page.metaTitle || page.title || 'Pro Laboris';
    } else {
      document.title = 'Seite nicht gefunden | Pro Laboris';
    }
  }, [page, currentSlug]);

  // Determine template to render
  const renderTemplate = () => {
    if (!page) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 text-center">
          <div className="max-w-md bg-white p-8 rounded-2xl border border-[#D9E2E8] shadow-md space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#FFF7DE] text-[#EE786C] flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-[#103F5B] no-uppercase">
              Seite nicht gefunden (404)
            </h1>
            <p className="text-sm text-[#5F6368]">
              Die von Ihnen aufgerufene Adresse <code className="bg-[#F6F8FA] px-1.5 py-0.5 rounded text-[#155E87]">{currentSlug}</code> konnte nicht gefunden werden.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => handleNavigate('/')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#155E87] text-white text-sm font-semibold rounded-lg hover:bg-[#103F5B] transition-colors cursor-pointer active:scale-95"
              >
                <ArrowLeft className="w-4 h-4" /> Zur Startseite
              </button>
              <button
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EAF7FF] text-[#155E87] text-sm font-semibold rounded-lg hover:bg-[#155E87] hover:text-white transition-colors cursor-pointer active:scale-95"
              >
                <Search className="w-4 h-4" /> Suche nutzen
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (page.slug === '/' || page.slug === '') {
      return <HomePageTemplate page={page} onNavigate={handleNavigate} />;
    }

    if (page.pageType === 'Kontaktseite' || page.slug === '/kontakt/') {
      return <ContactPageTemplate page={page} onNavigate={handleNavigate} />;
    }

    if (page.slug === '/unterstuetzen/spenden/') {
      return <DonationPageTemplate page={page} onNavigate={handleNavigate} />;
    }

    if (page.slug === '/unterstuetzen/grossspender/') {
      return <GrossspenderPageTemplate page={page} onNavigate={handleNavigate} />;
    }

    if (page.pageType === 'Blogartikel') {
      return <ArticlePageTemplate page={page} onNavigate={handleNavigate} />;
    }

    if (
      page.pageType === 'Übersichtsseite' ||
      page.pageType === 'Kategorieseite'
    ) {
      return <OverviewPageTemplate page={page} onNavigate={handleNavigate} />;
    }

    return <StandardPageTemplate page={page} onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#303030] font-sans antialiased selection:bg-[#BDE5FF] selection:text-[#103F5B]">
      {/* Header Bar */}
      <Header
        currentSlug={currentSlug}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Main Page Area with Smooth Fade & Minimal Y Transition */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlug}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderTemplate()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
