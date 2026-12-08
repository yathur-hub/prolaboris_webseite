# 02 – Design Direction

## Leitidee

**«Ein ruhiger Raum mit einer klaren Tür.»**
Menschen kommen oft belastet auf die Website. Die Gestaltung soll zuerst beruhigen und Orientierung geben. Danach soll sie eine klar sichtbare, aber nie drängende Möglichkeit zeigen, Hilfe zu bekommen.

Das Leitprinzip des Auftrags, **Guidance over Navigation**, bedeutet für die Gestaltung:
- Der Inhalt führt (Ich-Aussagen, Kurzfassungen, nächste Schritte), die Navigation stützt nur.
- Pro Ansicht gibt es genau eine primäre Handlung (Brand Manual Kap. 7).
- Tiefe Inhalte bleiben vollständig erhalten, erscheinen aber erst, wenn jemand sie sucht.

## Gewünschte Wirkung → gestalterische Mittel

| Wirkung | Umsetzung |
|---|---|
| Ruhe | Grosszügiger Weissraum, wenige Flächenfarben pro Ansicht (max. 2 dominant), keine Bewegung ausser kurzen Einblendungen |
| Vertrauen und institutionelle Glaubwürdigkeit | Deep Blue als tragende Farbe, präzises 12-Spalten-Raster, redaktionelle Listen statt Werbekarten, belegte Zahlen mit Quelle |
| Menschlichkeit | Die bestehenden Illustrationen (warm, blau, alltagsnah) gezielt auf Einstiegsseiten statt auf jeder Seite; Ich-Aussagen in der Sprache der Betroffenen |
| Kompetenz und wissenschaftliche Fundierung | Typografische Hierarchie wie in einem guten Fachmagazin, Lesezeit, Inhaltsverzeichnis, «Mit Quellenangaben im Text», Hinweis «ersetzt keine Beratung im Einzelfall» |
| Niederschwelligkeit | Formular mit 2 Pflichtfeldern, Pseudonym erlaubt, «Ein paar Sätze genügen» |
| Sicherheit | Notfallnummern dauerhaft sichtbar, aber ruhig (Deep-Blue-Leiste statt Warnrot); «Was Pro Laboris nicht ist» früh auf der Startseite |
| Unabhängigkeit | Unabhängigkeit vom Arbeitgeber als eigener Grundsatz und als Zusatz unter jedem Beratungsbutton |

## Referenzen und abgeleitete Prinzipien

Gestaltungs- und UX-Muster (nicht kopiert) aus folgenden Referenzen. Hinweis: Die Referenzen stammen aus Fachkenntnis und wurden in dieser Arbeitssitzung nicht erneut live gesichtet. Eine visuelle Referenz-Moodboard-Runde mit dem CEO ist als optionaler nächster Schritt vorgesehen.

| Bereich | Referenz | Übernommenes Prinzip |
|---|---|---|
| Public Services | GOV.UK Design System, NHS.UK | Inhalte nach Nutzerbedürfnis statt Organigramm; «Start here»-Einstiege; schlichte Linklisten mit Trennlinien statt Karten; klare Fehlerübersicht in Formularen |
| Mental Health (UK) | Mind.org.uk, Samaritans | Krisenhinweis dauerhaft, aber nicht alarmistisch; «Ich-Aussagen» als Einstieg («I'm worried about…») |
| Mental Health (CH) | Pro Mente Sana, Dargebotene Hand 143 | Klare Unterscheidung zwischen Orientierung, Beratung und Behandlung; Notrufnummern direkt wählbar |
| Digital Health | NHS App, Headspace (Informationsseiten) | Progressive Disclosure: Kurzfassung → Vertiefung → Handlung; grosse, ruhige Typografie |
| Non-Profit / Social Impact | charity: water, Ärzte ohne Grenzen CH | Spendenpfad getrennt vom Hilfepfad; Transparenz zur Mittelverwendung direkt neben dem Spendenkonto |

Bewusst **nicht** übernommen: Hero-Videos, Kartenraster mit Icons, Verläufe, Scroll-Animationen, Pop-ups, Chat-Widgets, Countdown- oder Dringlichkeitselemente.

## Gestaltungsprinzipien (verbindlich)

1. **Liste vor Karte.** Gleichrangige Links sind redaktionelle Listen mit Trennlinie, Titel, Beschreibung und Pfeil. Karten gibt es nur für echte Aktionen (nächste Schritte, Spendenkonto).
2. **Icons nur mit Funktion.** Erlaubt sind Pfeil (weiter), Chevron (aufklappen), Suche, Menü, Schliessen, Telefon und Kopieren. Keine dekorativen Icons.
3. **Eine Primärhandlung pro Ansicht.** Primary Blue für Hilfe, Coral ausschliesslich für Spenden und Mitmachen.
4. **Satzschreibung.** Keine Versalien in Labels, Buttons oder Rubriken. Rubriken als kleine «Kicker» mit Coral-Strich.
5. **Text zuerst.** Fliesstext 17 px, Zeilenlänge max. 68 Zeichen, Zeilenhöhe 1,65.
6. **Ruhige Bewegung.** Nur 150–260 ms Einblendungen von Overlays, kein Scale-on-Hover, `prefers-reduced-motion` respektiert.
7. **Belegt oder weggelassen.** Jede Zahl mit Quelle; keine Testimonials, Siegel oder Wirkungsversprechen ohne Beleg.
8. **Farbflächen strukturieren Themenwelten:** Brand Section (#EAF7FF) für Orientierung und Hilfe, Warm Section (#FFF7DE) für Unterstützen und Hinweise, Impact Section (#EAF6F0) für Zahlen und Bestätigungen, Deep Blue für Kontaktbänder und Footer.

## Bildsprache

- Bestehende Illustrationen (21 Motive) bleiben die Bildsprache: Sie zeigen ruhige Alltagsszenen und sind inklusiv. Sie werden als WebP (≤ 1200 px, insgesamt 1,1 MB statt ca. 70 MB) lokal ausgeliefert.
- Einsatz nur auf Einstiegsseiten (Startseite, Hilfe, Wissen) und in Abschnitten, denen sie inhaltlich zugeordnet sind, nicht als Wiederholung auf jeder Themenseite.
- Teamfotos: einheitlich 4:5, ohne Hover-Effekte.
