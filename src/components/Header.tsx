import React, { useState, useEffect } from 'react';
import { Menu, ShieldAlert } from 'lucide-react';
import { MegaMenu } from './MegaMenu';

interface HeaderProps {
  currentSlug: string;
  onNavigate: (slug: string) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentSlug,
  onNavigate,
  onOpenSearch,
}) => {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  // Close mega menu on navigation
  useEffect(() => {
    setMegaMenuOpen(false);
  }, [currentSlug]);

  const handleNavClick = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(slug);
    setMegaMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-[#D9E2E8] shadow-xs">
        {/* Top Banner - Emergency Quick Notice */}
        <div className="bg-[#103F5B] text-white text-xs py-1.5 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#EE786C]" />
              <span>
                Akuter Notfall? Wenden Sie sich bitte an eine lokale Notfallstelle (Tel. 143 / 144).
              </span>
            </div>
            <button
              onClick={(e) => handleNavClick('/hilfe/grenzen-und-notfaelle/', e)}
              className="underline hover:text-[#BDE5FF] transition-colors font-medium cursor-pointer"
            >
              Notfallangebote ansehen
            </button>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Brand Logo */}
            <a
              href="/"
              onClick={(e) => handleNavClick('/', e)}
              className="flex items-center gap-3 group text-left py-2"
              aria-label="Pro Laboris Startseite"
            >
              <img
                src="https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Pro%20Laboris%20Logo%20transparent.avif"
                alt="Pro Laboris"
                className="h-5 sm:h-6 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>

            {/* Far Right: Clean Hamburger Icon Button */}
            <button
              onClick={() => setMegaMenuOpen(true)}
              className="p-2.5 bg-[#EAF7FF] hover:bg-[#155E87] text-[#155E87] hover:text-white border border-[#BDE5FF] rounded-xl transition-[transform,background-color,border-color,color] duration-200 shadow-2xs hover:shadow-xs hover:scale-[1.03] active:scale-[0.96] cursor-pointer group"
              aria-label="Menü öffnen"
              title="Menü öffnen"
            >
              <Menu className="w-6 h-6 transition-transform duration-200 group-hover:scale-105" />
            </button>
          </div>
        </div>
      </header>

      {/* Mega Menu Overlay Drawer Component */}
      <MegaMenu
        isOpen={megaMenuOpen}
        onClose={() => setMegaMenuOpen(false)}
        currentSlug={currentSlug}
        onNavigate={onNavigate}
        onOpenSearch={onOpenSearch}
      />
    </>
  );
};
