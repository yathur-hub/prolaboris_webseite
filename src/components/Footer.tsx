import React from 'react';
import { Heart, ShieldCheck, Mail, MapPin, Copy, Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (slug: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [copiedIban, setCopiedIban] = React.useState(false);

  const handleLink = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(slug);
  };

  const copyIban = () => {
    navigator.clipboard.writeText('CH8900777000123456789');
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 3000);
  };

  return (
    <footer className="bg-[#103F5B] text-white pt-16 pb-12 border-t border-[#155E87]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Brand Statement */}
        <div className="pb-12 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink('/', e)}
              className="inline-block"
              aria-label="Pro Laboris Startseite"
            >
              <img
                src="https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/refs/heads/main/Pro%20Laboris%20Logo%20transparent.avif"
                alt="Pro Laboris Logo"
                className="h-11 w-auto object-contain bg-white/95 p-1.5 rounded-xl"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="text-sm text-[#BDE5FF]/90 max-w-md leading-relaxed">
              Gemeinnütziger Schweizer Verein mit Sitz in Davos. Kostenlose, unabhängige und interdisziplinäre Hilfe bei beruflichen Krisen in der Schweiz und Liechtenstein.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-[#BDE5FF] border border-white/10">
              <ShieldCheck className="w-4 h-4 text-[#75B798]" />
              <span>Menschlich. Verlässlich. Wirkungsvoll.</span>
            </div>
          </div>

          {/* Quick IBAN Donation Block */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-xl p-6 text-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F4C95D] flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#EE786C] fill-current" />
                Spendenkonto Pro Laboris Verein Davos
              </span>
              <a
                href="/unterstuetzen/spenden/"
                onClick={(e) => handleLink('/unterstuetzen/spenden/', e)}
                className="text-xs text-[#BDE5FF] underline hover:text-white"
              >
                Mehr Details
              </a>
            </div>
            <p className="text-xs text-white/80">
              Graubündner Kantonalbank (GKB) • IBAN für Ihre Unterstützung:
            </p>
            <div className="flex items-center gap-3 bg-black/20 p-2.5 rounded-lg border border-white/10 font-mono text-xs text-[#BDE5FF]">
              <span className="flex-1 font-bold">CH89 0077 7000 1234 5678 9</span>
              <button
                onClick={copyIban}
                className="flex items-center gap-1.5 bg-[#155E87] hover:bg-[#BDE5FF] hover:text-[#103F5B] text-white px-3 py-1 rounded transition-colors cursor-pointer text-xs font-sans font-semibold"
              >
                {copiedIban ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-300" /> Kopiert!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Kopieren
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-sm">
          {/* Hilfe */}
          <div>
            <h3 className="font-bold text-[#F4C95D] mb-4 text-xs tracking-wider uppercase">
              Hilfe für Betroffene
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <a href="/hilfe/erste-orientierung/" onClick={(e) => handleLink('/hilfe/erste-orientierung/', e)} className="hover:text-[#BDE5FF]">
                  Erste Orientierung
                </a>
              </li>
              <li>
                <a href="/hilfe/bin-ich-hier-richtig/" onClick={(e) => handleLink('/hilfe/bin-ich-hier-richtig/', e)} className="hover:text-[#BDE5FF]">
                  Bin ich hier richtig?
                </a>
              </li>
              <li>
                <a href="/hilfe/soforthilfe/" onClick={(e) => handleLink('/hilfe/soforthilfe/', e)} className="hover:text-[#BDE5FF]">
                  Soforthilfe
                </a>
              </li>
              <li>
                <a href="/hilfe/so-funktioniert-die-unterstuetzung/" onClick={(e) => handleLink('/hilfe/so-funktioniert-die-unterstuetzung/', e)} className="hover:text-[#BDE5FF]">
                  Ablauf & Triage
                </a>
              </li>
              <li>
                <a href="/hilfe/dokumentation-und-gespraeche/" onClick={(e) => handleLink('/hilfe/dokumentation-und-gespraeche/', e)} className="hover:text-[#BDE5FF]">
                  Dokumentation & Gespräche
                </a>
              </li>
              <li>
                <a href="/hilfe/kosten/" onClick={(e) => handleLink('/hilfe/kosten/', e)} className="hover:text-[#BDE5FF]">
                  Kostenlosigkeit
                </a>
              </li>
              <li>
                <a href="/hilfe/grenzen-und-notfaelle/" onClick={(e) => handleLink('/hilfe/grenzen-und-notfaelle/', e)} className="hover:text-[#EE786C] font-semibold">
                  Notfälle & Grenzen
                </a>
              </li>
            </ul>
          </div>

          {/* Themen */}
          <div>
            <h3 className="font-bold text-[#F4C95D] mb-4 text-xs tracking-wider uppercase">
              Themen
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <a href="/themen/mobbing/" onClick={(e) => handleLink('/themen/mobbing/', e)} className="hover:text-[#BDE5FF]">
                  Mobbing & Bossing
                </a>
              </li>
              <li>
                <a href="/themen/konflikte-am-arbeitsplatz/" onClick={(e) => handleLink('/themen/konflikte-am-arbeitsplatz/', e)} className="hover:text-[#BDE5FF]">
                  Arbeitsplatzkonflikte
                </a>
              </li>
              <li>
                <a href="/themen/diskriminierung/" onClick={(e) => handleLink('/themen/diskriminierung/', e)} className="hover:text-[#BDE5FF]">
                  Diskriminierung
                </a>
              </li>
              <li>
                <a href="/themen/sexuelle-belaestigung/" onClick={(e) => handleLink('/themen/sexuelle-belaestigung/', e)} className="hover:text-[#BDE5FF]">
                  Sexuelle Belästigung
                </a>
              </li>
              <li>
                <a href="/themen/machtmissbrauch/" onClick={(e) => handleLink('/themen/machtmissbrauch/', e)} className="hover:text-[#BDE5FF]">
                  Machtmissbrauch
                </a>
              </li>
              <li>
                <a href="/themen/psychische-belastung-und-stress/" onClick={(e) => handleLink('/themen/psychische-belastung-und-stress/', e)} className="hover:text-[#BDE5FF]">
                  Psychische Belastung
                </a>
              </li>
              <li>
                <a href="/themen/arbeitsplatzbezogene-arbeitsunfaehigkeit/" onClick={(e) => handleLink('/themen/arbeitsplatzbezogene-arbeitsunfaehigkeit/', e)} className="hover:text-[#BDE5FF]">
                  Arbeitsunfähigkeit
                </a>
              </li>
            </ul>
          </div>

          {/* Wissen */}
          <div>
            <h3 className="font-bold text-[#F4C95D] mb-4 text-xs tracking-wider uppercase">
              Wissen & Ratgeber
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <a href="/wissen/" onClick={(e) => handleLink('/wissen/', e)} className="hover:text-[#BDE5FF]">
                  Wissensübersicht
                </a>
              </li>
              <li>
                <a href="/wissen/mobbing-und-konflikte/" onClick={(e) => handleLink('/wissen/mobbing-und-konflikte/', e)} className="hover:text-[#BDE5FF]">
                  Mobbing & Konflikte
                </a>
              </li>
              <li>
                <a href="/wissen/arbeitsrecht-und-orientierung/" onClick={(e) => handleLink('/wissen/arbeitsrecht-und-orientierung/', e)} className="hover:text-[#BDE5FF]">
                  Arbeitsrecht Schweiz
                </a>
              </li>
              <li>
                <a href="/wissen/studien-und-wirkung/" onClick={(e) => handleLink('/wissen/studien-und-wirkung/', e)} className="hover:text-[#BDE5FF]">
                  Studien & Daten
                </a>
              </li>
              <li>
                <a href="/wissen/konflikt-oder-mobbing-der-unterschied/" onClick={(e) => handleLink('/wissen/konflikt-oder-mobbing-der-unterschied/', e)} className="hover:text-[#BDE5FF]">
                  Pilotartikel: Mobbing Unterschied
                </a>
              </li>
            </ul>
          </div>

          {/* Unterstützen */}
          <div>
            <h3 className="font-bold text-[#F4C95D] mb-4 text-xs tracking-wider uppercase">
              Unterstützen
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <a href="/unterstuetzen/" onClick={(e) => handleLink('/unterstuetzen/', e)} className="hover:text-[#BDE5FF]">
                  Übersicht Förderung
                </a>
              </li>
              <li>
                <a href="/unterstuetzen/versorgungsluecke/" onClick={(e) => handleLink('/unterstuetzen/versorgungsluecke/', e)} className="hover:text-[#BDE5FF]">
                  Versorgungslücke
                </a>
              </li>
              <li>
                <a href="/unterstuetzen/haertefaelle/" onClick={(e) => handleLink('/unterstuetzen/haertefaelle/', e)} className="hover:text-[#BDE5FF]">
                  Härtefälle unterstützen
                </a>
              </li>
              <li>
                <a href="/unterstuetzen/spenden/" onClick={(e) => handleLink('/unterstuetzen/spenden/', e)} className="hover:text-[#BDE5FF]">
                  Spenden & IBAN
                </a>
              </li>
              <li>
                <a href="/unterstuetzen/unternehmen-und-stiftungen/" onClick={(e) => handleLink('/unterstuetzen/unternehmen-und-stiftungen/', e)} className="hover:text-[#BDE5FF]">
                  Unternehmen & Stiftungen
                </a>
              </li>
            </ul>
          </div>

          {/* Über uns & Kontakt */}
          <div>
            <h3 className="font-bold text-[#F4C95D] mb-4 text-xs tracking-wider uppercase">
              Über Pro Laboris
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <a href="/ueber-uns/mission-und-vision/" onClick={(e) => handleLink('/ueber-uns/mission-und-vision/', e)} className="hover:text-[#BDE5FF]">
                  Mission & Vision
                </a>
              </li>
              <li>
                <a href="/ueber-uns/arbeitsweise-und-grundsaetze/" onClick={(e) => handleLink('/ueber-uns/arbeitsweise-und-grundsaetze/', e)} className="hover:text-[#BDE5FF]">
                  Arbeitsweise
                </a>
              </li>
              <li>
                <a href="/ueber-uns/team-und-fachnetzwerk/" onClick={(e) => handleLink('/ueber-uns/team-und-fachnetzwerk/', e)} className="hover:text-[#BDE5FF]">
                  Team & Fachnetzwerk
                </a>
              </li>
              <li>
                <a href="/ueber-uns/qualitaetssicherung-und-governance/" onClick={(e) => handleLink('/ueber-uns/qualitaetssicherung-und-governance/', e)} className="hover:text-[#BDE5FF]">
                  Governance
                </a>
              </li>
              <li>
                <a href="/ueber-uns/datenschutz/" onClick={(e) => handleLink('/ueber-uns/datenschutz/', e)} className="hover:text-[#BDE5FF]">
                  Datenschutzhinweise
                </a>
              </li>
              <li>
                <a href="/kontakt/" onClick={(e) => handleLink('/kontakt/', e)} className="hover:text-[#BDE5FF] font-bold text-white">
                  Kontaktformular
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#BDE5FF]" /> Sitz Davos (GR), Schweiz
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-[#BDE5FF]" /> kontakt@prolaboris.ch
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} Verein Pro Laboris. Alle Rechte vorbehalten.</span>
            <a href="/ueber-uns/datenschutz/" onClick={(e) => handleLink('/ueber-uns/datenschutz/', e)} className="hover:underline">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
