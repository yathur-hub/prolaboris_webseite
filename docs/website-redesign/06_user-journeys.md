# 06 – Zielgruppen und geführte User Journeys

Umsetzung: `src/data/journeys.ts` (Situationen, Zielgruppen, nächste Schritte), `src/components/SituationFinder.tsx` (Wegweiser), `StandardPageTemplate` («Kurz gesagt», Inhaltsverzeichnis, nächste Schritte).

## Das Journey-Modell

Jeder Einstieg mündet in dieselbe nachvollziehbare Abfolge, ohne Zwang zum linearen Funnel:

| Phase | Frage der Person | Element auf der Website |
|---|---|---|
| 1. Wiedererkennen | «Betrifft mich das?» | Ich-Aussage im Wegweiser, «Typische Anzeichen» |
| 2. Einordnen | «Ist das schlimm genug?» | Entlastender Satz («Sie müssen nicht selbst entscheiden …»), «Kurz gesagt» oben auf der Themenseite |
| 3. Unterstützung verstehen | «Was passiert, wenn ich mich melde?» | 3-Schritte-Ablauf, Rückmeldezeit, «Was Pro Laboris nicht ist» |
| 4. Vertiefen (optional) | «Ich will es genau wissen.» | Volltext der Themenseite, Fachbeitrag, Wissenskategorie |
| 5. Nächster Schritt | «Was tue ich jetzt?» | «Wie geht es für Sie weiter?» → Beratung anfragen (Anliegen vorausgewählt) |

Jederzeit möglich: direkt Kontakt aufnehmen (Header-Button), frei navigieren und suchen.

## Der Wegweiser (Intent-based Navigation)

Auf der Startseite und unter `/hilfe/`. Acht Ich-Aussagen, abgeleitet aus den Leads der Themenseiten:

| Ich-Aussage | Themenseite | Vertiefung |
|---|---|---|
| Ich werde immer wieder schikaniert, ausgegrenzt oder herabgesetzt. | Mobbing | Konflikt oder Mobbing |
| Ein Konflikt mit meiner vorgesetzten Person oder im Team ist festgefahren. | Konflikte am Arbeitsplatz | Gespräch vorbereiten |
| Die Arbeit belastet mich psychisch – ich bin erschöpft und komme nicht mehr zur Ruhe. | Psychische Belastung & Stress | Emotionale Erschöpfung |
| Eine vorgesetzte Person nutzt ihre Machtposition gegen mich aus. | Machtmissbrauch | Gespräch vorbereiten |
| Ich werde wegen meiner Person benachteiligt – etwa wegen Herkunft, Geschlecht, Alter oder Gesundheit. | Diskriminierung | Diskriminierung & Belästigung |
| Ich erlebe bei der Arbeit unerwünschtes Verhalten mit sexuellem Bezug. | Sexuelle Belästigung | Sexuelle Belästigung erkennen |
| Ich bin krankgeschrieben, weil die Situation an meinem Arbeitsplatz nicht mehr geht. | Arbeitsplatzbezogene Arbeitsunfähigkeit | AU erklärt |
| Etwas stimmt nicht – aber ich weiss nicht genau, wie ich meine Situation einordnen soll. | Erste Orientierung | Bin ich hier richtig? |

Ergänzend für sekundäre Rollen: «Ich mache mir Sorgen um eine andere Person», «Ich bin Fachperson …», «Ich möchte Pro Laboris unterstützen».

Nicht umgesetzt, weil die bestehenden Inhalte es nicht tragen: «Ich habe Angst, meinen Arbeitsplatz zu verlieren» (keine eigene Seite zu Kündigung oder Stellenverlust; Teilaspekte stehen in Mobbing-Phasen und Arbeitsrecht). → Empfehlung für den Redaktionsplan.

## Zielgruppen

### Primär – Arbeitnehmende in einer beruflichen Krise

| | Akute Krise (Mobbing, Machtmissbrauch, Belästigung) | Zunehmende psychische Belastung | Arbeitsplatzkonflikt | Unsicher, krankgeschrieben, berufliche Zukunft offen |
|---|---|---|---|---|
| **Ausgangssituation** | wiederholte Übergriffe, Angst, oft Abhängigkeit von Vorgesetzten | Erschöpfung, Schlafprobleme, Rückzug | verhärteter Konflikt, eigene Lösungsversuche gescheitert | krankgeschrieben oder kurz davor, Rückkehr kaum vorstellbar |
| **Verfassung** | hoher Stress, Scham, Selbstzweifel («bin ich schuld?»), geringe Konzentration | erschöpft, wenig Energie für lange Texte | angespannt, sucht Bestätigung und Handlungsoptionen | verunsichert, Sorge um Existenz |
| **Informationsbedürfnis** | Ist das Mobbing? Brauche ich Beweise? Ist das vertraulich? | Ist das normal? Wann brauche ich Hilfe? Notfall? | Wie spreche ich es an? Wann ist es mehr als ein Konflikt? | Was bedeutet «arbeitsplatzbezogen»? Wie geht es weiter? |
| **Einstieg** | Wegweiser, «Ihre Situation», Google («Mobbing am Arbeitsplatz») | Wegweiser, Google («erschöpft Arbeit»), Wissensbeitrag | Wegweiser, Fachbeitrag «Gespräch vorbereiten» | Ärztin oder Arzt, Wegweiser, Themenseite AU |
| **Relevante Inhalte** | Themenseite, Dokumentation, Vertraulichkeit | Themenseite, Erschöpfung, Grenzen & Notfälle | Konflikte, Gespräch vorbereiten, Dokumentation | AU-Themenseite und -Beitrag, Ablauf |
| **Vertrauensanforderung** | Unabhängig vom Arbeitgeber, Schweigepflicht, keine Beweise nötig | Abgrenzung zu Therapie, Notfallnummern sichtbar | Neutralität | Ergänzung zur ärztlichen Behandlung, nicht Ersatz |
| **Primäre Handlung** | Beratung anfragen | Beratung anfragen oder Notfallstelle | Beratung anfragen, Gespräch vorbereiten | Beratung anfragen |
| **Abbruchpunkte (vorher)** | 42-Link-Menü, kein Hinweis «keine Beweise nötig» oben | lange Texte ohne Kurzfassung | – | Formular ohne Versand |
| **Gegenmassnahme** | Wegweiser, «Kurz gesagt», Header-Button, Pseudonym möglich | «Kurz gesagt», Notfall-Hinweis im Wegweiser | Fachbeitrag als Schritt 1 der nächsten Schritte | Formular funktionsfähig, Anliegen vorausgewählt |

### Sekundär

| Zielgruppe | Ausgangslage und Bedürfnis | Einstieg | Inhalte | Vertrauen | Handlung |
|---|---|---|---|---|---|
| **Angehörige, Vertrauenspersonen** | Sorge um eine nahestehende Person; «Darf ich mich melden?» | Wegweiser «Ich mache mir Sorgen …», Mobile-Menü | Erste Orientierung (FAQ: Beratung bezieht Betroffene ein), Ablauf | Vertraulichkeit | Orientieren, Person ermutigen, Kontakt |
| **Medizinische und psychologische Fachpersonen (Zuweisende)** | Patientin oder Patient krankgeschrieben wegen Arbeitsplatzsituation | Wegweiser «Ich bin Fachperson», AU-Themenseite | AU-Seite (Abschnitt für Ärztinnen und Ärzte), Ablauf, Grenzen | Klare Abgrenzung: ergänzt, ersetzt keine Behandlung | Patientin oder Patient auf Pro Laboris hinweisen |
| **Netzwerkpartner (Fachpersonen)** | Mitwirken im Fachnetzwerk | Startseite «Für Fachpersonen …», Team & Fachnetzwerk | Team & Fachnetzwerk, Qualitätssicherung, Zero-Kickback | Governance | Kontakt (Anliegen «Fachperson») |
| **Förderstiftungen, institutionelle Partner** | Prüfen Wirkung, Governance, Mittelverwendung | Header «Unterstützen», Startseite | Versorgungslücke, Transparenz & FAQ, Governance, Wirkung & Roadmap | Ehrliche Darstellung des Aufbaustatus | Kontakt (Anliegen «Spenden, Stiftung …») |
| **Spenderinnen und Spender** | Möchten einfach spenden | «Unterstützen», Footer | Spenden (IBAN kopierbar), Härtefälle, Fallhilfe | Belegte IBAN, Mittelverwendung | Überweisung, Gönnerschaft per E-Mail |
| **Medien** | Fakten, Ansprechperson | Startseite unten, Footer | Medien | Belegte Fakten | Kontakt (Anliegen «Medienanfrage») |

Priorisierung: Sekundäre Zielgruppen haben eigene, abgesetzte Einstiege (Startseite ganz unten, Wegweiser-Zusatz, Mobile-Menü-Box, Footer). Sie überlagern die Hilfe-Journey nicht.

## Beispielpfade

**A · «Ich glaube, ich werde gemobbt» (mobil, über Google):**
Google → `/themen/mobbing/` → Notfall-Leiste sichtbar → «Kurz gesagt» (entlastend + 3 Anzeichen) → optional Inhaltsverzeichnis → «Wie geht es für Sie weiter?»: 1 Konflikt oder Mobbing (Vertiefung) · 2 So läuft die Unterstützung ab · 3 Beratung anfragen → Formular mit Anliegen «Mobbing» → Bestätigung mit «So geht es weiter» und Tipp «Vorfälle dokumentieren».

**B · «Ich weiss nicht, was los ist» (Startseite):**
Startseite → «Erst einmal Orientierung finden» → Wegweiser → «Etwas stimmt nicht …» → Einordnung, Weg: Erste Orientierung → Bin ich hier richtig? → Ablauf → Beratung anfragen.

**C · Hausärztin mit krankgeschriebener Patientin:**
Startseite → Wegweiser-Zusatz «Ich bin Fachperson» → AU-Themenseite (Abschnitt «Was können Sie oder Ihre Ärztin/Ihr Arzt jetzt tun?») → Ablauf → Empfehlung an die Patientin.

**D · Stiftung:**
«Unterstützen» → Versorgungslücke → Transparenz & FAQ → Governance → «Persönlich Kontakt aufnehmen».

## Was bewusst nicht gebaut wurde

- Kein verpflichtender Fragebogen oder Selbsttest mit Punktwert. Das gäbe den Anschein einer Diagnose, die Pro Laboris ausdrücklich nicht stellt. Der im Business Plan erwähnte «digitale Realitäts-Check» ist laut `92_offene_punkte…` Roadmap (H2 2026) und noch nicht freigegeben.
- Kein Chatbot, kein Pop-up, keine künstliche Dringlichkeit.
