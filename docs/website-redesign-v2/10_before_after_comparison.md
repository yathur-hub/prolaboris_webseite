# 10 – Vorher-nachher-Vergleich

Drei Stände, identische Viewports (Desktop 1440 × 900, Mobile 390 × 844), gleiche Aufnahmebedingungen (Headless Chromium, `reducedMotion: reduce`, lokale Builds):

1. **Original** – Branch `main` (vor der ersten Iteration)
2. **V1** – `redesign/guided-experience`
3. **V2** – `redesign/visual-transformation-v2`

Einzelbilder: `screenshots/original/`, `screenshots/v1/`, `screenshots/v2/`
**Nebeneinander-Vergleiche:** `screenshots/vergleich/{desktop|mobile}_{ansicht}.webp`

| Ansicht | Desktop | Mobile |
|---|---|---|
| Startseite, erster Viewport | `desktop_startseite-fold.webp` | `mobile_startseite-fold.webp` |
| Startseite vollständig | `desktop_startseite.webp` | `mobile_startseite.webp` |
| Navigation | `desktop_navigation.webp` | `mobile_navigation.webp` |
| Wegweiser (Mobbing gewählt) | `desktop_wegweiser.webp` (V1/V2) | `mobile_wegweiser.webp` (V1/V2) |
| Themenseite Mobbing | `desktop_thema-mobbing.webp` | `mobile_thema-mobbing.webp` |
| Wissen-Übersicht / Fachbeitrag | `desktop_wissen-uebersicht.webp`, `desktop_wissen-artikel.webp` | entsprechend |
| Beratungsseite (Ablauf) / Hilfe-Hub | `desktop_beratung-ablauf.webp`, `desktop_hilfe.webp` | entsprechend |
| Organisationsseite (Team) | `desktop_organisation-team.webp` | `mobile_organisation-team.webp` |
| Spenden / Kontakt | `desktop_spenden.webp`, `desktop_kontakt.webp` | entsprechend |
| Footer | `desktop_footer.webp` | `mobile_footer.webp` |

Hinweis: Das Original hat keinen Wegweiser. Dort entfällt die Spalte.

## Beobachtungen pro Ansicht
- **Startseite Fold:** Original und V1 zeigen dieselbe Komposition (hellblauer Grund, Sans-Headline links, Illustration rechts, zwei Buttons). V2 zeigt ein vollflächiges Deep-Blue-Feld mit einem 108-px-Serif-Statement und markiertem «nicht allein.» – eine andere Kategorie.
- **Wegweiser:** V1 = abgerundete Button-Liste + weisse Box. V2 = vollflächiges Sky-Feld, Serif-Frage in Display-Grösse, nummerierter Index, gewählte Zeile in Deep Blue, Wegkarte mit Wegmarken.
- **Themenseite:** V1 = hellblauer Kopf, Kasten «Kurz gesagt». V2 = Primary-Blue-Feld mit Ich-Aussage als Zitat, «Kurz gesagt» als eigenes Sky-Feld mit Serif-Einordnung und Grossliste.
- **Navigation:** V1 = schwebende Karte. V2 = vollbreiter Sky-Vorhang mit Serif-Einträgen; Mobile = Deep-Blue-Vollfläche mit Serif-Index.
- **Organisation:** V1 = Karten mit Fotos unterschiedlicher Qualität. V2 = Deep-Blue-Kopf, einheitliche Duoton-Porträts mit Serif-Namen.
- **Footer:** V1 = Linkspalten. V2 = Serif-Schluss-Statement mit Markierung, Button, Index mit Sky-Kanten.

## Bewertung «Radical Redesign Test»

| Kriterium | Ziel | Ergebnis V2 gegenüber V1 |
|---|---|---|
| Layout-Komposition | grundlegend neu | ✅ Statement-Felder, Index-Felder, Farbblock-Trio, Überlappungen, Rails; keine Wiederholung der V1-Kompositionen |
| Typografische Identität | klar unterscheidbar | ✅ Serif-Markenstimme in Display-Grössen, Serif-Ziffern, Kursiv für Stimmen |
| Art Direction | eigenständig | ✅ «Markiert»: Markierung + Wegmarken + Themenwelt-Farben |
| Bildsprache | sichtbar weiterentwickelt | ✅ teilweise: Sky-Duoton vereinheitlicht Illustrationen und Team. ⚠️ Keine neue Fotografie, da kein Material vorhanden und nichts erfunden wird (Briefing liegt in 07) |
| Komponentenästhetik | grundlegend modernisiert | ✅ kantig, linienbasiert, keine Karten- oder Pill-Ästhetik |
| Visuelle Hierarchie | prägnant | ✅ Wechsel laut/leise, eine Handlung pro Ansicht |
| Markenwiedererkennbarkeit | deutlich gestärkt | ✅ Logo-Markierung als Leitmotiv, Serif-Bezug zur Wortmarke, Farbfelder |
| Nutzerführung | mindestens gleichwertig | ✅ gleiche Pfade, 26/26 Funktionstests; Hero-Handlung im ersten Viewport (1440 × 900, 390 × 844). ⚠️ Bei 1280 × 720 liegt der Hero-Button knapp unter dem Fold, der Header-Button bleibt sichtbar |
| Mobile Experience | eigenständig | ✅ Ich-Aussage vor Lead, Wegkarte inline, Deep-Blue-Menü |
| Institutionelle Glaubwürdigkeit | erhalten/verbessert | ✅ Serif, Linien, belegte Zahlen mit Quelle in Farbblöcken |

## Kontrollfragen
- *Würde eine unbeteiligte Person die neue Version sofort als vollständiges Redesign erkennen?* **Ja.** Farbe, Typografie und Komposition des ersten Viewports haben mit V1 nichts gemeinsam.
- *Könnte das Ergebnis als Agentur-Referenz bestehen?* Gestalterisch ja. Für ein Referenzprojekt fehlt eigene Fotografie (siehe Briefing).
- *Eigenständige Persönlichkeit, auch ohne Logo erkennbar?* Ja: Serif auf Markenfeld + Sky-Markierung + 2-px-Linie + Serif-Ziffern.
- *Neue Layout-Kompositionen?* Ja, 7 Layout-Patterns und 15 Seitentyp-Varianten (siehe 05/08).
- *Zeitgemäss, menschlich, glaubwürdig?* Ja. Menschlichkeit entsteht über Ich-Aussagen in Kursiv und ruhige Statements, nicht über Stockbilder.
- *Nutzerführung erhalten?* Ja, funktional identisch und regressionsgetestet.

**Zweite Designiteration:** Nach dem ersten V2-Durchlauf wurden im Browser 8 Kompositions- und Qualitätsmängel gefunden und behoben (siehe 09, Abschnitt «Korrekturen»). Eine weitere grundlegende Neuausrichtung war nach dem Vergleich nicht nötig.
