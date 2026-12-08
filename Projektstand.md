# Projektstand – Pro Laboris Website-Redesign

**Stand:** 08.12.2026

- Repo: `yathur-hub/prolaboris_webseite` · lokal `~/code/pb/kunden/prolaboris_webseite`
- **Aktueller Branch: `redesign/visual-transformation-v2`** (Basis: `redesign/guided-experience`). Nichts in `main` gemergt.
- Vercel-Projekt `prolaboris-webseite` (Team yathur-nathans-projects), Vorschauen mit Vercel Authentication:
  - V2: https://prolaboris-webseite-hddq7recg-yathur-nathans-projects.vercel.app
  - V1: https://prolaboris-webseite-kf5b7odlb-yathur-nathans-projects.vercel.app
  - `main` → prolaboris-webseite.vercel.app (Originalstand)
- prolaboris.ch = Wix, unverändert. **Kein Go-live ohne Freigabe.**
- Doku V1: `docs/website-redesign/01–11` · Doku V2: `docs/website-redesign-v2/01–12` · visuelle Design-Doku: `design-lab/index.html` (lokal, nicht deployt)
- Vercel MCP hat keinen Zugriff auf das Projekt → Prüfung per `vercel curl <url>`

## Erledigt
- **V1 (Funktion):** Audit, IA, 5-Punkte-Navigation, Wegweiser, nächste Schritte, Kontaktstrecke (mailto/Endpunkt), korrekte IBAN, Rechtliches + Impulse übernommen, Weiterleitungen, SEO/noindex, WebP-Bilder
- **V2 (Visuell «Markiert»):** Recherche (12 Sites), 3 Richtungs-Prototypen + Bewertung, Synthese A×C, Design System V2 (Serif Newsreader + Plus Jakarta, Themenwelt-Farbfelder, Markierung, Wegmarken), alle Templates/Archetypen neu, Sky-Duoton-Bildsprache, Vergleich Original/V1/V2
- QA V2: tsc/Build ✓, Links 0 defekt, 26/26 Funktionstests, axe = V1-Niveau, Lighthouse A11y 100, Perf 87/93/95 (V1 89/96/96)

## Offen
1. CEO-Abnahme der Richtung «Markiert»
2. Freigabe Newsreader als Display-Schrift (Brand Manual)
3. Bildsprache: Illustrationen im Duoton oder Fotografie (Briefing in V2-Doku 07)
4. Endpunkt Kontaktformular (`VITE_CONTACT_ENDPOINT`)
5. Rechtliches juristisch aktualisieren
6. Grossspender-Seite prüfen oder entfernen (noindex)
7. Fakten aus 92_offene_punkte bestätigen
8. SVG-Logo und Favicon
9. Prerendering vor Go-live (auch Performance-Hebel)
10. Screenreader- und Nutzertests; Notfallangebote Liechtenstein
11. Merge in `main` erst nach Abnahme
