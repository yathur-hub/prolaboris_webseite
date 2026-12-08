import { WorldId, getWorld } from '../data/journeys';

/**
 * Farbarchitektur V2: Jede Themenwelt besitzt ein eigenes vollflächiges Markenfarbfeld.
 * Orientierung entsteht so auch über Farbe («Wo bin ich?»), nicht nur über die Brotkrume.
 * Alle Text/Fläche-Kombinationen erfüllen WCAG AA (siehe 05_design_system_v2.md).
 */
export interface WorldTheme {
  label: string;
  /** vollflächiges Feld (Hero) */
  field: string;
  /** Textfarbe auf dem Feld */
  text: string;
  /** Kontext-Klasse für Fokus/Links auf dem Feld */
  context: 'on-dark' | 'on-color' | 'on-sky' | '';
  /** Farbe der Markierung im Hero */
  marker: string;
  /** Akzentfarbe (Linien, Indikatoren) als CSS-Wert */
  accent: string;
  /** Lead-Textfarbe auf dem Feld */
  lead: string;
}

export const WORLD_THEMES: Record<WorldId, WorldTheme> = {
  start: { label: '', field: 'bg-deep-blue', text: 'text-white', context: 'on-dark', marker: 'mark-soft', accent: '#BDE5FF', lead: 'text-on-dark-subtle' },
  hilfe: { label: 'Hilfe finden', field: 'bg-sky-blue', text: 'text-deep-blue', context: 'on-sky', marker: 'mark-white', accent: '#BDE5FF', lead: 'text-deep-blue' },
  themen: { label: 'Ihre Situation', field: 'bg-primary-blue', text: 'text-white', context: 'on-color', marker: 'mark-soft', accent: '#155E87', lead: 'text-on-dark-subtle' },
  wissen: { label: 'Wissen', field: 'bg-paper', text: 'text-deep-blue', context: '', marker: '', accent: '#75B798', lead: 'text-body' },
  ueber: { label: 'Über Pro Laboris', field: 'bg-deep-blue', text: 'text-white', context: 'on-dark', marker: 'mark-soft', accent: '#103F5B', lead: 'text-on-dark-subtle' },
  unterstuetzen: { label: 'Unterstützen', field: 'bg-warm-yellow', text: 'text-body', context: '', marker: 'mark-white', accent: '#F4C95D', lead: 'text-body' },
  kontakt: { label: 'Kontakt', field: 'bg-canvas', text: 'text-deep-blue', context: '', marker: '', accent: '#BDE5FF', lead: 'text-body' },
  rechtliches: { label: 'Rechtliches', field: 'bg-paper', text: 'text-deep-blue', context: '', marker: '', accent: '#D9E2E8', lead: 'text-body' },
};

export const themeFor = (slug: string) => WORLD_THEMES[getWorld(slug)];
