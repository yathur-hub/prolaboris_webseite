# 01 – Website-Audit (Ausgangslage)

**Stand:** 08.12.2026 · **Geprüft:** Branch `main` des Repos `yathur-hub/prolaboris_webseite` (Vercel-Projekt `prolaboris-webseite`, Production-URL `prolaboris-webseite.vercel.app`), bisherige Website www.prolaboris.ch (Wix), Projektordner `Documents/Pro Laboris/Webseite`, Brand Manual v1.0, Business Plan 2025+.

Screenshots des Ausgangszustands: `screenshots/vorher/` (Desktop 1440 px, Mobile 390 px).

---

## 1. Technische Bestandsaufnahme

| Bereich | Befund |
|---|---|
| Framework | Vite 6 + React 19 + TypeScript 5.8, Single-Page-App (in Google AI Studio erzeugt) |
| Styling | Tailwind CSS v4, Theme-Tokens vorhanden, in den Komponenten aber fast durchgehend **fest codierte Hex-Werte** (`bg-[#155E87]`, `text-[#374151]`, …) und Nicht-Markenfarben (`#374151`, `#6B7280`, `#E5E7EB`, `#FAFCFE`) |
| Routing | Eigener Mini-Router über `history.pushState`; Links teils als `<button>` mit `onClick` (nicht crawlbar, kein Mittelklick) |
| Inhalte | 44 Seiten als TypeScript-Daten (`src/data/pages/*.ts`), redaktionell aus `Webseitenstruktur und texte neu/` übernommen |
| Formulare | Kontaktformular **übermittelt nichts**: Nach dem Absenden erscheint «Ihre Angaben wurden lokal geprüft» plus ein technischer Hinweis an Entwickler. Anfragen von Betroffenen gingen damit verloren. |
| Integrationen / Tracking | Keine (kein Analytics, kein Tag Manager, kein Mailversand). `@google/genai`, `express`, `dotenv` sind deklariert, aber ungenutzt. |
| Deployment | Vercel, Auto-Deploy von `main`. Kein `noindex`, keine `robots.txt`, keine Sitemap → **die Staging-Umgebung war indexierbar**. |
| Tests | Keine automatisierten Tests, nur `tsc --noEmit` |
| Bilder | `public/illustrations/*.png`, `public/hero.png` und `public/logo.avif` **defekt** (keine gültigen Bilddateien). Die Seiten luden stattdessen 3–3,6 MB grosse PNGs von `raw.githubusercontent.com`. |
| Schrift | Google Fonts extern geladen (IP-Übermittlung an Google, Datenschutzthema bei einem sensiblen Angebot) |

## 2. Inhaltliche und fachliche Befunde (kritisch)

1. **Platzhalter-IBAN im Footer und auf der Spendenseite:** «CH89 0077 7000 1234 5678 9, Graubündner Kantonalbank». Belegt ist laut prolaboris.ch und den eigenen Inhaltsdaten: **CH72 8080 8009 3249 7750 5, Raiffeisenbank**. Spenden wären an eine falsche oder nicht existierende IBAN gegangen.
2. **Interne Redaktionsnotizen öffentlich sichtbar:** Die Linkkarten der Startseite zeigten Beschreibungen wie «Verbindet die Startseite mit dem Wissen-Bereich» oder «Fundraising-Einstieg für Förderinnen und Förderer».
3. **Unbelegte oder abweichende Aussagen:** «Antwort i.d.R. innerhalb 24 Std.» (belegt ist: «bemühen uns innerhalb eines Werktages, nicht garantiert»). «100 % Ihrer Spende fliesst zweckgerichtet …». «Härtefall-Fonds» (das Inhaltsteam vermeidet «Fonds» bewusst, siehe `92_offene_punkte…`, Punkt 3.4).
4. **`/unterstuetzen/grossspender/`** enthält eigene Vermerke «AUDIT / PRÜFUNGSBEDARF» zu Zahlen wie «16'000 Betroffene», «92 % der Mittel» und «CHF-Schwellenwerte sind Beispiel-Annahmen».
5. **Doppelter Inhalt:** `/hilfe/` und `/hilfe/erste-orientierung/` waren identisch (gleicher H1, gleiche Abschnitte).
6. **Inhaltsverlust gegenüber prolaboris.ch:** Rechtliches (Nutzungsbedingungen, Datenschutzerklärung, Impressum) und vier Blogbeiträge («Impulse») fehlten. Die neue Seite `/ueber-uns/datenschutz/` verweist selbst auf eine «ausführliche Datenschutzrichtlinie», die es nicht gab.
7. Wiederkehrender Tippfehler «einzuoardnen» (10×).

## 3. Design-Audit – was altmodisch wirkt und weshalb

| Element | Problem |
|---|---|
| **Karten überall** | IconGrid, StatCard, TrustBar, Linkkarten, Mega-Menü-Spalten: fast jeder Inhalt steckt in Box + Rahmen + Schatten + Icon. Das erzeugt die typische Template- und KI-Optik und ebnet die Hierarchie ein. |
| **Bedeutungslose Icons** | Häkchen-Icons vor jedem Listenpunkt, Sparkles-Icon «Zentrale Erkenntnis», Icons in jeder Kategorie |
| **Versalien-Badges** | «ORGANISATION & ZWECK», «GESCHÜTZTES ANGEBOT»: widerspricht dem Brand Manual («keine Versalien») |
| **Coral als Primärbutton** | Weisser Text auf #EE786C = **2,79:1** (WCAG AA verlangt 4,5:1). Das Brand Manual sieht Coral für Spenden und Mitmachen vor, nicht für die Hauptaktion. |
| **Mikroanimationen** | `hover:scale`, `active:scale`, `whileInView`-Einblendungen. Im ganzseitigen Screenshot blieben ganze Sektionen leer (Inhalte erst beim Scrollen sichtbar). |
| **Typografie** | `font-black` (900) für Headlines, Fliesstext teils 12–14 px (`text-xs`), uneinheitliche Grautöne |
| **Dekorative Verläufe und Blur-Kreise** | im Seitenkopf jeder Seite |
| **Gleiche Illustration auf 8 Seiten** | `10_themen_illustration_abstrakt` auf allen Themenseiten |

## 4. Informationsarchitektur und Navigation

- **Mega-Menü als Vollbild-Overlay** mit 5 Spalten × bis zu 9 Links = **42 gleichwertige Links**, plus 3 Aktionskarten. Der Hamburger-Button war der *einzige* Navigationszugang, auch auf dem Desktop.
- Der Header zeigt keine Bereiche und keinen Hauptbutton. Der Weg zur Beratung war erst im Menü sichtbar.
- Menübegriffe aus Organisationssicht: «Hilfe für Betroffene», «Hauptseite Themen», «Mega Menü & Seitenverzeichnis», «Suche öffnen (44 Seiten)».
- Abgeschnittene Labels im Menü («Soforthilfe – nächste Schr…», «Grossspender & Stiftung…»).
- Mobile war eine gestauchte Kopie desselben Mega-Menüs.

## 5. User Journeys und kognitive Belastung

| Problem | Wo |
|---|---|
| **Zu viele gleichzeitige Entscheidungen** | Mega-Menü (42 Links), Startseite «Wichtige Unterseiten & Themen» (7 gleichwertige Karten), Übersichten mit nummerierten Kartenrastern |
| **Keine Einordnungshilfe** | Wer seine Situation nicht benennen kann, findet keinen Einstieg ausser «Erste Orientierung» |
| **Organisationssicht statt Nutzersicht** | Startseite erklärt früh «Anlaufstelle & Vermittlungsnetzwerk», «Organisation & Zweck» |
| **Orientierung geht verloren** | Lange Themenseiten (600–1000 Wörter) ohne Kurzfassung und ohne Inhaltsverzeichnis. Seitenabschluss als generisches Kartenraster «Weiterführende Themen» ohne Priorität. |
| **Handlungsoptionen** | Jede Seite hatte denselben Button «Jetzt Vertraulich Kontakt Aufnehmen» (Grossschreibung, unabhängig vom Kontext). Keine Zwischenschritte wie «Ablauf verstehen» oder «Vertiefen». |
| **Unzureichende Verknüpfung** | Texte verweisen auf «Seite "Kosten"», «Seite "Bin ich hier richtig?"», ohne Link |
| **Vertrauen** | «Was Pro Laboris nicht ist» (keine Therapie, keine Rechtsvertretung, kein Notfall) stand nur auf einer Unterseite |

## 6. Accessibility (Messung)

Automatisierter Test mit axe-core (WCAG 2.0/2.1/2.2 A+AA + Best Practices), alle Seiten, Desktop und Mobile:

| Regel | Vorher |
|---|---|
| color-contrast (serious) | 127 Elemente auf 48 Seiten |
| heading-order (moderate) | 58 Elemente |
| label (critical) | 2 Elemente |

Weitere manuelle Befunde: Links als `<button>`, kein Skip-Link, kein Fokusmanagement bei Seitenwechsel, Formularfehler nur farblich in Coral (2,79:1), Formular-Labels in Versalien und 12 px.

## 7. Performance (Lighthouse 12, Mobile-Emulation, lokal)

| Seite | Performance | Accessibility | LCP |
|---|---|---|---|
| Startseite | 69 | 94 | **15,9 s** |
| Themenseite Mobbing | 84 | 93 | 3,8 s |
| Kontakt | 85 | 94 | 3,8 s |

Hauptursache: 3,6-MB-PNG als Hero-Bild von GitHub Raw, externe Google Fonts.

## 8. Fazit

Die inhaltliche Substanz ist hoch (fachlich fundiert, mit Quellen, sorgfältig gegen Überversprechen geprüft). Das Problem ist der **Zugang**: Die Website ist als Inhaltsverzeichnis gebaut, nicht als Wegweiser. Visuell wirkt sie durch Kartenraster, Icons, Versalien und Mikroanimationen wie ein generisches Template. Dazu kamen drei kritische Fehler, die vor jeder Veröffentlichung behoben werden mussten: Platzhalter-IBAN, Formular ohne Versand und indexierbares Staging.
