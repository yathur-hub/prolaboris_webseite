# 12 – Management Summary · Redesign V2 «Markiert»

**Pro Laboris · 08.12.2026**
Vorschau (nur Vercel-Teammitglieder): https://prolaboris-webseite-hddq7recg-yathur-nathans-projects.vercel.app
Design-Dokumentation (lokal, nicht öffentlich): `design-lab/index.html`
Nicht veröffentlicht: prolaboris.ch läuft unverändert auf Wix, `main` ist unverändert.

## In einem Satz
Die Website hat eine eigene visuelle Identität erhalten: eine **Serif-Markenstimme**, die an die Wortmarke anknüpft, **vollflächige Markenfarben** pro Themenwelt und die **Markierung aus dem Logo** als Leitmotiv. Alle Inhalte, Wege und Funktionen der ersten Iteration bleiben erhalten.

## Was sich sichtbar verändert hat
| Vorher (V1) | Jetzt (V2) |
|---|---|
| Hellblauer Hintergrund, Text links, Bild rechts – wie das Original | Tiefblaues Statement-Feld: «Wenn der Arbeitsplatz zur Belastung wird, sind Sie **nicht allein.**» in grosser Serif, die Markierung zeichnet sich ein |
| Wegweiser als Button-Liste | Wegweiser als Herzstück: ganzes Sky-Blue-Feld, nummerierter Index 01–08, gewählte Situation öffnet eine «Wegkarte» |
| Eine Schrift, alle Seiten gleich aufgebaut | Zwei Stimmen (Serif spricht, Sans hilft) und 7 Seitentypen mit eigener Dramaturgie |
| Markenfarben nur in Buttons | Jede Themenwelt hat ihre Farbe als Raum: Hilfe = Sky, Situation = Primary Blue, Über uns = Deep Blue, Unterstützen = Yellow, Wissen = Papier |
| Zahlen im Fliesstext | Zahlen als Farbblöcke (850'000 · 57 % · CHF 0), mit Quellen |
| Teamfotos uneinheitlich | einheitliche blaue Porträtfamilie (Duoton) |

Vergleichsbilder (Original | V1 | V2): `docs/website-redesign-v2/screenshots/vergleich/`

## Wie die Richtung gewählt wurde
Recherche auf 12 internationalen Websites (u. a. Wellcome, Mind, charity: water, BetterUp, Our World in Data). Drei Richtungen wurden als Browser-Prototypen gebaut und gewichtet bewertet: Editorial 4,05 · Plattform 3,45 · Impact 4,10. Umgesetzt ist eine **Synthese aus Editorial und Impact**: die Glaubwürdigkeit einer Institution mit dem Mut einer Kampagnenmarke.

## Qualität gehalten
- 26/26 Funktionstests, 0 defekte Links, Accessibility weiterhin 100
- Performance leicht unter V1 (Startseite 87 statt 89), deutlich über dem Original (69)
- IBAN, Weiterleitungen, Indexierungsschutz, Formular-Fallback und versteckte Grossspender-Seite sind unverändert und geprüft

## Entscheide für den CEO
1. **Abnahme der Richtung «Markiert»** (Vorschau + `design-lab/index.html`)
2. **Freigabe der Serif-Schrift Newsreader** als Display-Schrift neben der Hausschrift (Ergänzung Brand Manual)
3. **Bildsprache:** bei den Illustrationen im Duoton bleiben oder eigene Fotografie beauftragen (Briefing liegt bereit)
4. Weiterhin offen aus V1: Formular-Versandweg, Rechtstext, Grossspender-Zahlen, Fakten, SVG-Logo und Favicon, Prerendering, Nutzertests
