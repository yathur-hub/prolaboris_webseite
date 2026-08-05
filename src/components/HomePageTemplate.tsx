import React from 'react';
import { PageData } from '../types';
import { HeroVisual } from './HeroVisual';
import { TrustBar } from './TrustBar';
import { StatCard } from './StatCard';
import { PullQuote } from './PullQuote';
import { IconGrid } from './IconGrid';
import { FaqAccordion } from './FaqAccordion';
import { CtaSection } from './CtaSection';
import { ArrowRight, ShieldCheck, Lock, Users, PhoneCall, BookOpen, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

interface HomePageTemplateProps {
  page: PageData;
  onNavigate: (slug: string) => void;
}

export const HomePageTemplate: React.FC<HomePageTemplateProps> = ({
  page,
  onNavigate,
}) => {
  return (
    <div className="w-full bg-white pb-20 overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 sm:pt-16 pb-12 overflow-hidden bg-gradient-to-b from-[#FAFCFE] via-white to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Hero Left Text Column */}
            <div className="lg:col-span-7 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Punchy 7-word Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-[#103F5B] tracking-tight leading-[1.12] no-uppercase">
                Hilfe bei Arbeitsplatzkonflikten, Mobbing und Belastung
              </h1>

              {/* Single-Line Subheadline */}
              <p className="text-lg sm:text-xl text-[#374151] leading-relaxed font-normal">
                Kostenlose, unabhängige und interdisziplinäre Erstberatung für Arbeitnehmende in der Schweiz und Liechtenstein.
              </p>

              {/* Exactly ONE Primary Coral CTA Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={() => onNavigate('/kontakt/')}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#EE786C] hover:bg-[#D95E55] text-white text-base font-extrabold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase group"
                >
                  <PhoneCall className="w-5 h-5" />
                  <span>Jetzt Beratung anfragen</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => onNavigate('/hilfe/erste-orientierung/')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#FAFCFE] hover:bg-[#EAF7FF] text-[#155E87] text-sm font-bold border border-[#E5E7EB] hover:border-[#BDE5FF] rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase"
                >
                  <span>Erste Orientierung finden</span>
                </button>
              </div>
            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-5 animate-in fade-in slide-in-from-right-4 duration-700 delay-150">
              <HeroVisual />
            </div>

          </div>
        </div>
      </section>

      {/* 2. COMPACT TRUST BAR */}
      <TrustBar />

      {/* MAIN BODY CONTENT AREA */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 py-8">
        
        {/* SECTION 1: DREI GRUNDSÄTZE (ICON GRID) */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#103F5B] no-uppercase tracking-tight">
              Kostenlos. Unabhängig. Interdisziplinär.
            </h2>
            <p className="text-base sm:text-lg text-[#374151]">
              Diese drei Grundpfeiler bilden das Fundament unseres Schutzes für Betroffene.
            </p>
          </div>

          <IconGrid
            columns={3}
            items={[
              {
                icon: ShieldCheck,
                title: '100 % Kostenlos',
                description: 'Unser Angebot für Betroffene ist vollkommen gebührenfrei. Es entstehen zu keinem Zeitpunkt Kosten oder eine Mitgliedschaft.',
                badge: 'Für Betroffene'
              },
              {
                icon: Lock,
                title: 'Institutionell Unabhängig',
                description: 'Wir sind unabhängig von Arbeitgebern und Konzernen. So schaffen wir einen vertraulichen Raum ausserhalb von Unternehmensstrukturen.',
                badge: 'Geschützter Raum'
              },
              {
                icon: Users,
                title: 'Interdisziplinärer Blick',
                description: 'Wir betrachten Ihre Situation ganzheitlich – juristisch, psychologisch und beruflich –, statt Sie an einzelne Fachrichtungen zu verweisen.',
                badge: 'Recht & Psychologie'
              }
            ]}
          />
        </section>

        {/* SECTION 2: WER WIR SIND & WIE WIR HELFEN (RHYTHM: ASYMMETRIC SPLIT) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#FAFCFE] border border-[#E5E7EB] p-8 sm:p-12 rounded-3xl">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#155E87] uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-[#EE786C]" />
              <span>Organisation &amp; Zweck</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#103F5B] no-uppercase tracking-tight">
              Anlaufstelle &amp; Vermittlungsnetzwerk
            </h2>
            <p className="text-base text-[#374151] leading-relaxed">
              Pro Laboris ist ein gemeinnütziger Verein mit Sitz in Davos. Wir verstehen uns als unabhängige Anlauf- und Vermittlungsstelle für Arbeitnehmende, die sich mit belastenden Situationen an ihrem Arbeitsplatz konfrontiert sehen.
            </p>
            <p className="text-base text-[#374151] leading-relaxed">
              Unser interdisziplinäres Kernteam bringt Fachwissen aus Psychologie, Recht und Sozialberatung mit, ergänzt durch ein externes Spezialisten-Netzwerk in der ganzen Schweiz.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('/ueber-uns/mission-und-vision/')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#155E87] hover:text-[#103F5B] transition-colors cursor-pointer"
              >
                <span>Mehr über unser Team &amp; Grundsätze erfahren</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PullQuote
              quote="Frühe Orientierung kann verhindern, dass sich eine schwierige Situation am Arbeitsplatz weiter zuspitzt."
              author="Fachredaktion Pro Laboris"
              role="Verein Davos"
            />
          </div>
        </section>

        {/* SECTION 3: SCHRITT-FÜR-SCHRITT ABLAUF */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#103F5B] no-uppercase tracking-tight">
              So funktioniert die Unterstützung
            </h2>
            <p className="text-base sm:text-lg text-[#374151]">
              Klar strukturiert in drei vertraulichen Schritten zu Ihrer Lösung.
            </p>
          </div>

          <IconGrid
            columns={3}
            items={[
              {
                stepNumber: '1',
                title: 'Vertrauliches Erstgespräch',
                description: 'Wir nehmen uns Zeit für Ihre individuelle Situation, hören zu und zeigen Ihnen konkrete erste Handlungsoptionen auf.',
                badge: 'Schritt 1'
              },
              {
                stepNumber: '2',
                title: 'Gezielte Vermittlung',
                description: 'Bei Bedarf vermitteln wir Sie kostenlos an spezialisierte Anwältinnen, Psychologen oder Arbeitsberater aus unserem Netzwerk.',
                badge: 'Schritt 2'
              },
              {
                stepNumber: '3',
                title: 'Begleitung & Nachfassung',
                description: 'Wir bleiben bei Bedarf an Ihrer Seite und halten den Kontakt, bis eine tragfähige Lösung für Ihre berufliche Zukunft gefunden ist.',
                badge: 'Schritt 3'
              }
            ]}
          />
        </section>

        {/* SECTION 4: WARUM DIESES THEMA ZÄHLT (STATISTICS CALLOUT) */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#103F5B] no-uppercase tracking-tight">
              Warum dieses Thema zählt: Zahlen &amp; Fakten
            </h2>
            <p className="text-base text-[#374151]">
              Belastungen am Arbeitsplatz sind kein Einzelfall – die Daten zeigen dringenden Handlungsbedarf.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatCard
              number="850'000"
              unit="Arbeitnehmende (17 %)"
              label="fielen 2023 in der Schweiz wegen psychischen Problemen aus."
              source="Ipsos, AXA Mind Health Survey 2023"
            />
            <StatCard
              number="57 %"
              unit="der Krankheitsfälle"
              label="haben ihre Ursache in Kränkungen oder Konflikten am Arbeitsplatz."
              source="Swica Medienmitteilung mit Workmed 2022"
            />
          </div>
        </section>

        {/* SINGLE DARK CONTRAST MOMENT FOR THE HOME PAGE */}
        <section className="w-full bg-[#103F5B] text-white rounded-3xl p-8 sm:p-14 shadow-lg space-y-6 relative overflow-hidden">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-[#BDE5FF] rounded-md text-xs font-bold uppercase tracking-wider border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#EE786C]" />
              <span>Geschütztes Angebot</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white no-uppercase leading-tight">
              Sie müssen belastende Situationen am Arbeitsplatz nicht alleine bewältigen
            </h2>
            <p className="text-base sm:text-lg text-[#EAF7FF] leading-relaxed font-normal">
              Ob Mobbing, Machtmissbrauch, Bossing, Diskriminierung oder unklare Kündigungsdrohung: Kontaktieren Sie uns unverbindlich. Unser Team steht Ihnen mit Erfahrung und Fachwissen zur Seite.
            </p>
            <div className="pt-4">
              <button
                onClick={() => onNavigate('/kontakt/')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#EE786C] hover:bg-[#D95E55] text-white font-extrabold text-base rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase group"
              >
                <span>Jetzt Vertraulich Kontakt Aufnehmen</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 5: FAQS */}
        {page.faqs && page.faqs.length > 0 && <FaqAccordion faqs={page.faqs} />}

        {/* SECTION 6: TOPIC QUICK LINKS GRID */}
        {page.internalLinks && page.internalLinks.length > 0 && (
          <div className="pt-8 border-t border-[#E5E7EB]">
            <h3 className="text-2xl font-bold text-[#103F5B] mb-8 flex items-center gap-2.5 no-uppercase">
              <BookOpen className="w-6 h-6 text-[#155E87]" />
              <span>Wichtige Unterseiten &amp; Themen</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {page.internalLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.url);
                  }}
                  className="group p-6 bg-white rounded-2xl border border-[#E5E7EB] hover:border-[#155E87]/40 hover:bg-[#FAFCFE] hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <h4 className="text-base font-bold text-[#103F5B] group-hover:text-[#155E87] mb-2 transition-colors">
                      {link.title}
                    </h4>
                    {link.description && (
                      <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                        {link.description}
                      </p>
                    )}
                  </div>
                  <div className="pt-3 border-t border-[#F3F4F6] flex items-center justify-between text-xs font-bold text-[#155E87]">
                    <span>Seite aufrufen</span>
                    <ArrowRight className="w-4 h-4 text-[#EE786C] transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
