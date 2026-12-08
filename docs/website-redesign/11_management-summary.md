# 11 – Management Summary

**Pro Laboris – Redesign der neuen Website · Stand 08.12.2026**
Vorschau (nur für eingeloggte Vercel-Teammitglieder): https://prolaboris-webseite-kf5b7odlb-yathur-nathans-projects.vercel.app
Nicht veröffentlicht: prolaboris.ch läuft unverändert auf Wix.

## In einem Satz

Die Website führt Menschen jetzt von ihrer Situation zur passenden Unterstützung, statt ihnen ein Inhaltsverzeichnis mit 42 Links vorzulegen. Alle Inhalte bleiben erhalten, die Markenfarben sind unverändert.

## Wie das Feedback des CEO umgesetzt wurde

| Kritik | Was jetzt anders ist |
|---|---|
| 1. Designsprache zu altmodisch | Ruhiges, redaktionelles Design: viel Weissraum, klare Typografie, Listen statt Kartenraster, keine dekorativen Icons, Verläufe oder Wackel-Animationen. Die eigenen Illustrationen gezielt statt überall. |
| 2. Designsystem nicht auf modernem Standard | Ein durchgängiges System: Farb-, Schrift-, Abstands- und Bewegungs-Tokens, 14 wiederverwendbare Bausteine, 8 Seitenvorlagen. Die Markenfarben sind unverändert, aber klar zugeordnet: Blau für Hilfe, Coral nur für Spenden. |
| 3. Mega-Menü zu umfangreich | Mega-Menü abgeschafft. Neu sind **5 Einstiege + «Beratung anfragen»**, zwei kleine Auswahllisten. |
| 4. Zu viele Entscheidungen | Statt 42 gleichwertiger Links: eine Frage «Was beschreibt Ihre Situation am besten?» mit 8 Antworten in Alltagssprache |
| 5. Zu viel Eigeninitiative nötig | Jede Seite endet mit «Wie geht es für Sie weiter?» (3 passende nächste Schritte). Themenseiten beginnen mit «Kurz gesagt». Seitenverweise im Text sind jetzt klickbar. |
| 6. Website soll führen | **Wegweiser** auf Startseite und Hilfe-Seite: Ich-Aussage → typische Anzeichen → entlastende Einordnung → Weg in 3 Schritten → Beratung anfragen (Thema bereits ausgewählt) |

## Mehrwert für die Nutzenden

- **Sofort erkennbar, ob man richtig ist:** «Wenn der Arbeitsplatz zur Belastung wird, sind Sie nicht allein», dazu kostenlos, vertraulich, unabhängig vom Arbeitgeber.
- **Keine Vorkenntnisse nötig:** Man muss nicht wissen, ob es «Mobbing» oder «Machtmissbrauch» ist. Auch «Ich bin unsicher» ist ein Einstieg.
- **Klarer Ablauf:** Was nach der Anfrage passiert, wie schnell wir uns melden (ehrlich: «bemühen uns innerhalb eines Werktages») und was Pro Laboris *nicht* ist (keine Notfallstelle, Therapie oder Rechtsvertretung).
- **Sicherheit:** Notrufnummern 143 · 144 · 117 auf jeder Seite direkt wählbar.
- **Niederschwelliger Kontakt:** Zwei Pflichtfelder, Pseudonym erlaubt, keine sensiblen Daten verlangt.
- **Barrierefrei und schnell:** Accessibility-Score 100. Die Startseite lädt auf dem Handy in 3,6 statt 15,9 Sekunden.

## Kritische Fehler, die vor jeder Veröffentlichung behoben wurden

1. **Falsche Spenden-IBAN:** Footer und Spendenseite zeigten eine Platzhalter-IBAN (GKB). Jetzt steht dort die belegte IBAN CH72 8080 8009 3249 7750 5 (Raiffeisen).
2. **Kontaktformular ohne Versand:** Anfragen von Betroffenen wären verloren gegangen. Jetzt werden sie per E-Mail übermittelt, ein direkter Versand ist vorbereitet.
3. **Staging-Seite war für Google indexierbar.** Jetzt ist sie mehrfach gesperrt.
4. Interne Redaktionsnotizen und unbelegte Aussagen («100 % Ihrer Spende», «Antwort innerhalb 24 Std.», «Härtefall-Fonds») waren öffentlich sichtbar. Sie sind entfernt.
5. **Inhalte der alten Website fehlten** (Impressum, Datenschutzerklärung, Blogbeiträge). Sie sind übernommen, und alle alten Adressen leiten weiter (SEO-Schutz).

## Entscheide, die vor dem Go-live nötig sind

1. **Versandweg Kontaktformular** festlegen (Empfehlung: Weiterleitung auf eigene Infrastruktur, Daten in CH/EU)
2. **Rechtliches/Datenschutzerklärung** für die neue Website juristisch aktualisieren
3. **Grossspender-Seite**: Zahlen prüfen oder Seite entfernen (heute versteckt und nicht indexiert)
4. Offene Fakten bestätigen: Teamgrösse, Abdeckung Schweiz/Liechtenstein, Telefonnummer öffentlich, Härtefallunterstützung
5. **SVG-Logo und Favicon** liefern
6. Go-live-Freigabe → danach: Prerendering, Domain auf Vercel, Weiterleitungen live testen

Details: `01` Audit · `05` Navigation · `06` User Journeys · `10` Qualitätssicherung und offene Punkte.
