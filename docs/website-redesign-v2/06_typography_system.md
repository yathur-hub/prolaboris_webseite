# 06 – Typografisches System

## Strategie: zwei Stimmen

| Stimme | Schrift | Aufgabe |
|---|---|---|
| **Markenstimme** | **Newsreader** (Production Type, SIL Open Font License 1.1) | Statements, Headlines, Zahlen, Zitate, Ziffern in Indizes, Teamnamen |
| **Werkzeugstimme** | **Plus Jakarta Sans** (Hausschrift laut Brand Manual, OFL) | Lesetext, Navigation, Buttons, Formulare, Labels, Metadaten |

**Begründung der Serif:** Die Wortmarke von Pro Laboris ist eine Serif mit Sky-Blue-Markierung. V1 nutzte ausschliesslich die Sans-Hausschrift, dadurch fehlte jede Verbindung zwischen Logo und Website. Newsreader ist eine zeitgenössische, für Bildschirm entwickelte Editorial-Serif mit warmer, offener Form. Sie wirkt institutionell, aber nicht steif.

**Markenrechtlicher Hinweis:** Das Brand Manual erklärt Plus Jakarta Sans als verbindliche Hausschrift. Diese bleibt für allen Lese- und Bedientext bestehen. Newsreader ergänzt sie als Display-Schrift. **Diese Erweiterung muss im Brand Manual freigegeben und nachgetragen werden** (offener Punkt).

## Technische Bereitstellung
- Selbst gehostet unter `/public/fonts/` (kein Google-Request, Datenschutz)
- Newsreader-Achse `opsz` auf 36 fixiert, Gewicht 300–600 variabel, Subset Latin-1 + Typografie-Zeichen: **50 KB** (normal), 55 KB (italic, wird nur bei Bedarf geladen). Original 132 KB / 147 KB.
- Preload: Plus Jakarta Sans latin + Newsreader normal latin
- `font-display: swap`

## Skala

| Token | Schrift | Mobile → Desktop | Zeilenhöhe | Laufweite | Einsatz |
|---|---|---|---|---|---|
| `text-mega` | Serif 400 | 48 → 108 px | 0,94 | −0,035 em | Startseiten-Statement |
| `text-display` | Serif 400 | 44 → 96 px | 0,98 | −0,03 em | Hero der Themenwelten, Wegweiser-Frage, Artikel-Titel |
| `text-h1` | Serif 400 | 40 → 76 px | 1,02 | −0,028 em | Einladung, Seitenköpfe md |
| `text-h2` | Serif 400 | 32 → 52 px | 1,06 | −0,022 em | Sektionstitel |
| `text-statement` | Serif 400 / italic | 24 → 36 px | 1,22 | −0,012 em | Zitate, Ich-Aussagen, Vorspann, Index-Titel |
| `text-figure` | Serif 400 | 64 → 136 px | 0,9 | −0,04 em | Schrittziffern |
| `text-h3` | Sans 600 | 20 → 24 px | 1,25 | −0,012 em | Unterüberschriften in UI |
| `text-index` | Sans 500/600 | 20 → 30 px | 1,2 | −0,018 em | Wegweiser-Aussagen, Anzeichen |
| `text-lead` | Sans 400 | 18 → 22 px | 1,5 | 0 | Einleitungen |
| `text-body` | Sans 400 | 17 px | 1,68 | 0 | Lesetext |
| `text-small` | Sans 400–700 | 15 px | 1,5 | 0 | Beschreibungen |
| `text-label` | Sans 700 | 13 px | 1,3 | +0,01 em | Kicker, Kategorien, Metadaten |

## Regeln
- **Serif nie unter 20 px**, Sans nie unter 13 px (Meta) bzw. 15 px (Inhalt), Lesetext immer 17 px
- Zeilenlänge Lesetext max. 66–72 Zeichen, Statements max. 15–20 Zeichen pro Zeile (`max-w-[19ch]`)
- **Keine Versalien.** Kicker in Satzschreibung mit Markierungsstrich
- Kursiv nur für Zitate und Ich-Aussagen, also immer, wenn Menschen sprechen
- Zahlen in Serif (850'000, 57 %, CHF 0); Ziffern in Listen in Serif und Primary Blue
- Formulare: Labels in Serif 24 px (freundlich, gross), Hilfetext in Sans 15 px, Pflichthinweis «(erforderlich)» in Sans 700 Primary Blue
- Buttons: Sans 600 16 px, linksbündig mit Pfeil rechts

## Fachartikel
Titel Serif Display (max. 20 Zeichen pro Zeile), Vorspann Serif Statement, Metaleiste (Lesezeit, Quellen, Thema) zwischen 2-px-Linie, Abschnittstitel Serif H2, Definitionsbegriffe Serif 22 px, Lesetext Sans 17 px.
