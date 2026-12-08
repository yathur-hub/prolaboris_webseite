# 09 – Implementation Log

Branch: `redesign/guided-experience` (Basis: `main` @ e5427b8). Keine Änderung an `main` und keine Veröffentlichung auf der produktiven Domain.

## Architektur-Entscheide

| Entscheid | Begründung |
|---|---|
| Bestehende Architektur beibehalten (Vite + React + Tailwind v4, Inhalte als TS-Daten) | Funktioniert und ist wartbar, kein zwingender Grund für einen Framework-Wechsel |
| Eigener Router → echte `<a href>` mit globaler Link-Übernahme (`src/lib/router.tsx`) | Crawlbarkeit, Mittelklick und Kontextmenü, Screenreader, weniger Prop-Drilling |
| Design Tokens semantisch in `@theme` (`src/index.css`) | Eine Quelle für alle Farben, Typo, Radius und Motion; keine Hex-Werte in neuen Komponenten |
| Journey-Logik als Daten (`src/data/journeys.ts`) | Redaktion kann Situationen, Anzeichen und nächste Schritte ohne Komponentenänderung pflegen |
| `motion` nur noch im Grossspender-Modul, per Lazy Loading | -20 % Haupt-Bundle |
| Schrift selbst gehostet | Datenschutz (keine IP an Google), Performance |

## Neue Dateien

| Datei | Inhalt |
|---|---|
| `src/components/ui.tsx` | Design-System-Komponenten (Button, ArrowLink, Breadcrumb, PageHeader, SectionHeading, LinkList, EmergencyNotice, InfoNote, Faq, LinkifiedText, NextSteps, ContactBand, PhoneLink, Logo) |
| `src/components/SituationFinder.tsx` | Wegweiser |
| `src/data/journeys.ts` | Situationen, Zielgruppen, Ablauf, Grundsätze, Themenwelten, `getNextSteps()` |
| `src/data/site.ts` | Belegte Organisationsdaten (Adresse, E-Mail, Telefon, IBAN, Notrufnummern, Rückmeldezeit) |
| `src/data/pages/archivPages.ts` | Rechtliches + 3 Impulse von prolaboris.ch (generiert) |
| `src/lib/router.tsx` | Router, Link-Übernahme, Fokusmanagement, Screenreader-Ansage |
| `src/lib/seo.ts` | Titel, Description, Canonical, Robots, OG, JSON-LD |
| `src/lib/content.ts` | Wortzahl, Lesezeit, Artikel und Kategorien |
| `scripts/generate-seo.ts` | sitemap.xml, robots.txt, robots-staging.txt (prebuild) |
| `scripts/check-links.ts` | Link- und Verwaisungsprüfung (`npm run check:links`) |
| `public/fonts/*.woff2` | Plus Jakarta Sans (latin, latin-ext, variable) |
| `public/img/illustrations/*.webp` | 22 Illustrationen, 1200 px, 1,1 MB gesamt |
| `public/img/team/*.webp` | 10 Porträts, 480 px, 124 KB gesamt |
| `public/logo.png` | Logo-Fallback (aus gültiger Quelldatei) |
| `docs/website-redesign/**` | Dokumentation, Screenshots, Werkzeuge |

## Geänderte Dateien

| Datei | Änderung |
|---|---|
| `src/index.css` | Komplettes Token-System, Basistypografie, Fokus, Container, Reduced Motion, Druck |
| `src/App.tsx` | RouterProvider, Template-Zuordnung, 404 mit Auswegen, Meta, Live-Region, Lazy Loading |
| `src/components/Header.tsx` | Neu: Notfall-Leiste, 5-Punkte-Navigation mit 2 Panels, Hauptbutton, Mobile-Dialog mit Situationen |
| `src/components/Footer.tsx` | Neu: Adresse, gruppierte Navigation, Notfallhinweis, Rechtslinks. **Platzhalter-IBAN entfernt.** |
| `src/components/HomePageTemplate.tsx` | Neue Dramaturgie (siehe 06) |
| `src/components/SectionContentRenderer.tsx` | Redaktioneller Renderer, Unterabschnitte, Anker-IDs |
| `src/components/SearchModal.tsx` | Zugänglicher Dialog, «Häufig gesucht», noindex-Seiten ausgeschlossen |
| `src/components/TeamGrid.tsx` | Ruhige Porträtliste |
| `templates/StandardPageTemplate.tsx` | Seitenkopf, «Kurz gesagt», Inhaltsverzeichnis, FAQ, «Passend dazu», nächste Schritte |
| `templates/OverviewPageTemplate.tsx` | Hubs Themen, Wissen, Bereichsübersicht, Wissenskategorie, **HelpHubTemplate** |
| `templates/ArticlePageTemplate.tsx` | Redaktionelles Layout mit Lesezeit und Hinweis |
| `templates/ContactPageTemplate.tsx` | Neues Formular (siehe unten) |
| `templates/DonationPageTemplate.tsx` | Spendenkonto-Box mit **korrekter IBAN** |
| `templates/GrossspenderPageTemplate.tsx` | Nur Accessibility: Kontraste, Slider-Label, dekoratives Element `aria-hidden` |
| `src/data/sitemapData.ts` | `PRIMARY_NAV`, `PRIMARY_CTA`, `FOOTER_NAV`, `LEGAL_NAV` (ersetzt `MAIN_NAVIGATION`) |
| `src/data/pagesData.ts` | Archivseiten eingebunden, noindex-Seiten aus Suche ausgeschlossen |
| `src/data/pages/*.ts` | `/hilfe/` als Hub, Brotkrume «Ihre Situation», Tippfehler, zusätzliche Kontextlinks, Grossspender `noindex`, Bild-URLs lokal |
| `src/types.ts` | `isLegacy`, `noindex` |
| `index.html` | Keine Google Fonts, Preload, Standard-noindex, NGO-JSON-LD, noscript-Hinweis mit Notrufnummern |
| `vercel.json` | Weiterleitungen, Staging-robots, X-Robots-Tag auf vercel.app, Security- und Cache-Header, trailingSlash |
| `package.json` | Name, Skripte `prebuild` und `check:links`; ungenutzte Abhängigkeiten entfernt (`@google/genai`, `express`, `dotenv`, `autoprefixer`, `esbuild`, `@types/express`) |
| `.env.example` | `VITE_CONTACT_ENDPOINT` statt Gemini-Key |

## Entfernte Dateien

`MegaMenu`, `QuickJumpNav`, `IconGrid`, `StatCard`, `TrustBar`, `HeroVisual`, `PullQuote`, `CtaSection`, `FaqAccordion`, `Breadcrumb` (alt), `utils/linkCheck.ts` (ersetzt durch Skript), defekte Bilddateien in `public/illustrations`, `public/team`, `public/hero.png`, Root-`_redirects` (Netlify, ungenutzt).

## Kontaktformular – Integration

Vorher gab es keine Übermittlung. Nachher:
1. Ist `VITE_CONTACT_ENDPOINT` gesetzt (Vercel Environment Variable), gehen die Daten als JSON-POST an diesen Endpunkt.
2. Sonst öffnet sich `mailto:info@prolaboris.ch` mit vorausgefülltem Betreff und Text. Es fliessen keine Daten über Dritte. Die Bestätigung weist klar darauf hin, dass die E-Mail noch abgesendet werden muss.

Datenminimierung: Pflicht sind nur E-Mail, Anliegen-Text und Einwilligung. Name optional (Pseudonym), Telefon optional. Hinweis «Namen von Dritten oder Gesundheitsdetails sind hier nicht nötig». Spam-Schutz per Honeypot.

## Tracking

Es bestand kein Tracking und es wurde keines hinzugefügt. Falls gewünscht: datenschutzfreundliche, cookielose Messung (z. B. Vercel Web Analytics oder Plausible) für Ereignisse wie «Wegweiser-Auswahl» und «Formular gesendet», ohne Inhalte der Anfragen.

## Befehle

```bash
npm install
npm run dev            # lokal
npm run lint           # TypeScript
npm run check:links    # interne Links + verwaiste Seiten
npm run build          # inkl. sitemap/robots
```
