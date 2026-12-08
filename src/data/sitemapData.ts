/**
 * Navigationsarchitektur (siehe docs/website-redesign/05_navigation-architecture.md)
 *
 * Level 1 – Orientierung: 5 Einstiegspunkte + 1 primäre Handlung.
 * Die Hauptnavigation ist kein Inhaltsverzeichnis. Tiefere Seiten werden über
 * Themenwelten, kontextbezogene Verlinkungen, Suche und Footer erreicht.
 */

export interface NavLink {
  title: string;
  url: string;
  description?: string;
}

export interface NavEntry {
  title: string;
  url: string;
  /** Kurze, bedürfnisorientierte Erklärung (Mobile-Navigation, Panel) */
  description: string;
  /** Kleines Panel mit max. 6 kuratierten Einstiegen – nur wo es Orientierung schafft */
  panel?: {
    intro: string;
    links: NavLink[];
    footerLink: NavLink;
  };
}

export const PRIMARY_NAV: NavEntry[] = [
  {
    title: 'Hilfe finden',
    url: '/hilfe/',
    description: 'Erste Orientierung, Ablauf, Kosten und Vertraulichkeit',
    panel: {
      intro: 'Für Menschen in einer schwierigen Situation am Arbeitsplatz.',
      links: [
        { title: 'Erste Orientierung', url: '/hilfe/erste-orientierung/', description: 'Wenn Sie sich am Arbeitsplatz nicht mehr sicher fühlen' },
        { title: 'Bin ich hier richtig?', url: '/hilfe/bin-ich-hier-richtig/', description: 'Wofür Pro Laboris da ist – und wofür nicht' },
        { title: 'So läuft die Unterstützung ab', url: '/hilfe/so-funktioniert-die-unterstuetzung/', description: 'Erstgespräch, Vermittlung, Begleitung' },
        { title: 'Kosten & Vertraulichkeit', url: '/hilfe/kosten/', description: 'Kostenlos, ohne Mitgliedschaft, mit Schweigepflicht' },
      ],
      footerLink: { title: 'Alles zum Hilfe-Angebot', url: '/hilfe/' },
    },
  },
  {
    title: 'Ihre Situation',
    url: '/themen/',
    description: 'Mobbing, Konflikte, Belastung, Diskriminierung und mehr einordnen',
    panel: {
      intro: 'Was beschreibt Ihre Lage am ehesten?',
      links: [
        { title: 'Mobbing', url: '/themen/mobbing/' },
        { title: 'Konflikte am Arbeitsplatz', url: '/themen/konflikte-am-arbeitsplatz/' },
        { title: 'Psychische Belastung & Stress', url: '/themen/psychische-belastung-und-stress/' },
        { title: 'Machtmissbrauch', url: '/themen/machtmissbrauch/' },
        { title: 'Diskriminierung', url: '/themen/diskriminierung/' },
        { title: 'Sexuelle Belästigung', url: '/themen/sexuelle-belaestigung/' },
        { title: 'Krankgeschrieben wegen der Arbeit', url: '/themen/arbeitsplatzbezogene-arbeitsunfaehigkeit/' },
      ],
      footerLink: { title: 'Ich bin unsicher, was zutrifft', url: '/themen/' },
    },
  },
  {
    title: 'Wissen',
    url: '/wissen/',
    description: 'Fachbeiträge, Ratgeber und Studien zum Vertiefen',
  },
  {
    title: 'Über uns',
    url: '/ueber-uns/',
    description: 'Wer wir sind, wie wir arbeiten, Team und Governance',
  },
  {
    title: 'Unterstützen',
    url: '/unterstuetzen/',
    description: 'Spenden, Gönnerschaft und Partnerschaften',
  },
];

export const PRIMARY_CTA: NavLink = { title: 'Beratung anfragen', url: '/kontakt/' };

/** Footer: vollständige, aber gruppierte Sekundärnavigation (Level 3 erreichbar ohne Hauptmenü) */
export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: 'Hilfe finden',
    links: [
      { title: 'Erste Orientierung', url: '/hilfe/erste-orientierung/' },
      { title: 'Bin ich hier richtig?', url: '/hilfe/bin-ich-hier-richtig/' },
      { title: 'Soforthilfe – nächste Schritte', url: '/hilfe/soforthilfe/' },
      { title: 'So läuft die Unterstützung ab', url: '/hilfe/so-funktioniert-die-unterstuetzung/' },
      { title: 'Dokumentation & Gespräche', url: '/hilfe/dokumentation-und-gespraeche/' },
      { title: 'Kosten', url: '/hilfe/kosten/' },
      { title: 'Vertraulichkeit', url: '/hilfe/vertraulichkeit-und-datenschutz/' },
      { title: 'Grenzen & Notfälle', url: '/hilfe/grenzen-und-notfaelle/' },
    ],
  },
  {
    title: 'Ihre Situation',
    links: [
      { title: 'Mobbing', url: '/themen/mobbing/' },
      { title: 'Konflikte am Arbeitsplatz', url: '/themen/konflikte-am-arbeitsplatz/' },
      { title: 'Psychische Belastung & Stress', url: '/themen/psychische-belastung-und-stress/' },
      { title: 'Machtmissbrauch', url: '/themen/machtmissbrauch/' },
      { title: 'Diskriminierung', url: '/themen/diskriminierung/' },
      { title: 'Sexuelle Belästigung', url: '/themen/sexuelle-belaestigung/' },
      { title: 'Arbeitsplatzbezogene Arbeitsunfähigkeit', url: '/themen/arbeitsplatzbezogene-arbeitsunfaehigkeit/' },
    ],
  },
  {
    title: 'Wissen',
    links: [
      { title: 'Alle Beiträge', url: '/wissen/' },
      { title: 'Mobbing & Konflikte', url: '/wissen/mobbing-und-konflikte/' },
      { title: 'Diskriminierung & Belästigung', url: '/wissen/diskriminierung-und-belaestigung/' },
      { title: 'Psychische Gesundheit', url: '/wissen/psychische-gesundheit/' },
      { title: 'Arbeitsrecht & Orientierung', url: '/wissen/arbeitsrecht-und-orientierung/' },
      { title: 'Prävention & Führung', url: '/wissen/praevention-und-fuehrung/' },
      { title: 'Studien & Wirkung', url: '/wissen/studien-und-wirkung/' },
    ],
  },
  {
    title: 'Pro Laboris',
    links: [
      { title: 'Über uns', url: '/ueber-uns/' },
      { title: 'Mission & Vision', url: '/ueber-uns/mission-und-vision/' },
      { title: 'Team & Fachnetzwerk', url: '/ueber-uns/team-und-fachnetzwerk/' },
      { title: 'Qualität & Governance', url: '/ueber-uns/qualitaetssicherung-und-governance/' },
      { title: 'Wirkung & Roadmap', url: '/ueber-uns/wirkung-und-roadmap/' },
      { title: 'Medien', url: '/ueber-uns/medien/' },
      { title: 'Unterstützen', url: '/unterstuetzen/' },
      { title: 'Spenden', url: '/unterstuetzen/spenden/' },
    ],
  },
];

export const LEGAL_NAV: NavLink[] = [
  { title: 'Datenschutz', url: '/ueber-uns/datenschutz/' },
  { title: 'Rechtliches & Impressum', url: '/rechtliches/' },
  { title: 'Kontakt', url: '/kontakt/' },
];
