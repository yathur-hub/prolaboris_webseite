/**
 * Zentrale, belegte Organisationsangaben.
 * Quelle: bisherige Website prolaboris.ch (Startseite, Rechtliches/Impressum, Stand Aug. 2026)
 * und Seite /kontakt/ der neuen Website. Nichts hier darf ohne Beleg ergänzt werden.
 */
export const SITE = {
  name: 'Pro Laboris',
  legalName: 'Verein Pro Laboris',
  productionOrigin: 'https://www.prolaboris.ch',
  tagline: 'Kostenlos. Unabhängig. Interdisziplinär.',
  description:
    'Kostenlose, unabhängige und interdisziplinäre Anlaufstelle für Arbeitnehmende in der Schweiz und in Liechtenstein bei Mobbing, Konflikten, Diskriminierung, sexueller Belästigung, Machtmissbrauch und psychischer Belastung am Arbeitsplatz.',
  address: {
    postalCode: '7270',
    locality: 'Davos Platz',
    country: 'CH',
  },
  email: 'info@prolaboris.ch',
  phone: { display: '+41 79 732 18 79', href: 'tel:+41797321879' },
  /** Belegte Formulierung zur Rückmeldezeit – keine stärkere Zusage verwenden. */
  responseTime: 'Wir bemühen uns, uns innerhalb eines Werktages zu melden – garantieren können wir das nicht in jedem Fall.',
  /** Spendenkonto gemäss bisheriger Website (Sofortspende, QR-Code Raiffeisenbank). */
  donation: {
    iban: 'CH72 8080 8009 3249 7750 5',
    ibanRaw: 'CH7280808009324977505',
    bank: 'Raiffeisenbank',
    beneficiary: 'Pro Laboris, 7270 Davos Platz',
  },
} as const;

/** Notfallnummern Schweiz – Quelle: Seite /hilfe/grenzen-und-notfaelle/ */
export const EMERGENCY = [
  { number: '143', label: 'Die Dargebotene Hand', note: 'rund um die Uhr, anonym' },
  { number: '144', label: 'Sanitätsnotruf' },
  { number: '117', label: 'Polizei' },
] as const;
