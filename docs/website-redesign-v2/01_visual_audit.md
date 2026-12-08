# 01 – Visual Audit (V1 aus gestalterischer Sicht)

**Geprüft:** Branch `redesign/guided-experience` (V1), lokaler Build, Desktop 1440 × 900 und Mobile 390 × 844. Vorher-Screenshots: `screenshots/original/` (main) und `screenshots/v1/`.

## Befund in einem Satz

V1 hat die Website **funktional** neu gebaut, ist aber **visuell eine aufgeräumte Version des Originals** geblieben: gleiche Schrift, gleiche hellblaue Flächen, gleiche Hero-Komposition (Text links, Illustration rechts), gleiche Abfolge «Sektion – Sektion – Sektion». Im direkten Vergleich (`vergleich/desktop_startseite-fold.webp`) unterscheiden sich Original und V1 vor allem durch weniger Schatten, nicht durch eine neue Identität.

## Muster, die V1 zu nah am Original halten

| Muster | Wo | Warum es generisch wirkt |
|---|---|---|
| **Hero «Text links, Illustration rechts, zwei Buttons»** | Startseite, alle Seitenköpfe | Das häufigste Landingpage-Muster überhaupt; identisch zum Original |
| **Hellblau als Dauerhintergrund** (#EAF7FF) | Seitenköpfe, Boxen, Wegweiser | Eine einzige, blasse Flächenfarbe → keine Spannung, keine Orientierung durch Farbe |
| **Markenfarben nur als Akzente** | Buttons, Linkfarbe, kleine Striche | Die kräftigen Farben (Deep Blue, Sky, Gelb, Coral) kommen fast nicht vor → Marke unsichtbar |
| **Einheitliche Sans-Typografie** | überall Plus Jakarta Sans 700 | Keine typografische Persönlichkeit; Headlines unterscheiden sich nur durch Grösse |
| **Gleichförmiger Seitenkopf** | Alle Unterseiten (`PageHeader`) | Jede Seite sieht gleich aus, egal ob Hilfe, Wissen, Organisation oder Spenden |
| **Abgerundete Boxen** (12–20 px Radius) | Wegweiser-Optionen, Hinweise, Nächste Schritte, Spendenkonto | Tailwind- und Shadcn-Ästhetik, weich und austauschbar |
| **Wegweiser als Button-Stapel** | Startseite | 8 umrandete, abgerundete Buttons wirken wie ein Formular, nicht wie das Herzstück der Marke |
| **Drei gleich grosse Karten** | «Nächste Schritte» auf jeder Seite | Klassisches 3-Spalten-Feature-Raster |
| **Vier gleiche Spalten** | «Worauf Sie sich verlassen können» | Vier-Spalten-Raster ohne Hierarchie |
| **Lineare Sektionsfolge** | Startseite | Jede Sektion hat Überschrift + Einleitung + Inhalt in derselben Breite; kein Wechsel von ruhig und prägnant |
| **Zahlen als Fliesstext-Ergänzung** | «Sie sind nicht allein» | Die stärksten belegten Fakten verschwinden in einem hellgrünen Streifen |
| **Illustrationen frei auf Weiss** | Hero, Wegweiser | Weisse Bildhintergründe erzeugen «Stock-Rahmen», keine Verbindung zur Fläche |
| **Teamfotos uneinheitlich** | Team-Seite | Fotos und gezeichnete Avatare nebeneinander, unterschiedliche Lichtstimmungen |
| **Footer als Linkliste auf Deep Blue** | alle Seiten | Funktional, aber ohne Markenmoment |

## Was funktioniert und erhalten bleibt

- Informationsarchitektur, 5-Punkte-Navigation, Wegweiser-Logik, nächste Schritte, «Kurz gesagt»
- Formularlogik, IBAN, Weiterleitungen, noindex, Accessibility-Grundlagen (Skip-Link, Fokus, Dialoge)
- Redaktionelle Listen statt Kartenraster (V1-Prinzip): in V2 radikaler umgesetzt

## Tokens und Komponenten V1 (technisch)

- Tokens: korrekt semantisch, aber nur **eine** Schriftfamilie, Radius 8–32 px, Flächen fast ausschliesslich #EAF7FF/#F6F8FA.
- `PageHeader` als einziger Seitenkopf für alle Seitentypen → verhindert unterschiedliche Archetypen.
- `NextSteps`, `ContactBand`, `SituationFinder`: richtige Funktion, aber generische Präsentation.

**Konsequenz:** Die Präsentationsschicht (Tokens, `ui.tsx`, Header, Footer, Wegweiser, alle Templates) wird vollständig ersetzt. Daten, Journeys, Router, SEO und Formularlogik bleiben.
