import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Search,
  LifeBuoy,
  BookOpen,
  Heart,
  Users,
  ShieldAlert,
  ArrowRight,
  HeartHandshake,
  MessageSquare,
  FileText,
  Sparkles
} from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/sitemapData';
import { NavItem } from '../types';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentSlug: string;
  onNavigate: (slug: string) => void;
  onOpenSearch: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  onClose,
  currentSlug,
  onNavigate,
  onOpenSearch,
}) => {
  // Lock body scroll when mega menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleLinkClick = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(slug);
    onClose();
  };

  // Helper icons for categories
  const getCategoryIcon = (title: string) => {
    if (title.includes('Hilfe')) return <LifeBuoy className="w-5 h-5 text-[#155E87]" />;
    if (title.includes('Themen')) return <Sparkles className="w-5 h-5 text-[#155E87]" />;
    if (title.includes('Wissen')) return <BookOpen className="w-5 h-5 text-[#155E87]" />;
    if (title.includes('Unterstützen')) return <Heart className="w-5 h-5 text-[#EE786C]" />;
    if (title.includes('Über')) return <Users className="w-5 h-5 text-[#155E87]" />;
    return <FileText className="w-5 h-5 text-[#155E87]" />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col bg-black/60 backdrop-blur-xs"
        >
          {/* Mega Menu Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.995 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.995 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-white shadow-2xl border-b border-[#D9E2E8] flex flex-col h-full sm:h-auto sm:max-h-[92vh] overflow-hidden"
          >
            {/* Top Header inside Mega Menu */}
            <div className="bg-[#103F5B] text-white px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-3 border-b border-[#155E87]/40 shrink-0 relative z-10">
              <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                <a
                  href="/"
                  onClick={(e) => handleLinkClick('/', e)}
                  className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
                >
                  <img
                    src="https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/refs/heads/main/Pro%20Laboris%20Logo%20transparent.avif"
                    alt="Pro Laboris"
                    className="h-7 sm:h-10 w-auto object-contain bg-white/95 p-1 rounded-lg transition-transform duration-200 group-hover:scale-105 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="hidden sm:block min-w-0">
                    <span className="text-xs text-[#BDE5FF] font-medium block truncate">
                      Mega Menü &amp; Seitenverzeichnis
                    </span>
                  </div>
                </a>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                {/* Quick Search Trigger inside Mega Menu Header */}
                <button
                  onClick={() => {
                    onClose();
                    onOpenSearch();
                  }}
                  className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#BDE5FF] hover:text-white rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] cursor-pointer border border-white/10"
                >
                  <Search className="w-4 h-4" />
                  <span>Suche öffnen (44 Seiten)</span>
                </button>

                {/* Close Mega Menu Button */}
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-white bg-[#EE786C] hover:bg-[#D95E55] rounded-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.96] cursor-pointer shadow-xs shrink-0"
                  aria-label="Menü schliessen"
                >
                  <span>Schliessen</span>
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Emergency Notice Bar inside Mega Menu (Hidden on mobile) */}
            <div className="hidden sm:flex bg-[#FFF7DE] border-b border-[#F4C95D] px-4 sm:px-8 py-2 text-xs text-[#303030] flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#EE786C] shrink-0" />
                <span className="font-semibold text-[#103F5B]">
                  Akuter Notfall?
                </span>
                <span>
                  Wenden Sie sich an eine lokale Notfallstelle (Tel. 143 Die Dargebotene Hand / 144 Sanität).
                </span>
              </div>
              <a
                href="/hilfe/grenzen-und-notfaelle/"
                onClick={(e) => handleLinkClick('/hilfe/grenzen-und-notfaelle/', e)}
                className="text-[#155E87] underline hover:text-[#103F5B] font-bold transition-colors"
              >
                Notfallkontakte &amp; Grenzen ansehen
              </a>
            </div>

            {/* Main Mega Menu Content - Scrollable Grid */}
            <div className="overflow-y-auto p-6 sm:p-8 flex-1 bg-[#F6F8FA]">
              <div className="max-w-7xl mx-auto">
                {/* 5-Column Navigation Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {MAIN_NAVIGATION.map((category: NavItem, catIdx) => {
                    if (category.isPrimaryCta || category.slug === '/') return null;

                    const hasChildren = category.children && category.children.length > 0;

                    return (
                      <motion.div
                        key={category.title}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: catIdx * 0.03 }}
                        className="bg-white p-5 rounded-2xl border border-[#D9E2E8] shadow-2xs flex flex-col justify-between hover:border-[#155E87]/40 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <div>
                          {/* Category Header */}
                          <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-[#F6F8FA]">
                            <div className="p-2 rounded-lg bg-[#EAF7FF]">
                              {getCategoryIcon(category.title)}
                            </div>
                            <div>
                              <a
                                href={category.slug}
                                onClick={(e) => handleLinkClick(category.slug, e)}
                                className="text-base font-bold text-[#103F5B] hover:text-[#155E87] transition-colors block leading-tight no-uppercase"
                              >
                                {category.title}
                              </a>
                              {category.description && (
                                <span className="text-[11px] text-[#5F6368] line-clamp-1 block mt-0.5">
                                  {category.description}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Sub-links List */}
                          {hasChildren && (
                            <ul className="space-y-1.5 text-xs">
                              {category.children?.map((child) => {
                                const isSubActive = currentSlug === child.slug;

                                return (
                                  <li key={child.slug}>
                                    <a
                                      href={child.slug}
                                      onClick={(e) => handleLinkClick(child.slug, e)}
                                      className={`block py-1.5 px-2.5 rounded-lg transition-all duration-200 flex items-center justify-between group ${
                                        isSubActive
                                          ? 'bg-[#EAF7FF] text-[#155E87] font-bold border border-[#BDE5FF]'
                                          : 'text-[#303030] hover:bg-[#F6F8FA] hover:text-[#155E87] hover:pl-3'
                                      }`}
                                    >
                                      <span className="truncate pr-2">{child.title}</span>
                                      <ArrowRight className="w-3 h-3 text-[#155E87] opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 shrink-0" />
                                    </a>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>

                        {/* Overview Link Button at Bottom of Column */}
                        <div className="pt-4 mt-4 border-t border-[#F6F8FA]">
                          <a
                            href={category.slug}
                            onClick={(e) => handleLinkClick(category.slug, e)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#155E87] hover:text-[#103F5B] transition-colors group"
                          >
                            <span>Hauptseite {category.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </a>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom Mega Menu Action Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#D9E2E8]">
                  {/* Card 1: Emergency & Contact */}
                  <div className="bg-[#EAF7FF] border border-[#BDE5FF] rounded-xl p-4 flex items-center justify-between hover:border-[#155E87]/40 hover:shadow-xs transition-all duration-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#155E87] text-white flex items-center justify-center font-bold">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#103F5B]">
                          Vertrauliche Hilfe anfordern
                        </div>
                        <div className="text-xs text-[#5F6368]">
                          Kostenlose Erstberatung in der Schweiz
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={(e) => handleLinkClick('/kontakt/', e)}
                      className="px-3 py-2 text-xs font-bold text-white bg-[#155E87] hover:bg-[#103F5B] rounded-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.96] shrink-0 no-uppercase cursor-pointer"
                    >
                      Kontakt
                    </button>
                  </div>

                  {/* Card 2: Donation */}
                  <div className="bg-[#FFF7DE] border border-[#F4C95D] rounded-xl p-4 flex items-center justify-between hover:border-[#EE786C]/40 hover:shadow-xs transition-all duration-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#EE786C] text-white flex items-center justify-center font-bold">
                        <HeartHandshake className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#103F5B]">
                          Spenden &amp; Härtefälle
                        </div>
                        <div className="text-xs text-[#5F6368]">
                          Gemeinnütziger Verein Davos (GR)
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={(e) => handleLinkClick('/unterstuetzen/spenden/', e)}
                      className="px-3 py-2 text-xs font-bold text-white bg-[#EE786C] hover:bg-[#D95E55] rounded-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.96] shrink-0 no-uppercase cursor-pointer"
                    >
                      Spenden
                    </button>
                  </div>

                  {/* Card 3: Full Search Trigger */}
                  <div className="bg-white border border-[#D9E2E8] rounded-xl p-4 flex items-center justify-between hover:border-[#155E87]/40 hover:shadow-xs transition-all duration-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#F6F8FA] text-[#155E87] flex items-center justify-center font-bold border border-[#D9E2E8]">
                        <Search className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#103F5B]">
                          Volltextsuche
                        </div>
                        <div className="text-xs text-[#5F6368]">
                          44 Seiten gezielt durchsuchen
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenSearch();
                      }}
                      className="px-3 py-2 text-xs font-bold text-[#155E87] bg-[#EAF7FF] hover:bg-[#155E87] hover:text-white rounded-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.96] shrink-0 border border-[#BDE5FF] cursor-pointer"
                    >
                      Suchen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Backdrop Click Closes Menu */}
          <div className="flex-1 cursor-pointer" onClick={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
