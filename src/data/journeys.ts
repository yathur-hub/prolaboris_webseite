/**
 * Guided User Experience – Situationen, Themenwelten und kontextbezogene nächste Schritte.
 *
 * Leitprinzip «Guidance over Navigation»: Menschen beschreiben ihre Lage in eigenen Worten
 * (Ich-Aussagen) und werden über eine nachvollziehbare Abfolge geführt:
 *   1. Wiedererkennen  2. Einordnen  3. Unterstützung verstehen  4. Vertiefen  5. Nächster Schritt
 *
 * Alle Aussagen sind aus den bestehenden Seiteninhalten (src/data/pages/*) abgeleitet –
 * es werden keine neuen fachlichen Behauptungen aufgestellt.
 * Siehe docs/website-redesign/06_user-journeys.md
 */

export interface Situation {
  id: string;
  /** Ich-Aussage, wie Betroffene ihre Lage beschreiben würden */
  statement: string;
  /** Kurzlabel für Navigation */
  label: string;
  /** 1. Wiedererkennen – typische Anzeichen (aus Themenseite) */
  signs: string[];
  /** 2. Einordnen – ein Satz, der entlastet und einordnet */
  framing: string;
  /** Seite, auf der die Situation ausführlich eingeordnet wird */
  topic: string;
  /** 4. Vertiefen – Wissensbeiträge */
  deepen: string[];
  /** Hilfreiche praktische Seiten */
  practical: string[];
  /** Hinweis auf Notfälle anzeigen */
  safetyNote?: boolean;
}

export const SITUATIONS: Situation[] = [
  {
    id: 'mobbing',
    label: 'Mobbing',
    statement: 'Ich werde immer wieder schikaniert, ausgegrenzt oder herabgesetzt.',
    signs: [
      'Vorfälle wiederholen sich über Wochen oder Monate',
      'Sie werden von Informationen, Sitzungen oder Gesprächen ausgeschlossen',
      'Gerüchte, Abwertung oder ständige, unbegründete Kritik',
    ],
    framing:
      'Sie müssen nicht selbst entscheiden, ob es «wirklich» Mobbing ist. Entscheidend ist, wie sich die Situation für Sie heute darstellt.',
    topic: '/themen/mobbing/',
    deepen: ['/wissen/konflikt-oder-mobbing-der-unterschied/', '/wissen/mobbing-und-konflikte/'],
    practical: ['/hilfe/dokumentation-und-gespraeche/'],
  },
  {
    id: 'konflikt',
    label: 'Konflikt im Team oder mit Vorgesetzten',
    statement: 'Ein Konflikt mit meiner vorgesetzten Person oder im Team ist festgefahren.',
    signs: [
      'Eigene Lösungsversuche helfen nicht mehr weiter',
      'Die Spannungen belasten Sie auch ausserhalb der Arbeit',
      'Sie wissen nicht, wie Sie ein Gespräch angehen sollen',
    ],
    framing:
      'Die meisten Konflikte lassen sich klären. Wenn sich eine Situation verhärtet, kann ein unabhängiger Blick von aussen neue Wege öffnen.',
    topic: '/themen/konflikte-am-arbeitsplatz/',
    deepen: ['/wissen/gespraech-mit-vorgesetzten-vorbereiten/', '/wissen/konflikt-oder-mobbing-der-unterschied/'],
    practical: ['/hilfe/dokumentation-und-gespraeche/'],
  },
  {
    id: 'belastung',
    label: 'Psychische Belastung & Erschöpfung',
    statement: 'Die Arbeit belastet mich psychisch – ich bin erschöpft und komme nicht mehr zur Ruhe.',
    signs: [
      'Anhaltende Müdigkeit, auch nach freien Tagen',
      'Schwierigkeiten, nach der Arbeit abzuschalten, oder schlechter Schlaf',
      'Gereiztheit oder innere Distanz zur eigenen Arbeit',
    ],
    framing:
      'Diese Anzeichen sind keine Diagnose. Sie sind ein Hinweis darauf, dass es sich lohnen kann, die eigene Situation genauer anzuschauen – bevor sie sich zuspitzt.',
    topic: '/themen/psychische-belastung-und-stress/',
    deepen: ['/wissen/emotionale-erschoepfung-erste-schritte/', '/wissen/psychische-gesundheit/'],
    practical: ['/hilfe/grenzen-und-notfaelle/'],
    safetyNote: true,
  },
  {
    id: 'machtmissbrauch',
    label: 'Machtmissbrauch',
    statement: 'Eine vorgesetzte Person nutzt ihre Machtposition gegen mich aus.',
    signs: [
      'Willkürliche Entscheidungen bei Beurteilung, Beförderung oder Aufgaben',
      'Einschüchterung, etwa durch Drohungen bezüglich Ihrer Anstellung',
      'Sie trauen sich intern nicht, offen zu sprechen',
    ],
    framing:
      'Machtmissbrauch ist besonders schwer anzusprechen, weil Abhängigkeit im Spiel ist. Eine Einschätzung von ausserhalb Ihrer Organisation kann hier entlasten.',
    topic: '/themen/machtmissbrauch/',
    deepen: ['/wissen/gespraech-mit-vorgesetzten-vorbereiten/', '/wissen/mobbing-und-konflikte/'],
    practical: ['/hilfe/vertraulichkeit-und-datenschutz/', '/hilfe/dokumentation-und-gespraeche/'],
  },
  {
    id: 'diskriminierung',
    label: 'Diskriminierung',
    statement: 'Ich werde wegen meiner Person benachteiligt – etwa wegen Herkunft, Geschlecht, Alter oder Gesundheit.',
    signs: [
      'Bei vergleichbarer Leistung werden Sie anders behandelt',
      'Ein Muster wiederholt sich, etwa bei Beförderungen oder Aufgaben',
      'Abwertende Bemerkungen zu einem persönlichen Merkmal',
    ],
    framing:
      'Diskriminierung zeigt sich oft schleichend. Eine Einordnung lohnt sich auch dann, wenn Sie noch nicht sicher sind, ob es rechtlich Diskriminierung ist.',
    topic: '/themen/diskriminierung/',
    deepen: ['/wissen/diskriminierung-und-belaestigung/', '/wissen/arbeitsrecht-und-orientierung/'],
    practical: ['/hilfe/dokumentation-und-gespraeche/'],
  },
  {
    id: 'belaestigung',
    label: 'Sexuelle Belästigung',
    statement: 'Ich erlebe bei der Arbeit unerwünschtes Verhalten mit sexuellem Bezug.',
    signs: [
      'Anzügliche Sprüche, Witze, Blicke oder Nachrichten',
      'Aufdringliche Angebote oder unerwünschte Annäherungen',
      'Sie haben im Moment selbst nicht reagiert – das ist häufig und normal',
    ],
    framing:
      'Es gibt keinen «richtigen» Zeitpunkt und keinen zwingenden ersten Schritt. Sie müssen nichts formell melden, um sich Unterstützung zu holen.',
    topic: '/themen/sexuelle-belaestigung/',
    deepen: ['/wissen/sexuelle-belaestigung-erkennen/', '/wissen/diskriminierung-und-belaestigung/'],
    practical: ['/hilfe/vertraulichkeit-und-datenschutz/', '/hilfe/grenzen-und-notfaelle/'],
    safetyNote: true,
  },
  {
    id: 'arbeitsunfaehigkeit',
    label: 'Krankgeschrieben wegen der Arbeitssituation',
    statement: 'Ich bin krankgeschrieben, weil die Situation an meinem Arbeitsplatz nicht mehr geht.',
    signs: [
      'Die Krankschreibung hängt eng mit Ihrem konkreten Arbeitsplatz zusammen',
      'Die Rückkehr in dieselbe Situation erscheint kaum vorstellbar',
      'Sie fragen sich, wie es beruflich weitergehen kann',
    ],
    framing:
      'Eine Krankschreibung allein löst die Situation am Arbeitsplatz oft nicht. Eine unabhängige Einordnung kann die ärztliche Behandlung ergänzen – nicht ersetzen.',
    topic: '/themen/arbeitsplatzbezogene-arbeitsunfaehigkeit/',
    deepen: ['/wissen/arbeitsplatzbezogene-arbeitsunfaehigkeit-erklaert/', '/wissen/arbeitsrecht-und-orientierung/'],
    practical: ['/hilfe/so-funktioniert-die-unterstuetzung/'],
  },
  {
    id: 'unsicher',
    label: 'Ich bin unsicher',
    statement: 'Etwas stimmt nicht – aber ich weiss nicht genau, wie ich meine Situation einordnen soll.',
    signs: [
      'Sie fühlen sich am Arbeitsplatz nicht mehr sicher',
      'Sie fragen sich, ob Ihr Anliegen «schlimm genug» ist',
      'Mehrere Themen überlagern sich',
    ],
    framing:
      'Ihre Situation muss nicht eskaliert sein, damit Sie sich melden dürfen. Frühe Orientierung kann helfen, bevor eine Situation ernster wird.',
    topic: '/hilfe/erste-orientierung/',
    deepen: ['/hilfe/bin-ich-hier-richtig/'],
    practical: ['/hilfe/soforthilfe/'],
  },
];

/** Für Angehörige & Fachpersonen (sekundäre Zielgruppen) – eigene, ruhige Einstiege */
export interface Audience {
  id: string;
  statement: string;
  text: string;
  links: { url: string; title?: string }[];
}

export const AUDIENCES: Audience[] = [
  {
    id: 'angehoerige',
    statement: 'Ich mache mir Sorgen um eine andere Person',
    text: 'Auch als Angehörige oder Vertrauensperson können Sie sich bei uns orientieren. Eine direkte Beratung bezieht in der Regel die betroffene Person selbst ein.',
    links: [
      { url: '/hilfe/erste-orientierung/', title: 'Erste Orientierung' },
      { url: '/hilfe/so-funktioniert-die-unterstuetzung/', title: 'So läuft die Unterstützung ab' },
    ],
  },
  {
    id: 'fachpersonen',
    statement: 'Ich bin Fachperson und möchte jemanden weiterverweisen oder mitwirken',
    text: 'Ärztinnen, Ärzte und weitere Fachpersonen können Betroffenen eine unabhängige Einordnung der Arbeitsplatzsituation ergänzend zur Behandlung empfehlen – oder im Fachnetzwerk mitwirken.',
    links: [
      { url: '/themen/arbeitsplatzbezogene-arbeitsunfaehigkeit/', title: 'Arbeitsplatzbezogene Arbeitsunfähigkeit' },
      { url: '/ueber-uns/team-und-fachnetzwerk/', title: 'Team & Fachnetzwerk' },
    ],
  },
  {
    id: 'foerdernde',
    statement: 'Ich möchte Pro Laboris unterstützen',
    text: 'Spenden, Gönnerschaften sowie Partnerschaften mit Stiftungen und Unternehmen ermöglichen das kostenlose Angebot für Betroffene.',
    links: [
      { url: '/unterstuetzen/', title: 'Pro Laboris unterstützen' },
      { url: '/unterstuetzen/transparenz-und-faq/', title: 'Transparenz & Mittelverwendung' },
    ],
  },
];

/** Der Weg zur Unterstützung – drei Schritte (Quelle: /hilfe/so-funktioniert-die-unterstuetzung/) */
export const SUPPORT_STEPS = [
  {
    title: 'Sie schildern Ihre Situation',
    text: 'Über das Kontaktformular – ein paar Sätze genügen. Wir melden uns, in der Regel per Videoanruf, seltener per Telefon.',
  },
  {
    title: 'Erstgespräch: gemeinsam einordnen',
    text: 'Wir hören zu, ordnen Ihre Situation mit Ihnen ein und zeigen erste, konkrete Schritte auf.',
  },
  {
    title: 'Vermittlung und Begleitung',
    text: 'Wenn sinnvoll, vermitteln wir Sie an eine passende Fachperson aus Recht, Psychologie oder Laufbahnberatung – und bleiben mit Ihnen in Kontakt.',
  },
];

/** Vertrauensgrundsätze (Quelle: 94_positionierung_und_messaging, /ueber-uns/arbeitsweise-und-grundsaetze/) */
export const TRUST_PRINCIPLES = [
  {
    title: 'Kostenlos',
    text: 'Erstberatung und Vermittlung kosten Sie nichts. Keine Mitgliedschaft, keine Vermittlungsgebühr.',
    url: '/hilfe/kosten/',
  },
  {
    title: 'Vertraulich',
    text: 'Unsere Beraterinnen und Berater unterliegen der Schweigepflicht.',
    url: '/hilfe/vertraulichkeit-und-datenschutz/',
  },
  {
    title: 'Unabhängig vom Arbeitgeber',
    text: 'Wir werden nicht von Unternehmen beauftragt, die Gegenstand einer Beratung sein könnten – und nehmen keine Provisionen an.',
    url: '/ueber-uns/arbeitsweise-und-grundsaetze/',
  },
  {
    title: 'Interdisziplinär',
    text: 'Wir betrachten Ihre Lage juristisch, psychologisch und beruflich – statt Sie an eine einzelne Fachrichtung zu verweisen.',
    url: '/ueber-uns/team-und-fachnetzwerk/',
  },
];

/** Was Pro Laboris nicht ist (Quelle: /hilfe/grenzen-und-notfaelle/) */
export const NOT_OFFERED = [
  'keine Notfallorganisation',
  'keine Rechtsvertretung vor Gericht',
  'keine Diagnose, Therapie oder medizinische Behandlung',
];

/* --------------------------------------------------------------------------
   Themenwelten (Level 2) – jede Seite gehört genau einer Themenwelt an.
   Daraus entstehen Orientierung (wo bin ich?) und der passende nächste Schritt.
   -------------------------------------------------------------------------- */

export type WorldId = 'hilfe' | 'themen' | 'wissen' | 'unterstuetzen' | 'ueber' | 'kontakt' | 'start' | 'rechtliches';

export function getWorld(slug: string): WorldId {
  if (slug === '/') return 'start';
  if (slug.startsWith('/hilfe/')) return 'hilfe';
  if (slug.startsWith('/themen/')) return 'themen';
  if (slug.startsWith('/wissen/')) return 'wissen';
  if (slug.startsWith('/unterstuetzen/')) return 'unterstuetzen';
  if (slug.startsWith('/ueber-uns/')) return 'ueber';
  if (slug.startsWith('/kontakt/')) return 'kontakt';
  return 'rechtliches';
}

export function getSituationForSlug(slug: string): Situation | undefined {
  return (
    SITUATIONS.find((s) => s.topic === slug) ||
    SITUATIONS.find((s) => s.deepen.includes(slug) && s.id !== 'unsicher')
  );
}

export interface NextStep {
  url: string;
  title: string;
  text: string;
  kind: 'understand' | 'process' | 'deepen' | 'act' | 'support';
}

/**
 * Kontextbezogene nächste Schritte – je nach Themenwelt und Phase der User Journey.
 * Liefert max. 3 Schritte, der letzte ist i. d. R. die Handlung.
 */
export function getNextSteps(slug: string): NextStep[] {
  const world = getWorld(slug);
  const situation = getSituationForSlug(slug);
  const contact: NextStep = {
    url: '/kontakt/',
    title: 'Beratung anfragen',
    text: 'Kostenlos und vertraulich. Ein paar Sätze zu Ihrer Situation genügen.',
    kind: 'act',
  };
  const process: NextStep = {
    url: '/hilfe/so-funktioniert-die-unterstuetzung/',
    title: 'So läuft die Unterstützung ab',
    text: 'Was nach Ihrer Anfrage passiert – in drei Schritten erklärt.',
    kind: 'process',
  };

  if (world === 'themen' && situation) {
    const deepen = situation.deepen[0];
    return [
      {
        url: deepen,
        title: 'Vertiefen',
        text: 'Ein ausführlicher Beitrag zum Weiterlesen.',
        kind: 'deepen',
      },
      process,
      contact,
    ];
  }

  if (world === 'wissen') {
    if (situation) {
      return [
        {
          url: situation.topic,
          title: 'Situation einordnen',
          text: 'Die Themenseite fasst Anzeichen und mögliche Schritte zusammen.',
          kind: 'understand',
        },
        process,
        contact,
      ];
    }
    return [
      { url: '/hilfe/bin-ich-hier-richtig/', title: 'Bin ich hier richtig?', text: 'Kurze Selbsteinordnung, ob Pro Laboris passt.', kind: 'understand' },
      process,
      contact,
    ];
  }

  if (world === 'hilfe') {
    if (slug === '/hilfe/so-funktioniert-die-unterstuetzung/') {
      return [
        { url: '/hilfe/kosten/', title: 'Was kostet das?', text: 'Die Erstberatung ist kostenlos – was es sonst zu wissen gibt.', kind: 'understand' },
        { url: '/hilfe/vertraulichkeit-und-datenschutz/', title: 'Was passiert mit meinen Angaben?', text: 'Schweigepflicht und Grenzen der Vertraulichkeit.', kind: 'understand' },
        contact,
      ];
    }
    return ([
      { url: '/hilfe/bin-ich-hier-richtig/', title: 'Bin ich hier richtig?', text: 'Wofür Pro Laboris da ist – und wofür nicht.', kind: 'understand' },
      process,
      contact,
    ] as NextStep[]).filter((s) => s.url !== slug);
  }

  if (world === 'unterstuetzen') {
    return ([
      { url: '/unterstuetzen/transparenz-und-faq/', title: 'Transparenz & Mittelverwendung', text: 'Wie Pro Laboris Mittel einsetzt und Qualität sichert.', kind: 'understand' },
      { url: '/unterstuetzen/spenden/', title: 'Jetzt spenden', text: 'Einmalig spenden oder als Gönnerin, Gönner fördern.', kind: 'support' },
      { url: '/kontakt/', title: 'Persönlich Kontakt aufnehmen', text: 'Für Stiftungen, Unternehmen und grössere Beiträge.', kind: 'act' },
    ] as NextStep[]).filter((s) => s.url !== slug);
  }

  if (world === 'ueber') {
    return ([
      { url: '/ueber-uns/team-und-fachnetzwerk/', title: 'Team & Fachnetzwerk', text: 'Wer bei Pro Laboris arbeitet.', kind: 'understand' },
      { url: '/hilfe/', title: 'Hilfe finden', text: 'Der Einstieg für Menschen in einer beruflichen Krise.', kind: 'process' },
      contact,
    ] as NextStep[]).filter((s) => s.url !== slug);
  }

  return [process, contact];
}

/** Lesedauer bei ca. 200 Wörtern / Minute */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 200));
}
