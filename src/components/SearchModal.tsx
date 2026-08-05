import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, FileText, ArrowRight, HelpCircle } from 'lucide-react';
import { searchPages } from '../data/pagesData';
import { PageData } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PageData[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length >= 2) {
      setResults(searchPages(query));
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelect = (slug: string) => {
    onNavigate(slug);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/60 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#D9E2E8] overflow-hidden flex flex-col max-h-[80vh]"
          >
            {/* Search Header */}
            <div className="p-4 border-b border-[#D9E2E8] flex items-center gap-3 bg-[#F6F8FA]">
              <Search className="w-5 h-5 text-[#155E87]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Suchen nach Mobbing, Konflikten, Spenden, Notfall, Gesetz..."
                className="w-full bg-transparent text-base text-[#303030] placeholder-[#80868B] focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 text-[#80868B] hover:text-[#303030] rounded cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={onClose}
                className="px-2.5 py-1 text-xs font-semibold text-[#5F6368] hover:text-[#103F5B] bg-white border border-[#D9E2E8] rounded cursor-pointer transition-colors hover:bg-gray-50 active:scale-95"
              >
                ESC
              </button>
            </div>

            {/* Results List */}
            <div className="overflow-y-auto p-4 space-y-2 flex-1">
              {query.trim().length < 2 ? (
                <div className="py-8 text-center text-[#5F6368]">
                  <HelpCircle className="w-8 h-8 text-[#155E87] mx-auto mb-2 opacity-60" />
                  <p className="text-sm font-medium">
                    Geben Sie mindestens 2 Zeichen ein, um alle 44 Seiten zu durchsuchen.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 mt-4 text-xs">
                    {['Mobbing', 'Notfall', 'Kosten', 'Spenden', 'Datenschutz', 'Gespräch'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="px-3 py-1 bg-[#EAF7FF] text-[#155E87] hover:bg-[#155E87] hover:text-white rounded-full transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer font-medium"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="py-8 text-center text-[#5F6368]">
                  <p className="text-sm font-medium">Keine Ergebnisse für "{query}" gefunden.</p>
                  <p className="text-xs text-[#80868B] mt-1">
                    Probieren Sie verwandte Begriffe wie "Konflikt", "Hilfe" oder "Triage".
                  </p>
                </div>
              ) : (
                <div>
                  <div className="text-xs font-bold text-[#80868B] uppercase tracking-wider mb-2 px-1">
                    {results.length} {results.length === 1 ? 'Seite gefunden' : 'Seiten gefunden'}
                  </div>
                  {results.map((page) => (
                    <button
                      key={page.slug}
                      onClick={() => handleSelect(page.slug)}
                      className="w-full text-left p-3.5 rounded-xl hover:bg-[#EAF7FF] transition-all duration-200 border border-transparent hover:border-[#BDE5FF] group cursor-pointer block hover:scale-[1.005] active:scale-[0.995]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#103F5B] group-hover:text-[#155E87] transition-colors">
                          <FileText className="w-4 h-4 text-[#155E87] shrink-0" />
                          <span>{page.h1}</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#5F6368] line-clamp-2 mt-1.5 pl-6 leading-relaxed">
                        {page.lead}
                      </p>
                      <div className="text-[11px] text-[#155E87] font-semibold mt-2 pl-6 flex items-center gap-1">
                        <span>{page.slug}</span>
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-1" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
