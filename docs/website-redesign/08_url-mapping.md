# 08 – URL-Mapping und Weiterleitungen

## 1. Neue Website (Vercel) – URLs unverändert

Alle 44 bestehenden URLs der neuen Website bleiben **unverändert**. Es gibt keine Umbenennungen, Zusammenführungen oder Verschiebungen. Neu hinzugekommen sind:

| Neue URL | Inhalt |
|---|---|
| `/rechtliches/` | Nutzungsbedingungen, Datenschutzerklärung, Impressum (von prolaboris.ch) |
| `/wissen/impulse/zuhoeren-helfen-und-einen-unterschied-machen/` | Impuls-Beitrag (von prolaboris.ch) |
| `/wissen/impulse/die-perfekte-work-life-balance/` | Impuls-Beitrag (von prolaboris.ch) |
| `/wissen/impulse/psychische-gesundheit-als-wettbewerbsvorteil/` | Impuls-Beitrag (von prolaboris.ch) |

Alle URLs enden mit Schrägstrich (`trailingSlash: true` in `vercel.json`, gleichzeitig der Canonical).

## 2. Weiterleitungen von der produktiven Website (Wix, www.prolaboris.ch)

Quelle der alten URLs: `pages-sitemap.xml` und `blog-posts-sitemap.xml` von prolaboris.ch (abgerufen 08.12.2026) sowie der Crawl vom 04.08.2026. Umgesetzt als permanente Weiterleitungen (308) in `vercel.json`. Sie greifen, sobald die Domain auf Vercel zeigt.

| Alte URL (prolaboris.ch) | Neue URL | Typ |
|---|---|---|
| `/` | `/` | unverändert |
| `/über-pro-laboris` (auch `%C3%BCber-…`, `ueber-…`) | `/ueber-uns/` | 308 |
| `/mitwirkung` | `/unterstuetzen/` | 308 |
| `/kopie-von-mitwirkung` (Mittelverwendung) | `/unterstuetzen/transparenz-und-faq/` | 308 |
| `/kopie-von-mitwirkung-1` (Rechtliches) | `/rechtliches/` | 308 |
| `/cookie-richtlinie` | `/rechtliches/` | 308 |
| `/impulse` | `/wissen/` | 308 |
| `/impulse/tags/:tag` (5 Tag-Seiten) | `/wissen/` | 308 |
| `/post/go-live-von-pro-laboris` | `/ueber-uns/mission-und-vision/` | 308 |
| `/post/die-perfekte-work-life-balance` | `/wissen/impulse/die-perfekte-work-life-balance/` | 308 |
| `/post/zuhören-helfen-und-einen-unterschied-machen` (+ kodiert) | `/wissen/impulse/zuhoeren-helfen-und-einen-unterschied-machen/` | 308 |
| `/post/psychische-gesundheit-als-wettbewerbsvorteil-warum-unternehmen-jetzt-handeln-müssen` (+ kodiert) | `/wissen/impulse/psychische-gesundheit-als-wettbewerbsvorteil/` | 308 |
| `/post/:slug` (Auffangregel) | `/wissen/` | 308 |
| `/blog`, `/datenschutz`, `/impressum` (häufige Direkteingaben) | `/wissen/`, `/ueber-uns/datenschutz/`, `/rechtliches/` | 308 |

**Live geprüft am 08.12.2026 auf dem Preview:** Alle Muster leiten korrekt weiter (2 Sprünge: Vercel ergänzt zuerst den Schrägstrich, deshalb enden die Quellmuster in `vercel.json` auf `/`). **Zu prüfen beim Go-live:** Die Weiterleitungen mit Umlauten nach dem Domainwechsel einmal live testen (`curl -I https://www.prolaboris.ch/über-pro-laboris`).

## 3. Interne Links

- Alle internen Links sind echte `<a href>`-Elemente (vorher teilweise `<button onClick>`).
- Automatische Prüfung: `npm run check:links` → **0 defekte Links, 0 verwaiste Seiten** (Stand 08.12.2026).

## 4. Canonical, Sitemap, Indexierung

| Mechanismus | Umsetzung |
|---|---|
| Canonical | Pro Seite `https://www.prolaboris.ch{slug}` (`src/lib/seo.ts`) |
| Meta Robots | `index, follow` **nur** auf `www.prolaboris.ch` / `prolaboris.ch`, sonst `noindex, nofollow`. Der Standard in `index.html` ist `noindex`. |
| X-Robots-Tag | `noindex, nofollow` für alle `*.vercel.app`-Hosts (`vercel.json`) |
| robots.txt | Produktion: `Allow: /` + Sitemap. Vercel-Hosts: Rewrite auf `robots-staging.txt` (`Disallow: /`) |
| sitemap.xml | Bei jedem Build aus den Seitendaten erzeugt (`scripts/generate-seo.ts`), 51 URLs (ohne noindex-Seiten) |
| Strukturierte Daten | `NGO` (index.html), pro Seite `BreadcrumbList` und `FAQPage` |
| Meta Description / OG | pro Seite aus `metaDescription` |

## 5. Einschränkung: Single-Page-App

Die Website wird clientseitig gerendert. Google rendert JavaScript, doch Titel, Description und Canonical stehen erst nach dem Rendern im DOM. Für den produktiven Launch wird **Prerendering** empfohlen (z. B. `vite-plugin-prerender` oder Umstieg auf Vite-SSG), damit jede URL fertiges HTML ausliefert. Das betrifft nur den Build, nicht die Komponenten. Aufwand ca. 0,5–1 Tag.
