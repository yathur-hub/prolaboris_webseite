# 03 – Design System

Quelle der Wahrheit: `src/index.css` (Tokens, `@theme`) und `src/components/ui.tsx` (Komponenten).
Alle Corporate-Design-Farben stammen **unverändert** aus dem Brand Manual v1.0 (August 2026). Neu ist nur ihre semantische Zuordnung.

## 1. Farben

### Kernpalette (unverändert)
| Token | Wert | Brand Manual |
|---|---|---|
| `sky-blue` | #BDE5FF | Brandfarbe |
| `primary-blue` | #155E87 | Primärfarbe |
| `deep-blue` | #103F5B | Dunkle Primärfarbe |
| `warm-yellow` | #F4C95D | Sekundärfarbe |
| `impact-green` | #75B798 | Sekundärfarbe |
| `brand-coral` | #EE786C | Emotionaler Akzent |
| `community-purple` | #8067B7 | Ergänzender Akzent (derzeit ungenutzt) |
| Neutral | #303030 · #5F6368 · #80868B · #D9E2E8 · #F6F8FA | Text, Rahmen, Hintergrund |
| Sektionen | #EAF7FF · #D9F0FF · #FFF7DE · #EAF6F0 | Brand / Blue / Warm / Impact |

### Semantische Tokens
| Token | Wert | Verwendung | Kontrast |
|---|---|---|---|
| `ink` | #103F5B | Headlines | 11,2:1 auf Weiss |
| `body` | #303030 | Fliesstext | 13,2:1 |
| `subtle` | #5F6368 | Sekundärtext, Meta | 6,1:1 (5,5:1 auf #EAF7FF) |
| `faint` | #80868B | nur Dekoration / Platzhalter | 3,7:1 – **nicht für Text < 18,66 px fett** |
| `action` / `action-hover` | #155E87 / #103F5B | Primärbutton, Links, Fokus | 7,0:1 |
| `emotional` | #EE786C | Spenden-CTA **mit Text #303030** | 4,7:1 (Weiss nur 2,8:1 → verboten) |
| `canvas`, `surface`, `surface-brand`, `surface-strong`, `surface-warm`, `surface-impact`, `surface-inverse` | Weiss, #F6F8FA, #EAF7FF, #D9F0FF, #FFF7DE, #EAF6F0, #103F5B | Flächen |
| `line` | #D9E2E8 | dekorative Trennlinien |
| `line-strong` | #80868B | Formularfelder (WCAG 1.4.11: 3:1) |
| `signal` | #F4C95D | Hinweis- und Notfall-Akzent (Rahmen) |
| `success` | #75B798 | Bestätigung (Fläche, Icon) |
| `alert` | #EE786C | Fehler-Markierung (Rahmen, Icon). Fehlertext selbst in `body` |

### Farbgewichtung (Brand Manual Kap. 4)
50 % Weiss und Neutral · 25 % Sektionsflächen · 15 % Primary und Deep Blue · 10 % Akzente. Pro Ansicht höchstens zwei dominante Farben.

## 2. Typografie

Hausschrift **Plus Jakarta Sans** (variable, 400–800), jetzt **selbst gehostet** (`/public/fonts`, 49 KB, keine Verbindung zu Google). Fallback: «Noto Sans», Arial, sans-serif.

| Token | Mobile → Desktop | Gewicht | Zeilenhöhe | Laufweite |
|---|---|---|---|---|
| `text-display` | 38 → 60 px | 800 | 1,06 | −0,025 em |
| `text-h1` | 34 → 56 px | 700 | 1,10 | −0,022 em |
| `text-h2` | 26 → 38 px | 700 | 1,16 | −0,015 em |
| `text-h3` | 20 → 24 px | 600 | 1,28 | −0,01 em |
| `text-lead` | 18 → 21 px | 400 | 1,50 | 0 |
| `text-body` | 17 px | 400 | 1,65 | 0 |
| `text-small` | 15 px | 400–600 | 1,50 | 0 |
| `text-meta` | 13 px | 400–600 | 1,45 | nur Metadaten |

Regeln: max. 68 Zeichen pro Zeile (`max-w-[68ch]`), `text-wrap: balance` für Headlines, keine Versalien, Unterstreichung nur für Links.

## 3. Raster, Abstände, Container

| Token | Wert |
|---|---|
| `container-wide` | max. 80 rem, seitlicher Rand `clamp(1.25rem, 4vw, 2.5rem)` |
| `container-content` | max. 72 rem |
| `container-prose` | max. 46 rem |
| Raster | 12 Spalten ab `lg` (1024 px); Inhaltsseiten: 3 Spalten Inhaltsverzeichnis, 8 Spalten Inhalt |
| `section-y` | `clamp(3.5rem, 2rem + 6vw, 7rem)` |
| `section-y-sm` | `clamp(2.5rem, 1.5rem + 4vw, 4.5rem)` |
| Abstand zwischen Inhaltsabschnitten | 3,5–4 rem |
| Spacing-Skala | Tailwind-Standard (4-px-Raster) |

## 4. Radius, Linien, Elevation

| Token | Wert | Verwendung |
|---|---|---|
| `radius-sm` | 8 px | Tags |
| `radius-md` | 12 px | Buttons, Felder, Situationsauswahl |
| `radius-lg` | 20 px | Panels, Hinweisboxen, Nächste-Schritte-Karten |
| `shadow-raised` | sehr flach | nur Spendenkonto |
| `shadow-overlay` | weich, blau getönt | Navigation-Panel, Mobile-Menü, Suche |

Linien statt Schatten: Struktur entsteht durch 1-px-Trennlinien (`line`) und 4-px-Akzentkanten bei Hinweisen.

## 5. Iconografie

`lucide-react`, Strich 2 px, Grösse 16–20 px, immer `aria-hidden`. Erlaubte Funktionen: Pfeil rechts (weiter), Chevron (aufklappen), Chevron rechts (Brotkrume), Suche, Menü, Schliessen, Telefon, Kopieren/Check, Warnhinweis bei Formularfehlern.

## 6. Motion

`--ease-calm: cubic-bezier(0.2, 0.7, 0.2, 1)` · `animate-fade-in` 220 ms (Seitenwechsel, Overlays) · `animate-sheet-in` 260 ms (Panels) · Farbübergänge 150 ms. Keine Scale-, Parallax- oder Scroll-Animationen. Mit `prefers-reduced-motion` werden alle Animationen auf 0,01 ms reduziert.

## 7. Fokus und Interaktionszustände

- Fokus: 3 px Outline in `action`, 3 px Abstand. Auf dunklen Flächen (`.on-dark`) in Warm Yellow (7,1:1 auf Deep Blue).
- Hover: Farbwechsel (Primary → Deep Blue; Kontur → Brand Section). Keine Grössenänderung.
- Aktiver Bereich in der Hauptnavigation: Textfarbe `action` + 2-px-Unterstrich, `aria-current`.
- Touch-Ziele: mindestens 44 px (Buttons `min-h-12`, Navigation `min-h-11`), Notrufnummern mindestens 28 px.

## 8. Breakpoints

Tailwind-Standard + `xs` (26 rem): `sm` 640 · `md` 768 · `lg` 1024 (12-Spalten-Raster) · `xl` 1280 (**Desktop-Navigation**; darunter Menü-Button).

## 9. Komponenten

| Komponente | Datei | Zweck |
|---|---|---|
| `Button` | ui.tsx | Varianten `primary`, `emotional`, `secondary`, `onDark`, `onDarkSecondary`; als `<a>` oder `<button>` |
| `ArrowLink` | ui.tsx | «weiter»-Link im Fliesstext |
| `Breadcrumb` | ui.tsx | Brotkrume mit `aria-current` |
| `PageHeader` | ui.tsx | Einheitlicher Seitenkopf (Kicker, H1, Lead, Meta, Aktionen, optionale Illustration), Tonalität `brand` / `warm` / `plain` |
| `SectionHeading` | ui.tsx | H2 + Einleitung |
| `LinkList` | ui.tsx | Redaktionelle Linkliste; Beschreibung automatisch aus der Meta-Description der Zielseite |
| `EmergencyNotice`, `InfoNote` | ui.tsx | Ruhige Hinweisboxen |
| `Faq` | ui.tsx | Akkordeon mit nativem `<details>` |
| `LinkifiedText` | ui.tsx | Macht Textverweise wie «Seite "Kosten"» klickbar |
| `NextSteps` | ui.tsx | Handlungsorientierter Seitenabschluss mit 3 Schritten |
| `ContactBand` | ui.tsx | Wiederkehrende Einladung auf Deep Blue |
| `Logo` | ui.tsx | AVIF + PNG-Fallback |
| `SituationFinder` | SituationFinder.tsx | Wegweiser (siehe 06) |
| `ContentSections` | SectionContentRenderer.tsx | Redaktioneller Renderer: Definitionslisten, Listen, Schritte, Zitate, Hinweis- und Erkenntnis-Abschnitte |
| `TableOfContents` | templates/StandardPageTemplate.tsx | Sticky-Inhaltsverzeichnis (Desktop), aufklappbar (Mobile) |
| `TeamGrid` | TeamGrid.tsx | Porträts |
| `Header`, `Footer`, `SearchModal` | components/ | Rahmen |

### Templates
`HomePageTemplate` · `HelpHubTemplate` (/hilfe/) · `OverviewPageTemplate` (Themen-Hub, Wissen-Hub, Bereichsübersichten, Wissenskategorien) · `StandardPageTemplate` (Themen-, Hilfe-, Vertrauens-, Organisations- und Rechtsseiten) · `ArticlePageTemplate` · `ContactPageTemplate` · `DonationPageTemplate` · `GrossspenderPageTemplate` (unverändertes Sondermodul, nur Kontrast- und A11y-Korrekturen).

## 10. Gestaltungsregeln für Redaktion

- Abschnittstyp `warm` = Hinweis-Kasten (z. B. Grenzen, Notfall), `dark` = eine zentrale Erkenntnis pro Seite. Alle anderen Typen werden ruhig ohne Fläche dargestellt.
- Aufzählung «Begriff: Erklärung» wird automatisch zur Definitionsliste. Zeilen «1.», «Phase I:» oder «Schritt 1:» werden zur nummerierten Schrittfolge.
- Seitenverweise als `Seite "Titel"` schreiben, dann werden sie automatisch verlinkt.
- `internalLinks[].description` wird nicht mehr angezeigt (enthielt interne Notizen). Die sichtbare Beschreibung ist die `metaDescription` der Zielseite.
