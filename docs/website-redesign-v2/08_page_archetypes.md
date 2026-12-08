# 08 – Page Archetypes

Jeder Seitentyp hat eine eigene Dramaturgie. Wiedererkennbarkeit entsteht durch das System (Serif, Farbfelder, Markierung, Linien), nicht durch identische Layouts. Zuordnung: `archetypeFor()` in `src/components/templates/StandardPageTemplate.tsx` sowie eigene Templates.

| Archetyp | Seiten | Dramaturgie |
|---|---|---|
| **Startseite** | `/` | 1 Deep-Blue-Statement (Mega-Serif, Markierung zeichnet sich) + Lead + Handlung + Vertrauensleiste · Bild ragt in → 2 **Wegweiser** auf Sky (Index 01–08 + Wegkarte) · 3 Ablauf als Wegmarken mit Riesenziffern + «Wie schnell / Was wir nicht sind» · 4 Farbblock-Trio (850'000 · 57 % · CHF 0) · 5 Manifest der Grundsätze (Serif-Wörter + Erklärung) · 6 Magazin (Leitartikel + 3) · 7 FAQ · 8 Primary-Blue-Einladung · 9 Zweitzielgruppen |
| **Situation** | 7 Themenseiten | Primary-Blue-Feld mit Display-Titel + **Ich-Aussage als Serif-Zitat** + Handlung → «Kurz gesagt» vollflächig Sky (Einordnung in Serif + 3 Anzeichen als Grossliste) → Lesespalte mit Inhaltsverzeichnis → FAQ → Passend dazu (Paper) → Wegmarken (Deep) |
| **Situation-Hub** | `/themen/` | Primary-Blue-Feld, darin der Themen-Index: Nummer · Serif-Thema · Ich-Aussage → Sky-Band «Nichts passt?» → FAQ → Einladung |
| **Hilfe** | 8 Hilfeseiten | Sky-Kopf (md) mit optionaler Illustration → Lesespalte 7 + **ständige Beratungs-Spalte** (Deep Blue, sticky) → FAQ → Passend dazu → Wegmarken |
| **Hilfe-Hub** | `/hilfe/` | Sky-Kopf → drei Gruppen mit Riesenziffern 1–3 → Wegweiser → FAQ → Einladung |
| **Wissensbeitrag** | 5 Fachbeiträge, 3 Impulse | Paper-Magazinkopf (Display-Titel, Vorspann in Serif, Metaleiste Lesezeit/Quellen/Thema) → Inhaltsverzeichnis + Lesespalte → Hinweis «ersetzt keine Beratung» → FAQ → Weiterlesen → Wegmarken |
| **Wissen-Hub** | `/wissen/` | Paper-Kopf «Verstehen, was passiert.» → Leitartikel gross (Bild im Impact-Duoton) + Raster → Deep-Blue-Feld «Wissen nach Thema» (nummerierter heller Index) → Impulse → Wegmarken |
| **Wissenskategorie** | 6 Kategorien | Paper-Kopf (md) → Lesespalte → Impact-Feld «Beiträge zum Thema» → FAQ → Wegmarken |
| **Organisation** | `/ueber-uns/…` (7) | Deep-Blue-Kopf mit Illustration im Sky-Duoton → Lesespalte (Team als Duoton-Porträts mit Serif-Namen) → FAQ → Passend dazu → Wegmarken |
| **Organisations-Hub** | `/ueber-uns/` | Deep-Blue-Kopf + Illustration → «In diesem Bereich» als nummerierter Serif-Index → Inhalt auf Paper → Wegmarken |
| **Förderung** | `/unterstuetzen/…` | Warm-Yellow-Kopf → Lesespalte + **Spenden-Spalte** (Gelb, IBAN) → FAQ → Wegmarken (Unterstützen = Coral) |
| **Spenden** | `/unterstuetzen/spenden/` | Warm-Yellow-Kopf → **Spendenkonto (Deep Blue) ragt in den Kopf** + Inhalt → FAQ → Passend dazu → Wegmarken |
| **Kontakt** | `/kontakt/` | Minimal weiss, Display-Titel mit Markierung → Formular mit Serif-Labels + Sky-Ablaufspalte, «Lieber direkt?», Notfall → Andere Anliegen (Paper) → FAQ |
| **Referenz** | `/rechtliches/` | Paper-Kopf (md) → Inhaltsverzeichnis + Lesespalte |
| **Grossspender** | `/unterstuetzen/grossspender/` | unverändertes Sondermodul (noindex, nur A11y-Korrekturen) |

## Mobile-Dramaturgie (eigenständig)
- Startseite: Statement → Lead → Handlung (im ersten Viewport bei 390 × 844) → Vertrauen gestapelt → Wegweiser-Index mit Wegkarte **direkt unter der gewählten Zeile**
- Themenseite: Titel → **Ich-Aussage vor dem Lead** (Wiedererkennung zuerst) → Handlung → «Kurz gesagt»
- Navigation: vollflächiges Deep-Blue-Feld; zuerst «Beratung anfragen», dann 8 Situationen als Serif-Index, dann Bereiche, Rollen, Suche
- Wegmarken vertikal statt horizontal, Rails unter den Inhalt
