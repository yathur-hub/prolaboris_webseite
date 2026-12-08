# 07 – Content Mapping

Jede bestehende Seite ist einer Rolle in der neuen Informationsarchitektur zugeordnet. **Keine Seite wurde entfernt.** 44 bestehende Seiten + 4 von prolaboris.ch übernommene Seiten (Rechtliches, 3 Impulse) = 48 Inhaltsseiten. Insgesamt 52 Seiten, davon 51 in der Sitemap (`/unterstuetzen/grossspender/` ist noindex).

Die Tabelle wird automatisch aus den Seitendaten erzeugt:
`npx tsx docs/website-redesign/tools/content-map.ts`

**Legende «Erreichbar über»:** Hauptnav = Hauptnavigation · Nav-Panel = Panel unter «Hilfe finden» oder «Ihre Situation» · Wegweiser = Situationsauswahl Startseite und /hilfe/ · Footer · kontextuell = nur über Inhaltslinks, nächste Schritte, Hubs, Suche.
«Eingehende Inhaltslinks» zählt nur redaktionelle `internalLinks` anderer Seiten (ohne Navigation, Hubs, nächste Schritte).

| URL | Typ | Themenwelt | Ebene | Rolle in der Journey | Erreichbar über | Eingehende Inhaltslinks | Wörter | Status |
|---|---|---|---|---|---|---|---|---|
| `/` | Landingpage | Start | L1 Orientierung | Landingpage | kontextuell | 0 | 453 | erhalten |
| `/hilfe/` | Orientierungsseite | Hilfe finden | L1 Orientierung | Orientierungsseite | Hauptnav | 0 | 448 | erhalten |
| `/hilfe/erste-orientierung/` | Orientierungsseite | Hilfe finden | L2 Themenwelt | Situationsseite «Ich bin unsicher» | Nav-Panel, Wegweiser, Footer | 3 | 461 | erhalten |
| `/hilfe/bin-ich-hier-richtig/` | Selbsttest-Text/FAQ | Hilfe finden | L2 Themenwelt | Vertiefung für: Ich bin unsicher | Nav-Panel, Footer | 19 | 413 | erhalten |
| `/hilfe/soforthilfe/` | Handlungsseite | Hilfe finden | L4 Handlung | Handlungsseite | Footer | 16 | 405 | erhalten |
| `/hilfe/so-funktioniert-die-unterstuetzung/` | Prozessseite | Hilfe finden | L2 Themenwelt | Prozessseite | Nav-Panel, Footer | 11 | 364 | erhalten |
| `/hilfe/dokumentation-und-gespraeche/` | Ratgeberseite | Hilfe finden | L3 Vertiefung | Ratgeberseite | Footer | 7 | 384 | erhalten |
| `/hilfe/vertraulichkeit-und-datenschutz/` | Vertrauensseite | Hilfe finden | L3 Vertiefung | Vertrauensseite | Footer | 10 | 293 | erhalten |
| `/hilfe/kosten/` | Vertrauensseite | Hilfe finden | L3 Vertiefung | Vertrauensseite | Nav-Panel, Footer | 4 | 265 | erhalten |
| `/hilfe/grenzen-und-notfaelle/` | Sicherheitsseite | Hilfe finden | L3 Vertiefung | Sicherheitsseite | Footer | 10 | 379 | erhalten |
| `/themen/` | Übersichtsseite | Ihre Situation | L1 Orientierung | Übersichtsseite | Hauptnav | 0 | 130 | erhalten |
| `/themen/mobbing/` | Themenseite | Ihre Situation | L2 Themenwelt | Situationsseite «Mobbing» | Nav-Panel, Wegweiser, Footer | 11 | 966 | erhalten |
| `/themen/konflikte-am-arbeitsplatz/` | Themenseite | Ihre Situation | L2 Themenwelt | Situationsseite «Konflikt im Team oder mit Vorgesetzten» | Nav-Panel, Wegweiser, Footer | 10 | 735 | erhalten |
| `/themen/diskriminierung/` | Themenseite | Ihre Situation | L2 Themenwelt | Situationsseite «Diskriminierung» | Nav-Panel, Wegweiser, Footer | 6 | 613 | erhalten |
| `/themen/sexuelle-belaestigung/` | Themenseite | Ihre Situation | L2 Themenwelt | Situationsseite «Sexuelle Belästigung» | Nav-Panel, Wegweiser, Footer | 7 | 787 | erhalten |
| `/themen/machtmissbrauch/` | Themenseite | Ihre Situation | L2 Themenwelt | Situationsseite «Machtmissbrauch» | Nav-Panel, Wegweiser, Footer | 7 | 615 | erhalten |
| `/themen/psychische-belastung-und-stress/` | Themenseite | Ihre Situation | L2 Themenwelt | Situationsseite «Psychische Belastung & Erschöpfung» | Nav-Panel, Wegweiser, Footer | 9 | 709 | erhalten |
| `/themen/arbeitsplatzbezogene-arbeitsunfaehigkeit/` | Themenseite | Ihre Situation | L2 Themenwelt | Situationsseite «Krankgeschrieben wegen der Arbeitssituation» | Nav-Panel, Wegweiser, Footer | 4 | 610 | erhalten |
| `/wissen/` | Übersichtsseite | Wissen | L1 Orientierung | Übersichtsseite | Hauptnav, Footer | 8 | 109 | erhalten |
| `/wissen/mobbing-und-konflikte/` | Kategorieseite | Wissen | L2 Themenwelt | Vertiefung für: Mobbing, Machtmissbrauch | Footer | 5 | 550 | erhalten |
| `/wissen/diskriminierung-und-belaestigung/` | Kategorieseite | Wissen | L2 Themenwelt | Vertiefung für: Diskriminierung, Sexuelle Belästigung | Footer | 4 | 439 | erhalten |
| `/wissen/psychische-gesundheit/` | Kategorieseite | Wissen | L2 Themenwelt | Vertiefung für: Psychische Belastung & Erschöpfung | Footer | 4 | 540 | erhalten |
| `/wissen/arbeitsrecht-und-orientierung/` | Kategorieseite | Wissen | L2 Themenwelt | Vertiefung für: Diskriminierung, Krankgeschrieben wegen der Arbeitssituation | Footer | 4 | 441 | erhalten |
| `/wissen/praevention-und-fuehrung/` | Kategorieseite | Wissen | L2 Themenwelt | Kategorieseite | Footer | 2 | 413 | erhalten |
| `/wissen/studien-und-wirkung/` | Kategorieseite | Wissen | L2 Themenwelt | Kategorieseite | Footer | 4 | 506 | erhalten |
| `/wissen/konflikt-oder-mobbing-der-unterschied/` | Blogartikel | Wissen | L3 Vertiefung | Vertiefung für: Mobbing, Konflikt im Team oder mit Vorgesetzten | kontextuell | 3 | 963 | erhalten |
| `/wissen/sexuelle-belaestigung-erkennen/` | Blogartikel | Wissen | L3 Vertiefung | Vertiefung für: Sexuelle Belästigung | kontextuell | 2 | 860 | erhalten |
| `/wissen/emotionale-erschoepfung-erste-schritte/` | Blogartikel | Wissen | L3 Vertiefung | Vertiefung für: Psychische Belastung & Erschöpfung | kontextuell | 3 | 999 | erhalten |
| `/wissen/arbeitsplatzbezogene-arbeitsunfaehigkeit-erklaert/` | Blogartikel | Wissen | L3 Vertiefung | Vertiefung für: Krankgeschrieben wegen der Arbeitssituation | kontextuell | 1 | 713 | erhalten |
| `/wissen/gespraech-mit-vorgesetzten-vorbereiten/` | Blogartikel | Wissen | L3 Vertiefung | Vertiefung für: Konflikt im Team oder mit Vorgesetzten, Machtmissbrauch | kontextuell | 3 | 817 | erhalten |
| `/unterstuetzen/` | Landingpage | Unterstützen | L1 Orientierung | Landingpage | Hauptnav, Footer | 10 | 353 | erhalten |
| `/unterstuetzen/versorgungsluecke/` | Argumentationsseite | Unterstützen | L3 Vertiefung | Argumentationsseite | kontextuell | 8 | 554 | erhalten |
| `/unterstuetzen/direkte-fallhilfe/` | Fundraisingseite | Unterstützen | L3 Vertiefung | Fundraisingseite | kontextuell | 4 | 343 | erhalten |
| `/unterstuetzen/haertefaelle/` | Fundraisingseite | Unterstützen | L3 Vertiefung | Fundraisingseite | kontextuell | 4 | 324 | erhalten |
| `/unterstuetzen/fachnetzwerk-und-praevention/` | Fundraisingseite | Unterstützen | L3 Vertiefung | Fundraisingseite | kontextuell | 2 | 310 | erhalten |
| `/unterstuetzen/spenden/` | Transaktionsseite | Unterstützen | L4 Handlung | Transaktionsseite | Footer | 5 | 350 | erhalten |
| `/unterstuetzen/unternehmen-und-stiftungen/` | Partnerseite | Unterstützen | L3 Vertiefung | Partnerseite | kontextuell | 3 | 331 | erhalten |
| `/unterstuetzen/transparenz-und-faq/` | Vertrauensseite | Unterstützen | L3 Vertiefung | Vertrauensseite | kontextuell | 5 | 385 | erhalten |
| `/unterstuetzen/grossspender/` | Partnerseite | Unterstützen | L3 Vertiefung | Partnerseite | **noindex** | 0 | 85 | erhalten |
| `/ueber-uns/` | Übersichtsseite | Über uns | L1 Orientierung | Übersichtsseite | Hauptnav, Footer | 0 | 155 | erhalten |
| `/ueber-uns/mission-und-vision/` | Organisationsseite | Über uns | L3 Vertiefung | Organisationsseite | Footer | 4 | 489 | erhalten |
| `/ueber-uns/arbeitsweise-und-grundsaetze/` | Organisationsseite | Über uns | L3 Vertiefung | Organisationsseite | kontextuell | 5 | 324 | erhalten |
| `/ueber-uns/team-und-fachnetzwerk/` | Organisationsseite | Über uns | L3 Vertiefung | Organisationsseite | Footer | 9 | 375 | erhalten |
| `/ueber-uns/qualitaetssicherung-und-governance/` | Vertrauensseite | Über uns | L3 Vertiefung | Vertrauensseite | Footer | 8 | 311 | erhalten |
| `/ueber-uns/datenschutz/` | Rechtsseite | Über uns | L3 Vertiefung | Rechtsseite | kontextuell | 4 | 283 | erhalten |
| `/ueber-uns/wirkung-und-roadmap/` | Vertrauensseite | Über uns | L3 Vertiefung | Vertrauensseite | Footer | 9 | 373 | erhalten |
| `/ueber-uns/medien/` | Presseseite | Über uns | L3 Vertiefung | Presseseite | Footer | 2 | 245 | erhalten |
| `/kontakt/` | Kontaktseite | Kontakt | L4 Handlung | Kontaktseite | kontextuell | 32 | 248 | erhalten |
| `/rechtliches/` | Rechtsseite | Rechtliches | L3 Vertiefung | Rechtsseite | kontextuell | 2 | 3509 | übernommen von prolaboris.ch |
| `/wissen/impulse/zuhoeren-helfen-und-einen-unterschied-machen/` | Blogartikel | Wissen | L3 Vertiefung | Blogartikel | kontextuell | 2 | 303 | übernommen von prolaboris.ch |
| `/wissen/impulse/die-perfekte-work-life-balance/` | Blogartikel | Wissen | L3 Vertiefung | Blogartikel | kontextuell | 2 | 1221 | übernommen von prolaboris.ch |
| `/wissen/impulse/psychische-gesundheit-als-wettbewerbsvorteil/` | Blogartikel | Wissen | L3 Vertiefung | Blogartikel | kontextuell | 2 | 411 | übernommen von prolaboris.ch |

## Inhaltliche Änderungen an bestehenden Seiten

| Seite | Änderung | Grund |
|---|---|---|
| `/hilfe/` | Neuer H1, Lead, Meta. Die Seite ist jetzt der Hub «Hilfe finden» (3 Gruppen + Wegweiser). Die bisherigen Abschnitte bleiben unverändert unter `/hilfe/erste-orientierung/`. | Duplicate Content beseitigt |
| `/themen/` | Hub «Ihre Situation» mit Ich-Aussagen als Beschreibung; die Liste «Unsere 7 Schwerpunktthemen» wird als geführte Liste dargestellt | Orientierung |
| 7 Themenseiten | Neuer Block «Kurz gesagt» (Entlastung + typische Anzeichen) aus `journeys.ts`. Vollständiger Text unverändert. | Progressive Disclosure |
| Alle Seiten | Brotkrume «Themen» → «Ihre Situation»; Tippfehler «einzuoardnen» korrigiert (10×) | Konsistenz |
| `/unterstuetzen/spenden/` | Spendenkonto-Box mit belegter IBAN, ohne «100 %»-Aussage und ohne «Härtefall-Fonds» | Fachliche Korrektheit |
| `/kontakt/` | Neuer Seitenkopf «Schildern Sie uns kurz, was Sie beschäftigt»; Abschnitte «Für Fachpersonen/Medien/Fördernde» als «Andere Anliegen» | Conversion ohne Druck |
| 8 Seiten | Zusätzliche `internalLinks` zu Rechtliches und Impulse-Beiträgen | Keine schwach verlinkten Seiten |

## Von prolaboris.ch übernommene Inhalte (Textsubstanz erhalten)

| Alte URL | Neue Seite | Umgang |
|---|---|---|
| `/kopie-von-mitwirkung-1` (Rechtliches) | `/rechtliches/` | Text unverändert übernommen (Nutzungsbedingungen, Datenschutzerklärung, Impressum). **Juristische Prüfung vor Go-live nötig.** |
| `/post/zuhören-helfen-und-einen-unterschied-machen` | `/wissen/impulse/zuhoeren-helfen-und-einen-unterschied-machen/` | Erfahrungsbericht, unverändert |
| `/post/die-perfekte-work-life-balance` | `/wissen/impulse/die-perfekte-work-life-balance/` | Gastbeitrag, unverändert (Tippfehler «Work-Live» im Titel korrigiert) |
| `/post/psychische-gesundheit-als-wettbewerbsvorteil-…` | `/wissen/impulse/psychische-gesundheit-als-wettbewerbsvorteil/` | unverändert |
| `/post/go-live-von-pro-laboris` | → Weiterleitung auf `/ueber-uns/mission-und-vision/` | **Nicht übernommen:** Der Beitrag enthält Angaben, die das Inhaltsteam als widersprüchlich markiert hat (Teamgrösse 11 vs. 10, «drei Freunde», Beta-Phase Ostschweiz; siehe `92_offene_punkte…` 1.1, 1.2, 3.1). Text bleibt im Archiv `Webseite/prolaboris-markdown/post/`. |
| `/mitwirkung`, `/kopie-von-mitwirkung` (Mittelverwendung), `/über-pro-laboris`, `/impulse`, Tag-Seiten, `/cookie-richtlinie` | Weiterleitungen (siehe 08) | Inhalte sind in den neuen Seiten bereits redaktionell überarbeitet enthalten (`90_content_inventar…`) |
