# Projektstand – Pro Laboris Website-Redesign

**Stand:** 08.12.2026

- Repo: `yathur-hub/prolaboris_webseite`, Branch **`redesign/guided-experience`** (nicht in `main` gemergt)
- Lokal: `~/code/pb/kunden/prolaboris_webseite`
- Vercel-Projekt `prolaboris-webseite` (Team yathur-nathans-projects). `main` → prolaboris-webseite.vercel.app (alter Stand). Branch-Preview: https://prolaboris-webseite-kf5b7odlb-yathur-nathans-projects.vercel.app (Vercel Authentication)
- prolaboris.ch = Wix, unverändert. **Kein Go-live ohne Freigabe.**
- Dokumentation: `docs/website-redesign/01–11`, Management Summary: `11_management-summary.md`

## Erledigt
Audit, Design System, neue Navigation, Wegweiser, alle Templates, Kontaktstrecke (mailto/Endpunkt), korrekte IBAN, Rechtliches + Impulse übernommen, Weiterleitungen (live getestet), SEO/noindex, WebP-Bilder, axe 0 Verstösse, Lighthouse A11y 100.

## Offen (siehe 10_quality-assurance.md, Abschnitt 8)
1. Endpunkt Kontaktformular (`VITE_CONTACT_ENDPOINT`)
2. Rechtliches juristisch aktualisieren
3. Grossspender-Seite prüfen oder entfernen (noindex)
4. Fakten aus 92_offene_punkte bestätigen
5. SVG-Logo und Favicon
6. Prerendering vor Go-live; Merge in `main` erst nach CEO-Abnahme
