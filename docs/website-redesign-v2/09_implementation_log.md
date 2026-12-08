# 09 – Implementation Log

**Branch:** `redesign/visual-transformation-v2` (Basis: `redesign/guided-experience` @ cbd96dc). `main` und prolaboris.ch sind unverändert.
**Vorschau:** https://prolaboris-webseite-hddq7recg-yathur-nathans-projects.vercel.app (Vercel Authentication)

## Grundsatz
Die **funktionale Schicht bleibt unangetastet**, die **Präsentationsschicht wird ersetzt**.

| Unverändert (Funktion) | Ersetzt (Präsentation) |
|---|---|
| `src/data/**` (Seiten, Journeys, Navigation, Site-Daten, IBAN) | `src/index.css` (komplettes Token-System V2) |
| `src/lib/router.tsx`, `seo.ts`, `content.ts` | `src/components/ui.tsx` (alle Komponenten neu) |
| Formularlogik, Validierung, mailto/Endpunkt, Honeypot | `Header.tsx`, `Footer.tsx`, `SituationFinder.tsx`, `HomePageTemplate.tsx` |
| `vercel.json` (Weiterleitungen, noindex, Header) | `StandardPageTemplate.tsx` (Archetypen), `OverviewPageTemplate.tsx`, `ArticlePageTemplate.tsx` |
| `scripts/` (Sitemap, Linkprüfung) | Kontakt-, Spenden-, Such-, Team-, Inhalts-Präsentation |
| Grossspender-Modul (noindex) | – |

## Neue Dateien
| Datei | Inhalt |
|---|---|
| `src/lib/worlds.ts` | Farbarchitektur: Themenwelt → Feld, Text, Kontext, Markierung |
| `public/fonts/newsreader-*.woff2` | Newsreader normal/italic, latin/latin-ext, opsz 36 fixiert, subset (50/55/30/33 KB) |
| `design-lab/index.html` | Visuelle Design-Dokumentation (lokal öffnen, **nicht deployt**) |
| `design-lab/direction-{a,b,c}-*.html`, `shared.css` | Drei Richtungs-Prototypen |
| `docs/website-redesign-v2/**` | Dokumentation, Screenshots (Original/V1/V2/Vergleich/Richtungen) |

## Änderungen nach Komponente
| Komponente | Vorher (V1) | Nachher (V2) |
|---|---|---|
| Tokens | 1 Schrift, Radius 8–32 px, blasse Flächen | 2 Stimmen, Radius 2–4 px, Themenwelt-Felder, Markierung, Motion-Tokens |
| Header | weiss, Panels als schwebende Karten | weiss mit Sky-Markierung als Aktiv-Zustand; Panels als vollbreiter Sky-«Vorhang» mit Serif-Index; Deep-Button |
| Mobile-Navigation | weisses Blatt mit Listen | vollflächiges Deep-Blue-Feld, Situationen als Serif-Index 01–08 |
| Seitenkopf | `PageHeader` (für alle gleich) | `WorldHero` mit Themenwelt-Farbe, Grössenstufen, Aside (Duoton-Bild oder Ich-Aussage), Inhalts-Slot |
| Wegweiser | 8 abgerundete Buttons + weisse Box | typografischer Index auf Sky, Zeile wird Deep beim Wählen, «Wegkarte» mit Wegmarken |
| Nächste Schritte | 3 Karten | Wegmarken-Linie auf Deep Blue |
| Einladung | Deep-Blue-Band | Primary-Blue-Feld mit H1-Serif und Markierung |
| Listen | Linkliste | Index mit 2-px-Linie, optional Serif-Nummern und Serif-Titel, Hover-Markierung |
| FAQ | Chevron | Plus mit 45°-Drehung, 4/8-Split |
| Inhalte | Sans-Titel, Kreis-Schritte | Serif-Titel, Serif-Ziffern, Serif-Definitionsbegriffe, Zitate kursiv, Bilder im Duoton |
| Team | Karten | Duoton-Porträts, Serif-Namen |
| Spendenkonto | weisse Box | Deep-Blue-Konto, IBAN in Serif, ragt in den Gelb-Kopf |
| Kontakt | Hellblauer Kopf | weiss, Display-Titel mit Markierung, Serif-Labels, Sky-Ablaufspalte |
| Footer | Linkspalten | Serif-Schluss-Statement + Button, Index mit Sky-Kanten |

## Korrekturen während der Umsetzung (aus der Browser-Prüfung)
1. «850'000» lief in die Nachbarspalte → eigene Zahlengrösse für Farbblöcke
2. «Interdisziplinär.» überlappte im Manifest → flexible Spalten + reduzierte Grösse
3. Kicker-Strich auf Sky unsichtbar → `.on-sky`-Regel
4. Vertrauensleiste mobil zu eng → gestapelt unter 640 px
5. Markierungs-Animation überschrieb die Höhe (Vollblock) → Keyframes korrigiert
6. Hero-Button unter dem ersten Viewport (1440 × 900) → Mega-Grösse und Abstände gestrafft
7. Kontrast Spendenkonto (`text-body` = Farbe #303030 auf Deep Blue) → `text-white`
8. Performance: Serif 132 → 50 KB (Instancing + Subset), Logo-Preload

## Befehle
```bash
npm run lint && npm run build && npm run check:links
open design-lab/index.html          # Design-Dokumentation
```
