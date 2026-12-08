# 04 – Informationsarchitektur

## Von organisationszentriert zu nutzerzentriert

**Vorher:** Die Struktur folgte den Abteilungen der Organisation (Hilfe für Betroffene · Themen · Wissen · Unterstützen · Über Pro Laboris). Alle Seiten waren gleichrangig im Menü.

**Nachher:** Die Struktur folgt den Fragen, die sich Menschen nacheinander stellen:

1. *Bin ich hier richtig, und was kann ich tun?* → **Hilfe finden**
2. *Was passiert mir gerade?* → **Ihre Situation**
3. *Ich will es genauer verstehen.* → **Wissen**
4. *Kann ich dieser Organisation vertrauen?* → **Über uns**
5. *Ich möchte helfen.* → **Unterstützen**
6. *Ich will mit jemandem sprechen.* → **Beratung anfragen** (primäre Handlung)

Die URL-Struktur bleibt unverändert (SEO-Schutz). Geändert wurden Sichtbarkeit, Gewichtung und Verknüpfung.

## Die vier Ebenen

```
L1 ORIENTIERUNG   Startseite (Wegweiser) · /hilfe/ · /themen/ · /wissen/ · /ueber-uns/ · /unterstuetzen/
        │
L2 THEMENWELTEN   7 Situationsseiten (/themen/…) · Erste Orientierung · Bin ich hier richtig?
                  · So funktioniert die Unterstützung · 6 Wissenskategorien
        │
L3 VERTIEFUNG     Wissensbeiträge (5 + 3 Impulse) · Dokumentation & Gespräche · Kosten
                  · Vertraulichkeit · Grenzen & Notfälle · Organisationsseiten · Rechtliches
        │
L4 HANDLUNG       Beratung anfragen (/kontakt/) · Soforthilfe · Spenden · Kontakt Stiftungen/Medien
```

Jede Seite endet mit **«Wie geht es für Sie weiter?»**: drei kontextbezogene Schritte, die eine Ebene tiefer oder direkt zur Handlung führen (`getNextSteps()` in `src/data/journeys.ts`).

## Themenwelten

| Themenwelt | Hub | Inhalte | Leitfrage |
|---|---|---|---|
| Hilfe finden | `/hilfe/` (neu als Hub) | 8 Hilfeseiten in 3 Gruppen + Wegweiser | Was kann ich tun, was kostet es, was passiert? |
| Ihre Situation | `/themen/` | 7 Situationsseiten | Woran erkenne ich meine Lage? |
| Wissen | `/wissen/` | 5 Fachbeiträge, 6 Kategorien, 3 Impulse | Ich will es genau verstehen |
| Über uns | `/ueber-uns/` | 7 Organisationsseiten | Wer steht dahinter? |
| Unterstützen | `/unterstuetzen/` | 8 Seiten (+ Grossspender-Modul, noindex) | Wie kann ich helfen? |
| Kontakt | `/kontakt/` | Formular, Kontaktdaten, andere Anliegen | Wie erreiche ich jemanden? |
| Rechtliches | `/rechtliches/` (neu, übernommen) | Nutzungsbedingungen, Datenschutzerklärung, Impressum | – |

## Sitemap (neu)

```
/                                   Startseite – Wegweiser
├── /hilfe/                         Hub «Hilfe finden»
│   ├── erste-orientierung/         L2
│   ├── bin-ich-hier-richtig/       L2
│   ├── soforthilfe/                L4
│   ├── so-funktioniert-die-unterstuetzung/  L2
│   ├── dokumentation-und-gespraeche/        L3
│   ├── vertraulichkeit-und-datenschutz/     L3
│   ├── kosten/                     L3
│   └── grenzen-und-notfaelle/      L3 (Sicherheit)
├── /themen/                        Hub «Ihre Situation»
│   └── mobbing/ · konflikte-am-arbeitsplatz/ · psychische-belastung-und-stress/ · machtmissbrauch/
│       · diskriminierung/ · sexuelle-belaestigung/ · arbeitsplatzbezogene-arbeitsunfaehigkeit/
├── /wissen/                        Hub «Wissen»
│   ├── 6 Kategorien (mobbing-und-konflikte/ …)
│   ├── 5 Fachbeiträge (konflikt-oder-mobbing-der-unterschied/ …)
│   └── impulse/ (3 übernommene Beiträge, neu)
├── /ueber-uns/                     7 Seiten
├── /unterstuetzen/                 8 Seiten + grossspender/ (noindex)
├── /kontakt/
└── /rechtliches/                   neu (von prolaboris.ch übernommen)
```

## Prinzipien

- **Vollständigkeit ≠ Sichtbarkeit:** 52 Seiten, davon 5 Hubs + 1 Handlung in der Hauptnavigation. Der Rest ist über Themenwelten, Wegweiser, «Passend dazu», nächste Schritte, Textverweise, Suche und Footer erreichbar.
- **Keine verwaisten Seiten:** automatisch geprüft (`npm run check:links`): 0 defekte Links, 0 Seiten ohne eingehenden Link.
- **Ein Ort pro Inhalt:** `/hilfe/` ist kein Duplikat von «Erste Orientierung» mehr, sondern ein eigener Hub.
- **Situation vor Fachbegriff:** Einstiege beschreiben Erleben («Ich werde immer wieder schikaniert …»). Der Fachbegriff («Mobbing») folgt auf der Themenseite.
