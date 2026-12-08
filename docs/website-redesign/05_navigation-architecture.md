# 05 – Navigationsarchitektur

## Vorher

- Einziger Zugang: Hamburger-Button, auch auf dem Desktop.
- Vollbild-Mega-Menü mit 5 Spalten, **42 gleichwertigen Links**, Kategorie-Icons, Kategoriebeschreibungen aus Organisationssicht («Fundraising, institutionelle Partnerschaften», «Fachliche Vertiefung, Prävention, SEO-Reichweite»), 3 Aktionskarten (Kontakt, Spenden, Volltextsuche «44 Seiten»).
- Abgeschnittene Labels, keine Markierung des aktuellen Bereichs, kein sichtbarer Hauptbutton im Header.
- Mobile: dieselbe Struktur, gestapelt.

Screenshots: `screenshots/vorher/vorher_desktop_navigation.webp`, `vorher_mobile_navigation.webp`.

## Ist ein Mega-Menü nötig? – Nein.

Der Zweck der Hauptnavigation ist Orientierung, nicht Vollständigkeit. Das Mega-Menü versuchte, das Inhaltsverzeichnis abzubilden. Damit zwang es Menschen in einer belastenden Situation, zwischen 42 Optionen zu wählen (Hick's Law). Die Inhalte bleiben vollständig, sie werden aber über **kuratierte Themenwelten und kontextuelle Wege** erschlossen.

## Nachher – Desktop (ab 1280 px)

```
[Notfall-Leiste: Akute Gefahr? 143 · 144 · 117            Pro Laboris ist keine Notfallstelle]
[Logo]   Hilfe finden ▾   Ihre Situation ▾   Wissen   Über uns   Unterstützen     [🔍]  [Beratung anfragen]
```

- **5 Einstiege + 1 Hauptbutton.** Der Hauptbutton ist auf jeder Seite sichtbar.
- **Zwei kleine Panels** (je eine Spalte, max. 7 Einträge) nur dort, wo sie Orientierung schaffen:
  - *Hilfe finden*: Erste Orientierung · Bin ich hier richtig? · So läuft die Unterstützung ab · Kosten & Vertraulichkeit → «Alles zum Hilfe-Angebot»
  - *Ihre Situation*: die 7 Situationen in Alltagssprache → «Ich bin unsicher, was zutrifft»
- Panels öffnen per Klick oder Enter (nicht per Hover), schliessen per Escape, Klick ausserhalb oder Seitenwechsel. Danach kehrt der Fokus zum Auslöser zurück. `aria-expanded` und `aria-controls` sind gesetzt.
- Aktiver Bereich: Farbe + Unterstrich + `aria-current`.
- Suche als Icon-Button (Ctrl/Cmd + K), nicht als dominanter Einstieg.

## Nachher – Mobile und Tablet (< 1280 px): eigenständige Logik

```
[Notfall: 143 · 144 · 117]
[Logo]                     [🔍] [Beratung anfragen*] [☰ Menü]      * ab 640 px

Menü (Dialog):
  [ Beratung anfragen → ]            ← primäre Handlung zuerst
  Was beschäftigt Sie?               ← intent-basiert: 8 Situationen
    Mobbing → · Konflikt … → · Psychische Belastung … → · … · Ich bin unsicher →
  Bereiche                           ← 5 Themenwelten mit Einzeiler
  Für Angehörige, Fachpersonen und Fördernde   ← sekundäre Zielgruppen, abgesetzt
  [Website durchsuchen]
```

- Kein verkleinertes Mega-Menü, sondern eine **Bedürfnis-zuerst-Reihenfolge**: Handlung → Situation → Bereiche → andere Rollen.
- Beschriftung «Menü» mit Text statt nur Icon (geringe digitale Erfahrung).
- Modaler Dialog mit Fokusfalle, Escape, Scroll-Sperre und Schliessen-Button mit Text.

## Weitere Navigationsmittel

| Mittel | Zweck |
|---|---|
| Notfall-Leiste | Notrufnummern direkt wählbar auf jeder Seite (ersetzt die doppelte Notfallzeile im Mega-Menü) |
| Brotkrume | «Wo bin ich?», auf allen Unterseiten |
| Inhaltsverzeichnis «Auf dieser Seite» | Lange Seiten (≥ 3 Abschnitte), sticky auf Desktop |
| «Passend dazu» | Kuratierte Verwandte pro Seite (bestehende `internalLinks`) |
| «Wie geht es für Sie weiter?» | Drei kontextbezogene nächste Schritte |
| Textverweise | Automatisch verlinkte Seitennamen im Fliesstext |
| Footer | Vollständige, gruppierte Sekundärnavigation (30 Links in 4 Gruppen) + 3 Rechtslinks |
| Suche | Volltext über alle indexierbaren Seiten, mit «Häufig gesucht» |
| Skip-Link | «Zum Inhalt springen» |

## Begriffswahl

| Vorher | Nachher | Begründung |
|---|---|---|
| Hilfe für Betroffene | **Hilfe finden** | Handlung statt Etikett, niemand muss sich als «Betroffene» definieren |
| Themen | **Ihre Situation** | Persönliche Ansprache, Erleben statt Fachkatalog |
| Wissen | Wissen | Kurz, verständlich, unverändert |
| Über Pro Laboris | **Über uns** | Kürzer, Standardbegriff |
| Unterstützen | Unterstützen | unverändert |
| Kontakt (als Menüpunkt) | **Beratung anfragen** (Button) | Klarer, was passiert. Allgemeiner «Kontakt» steht im Footer. |

Der im Auftrag vorgeschlagene Punkt «Berufliche Krisen verstehen» wurde mit «Ihre Situation» zusammengelegt, da beide dieselbe Frage beantworten. «Wissen & Ressourcen» wurde zu «Wissen» verkürzt.
