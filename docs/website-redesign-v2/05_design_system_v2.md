# 05 – Design System V2

Quellen der Wahrheit: `src/index.css` (Tokens), `src/lib/worlds.ts` (Farbarchitektur), `src/components/ui.tsx` (Komponenten). Visuelle Übersicht: `design-lab/index.html`.

## 1. Token-Ebenen

### Primitive (unverändert, Brand Manual v1.0)
`sky-blue #BDE5FF` · `primary-blue #155E87` · `deep-blue #103F5B` · `warm-yellow #F4C95D` · `impact-green #75B798` · `brand-coral #EE786C` · `community-purple #8067B7` · Text `#303030 / #5F6368 / #80868B` · `#D9E2E8` · `#F6F8FA` · Sektionen `#EAF7FF #D9F0FF #FFF7DE #EAF6F0`

### Semantic
| Token | Wert | Rolle |
|---|---|---|
| `ink` | #103F5B | Headlines |
| `body` | #303030 | Lesetext |
| `subtle` | #5F6368 | Sekundärtext (≥ 5,5:1) |
| `on-dark-subtle` | #D9F0FF | Sekundärtext auf Dunkel |
| `paper` / `surface` | #F6F8FA | ruhige Fläche (Wissen, Lesen) |
| `marker` | #BDE5FF | Markierung (kontextabhängig überschrieben) |
| `rule` | #103F5B | Strukturlinie 2 px |
| `line` | #D9E2E8 | Haarlinie |
| `line-strong` | #80868B | Formularfeld-Kontur (3:1) |
| `action` / `action-hover` | #155E87 / #103F5B | Primäraktion |
| `emotional` | #EE786C | Spenden (Text #303030) |
| `signal` / `alert` / `success` | #F4C95D / #EE786C / #75B798 | Hinweis, Fehler-Markierung, Bestätigung |

### Component / Context Tokens (`src/lib/worlds.ts`)
Jede Themenwelt: `field` (Fläche), `text`, `context` (`on-dark`, `on-color`, `on-sky`; steuert Fokusfarbe, Link- und Markierungsfarbe), `marker`, `lead`.

| Welt | Feld | Text | Kontrast |
|---|---|---|---|
| start, ueber | Deep Blue | Weiss | 11,15 |
| hilfe | Sky Blue | Deep Blue | 8,39 |
| themen | Primary Blue | Weiss | 7,04 |
| unterstuetzen | Warm Yellow | #303030 | 8,40 |
| wissen, rechtliches | Paper | Deep Blue | 10,1 |
| kontakt | Weiss | Deep Blue | 11,15 |

**Wichtig (Tailwind v4):** `text-body` erzeugt gleichzeitig Schriftgrösse **und** Farbe #303030. Auf dunklen Feldern deshalb nie `text-body` verwenden, sondern `text-white` oder `text-on-dark-subtle` (in der QA gefundener Fehler, behoben).

## 2. Typografie
Siehe `06_typography_system.md`. Tokens: `text-mega`, `text-display`, `text-h1`, `text-h2`, `text-statement`, `text-figure` (Serif); `text-h3`, `text-index`, `text-lead`, `text-body`, `text-small`, `text-label`, `text-meta` (Sans). Hilfsklassen `font-display`, `serif`.

## 3. Raster, Container, Abstände
| Token | Wert |
|---|---|
| `container-wide` | max. 88 rem, Rand `clamp(1.25rem, 4.5vw, 3.5rem)` |
| `container-content` / `container-prose` | 76 rem / 44 rem |
| Raster | 12 Spalten ab 1024 px; typische Teilungen 8/4, 7/5, 4/8, 3/8 (Inhaltsverzeichnis + Lesespalte) |
| `section-y` | `clamp(4.5rem, 2.5rem + 8vw, 10rem)`, für Statement-Sektionen |
| `section-y-sm` | `clamp(3rem, 1.8rem + 5vw, 6rem)`, für Lese- und Listen-Sektionen |
| Abschnittsabstand im Text | 4–6 rem |

## 4. Linien, Radius, Elevation
- Strukturlinie: `border-t-2 border-deep-blue` (Listenanfang, Sektionsanfang)
- Haarlinie: `border-line` zwischen Listeneinträgen
- Akzentkante: 6 px links (Hinweise: Gelb = Notfall, Sky = Info, Coral = Fehler) oder 0,4 rem oben (Footer-Gruppen, Zielgruppen)
- Radius: 2–4 px (bewusst kantig); Kreise nur für Wegmarken
- Elevation: `shadow-overlay` nur für Navigations-Panel, Wegkarte, Suche; sonst keine Schatten

## 5. Motion Tokens
| Token | Wert | Einsatz |
|---|---|---|
| `--ease-calm` | cubic-bezier(.22,.61,.36,1) | Farbwechsel, Hover |
| `--ease-out-expo` | cubic-bezier(.16,1,.3,1) | Einblendungen, Pfeile |
| `animate-rise` (+ `rise-2/3`) | 700 ms, 18 px, gestaffelt 0/120/240 ms | Seitenkopf |
| `mark-draw` | 900 ms, Verzögerung 350 ms | Markierung im Startseiten-Statement |
| `animate-reveal` | 360 ms, 16 px seitlich | Wegkarte |
| `animate-sheet-in` | 320 ms, 12 px | Navigations-Panel |
| Hover Markierung | 220–300 ms `background-size` | Links, Listen |
`prefers-reduced-motion: reduce` setzt alle Dauern auf 0,01 ms. Die Animationen starten bei Deckkraft 0,01, damit Inhalte für Messwerkzeuge und Screenreader nie «unsichtbar» sind.

## 6. Bildformate
| Ratio | Einsatz |
|---|---|
| 3:2 (Original-Illustrationen) | Hero, Seitenköpfe, Abschnittsbilder, immer auf Farbfeld mit `mix-blend-multiply` |
| 4:5 | Teamporträts (Graustufen + multiply auf Sky = Sky-Duoton) |
| Vollbreite Farbfelder | ersetzen Hintergrundfotos |

## 7. Fokus und Zustände
- Fokus: 3 px Outline, Offset 3 px. Primary Blue auf hell, Warm Yellow auf `on-dark`/`on-color`, Deep Blue auf `on-sky`.
- Hover: Markierung füllt sich, Pfeil wandert 4 px, Buttons wechseln Fläche (nie Grösse).
- Aktiv (Navigation): Sky-Markierung unter dem Begriff + `aria-current`.
- Gewählt (Wegweiser): Zeile wird Deep Blue, Ziffer Sky Blue, Wegkarte erscheint.
- Fehler: Coral-Kontur + Icon + Text in `body` (nie Coral-Text).

## 8. Komponenten-Varianten
| Komponente | Varianten |
|---|---|
| `Button` | `primary`, `onSky` (Deep), `secondary` (Kontur), `onDark`, `onDarkSecondary`, `emotional` (Coral) |
| `WorldHero` | `size` xl/lg/md; `aside` (Illustration im Duoton oder Ich-Aussage); `children` (z. B. Themen-Index) |
| `LinkList` | `size` md/lg (Serif), `numbered`, `tone` ink/light, `columns` 1/2 |
| `NextSteps` | Wegmarken; Schritttyp bestimmt Füllung (Handeln = Sky, Unterstützen = Coral) |
| `Faq`, `ContactBand`, `EmergencyNotice`, `InfoNote`, `TableOfContents`, `SituationFinder`, `Waypoints` | – |

## 9. Editoriale Layout-Patterns
1. **Statement-Feld:** Kicker + Serif-Display über 8–12 Spalten, Lead links (6), Aktionen rechts (5)
2. **Split 4/8:** Serif-H2 links, Index rechts (Grundsätze, Passend dazu, Kategorien)
3. **Index-Feld:** nummerierte Zeilen mit 2-px-Linie, ganzflächig (Wegweiser, Themenwelt)
4. **Farbblock-Trio:** drei vollflächige Felder mit Serif-Zahlen (belegte Fakten)
5. **Lesespalte 3/8:** Inhaltsverzeichnis sticky links, Text rechts
6. **Lesespalte 7/4 mit Rail:** Text links, ständige Handlungsspalte rechts (Hilfe, Unterstützen)
7. **Überlappung:** Bild oder Konto ragt aus dem Hero in die nächste Sektion (Startseite, Spenden)

## 10. Entfernt
`PageHeader` (V1), runde Karten, Chip-Optik im Wegweiser, `ChevronDown`-Akkordeon (ersetzt durch Plus), Kartenraster «Nächste Schritte», Vier-Spalten-Grundsätze.
