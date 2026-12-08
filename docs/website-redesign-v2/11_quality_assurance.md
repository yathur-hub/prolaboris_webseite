# 11 – Quality Assurance

**Stand:** 08.12.2026 · **Testbedingungen:** wie V1 (lokaler `vite preview`, Headless Chromium 1255, Lighthouse 12 Mobile-Emulation, axe-core aktuell, Skripte in `docs/website-redesign/tools/qa/`)

## 1. Build, Code, Links
| Prüfung | V1 | V2 |
|---|---|---|
| `tsc --noEmit` | ✅ | ✅ |
| `npm run build` | ✅ | ✅ (lokal und Vercel) |
| `npm run check:links` | 0 defekt, 0 verwaist | **0 defekt, 0 verwaist** (52 Seiten) |
| Haupt-JS (gzip) | 198 KB | 201 KB |
| Schriften gesamt | 49 KB | 49 KB + 50 KB Newsreader (Preload) |

## 2. Funktionale Regression (26 Tests, `func.js`)
**26/26 bestanden:** Skip-Link, Navigation per Tastatur (Panel Enter/Escape/Fokus-Rückgabe, 5 Einträge), Wegweiser (Detail, Anliegen-Übergabe), Client-Navigation, Fokus auf `<main>`, Titel, Canonical, Meta-Robots noindex, JSON-LD FAQ/Breadcrumb, TOC-Anker, Textverweise verlinkt, Browser-Zurück, Kontakt (Vorauswahl, Fehlerübersicht mit Fokus, aria-invalid, mailto-Bestätigung), Suche (Treffer, Escape), 404 mit Ausweg, Mobile-Menü (Dialog, Escape), Touch-Ziele ≥ 24 px.

## 3. Accessibility
| Prüfung | V1 | V2 |
|---|---|---|
| axe-core, 52 Seiten × 2 Viewports | 1 Fund (dekoratives Wasserzeichen Grossspender, False Positive) | **identisch: 1 Fund, gleicher False Positive** |
| Lighthouse Accessibility (Start, Mobbing, Kontakt) | 100 / 100 / 100 | **100 / 100 / 100** |
Während der V2-Umsetzung gefunden und behoben: Kontrast im Spendenkonto (Tailwind-`text-body`-Farbe auf Deep Blue).
Weiterhin **nicht** durchgeführt: Screenreader-Test (VoiceOver/NVDA), Nutzertest mit Zielgruppe (offener Punkt).

## 4. Responsive
Kein horizontaler Überlauf bei **390, 768, 1024 px** auf 12 Seiten (Start, Hilfe-Hub, Themen-Hub, Mobbing, Wissen-Hub, Fachbeitrag, Kontakt, Spenden, Über-uns-Hub, Team, Rechtliches, Ablauf). Desktop-Navigation ab 1280 px, darunter Menü-Dialog.
Erster Viewport Startseite: Hero-Handlung sichtbar bei 1440 × 900 (Unterkante 847 px) und 390 × 844 (774 px). **Bei 1280 × 720 nicht** (854 px), dort bleibt der Header-Button sichtbar.

## 5. Performance (Lighthouse 12 Mobile, lokal)
| Seite | Original | V1 | **V2** | LCP V1 → V2 |
|---|---|---|---|---|
| Startseite | 69 | 89 | **87** | 3,6 → 3,9 s |
| Mobbing | 84 | 96 | **93** | 2,4 → 2,9 s |
| Kontakt | 85 | 96 | **95** | 2,4 → 2,7 s |
CLS überall 0. **Leichte Verschlechterung gegenüber V1** (−1 bis −3 Punkte) durch die zusätzliche Display-Schrift. Gegenmassnahmen umgesetzt: Instancing + Subset (132 → 50 KB), Preload, Logo-Preload. Grösster verbleibender Hebel: **Prerendering** (offen seit V1).
Best Practices 96 (unverändert). SEO 69 auf Staging, **beabsichtigt** (noindex).

## 6. Schutz, SEO, Sicherheit (live auf der V2-Vorschau geprüft)
| Prüfung | Ergebnis |
|---|---|
| Vorschau ohne Login | 302 auf Vercel-SSO ✅ |
| `X-Robots-Tag` | `noindex, nofollow` ✅ |
| `/robots.txt` | Staging-Variante `Disallow: /` ✅ |
| Weiterleitung `/mitwirkung` | 308 → `/mitwirkung/` → 308 → `/unterstuetzen/` → 200 ✅ |
| Schrift-Caching | `max-age=31536000, immutable` ✅ |
| `design-lab/` | **nicht** ausgeliefert (404) ✅ |
| IBAN | CH72 8080 8009 3249 7750 5 (Raiffeisen) unverändert ✅ |
| Grossspender | noindex, nicht verlinkt, nicht in Sitemap/Suche ✅ |
| Formular | mailto-Fallback funktioniert (Test), Endpunkt-Modus weiterhin ungetestet ⚠️ |

## 7. Visuelle Kontrolle
Sichtprüfung aller Archetypen auf Desktop und Mobile (Screenshots `screenshots/v2/`). Korrigierte Mängel siehe `09_implementation_log.md`.

## 8. Offene Punkte (unverändert offen, nicht bearbeitet)
1. Versandweg Kontaktformular (`VITE_CONTACT_ENDPOINT`)
2. `/rechtliches/` juristisch überarbeiten
3. Grossspender-Seite prüfen oder entfernen
4. Fakten bestätigen (Teamgrösse, Abdeckung CH/FL, Telefonnummer öffentlich, Härtefälle)
5. SVG-Logo und Favicon
6. Prerendering vor Go-live
7. Screenreader- und Nutzertests
8. Notfallangebote Liechtenstein
**Neu durch V2:**
9. **Freigabe Newsreader als Display-Schrift** im Brand Manual
10. **Fotografie-Briefing** (07) umsetzen oder bewusst bei Illustrationen bleiben
