# 10 – Quality Assurance

**Stand:** 08.12.2026 · **Preview:** https://prolaboris-webseite-kf5b7odlb-yathur-nathans-projects.vercel.app (Branch `redesign/guided-experience`, geschützt durch Vercel Authentication)
Werkzeuge: `docs/website-redesign/tools/qa/`

## 1. Build und Code

| Prüfung | Ergebnis |
|---|---|
| `tsc --noEmit` | ✅ keine Fehler |
| `npm run build` | ✅ erfolgreich (Vercel-Build ebenfalls erfolgreich) |
| `npm run check:links` | ✅ 52 Seiten, **0 defekte Links, 0 verwaiste Seiten** |
| Bundle | Haupt-JS 198 KB gzip (vorher 230 KB); Grossspender-Modul separat 52 KB gzip |

## 2. Accessibility (WCAG 2.2 AA)

**axe-core**, alle 52 Seiten, Desktop (1440) und Mobile (390), Regelsätze wcag2a/aa, wcag21a/aa, wcag22aa, best-practice:

| | Vorher | Nachher |
|---|---|---|
| color-contrast | 127 Elemente | **0** auf allen neu gestalteten Seiten. 1 Element auf `/unterstuetzen/grossspender/`: dekoratives 180-px-Wasserzeichen mit `aria-hidden` → nach WCAG 1.4.3 als Dekoration ausgenommen (False Positive) |
| heading-order | 58 | **0** |
| label | 2 | **0** |

**Lighthouse Accessibility:** 100 (Startseite, Mobbing, Kontakt); vorher 93–94.

**Manuelle und skriptgestützte Funktionsprüfung (26/26 bestanden):** Skip-Link als erstes Tab-Ziel · Panels der Hauptnavigation per Tastatur (Enter/Escape, Fokus-Rückgabe, `aria-expanded`) · Fokus auf `<main>` nach Seitenwechsel + Ansage über Live-Region · Browser-Zurück · Mobile-Menü als modaler Dialog (Fokusfalle, Escape) · Formular: Fehlerübersicht erhält Fokus, `aria-invalid` und `aria-describedby`, sichtbare Labels · Touch-Ziele ≥ 24 px (Buttons ≥ 44 px) · Inhaltsverzeichnis-Anker vorhanden · Suche per Ctrl/Cmd + K, Escape.

Weitere Massnahmen: `prefers-reduced-motion`, Fliesstext 17 px, Zeilenlänge ≤ 68 Zeichen, Sprache `de-CH`, Notfallnummern als `tel:`-Links, `noscript`-Hinweis mit Notrufnummern.

**Nicht automatisiert geprüft (empfohlen vor Go-live):** Test mit VoiceOver (iOS/macOS) und NVDA, Test mit 200 % Zoom und Windows-Kontrastmodus, Test mit 2–3 Personen aus der Zielgruppe.

## 3. Responsive

| Viewport | Seiten | Ergebnis |
|---|---|---|
| 390 px (Mobile) | 8 Kernseiten + Team, Rechtliches, Grossspender | ✅ kein horizontaler Überlauf (vorher 456 px durch Header-Button, behoben) |
| 768 px (Tablet) | 10 Seiten | ✅ kein Überlauf |
| 1024 px (Tablet quer / kleiner Laptop) | 10 Seiten | ✅ kein Überlauf. Die Desktop-Navigation brach bei 1024 px um und wird deshalb erst ab 1280 px gezeigt, darunter mit Menü-Button. |
| 1440 px | alle | ✅ |

Screenshots: `screenshots/vorher/` und `screenshots/nachher/` (WebP, ganze Seite): Startseite, Navigation, Hilfe-Hub, Themenübersicht, Themenseite Mobbing, Wissen-Übersicht, Wissensbeitrag, Kontakt, Spenden; jeweils Desktop und Mobile.

## 4. Performance (Lighthouse 12, Mobile-Emulation, lokaler Build)

| Seite | Perf. vorher → nachher | LCP vorher → nachher | CLS |
|---|---|---|---|
| Startseite | 69 → **89** | 15,9 s → **3,6 s** | 0 |
| Themenseite Mobbing | 84 → **96** | 3,8 s → **2,4 s** | 0 |
| Kontakt | 85 → **96** | 3,8 s → **2,4 s** | 0 |

Hebel: Bilder als lokales WebP (ca. 70 MB → 1,1 MB), Schrift selbst gehostet mit Preload, Lazy Loading des Grossspender-Moduls, keine Scroll-Animationen. Grösster verbleibender Hebel: Prerendering (siehe 08, Abschnitt 5).

## 5. SEO und Indexierungsschutz (live auf dem Preview geprüft)

| Prüfung | Ergebnis |
|---|---|
| `X-Robots-Tag` auf *.vercel.app | ✅ `noindex` |
| `/robots.txt` auf Preview | ✅ `Disallow: /` (Staging-Variante) |
| Meta Robots | ✅ `noindex, nofollow` ausserhalb von prolaboris.ch |
| Vercel Authentication | ✅ Preview nur für eingeloggte Teammitglieder |
| `sitemap.xml` | ✅ 51 URLs |
| Canonical, BreadcrumbList, FAQPage | ✅ (Funktionstest) |
| Weiterleitungen alte Wix-URLs | ✅ live getestet (`/mitwirkung`, `/%C3%BCber-pro-laboris`, `/post/…`, `/impulse/tags/…`) → Ziel 200. Hinweis: 2 Sprünge (zuerst Schrägstrich, dann Ziel), für SEO unkritisch |
| Lighthouse SEO | 69 auf Staging, **beabsichtigt** wegen `noindex`. Auf der Produktionsdomain entfällt dieser Abzug. |

## 6. Formular und Integrationen

| Prüfung | Ergebnis |
|---|---|
| Validierung (leer, ungültige E-Mail, Text < 10 Zeichen, fehlende Einwilligung) | ✅ |
| Vorauswahl `?anliegen=…` aus dem Wegweiser | ✅ |
| mailto-Modus (Standard) | ✅ Bestätigungsseite mit klarem Hinweis «Bitte senden Sie die E-Mail ab» |
| Endpunkt-Modus (`VITE_CONTACT_ENDPOINT`) | ⚠️ Code vorhanden, **mangels Endpunkt nicht end-to-end getestet** |
| Tracking | keines vorhanden, keines hinzugefügt |

## 7. Visuelle Konsistenz

Sichtprüfung aller Templates auf Desktop und Mobile. Korrigiert während der QA: defektes Logo (lokale AVIF-Datei beschädigt → gültige Quelle + PNG-Fallback), zu schmales Team-Raster neben Illustration, Ganzkörper-Porträt neu zugeschnitten, Brotkrume «Themen» → «Ihre Situation», Kontrast der Spendenkarte.

## 8. Verbleibende Einschränkungen und offene Punkte

| # | Punkt | Wer |
|---|---|---|
| 1 | **Kontaktformular-Versand:** Ein datenschutzkonformer Endpunkt (z. B. n8n auf eigener Infrastruktur, E-Mail-Weiterleitung) muss bestimmt werden. Bis dahin funktioniert der mailto-Weg. | Pro Laboris + Technik |
| 2 | **`/rechtliches/`** ist der unveränderte Text der Wix-Seite (erwähnt u. a. Wix-Dienste und Newsletter). Muss für die neue Website juristisch überarbeitet werden (insb. Datenschutzerklärung nach revDSG: Hosting Vercel, kein Tracking, Formular). | Pro Laboris / Rechtsberatung |
| 3 | **`/unterstuetzen/grossspender/`**: unbelegte Zahlen mit eigenen «AUDIT»-Vermerken. Seite ist noindex und nicht verlinkt; vor einer Veröffentlichung fachlich prüfen oder entfernen. | Fundraising |
| 4 | Offene Punkte aus `92_offene_punkte_und_fachpruefung.txt` (Teamgrösse, geografische Abdeckung, Härtefallunterstützung, Reaktionszeit) gelten weiter. Die Website verwendet überall die vorsichtigen Formulierungen. | Pro Laboris |
| 5 | Logo liegt nur mit 258 × 36 px vor → auf hochauflösenden Displays leicht unscharf. **SVG-Logo** anfordern. | Pro Laboris |
| 6 | Prerendering vor Go-live empfohlen (SEO, schnellere erste Darstellung) | Technik |
| 7 | Telefonnummer +41 79 732 18 79 stammt aus Impressum und Kontaktseite. Bitte bestätigen, dass sie öffentlich genannt werden soll. | Pro Laboris |
| 8 | Screenreader- und Nutzertests mit Betroffenen (siehe Abschnitt 2) | Projekt |
| 9 | Liechtenstein: Notfallnummern derzeit nur Schweiz (Quelle: Inhaltsseite Grenzen & Notfälle). Liechtensteinische Angebote fachlich ergänzen. | Pro Laboris |
| 10 | Kein Favicon vorhanden | Design |
