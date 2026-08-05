import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Building2,
  Users,
  Award,
  ArrowRight,
  Mail,
  Phone,
  CheckCircle2,
  TrendingUp,
  FileText,
  Heart,
  Sparkles,
  HelpCircle,
  Briefcase,
  Sliders,
  DollarSign
} from 'lucide-react';
import { PageData } from '../../types';

interface GrossspenderPageTemplateProps {
  page: PageData;
  onNavigate: (slug: string) => void;
}

// Simulator Types
type ImpactFocus = 'AKUTHILFE' | 'PRAEVENTION' | 'SYSTEM';
type VolumeLevel = 'V1' | 'V2' | 'V3' | 'V4' | 'V5';

interface ImpactContext {
  headline: string;
  description: string;
  dimensions: string[];
  systemicClassification: string;
  supporterRole: string;
  transition: string;
}

/*
 * AUDIT / PRÜFUNGSBEDARF SIMULATOR:
 * Die nachfolgenden CHF-Schwellenwerte und Fallzahlen/Stufen sind Beispiel-Annahmen
 * und müssen vor Veröffentlichung finanziell & fachlich geprüft werden.
 */
const THRESHOLDS: Record<ImpactFocus, number[]> = {
  AKUTHILFE: [10000, 100000, 500000, 5000000, 15000000],
  PRAEVENTION: [7500, 75000, 150000, 1500000, 3000000],
  SYSTEM: [7500, 75000, 150000, 1500000, 3000000],
};

const IMPACT_MATRIX: Record<ImpactFocus, Record<VolumeLevel, ImpactContext>> = {
  AKUTHILFE: {
    V1: {
      headline: "Pilot-Infrastruktur & Erste Triage",
      description: "Aufbau des digitalen Triage-Desks und Finanzierung der ersten 10 hochkomplexen Akutfälle inkl. juristischer Erstberatung.",
      dimensions: [
        "Sicherung der ersten 10 Erwerbsbiographien",
        "Setup der geschützten Kommunikations-Infrastruktur",
        "Aufbau des Case-Management-Protokolls"
      ],
      systemicClassification: "Beweis der Machbarkeit (Proof of Concept) für das Hilfsangebot.",
      supporterRole: "Sie sind der Wegbereiter für den operativen Start.",
      transition: "Lassen Sie uns über die erste Pilotphase sprechen."
    },
    V2: {
      headline: "Regionale Fallbegleitungs-Kapazität",
      description: "Finanzierung von ca. 110 begleiteten Akutfällen pro Jahr. Deckung der Kosten für Case Manager und externe Fachexperten.",
      dimensions: [
        "Begleitung von 110 Personen durch Krisensituationen",
        "Interdisziplinäre Abklärung (Recht, Psychologie, Arbeit)",
        "Stopp der Eskalation direkt am Arbeitsplatz"
      ],
      systemicClassification: "Signifikante Entlastung regionaler Sozialversicherungen.",
      supporterRole: "Sie ermöglichen reale Hilfe für über hundert Familien.",
      transition: "Gerne zeigen wir Ihnen unsere Case-Management-Struktur."
    },
    V3: {
      headline: "Nationaler Interdisziplinärer Fachstab",
      description: "Aufbau eines festen Fachstabs zur Begleitung von ca. 550 Fällen jährlich. Fokus auf komplexe systemische Konflikte.",
      dimensions: [
        "Sicherung von 550 Arbeitsplätzen pro Jahr",
        "Etablierung eines Expertenteams (Führung, Recht, Gesundheit)",
        "Niederschwelliger Zugang für Betroffene in CH & FL"
      ],
      systemicClassification: "Schaffung eines stabilen Sicherheitsnetzes unterhalb der IV.",
      supporterRole: "Sie sind der strategische Partner für operative Exzellenz.",
      transition: "Lassen Sie uns die Skalierbarkeit des Fachstabs besprechen."
    },
    V4: {
      headline: "Flächendeckende Akut-Infrastruktur",
      description: "Skalierung der Kapazitäten auf über 5'500 begleitete Fälle pro Jahr. Aufbau regionaler Anlaufstellen in allen Sprachregionen.",
      dimensions: [
        "Nationale Abdeckung aller Sprachregionen",
        "Massive Reduktion von Langzeitausfällen im Mittelstand",
        "Zusammenarbeit mit Hausärzten zur frühen Triage"
      ],
      systemicClassification: "Volkswirtschaftlicher Impact durch Prävention von Renten.",
      supporterRole: "Sie sichern das Rückgrat der Schweizer Arbeitswelt.",
      transition: "Erfahren Sie mehr über unsere regionale Expansions-Roadmap."
    },
    V5: {
      headline: "Philanthropische Grundversorgung",
      /* AUDIT / PRÜFUNGSBEDARF: '16'000 Betroffene jährlich' ist nicht mit den Projekt-Quellen hinterlegt. */
      description: "Dauerhafte Sicherung der unabhängigen Hilfe für bis zu 16'000 Betroffene jährlich. Vollständige Systemintegration.",
      dimensions: [
        "Maximale operative Schlagkraft für CH & FL",
        "Absolute Unabhängigkeit von staatlichen Förderzyklen",
        "Dauerhafte Entlastung des Gesundheitswesens"
      ],
      systemicClassification: "Systemwechsel: Von Reparatur zu flächendeckender Intervention.",
      supporterRole: "Sie sichern die Existenz von Pro Laboris als nationale Institution.",
      transition: "Lassen Sie uns über die Vision 2030 sprechen."
    }
  },
  PRAEVENTION: {
    V1: {
      headline: "Aufklärungs-Toolkit für Betroffene",
      description: "Produktion und Distribution von Informationsmaterial zur Früherkennung von Arbeitsplatzkonflikten.",
      dimensions: [
        "Entwicklung von Selbsthilfe-Checklisten",
        "Aufbau der digitalen Wissensdatenbank",
        "Social-Media-Kampagnen zur Entstigmatisierung"
      ],
      systemicClassification: "Senkung der Hemmschwelle, Hilfe frühzeitig in Anspruch zu nehmen.",
      supporterRole: "Sie geben Betroffenen die Information zur Selbsthilfe.",
      transition: "Sehen Sie hier Entwürfe unserer Aufklärungsarbeit."
    },
    V2: {
      headline: "Multiplikatoren-Programm 'Gesunde Führung'",
      description: "Entwicklung von Schulungsprogrammen für Führungskräfte und HR-Verantwortliche zur De-Eskalation.",
      dimensions: [
        "Training von 100 Multiplikatoren pro Jahr",
        "Webinar-Reihen für KMU-Geschäftsleitungen",
        "Aufbau eines Peer-to-Peer Beraternetzwerks"
      ],
      systemicClassification: "Prävention direkt am Ursprung: In der Führungsebene.",
      supporterRole: "Sie investieren in die Kompetenz der Arbeitswelt.",
      transition: "Gerne präsentieren wir Ihnen die Modul-Inhalte."
    },
    V3: {
      headline: "Branchenspezifische Präventions-Standards",
      description: "Erarbeitung von Richtlinien für besonders belastete Branchen (z.B. Gesundheitswesen, Baugewerbe).",
      dimensions: [
        "Publikation von Branchen-Leitfäden",
        "Etablierung des 'Pro Laboris' Gütesiegels",
        "Auditierung von Pilot-Unternehmen"
      ],
      systemicClassification: "Vom Einzelfall zum Branchen-Standard.",
      supporterRole: "Sie schaffen die Metriken für gesunde Arbeitswelten.",
      transition: "Lassen Sie uns die Hebelwirkung der Branchen-Arbeit besprechen."
    },
    V4: {
      headline: "Nationale Bildungs-Integration",
      description: "Integration von Arbeitswelt-Prävention in die Grundausbildung und Fachhochschul-Curricula der Schweiz.",
      dimensions: [
        "Lehrmittel-Entwicklung für Berufsschulen",
        "Partnerschaften mit kantonalen Bildungsdirektionen",
        "Präventions-Kampagnen für Berufseinsteiger"
      ],
      systemicClassification: "Langfristiger Schutz der nächsten Generation Erwerbstätiger.",
      supporterRole: "Sie sind Wegbereiter für ein präventives Bildungssystem.",
      transition: "Lassen Sie uns über die Bildungspartner sprechen."
    },
    V5: {
      headline: "Kultureller Wandel & Policy-Shaping",
      description: "Positionierung von Prävention als integralen Bestandteil der Schweizer Wirtschaftspolitik.",
      dimensions: [
        "Einflussnahme auf Standards der Arbeitsgestaltung",
        "Etablierung eines neuen Bewusstseins für Arbeitsgesundheit",
        "Nachhaltige Senkung der Burnout-Quoten landesweit"
      ],
      systemicClassification: "Maximaler gesellschaftlicher Return on Prevention.",
      supporterRole: "Sie sind strategischer Partner des gesellschaftlichen Wandels.",
      transition: "Lassen Sie uns über den langfristigen Impact sprechen."
    }
  },
  SYSTEM: {
    V1: {
      headline: "Strukturierte Falldatenerfassung",
      description: "Aufbau einer anonymisierten Datenbank zur Erfassung von Belastungsfaktoren und Konfliktmustern.",
      dimensions: [
        "Setup der Datenbank (Datenschutz-konform)",
        "Kategorisierung von Ursache-Wirkungs-Ketten",
        "Erstellung des ersten Quartalsberichts"
      ],
      systemicClassification: "Evidenz statt Vermutung: Die Basis für Prävention.",
      supporterRole: "Sie legen das Fundament für datenbasierte Wirkung.",
      transition: "Erfahren Sie mehr über unseren Datenschutz-Standard."
    },
    V2: {
      headline: "Jährlicher «Arbeitswelt-Report Schweiz»",
      description: "Analyse und Publikation der systemischen Ursachen für Arbeitsausfälle basierend auf unseren Realdaten.",
      dimensions: [
        "Wissenschaftliche Aufarbeitung der Falldaten",
        "Identifikation von neuen Belastungstrends",
        "Präsentation vor Medien und Politik"
      ],
      systemicClassification: "Schaffung von Transparenz über die wahren Kosten der Arbeitswelt.",
      supporterRole: "Sie geben der Prävention ein öffentliches Gesicht.",
      transition: "Gerne senden wir Ihnen unseren Muster-Report."
    },
    V3: {
      headline: "Interdisziplinäres Monitoring-System",
      description: "Aufbau eines dauerhaften Beobachtungssystems zur Früherkennung systemischer Fehlentwicklungen in KMU.",
      dimensions: [
        "Etablierung eines Frühwarnsystems für Verbände",
        "Bereitstellung von Analysen für die Unfallversicherer",
        "Experten-Hearings zu Arbeitsrechts-Lücken"
      ],
      systemicClassification: "Hebelung des Wissens für politische Korrekturen.",
      supporterRole: "Sie ermöglichen eine objektive Instanz über dem Markt.",
      transition: "Lassen Sie uns über die Relevanz der Daten sprechen."
    },
    V4: {
      headline: "Nationale Forschungs-Plattform",
      /* AUDIT / PRÜFUNGSBEDARF: 'Wissenschaftlicher Beweis des ROI der Prävention' bedarf Überprüfung. Projektdokumente vermeiden unbewiesene Erfolgsgarantien. */
      description: "Finanzierung von Langzeitstudien zur Wirksamkeit von Frühintervention im Vergleich zu konventionellen Modellen.",
      dimensions: [
        "Wissenschaftlicher Beweis des ROI der Prävention",
        "Kooperation mit führenden Instituten (ETH, Uni)",
        "Globaler Wissenstransfer der Pro Laboris Methode"
      ],
      systemicClassification: "Wissenschaftliche Absicherung des Präventions-Modells.",
      supporterRole: "Sie finanzieren die intellektuelle Basis der Prävention.",
      transition: "Gerne demonstrieren wir Ihnen unsere Forschungs-Methodik."
    },
    V5: {
      headline: "Zentrum für Arbeitswelt-Stabilität",
      description: "Die massgebliche Instanz, die Wirtschaft und Gesundheitssystem evidenzbasiert berät und steuert.",
      dimensions: [
        "Sicherung der Datenhoheit für das Gemeinwohl",
        "Entwicklung nationaler Resilienz-Strategien",
        "Unabhängige Beratung von Bund und Kantonen"
      ],
      systemicClassification: "Sicherung des Wirtschaftsstandorts durch System-Intelligenz.",
      supporterRole: "Sie sind der strategische Architekt der System-Stabilität.",
      transition: "Lassen Sie uns über die Roadmap sprechen."
    }
  }
};

const impactStages = [
  {
    title: "Stufe 1 – Der Einzelfall",
    summary: "Ein Mensch meldet sich.",
    description: "Ein Arbeitnehmender erlebt Konflikte, Druck, Mobbing oder psychische Überlastung und sucht erstmals Unterstützung.",
    impact: "Ohne neutrale Anlaufstelle bleibt dieses Leid oft unsichtbar."
  },
  {
    title: "Stufe 2 – Frühintervention",
    summary: "Strukturierte Hilfe.",
    description: "Fachpersonen klären die Situation, stabilisieren und zeigen realistische Handlungsoptionen auf.",
    impact: "Frühintervention verhindert Eskalation."
  },
  {
    title: "Stufe 3 – Muster & Erkenntnis",
    summary: "Vom Einzelfall zum Muster.",
    description: "Anonymisierte Fälle werden ausgewertet und zeigen wiederkehrende Ursachen: Branchenrisiken, Führungsprobleme.",
    impact: "Erst Muster machen Prävention möglich."
  },
  {
    title: "Stufe 4 – Systemwirkung",
    summary: "Prävention auf Systemebene.",
    description: "Die Erkenntnisse fliessen in Aufklärung, Standards, Präventionsarbeit und gesellschaftlichen Dialog.",
    impact: "Wirkung entsteht dort, wo Systeme sich verändern."
  }
];

export const GrossspenderPageTemplate: React.FC<GrossspenderPageTemplateProps> = ({
  page,
  onNavigate,
}) => {
  // Simulator State
  const [simulatorStep, setSimulatorStep] = useState<1 | 2>(1);
  const [focus, setFocus] = useState<ImpactFocus>('AKUTHILFE');
  const [levelIndex, setLevelIndex] = useState(2); // Index 2: "Substanziell"
  const [activeStage, setActiveStage] = useState(0);

  // Contact Form State
  const [formSubmitted, setFormSubmitted] = useState(false);

  const thresholds = THRESHOLDS[focus];
  const amount = thresholds[levelIndex];

  const volumeLevel = useMemo((): VolumeLevel => {
    const levels: VolumeLevel[] = ['V1', 'V2', 'V3', 'V4', 'V5'];
    return levels[levelIndex];
  }, [levelIndex]);

  const currentImpact = useMemo(() => IMPACT_MATRIX[focus][volumeLevel], [focus, volumeLevel]);

  const scrollToContact = () => {
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/kontakt/');
    }
  };

  const scrollToSimulator = () => {
    document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const getStep2Headline = () => {
    if (levelIndex <= 1) return "Fragen zur Wirkung Ihrer Investition?";
    if (levelIndex <= 3) return "Ihre Investition verdient persönliche Begleitung.";
    return "Lassen Sie uns über strukturelle Transformation sprechen.";
  };

  const getFocusLabel = (f: ImpactFocus) => {
    if (f === 'AKUTHILFE') return 'Akuthilfe & Krisenbegleitung';
    if (f === 'PRAEVENTION') return 'Prävention & Multiplikatoren';
    return 'Daten-Monitoring & Systemanalyse';
  };

  const getLevelLabel = (index: number) => {
    const labels = ["Pilot", "Wirksam", "Substanziell", "Systemisch", "National"];
    return labels[index];
  };

  return (
    <article className="w-full">
      {/* =========================================================================
          SECTION 1: HERO SECTION
          ========================================================================= */}
      <section className="bg-white border-b border-[#E5E7EB] pt-10 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          {page.breadcrumbs && page.breadcrumbs.length > 0 && (
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#5F6368]">
              {page.breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.url}>
                  {idx > 0 && <span>/</span>}
                  <a
                    href={crumb.url}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(crumb.url);
                    }}
                    className="hover:text-[#155E87] transition-colors"
                  >
                    {crumb.title}
                  </a>
                </React.Fragment>
              ))}
            </nav>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[1.8fr_1fr] gap-10 lg:gap-16 items-start">
            {/* Left Main Focus Area */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Clean Badge (Converted from All-Caps Eyebrow) */}
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EAF7FF] text-[#155E87] rounded-full text-xs font-bold border border-[#BDE5FF]">
                  <Building2 className="w-3.5 h-3.5 text-[#155E87]" />
                  Arbeitswelt Schweiz &amp; Liechtenstein
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#103F5B] leading-[1.1] tracking-tight">
                {/* AUDIT / PRÜFUNGSBEDARF: Die Zahl '850'000 Arbeitnehmende' weicht von bestehenden Projekt-Quellen ab bzw. ist als Gesamtschätzung zu prüfen. */}
                <span className="block text-5xl sm:text-7xl lg:text-8xl font-black text-[#155E87] mb-2">
                  850’000
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-[#103F5B]">
                  Arbeitnehmende fallen jedes Jahr aus.
                </span>
              </h1>

              {/* Subheading / Lead */}
              <p className="text-lg sm:text-xl text-[#374151] leading-relaxed font-medium">
                Nicht wegen Krankheit, sondern wegen der <span className="text-[#155E87] font-bold underline decoration-[#EE786C] decoration-2 underline-offset-4">Arbeitsrealität</span>.
              </p>

              {/* AUDIT / PRÜFUNGSBEDARF: '17 % der Erwerbstätigen' entspricht AXA Mind Health Report 2024, muss in Kontext mit Projekt-Quellen gestellt werden. */}
              <p className="text-base sm:text-lg text-[#5F6368] leading-relaxed">
                Rund 17 % der Erwerbstätigen sind jährlich von psychisch bedingten Ausfällen betroffen.
                Das menschliche Leid bleibt meist unsichtbar – bis es eskaliert.
              </p>

              {/* CTA Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#EE786C] hover:bg-[#D95E55] text-white text-base font-extrabold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase group"
                >
                  <Heart className="w-5 h-5" />
                  <span>Jetzt unterstützen</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  onClick={scrollToSimulator}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white hover:bg-[#EAF7FF] text-[#155E87] text-sm font-bold border border-[#E5E7EB] hover:border-[#BDE5FF] rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase"
                >
                  <Sliders className="w-4 h-4" />
                  <span>Return on Prevention</span>
                </button>
              </div>
            </motion.div>

            {/* Right Side Stat Cards */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              {/* Stat Card 1 */}
              <div className="bg-[#FAFCFE] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] shadow-2xs space-y-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#155E87]/5 rounded-bl-full pointer-events-none" />
                {/* AUDIT / PRÜFUNGSBEDARF: '1+ Mrd. CHF' unterscheidet sich vom Job-Stress-Index (6.45 Mrd. CHF) in den übrigen Projektseiten. */}
                <div className="text-3xl sm:text-4xl font-extrabold text-[#103F5B]">
                  1+ Mrd. CHF
                </div>
                <p className="text-sm font-semibold text-[#303030]">
                  Volkswirtschaftliche Kosten durch psychisch bedingte Ausfälle
                </p>
                <div className="text-xs text-[#5F6368] font-medium pt-1">
                  Schätzungen Schweiz, jährlich
                </div>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-[#FAFCFE] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] shadow-2xs space-y-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#EE786C]/5 rounded-bl-full pointer-events-none" />
                <div className="text-3xl sm:text-4xl font-extrabold text-[#103F5B]">
                  17 %
                </div>
                <p className="text-sm font-semibold text-[#303030]">
                  der Erwerbstätigen betroffen pro Jahr
                </p>
                <div className="text-xs text-[#5F6368] font-medium pt-1">
                  psychisch bedingte Ausfälle
                </div>
              </div>

              {/* Unabhängigkeits-Hinweis */}
              <div className="p-4 bg-[#EAF7FF] border border-[#BDE5FF] rounded-xl text-center">
                <p className="text-xs font-bold text-[#155E87]">
                  Unabhängig &amp; philanthropisch finanziert
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CASE FOR SUPPORT
          ========================================================================= */}
      <section className="bg-[#F6F8FA] py-16 sm:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Mission Statement Banner */}
          <div className="max-w-4xl space-y-4">
            <span className="text-xs font-bold text-[#155E87] block">
              Unser Auftrag
            </span>
            <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#103F5B] leading-tight">
              Pro Laboris interveniert, bevor Arbeitsplätze verloren gehen. 
              Wir sind die erste unabhängige, kostenlose und interdisziplinäre Anlaufstelle 
              in der Schweiz und Liechtenstein.
            </p>
            <p className="text-lg sm:text-xl font-semibold text-[#5F6368] pt-2">
              Prävention statt Reparatur. Systemisch statt symptomatisch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-[#155E87] block mb-1">
                  Warum Pro Laboris?
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#103F5B] no-uppercase">
                  Der Case for Support
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[#374151] leading-relaxed">
                Psychische Belastungen am Arbeitsplatz entstehen selten abrupt. Sie entwickeln sich schleichend – durch Konflikte, Machtmissbrauch, Überforderung oder destruktive Führung.
              </p>

              {/* AUDIT / PRÜFUNGSBEDARF: 'In über 50 % der Fälle' deckt sich mit WorkMed/SWICA (57%), bedarf evtl. genauer Quellennennung. */}
              <p className="text-base sm:text-lg font-bold text-[#103F5B] leading-relaxed">
                In über 50 % der Fälle liegen die Ursachen nicht in der Person, sondern im Arbeitsumfeld.
              </p>

              <div className="p-6 bg-white border-l-4 border-[#EE786C] rounded-r-2xl shadow-2xs">
                <p className="text-base sm:text-lg font-medium italic text-[#103F5B]">
                  "Diese Unabhängigkeit ist nur durch philanthropische Partnerschaften möglich. Wir greifen früh, unabhängig und niedrigschwellig ein, ohne Beiträge der Betroffenen zu verlangen."
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Card 1: Problematik */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] shadow-2xs space-y-4">
                <h3 className="text-lg font-bold text-[#103F5B] no-uppercase">
                  Die Problematik der Betroffenen
                </h3>
                <ul className="space-y-3">
                  {[
                    "Wissen nicht, an wen sie sich wenden können",
                    "Fürchten arbeitsrechtliche Konsequenzen",
                    "Verfügen nicht über die Mittel für frühe Unterstützung"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#EE786C] mt-2 shrink-0" />
                      <span className="text-sm sm:text-base text-[#374151]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card 2: Systemische Belastung */}
              <div className="bg-[#103F5B] text-white p-6 sm:p-8 rounded-2xl shadow-md space-y-4">
                <div className="flex items-center gap-2 text-[#EE786C] text-sm font-bold">
                  <TrendingUp className="w-4 h-4" />
                  <span>Die Folge: Systemische Belastung</span>
                </div>
                <div className="text-xs text-[#BDE5FF] font-semibold">
                  Eskalation, Kündigung, Langzeitausfall
                </div>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  Hohe Kosten für Unternehmen, Sozialversicherungen und Gesellschaft. 
                  Investition in Pro Laboris ist Investition in <strong className="text-white">langfristige Systemstabilität.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: WIRKUNGSMODELL (IMPACT MODEL)
          ========================================================================= */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-[#155E87] block">
              Unser Wirkungsmodell
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#103F5B] no-uppercase">
              Wie aus einem Hilferuf Systemwirkung entsteht
            </h2>
            <p className="text-base sm:text-lg text-[#5F6368] leading-relaxed">
              Jeder Einzelfall ist mehr als ein Schicksal. Richtig bearbeitet wird er zur Grundlage für Prävention. 
              Von der Mikro- zur Makro-Ebene.
            </p>
          </div>

          {/* 4-Stage Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {impactStages.map((stage, index) => {
              const isActive = activeStage === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveStage(index)}
                  className={`text-left p-4 sm:p-6 rounded-xl border-t-4 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#EAF7FF] border-[#155E87] text-[#103F5B] shadow-xs'
                      : 'bg-[#FAFCFE] border-[#E5E7EB] hover:border-[#EE786C] text-[#5F6368]'
                  }`}
                >
                  <span className={`text-xs font-bold block mb-1 ${isActive ? 'text-[#155E87]' : 'text-[#80868B]'}`}>
                    Level 0{index + 1}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base leading-snug text-[#103F5B] no-uppercase mb-1">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[#5F6368] line-clamp-1">
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Display Panel */}
          <div className="bg-[#FAFCFE] p-6 sm:p-12 rounded-2xl border border-[#D9E2E8] shadow-2xs relative overflow-hidden">
            <div className="relative z-10 max-w-4xl space-y-6">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#103F5B] no-uppercase">
                {impactStages[activeStage].title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
                <p className="text-base sm:text-lg text-[#374151] leading-relaxed">
                  {impactStages[activeStage].description}
                </p>
                <div className="bg-white p-6 rounded-xl border-l-4 border-[#EE786C] shadow-2xs flex items-center">
                  <p className="font-bold text-base sm:text-lg text-[#103F5B]">
                    {impactStages[activeStage].impact}
                  </p>
                </div>
              </div>
            </div>

            {/* Background Watermark Number */}
            <div className="absolute top-2 right-4 sm:right-8 opacity-5 font-black text-[100px] sm:text-[180px] text-[#103F5B] pointer-events-none select-none leading-none">
              0{activeStage + 1}
            </div>
          </div>

          <p className="text-center text-base sm:text-lg font-semibold text-[#103F5B] max-w-2xl mx-auto">
            Ihre Unterstützung wirkt nicht linear, sondern multiplizierend. 
            Sie hilft heute – und verändert Strukturen für morgen.
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: INVESTITIONS-SIMULATOR (RETURN ON PREVENTION)
          ========================================================================= */}
      <section id="simulator" className="bg-[#FAFCFE] py-16 sm:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {simulatorStep === 2 ? (
            /* SIMULATOR STEP 2: SUMMARY & CONTACT DIALOG */
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl mx-auto text-center space-y-8"
            >
              <span className="text-xs font-bold text-[#155E87] block">
                Strategische Wirkungsbegleitung
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#103F5B] no-uppercase">
                {getStep2Headline()}
              </h2>

              <div className="bg-[#EAF7FF] p-6 sm:p-10 rounded-2xl text-left border-l-4 border-[#EE786C] space-y-3">
                <p className="text-base sm:text-lg text-[#103F5B] leading-relaxed">
                  Sie interessieren sich für eine Investition von <strong className="text-[#155E87]">CHF {amount.toLocaleString()}</strong> mit Fokus auf <strong>{getFocusLabel(focus)}</strong>.
                </p>
                <p className="text-sm sm:text-base italic text-[#5F6368]">
                  "{currentImpact.description}"
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] shadow-2xs">
                <div className="flex items-center gap-4 text-left">
                  <img
                    src="https://raw.githubusercontent.com/yathur-hub/NathanProductions-BrandAsstes/main/Yathur%20Portrait.png"
                    alt="Yathur Nathan"
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#155E87]/20 shrink-0"
                  />
                  <div>
                    <p className="text-lg font-bold text-[#103F5B]">Yathur Nathan</p>
                    <p className="text-xs text-[#5F6368] font-semibold">Verantwortlicher Fundraising</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <a
                    href={`mailto:yathur.nathan@prolaboris.ch?subject=Interesse an Impact-Investition: ${getFocusLabel(focus)}&body=Guten Tag Herr Nathan, ich interessiere mich für eine strategische Investition in der Höhe von CHF ${amount.toLocaleString()} mit dem Fokus auf ${getFocusLabel(focus)}.`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#EE786C] hover:bg-[#D95E55] text-white font-bold text-sm rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-xs"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Dialog aufnehmen</span>
                  </a>
                  <a
                    href="tel:+41786754097"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#EAF7FF] text-[#155E87] border border-[#E5E7EB] font-bold text-sm rounded-xl transition-all duration-200"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+41 78 675 40 97</span>
                  </a>
                </div>
              </div>

              <button
                onClick={() => setSimulatorStep(1)}
                className="text-xs font-bold text-[#155E87] hover:underline cursor-pointer"
              >
                ← Zurück zur Simulation
              </button>
            </motion.div>
          ) : (
            /* SIMULATOR STEP 1: INTERACTIVE CONTROLS & RESULT */
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">
              {/* Left Controls Column */}
              <div className="space-y-8">
                <div>
                  <span className="text-xs font-bold text-[#155E87] block mb-1">
                    RoP™ – Return on Prevention
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#103F5B] no-uppercase">
                    Simulator für Wirkungs-Skalierung
                  </h2>
                </div>

                <p className="text-base text-[#5F6368] leading-relaxed">
                  Investitionen in die Akuthilfe retten Biographien. Investitionen in Prävention und System verhindern, dass diese Fälle überhaupt entstehen.
                </p>

                {/* Slider Input */}
                <div className="space-y-4 bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-2xs">
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-bold text-[#103F5B]">
                      Investitionsvolumen (CHF)
                    </label>
                    <span className="text-xl sm:text-2xl font-extrabold text-[#155E87]">
                      CHF {amount.toLocaleString()}
                    </span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="4"
                    step="1"
                    value={levelIndex}
                    onChange={(e) => setLevelIndex(Number(e.target.value))}
                    className="w-full h-2 bg-[#E5E7EB] rounded-lg appearance-none cursor-pointer accent-[#155E87]"
                  />

                  <div className="flex justify-between text-[11px] font-bold text-[#80868B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={levelIndex === i ? 'text-[#155E87] font-extrabold' : ''}
                      >
                        {getLevelLabel(i)}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Focus Area Selectors */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-[#103F5B]">
                    Hebel-Schwerpunkt wählen
                  </label>
                  {(['AKUTHILFE', 'PRAEVENTION', 'SYSTEM'] as ImpactFocus[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFocus(f)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between cursor-pointer ${
                        focus === f
                          ? 'bg-white border-2 border-[#155E87] text-[#103F5B] shadow-xs'
                          : 'bg-white border border-[#E5E7EB] text-[#5F6368] hover:border-[#155E87]/40'
                      }`}
                    >
                      <span className="text-sm font-bold">{getFocusLabel(f)}</span>
                      <div
                        className={`w-4 h-4 rounded-full border-2 border-[#155E87] flex items-center justify-center ${
                          focus === f ? 'bg-[#155E87]' : 'bg-transparent'
                        }`}
                      >
                        {focus === f && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Result Panel */}
              <div className="bg-white p-6 sm:p-10 rounded-2xl border-t-8 border-[#EE786C] border-x border-b border-[#D9E2E8] shadow-md space-y-6 lg:sticky lg:top-28">
                <div className="flex items-center justify-between border-b border-[#F6F8FA] pb-3">
                  <span className="text-xs font-bold text-[#155E87]">
                    Wirkungskontext
                  </span>
                  <span className="bg-[#EAF7FF] px-2.5 py-0.5 text-xs font-bold text-[#155E87] rounded-full border border-[#BDE5FF]">
                    Stufe 0{levelIndex + 1}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#103F5B] no-uppercase">
                  {currentImpact.headline}
                </h3>

                <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                  {currentImpact.description}
                </p>

                <div className="space-y-3 pt-2">
                  <p className="text-xs font-bold text-[#80868B] uppercase tracking-wider">
                    Ziele &amp; Dimensionen
                  </p>
                  <ul className="space-y-2">
                    {currentImpact.dimensions.map((dim, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#EE786C] shrink-0 mt-0.5" />
                        <span className="text-sm text-[#374151] font-medium">{dim}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-[#FAFCFE] border-l-4 border-[#155E87] rounded-r-xl space-y-1">
                  <p className="text-xs font-bold text-[#155E87]">Wirkungs-Hebel</p>
                  <p className="text-sm italic text-[#374151]">
                    "{currentImpact.systemicClassification}"
                  </p>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-bold text-[#80868B] uppercase tracking-wider mb-1">
                    Ihre Investoren-Rolle
                  </p>
                  <p className="text-sm font-bold text-[#103F5B]">
                    {currentImpact.supporterRole}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB]">
                  <button
                    onClick={() => setSimulatorStep(2)}
                    className="w-full py-4 px-6 bg-[#EE786C] hover:bg-[#D95E55] text-white font-extrabold text-base rounded-xl shadow-md transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer no-uppercase flex items-center justify-center gap-2 group"
                  >
                    <span>Investitions-Dialog starten</span>
                    <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                  <p className="text-center mt-3 text-xs text-[#5F6368] italic font-medium">
                    {currentImpact.transition}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: PARTNERSHIP MODELS
          ========================================================================= */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#155E87] block">
              Unterstützungsmodelle
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#103F5B] no-uppercase">
              Passend zu Ihrem Förderauftrag
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Stiftungen & Förderfonds",
                tags: "Gesundheit | Soziales | Prävention",
                items: [
                  "Finanzierung des Soforthilfe- und Triage-Desks",
                  "Unterstützung von Präventionsformaten",
                  "Aufbau evidenzbasierter Wirkungsberichte"
                ]
              },
              {
                title: "Öffentliche Hand",
                tags: "Kantone | Gemeinden | Institutionen",
                items: [
                  "Leistungsvereinbarungen für Erstgespräche",
                  "Ergänzung bestehender Beratungsangebote",
                  "Frühintervention statt Sozialhilfefälle"
                ]
              },
              {
                title: "Unternehmen & Verbände",
                tags: "CSR | Verantwortung | Fachkräfte",
                items: [
                  "Firmen-Patenschaften",
                  "Bekenntnis zu neutralen Anlaufstellen",
                  "Starkes Signal an Mitarbeitende"
                ]
              }
            ].map((model, i) => (
              <div
                key={i}
                className="p-6 sm:p-8 bg-[#FAFCFE] border border-[#E5E7EB] rounded-2xl shadow-2xs hover:border-[#155E87]/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-[#103F5B] no-uppercase">
                    {model.title}
                  </h3>
                  <div className="text-xs font-bold text-[#155E87]">
                    {model.tags}
                  </div>
                  <ul className="space-y-3 pt-2">
                    {model.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#155E87] shrink-0 mt-0.5" />
                        <span className="text-sm text-[#374151]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: TRUST & GOVERNANCE
          ========================================================================= */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#103F5B] text-white p-8 sm:p-14 rounded-3xl shadow-xl relative overflow-hidden space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="space-y-8">
                <span className="text-xs font-bold text-[#BDE5FF] block">
                  Vertrauen &amp; Governance
                </span>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl font-black text-[#EE786C]">01.</span>
                    <div>
                      <h3 className="text-lg font-bold text-white no-uppercase mb-1">
                        Interdisziplinäres Fachteam
                      </h3>
                      <p className="text-sm text-white/80 leading-relaxed">
                        Psychologie, Recht, Case Management – vereint in einer neutralen Struktur.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-2xl font-black text-[#EE786C]">02.</span>
                    <div>
                      <h3 className="text-lg font-bold text-white no-uppercase mb-1">
                        Schlanke Struktur
                      </h3>
                      {/* AUDIT / PRÜFUNGSBEDARF: '92% der Mittel fliessen direkt in die Präventionsarbeit' ist unbestätigt bzw. bedarf Überprüfung. */}
                      <p className="text-sm text-white/80 leading-relaxed">
                        Keine Apparate, kein Overhead. 92% der Mittel fliessen direkt in die Präventionsarbeit.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-2xl font-black text-[#EE786C]">03.</span>
                    <div>
                      <h3 className="text-lg font-bold text-white no-uppercase mb-1">
                        Gemeinnützig &amp; Steuerbefreit
                      </h3>
                      <p className="text-sm text-white/80 leading-relaxed">
                        Führung durch René Bless und ein erfahrenes Expertengremium.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 p-6 sm:p-10 rounded-2xl border border-white/20 backdrop-blur-xs space-y-4">
                <ShieldCheck className="w-10 h-10 text-[#EE786C]" />
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug no-uppercase">
                  Vertrauen entsteht nicht durch Worte – sondern durch Struktur, Konsequenz und Unabhängigkeit.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: DIALOG AUFNEHMEN / CONTACT SECTION
          ========================================================================= */}
      <section id="contact-form" className="bg-[#FAFCFE] py-16 sm:py-24 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Dialog Info */}
            <div className="space-y-8">
              <div>
                <span className="text-xs font-bold text-[#155E87] block mb-1">
                  Dialog aufnehmen
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#103F5B] no-uppercase">
                  Lassen Sie uns gemeinsam Wirkung skalieren.
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[#5F6368] leading-relaxed">
                Haben Sie Fragen zu unseren Unterstützungsmodellen oder möchten Sie mehr über unsere Wirkungslogik erfahren? Wir freuen uns auf den Austausch.
              </p>

              {/* Contact Person Card */}
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-[#E5E7EB] shadow-2xs">
                <img
                  src="https://raw.githubusercontent.com/yathur-hub/NathanProductions-BrandAsstes/main/Yathur%20Portrait.png"
                  alt="Yathur Nathan"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#155E87]/20 shrink-0"
                />
                <div>
                  <p className="text-base font-bold text-[#103F5B]">Yathur Nathan</p>
                  <p className="text-xs text-[#5F6368] font-semibold">Verantwortlicher Fundraising</p>
                </div>
              </div>

              {/* Direct Channels */}
              <div className="space-y-3">
                <a
                  href="mailto:yathur.nathan@prolaboris.ch"
                  className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-[#E5E7EB] hover:border-[#155E87]/40 text-sm font-bold text-[#103F5B] hover:text-[#155E87] transition-all"
                >
                  <Mail className="w-5 h-5 text-[#155E87]" />
                  <span>yathur.nathan@prolaboris.ch</span>
                </a>
                <a
                  href="tel:+41786754097"
                  className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-[#E5E7EB] hover:border-[#155E87]/40 text-sm font-bold text-[#103F5B] hover:text-[#155E87] transition-all"
                >
                  <Phone className="w-5 h-5 text-[#155E87]" />
                  <span>+41 78 675 40 97</span>
                </a>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#D9E2E8] shadow-md">
              {formSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-[#155E87] mx-auto" />
                  <h3 className="text-2xl font-bold text-[#103F5B] no-uppercase">
                    Vielen Dank für Ihr Interesse.
                  </h3>
                  <p className="text-sm text-[#5F6368]">
                    Wir haben Ihre Anfrage erhalten und melden uns zeitnah bei Ihnen.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 px-4 py-2 text-xs font-bold text-[#155E87] bg-[#EAF7FF] rounded-lg hover:bg-[#155E87] hover:text-white transition-colors cursor-pointer"
                  >
                    Neues Formular senden
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <h3 className="text-lg font-bold text-[#103F5B] no-uppercase border-b border-[#F6F8FA] pb-3">
                    Anfrage für Grossspender &amp; Stiftungen
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="vorname" className="text-xs font-bold text-[#103F5B]">
                        Vorname *
                      </label>
                      <input
                        type="text"
                        id="vorname"
                        name="vorname"
                        required
                        placeholder="Erika"
                        className="w-full bg-[#FAFCFE] border border-[#D9E2E8] rounded-xl px-3.5 py-2.5 text-sm text-[#303030] focus:outline-none focus:border-[#155E87] focus:bg-white transition-all"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="nachname" className="text-xs font-bold text-[#103F5B]">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="nachname"
                        name="nachname"
                        required
                        placeholder="Mustermann"
                        className="w-full bg-[#FAFCFE] border border-[#D9E2E8] rounded-xl px-3.5 py-2.5 text-sm text-[#303030] focus:outline-none focus:border-[#155E87] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="organisation" className="text-xs font-bold text-[#103F5B]">
                      Organisation (optional)
                    </label>
                    <input
                      type="text"
                      id="organisation"
                      name="organisation"
                      placeholder="Stiftung / Unternehmen"
                      className="w-full bg-[#FAFCFE] border border-[#D9E2E8] rounded-xl px-3.5 py-2.5 text-sm text-[#303030] focus:outline-none focus:border-[#155E87] focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="email" className="text-xs font-bold text-[#103F5B]">
                      E-Mail-Adresse *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="name@beispiel.ch"
                      className="w-full bg-[#FAFCFE] border border-[#D9E2E8] rounded-xl px-3.5 py-2.5 text-sm text-[#303030] focus:outline-none focus:border-[#155E87] focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="tel" className="text-xs font-bold text-[#103F5B]">
                      Telefonnummer (optional)
                    </label>
                    <input
                      type="tel"
                      id="tel"
                      name="telefon"
                      placeholder="+41"
                      className="w-full bg-[#FAFCFE] border border-[#D9E2E8] rounded-xl px-3.5 py-2.5 text-sm text-[#303030] focus:outline-none focus:border-[#155E87] focus:bg-white transition-all"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 text-base font-bold text-white bg-[#EE786C] hover:bg-[#D95E55] rounded-xl shadow-md transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer no-uppercase flex items-center justify-center gap-2"
                    >
                      <Mail className="w-5 h-5" />
                      <span>Gespräch vereinbaren</span>
                    </button>
                    <p className="text-[11px] text-[#5F6368] mt-3 text-center leading-relaxed">
                      Mit dem Absenden erklären Sie sich mit unserer Datenschutzerklärung einverstanden. Ihre Daten werden ausschliesslich zur Kontaktaufnahme verwendet.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
