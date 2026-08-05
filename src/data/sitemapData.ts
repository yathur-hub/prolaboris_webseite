import { NavItem } from '../types';

export const MAIN_NAVIGATION: NavItem[] = [
  {
    title: 'Start',
    slug: '/',
    description: 'Einstieg, schnelle Selbsteinordnung, Vertrauen'
  },
  {
    title: 'Hilfe für Betroffene',
    slug: '/hilfe/',
    description: 'Orientierung, Ablauf, Vertrauensaufbau',
    children: [
      { title: 'Erste Orientierung', slug: '/hilfe/erste-orientierung/' },
      { title: 'Bin ich hier richtig?', slug: '/hilfe/bin-ich-hier-richtig/' },
      { title: 'Soforthilfe – nächste Schritte', slug: '/hilfe/soforthilfe/' },
      { title: 'So funktioniert die Unterstützung', slug: '/hilfe/so-funktioniert-die-unterstuetzung/' },
      { title: 'Dokumentation & Gesprächsvorbereitung', slug: '/hilfe/dokumentation-und-gespraeche/' },
      { title: 'Vertraulichkeit & Datenschutz', slug: '/hilfe/vertraulichkeit-und-datenschutz/' },
      { title: 'Kosten', slug: '/hilfe/kosten/' },
      { title: 'Grenzen des Angebots & Notfälle', slug: '/hilfe/grenzen-und-notfaelle/' }
    ]
  },
  {
    title: 'Themen',
    slug: '/themen/',
    description: 'Situation einordnen (Mobbing, Diskriminierung…)',
    children: [
      { title: 'Mobbing', slug: '/themen/mobbing/' },
      { title: 'Konflikte am Arbeitsplatz', slug: '/themen/konflikte-am-arbeitsplatz/' },
      { title: 'Diskriminierung', slug: '/themen/diskriminierung/' },
      { title: 'Sexuelle Belästigung', slug: '/themen/sexuelle-belaestigung/' },
      { title: 'Machtmissbrauch', slug: '/themen/machtmissbrauch/' },
      { title: 'Psychische Belastung & Stress', slug: '/themen/psychische-belastung-und-stress/' },
      { title: 'Arbeitsplatzbezogene Arbeitsunfähigkeit', slug: '/themen/arbeitsplatzbezogene-arbeitsunfaehigkeit/' }
    ]
  },
  {
    title: 'Wissen',
    slug: '/wissen/',
    description: 'Fachliche Vertiefung, Prävention, SEO-Reichweite',
    children: [
      { title: 'Wissensübersicht', slug: '/wissen/' },
      { title: 'Mobbing und Konflikte', slug: '/wissen/mobbing-und-konflikte/' },
      { title: 'Diskriminierung & Belästigung', slug: '/wissen/diskriminierung-und-belaestigung/' },
      { title: 'Psychische Gesundheit', slug: '/wissen/psychische-gesundheit/' },
      { title: 'Arbeitsrecht & Orientierung', slug: '/wissen/arbeitsrecht-und-orientierung/' },
      { title: 'Prävention & Führung', slug: '/wissen/praevention-und-fuehrung/' },
      { title: 'Studien & Wirkung', slug: '/wissen/studien-und-wirkung/' }
    ]
  },
  {
    title: 'Unterstützen',
    slug: '/unterstuetzen/',
    description: 'Fundraising, institutionelle Partnerschaften',
    children: [
      { title: 'Warum unterstützen', slug: '/unterstuetzen/' },
      { title: 'Die Versorgungslücke', slug: '/unterstuetzen/versorgungsluecke/' },
      { title: 'Direkte Fallhilfe finanzieren', slug: '/unterstuetzen/direkte-fallhilfe/' },
      { title: 'Härtefälle unterstützen', slug: '/unterstuetzen/haertefaelle/' },
      { title: 'Fachnetzwerk & Prävention', slug: '/unterstuetzen/fachnetzwerk-und-praevention/' },
      { title: 'Spenden & Förderbeiträge', slug: '/unterstuetzen/spenden/' },
      { title: 'Unternehmen & Stiftungen', slug: '/unterstuetzen/unternehmen-und-stiftungen/' },
      { title: 'Grossspender & Stiftungen', slug: '/unterstuetzen/grossspender/' },
      { title: 'Transparenz & FAQ', slug: '/unterstuetzen/transparenz-und-faq/' }
    ]
  },
  {
    title: 'Über Pro Laboris',
    slug: '/ueber-uns/',
    description: 'Organisation, Team, Governance, Wirkung',
    children: [
      { title: 'Zweck, Mission & Vision', slug: '/ueber-uns/mission-und-vision/' },
      { title: 'Arbeitsweise & Grundsätze', slug: '/ueber-uns/arbeitsweise-und-grundsaetze/' },
      { title: 'Team & Fachnetzwerk', slug: '/ueber-uns/team-und-fachnetzwerk/' },
      { title: 'Qualitätssicherung & Governance', slug: '/ueber-uns/qualitaetssicherung-und-governance/' },
      { title: 'Datenschutz', slug: '/ueber-uns/datenschutz/' },
      { title: 'Wirkung & Roadmap', slug: '/ueber-uns/wirkung-und-roadmap/' },
      { title: 'Medien', slug: '/ueber-uns/medien/' },
      { title: 'Kontakt', slug: '/kontakt/' }
    ]
  },
  {
    title: 'Kontakt',
    slug: '/kontakt/',
    description: 'Direkter Kontaktkanal',
    isPrimaryCta: true
  }
];
