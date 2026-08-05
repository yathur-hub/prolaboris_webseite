import { PageData } from '../../types';

export const hilfePages: PageData[] = [
  {
    slug: '/hilfe/',
    filename: '02_betroffene_erste_orientierung.txt',
    title: 'Erste Orientierung | Pro Laboris',
    metaTitle: 'Erste Orientierung bei Krisen am Arbeitsplatz',
    metaDescription: 'Sie wissen nicht genau, wie Sie Ihre Situation am Arbeitsplatz einordnen sollen? Erste Orientierung, verständlich erklärt – ohne Diagnose, ohne Vorbedingung.',
    pageType: 'Orientierungsseite',
    status: 'neue Seite',
    primaryTargetGroup: 'Personen, die eine belastende Situation am Arbeitsplatz erleben, ihre Situation aber noch nicht einordnen können',
    secondaryTargetGroup: 'Angehörige und Vertrauenspersonen, die eine betroffene Person unterstützen möchten',
    primaryCta: 'Weiterlesen: Bin ich hier richtig?',
    secondaryCta: 'Kontakt aufnehmen',
    mainKeyword: 'Orientierung berufliche Krise',
    complementaryKeywords: [
      'bin ich gemobbt',
      'Konflikt am Arbeitsplatz erkennen',
      'wann Hilfe suchen Arbeitsplatz',
      'Anzeichen belastende Arbeitssituation',
      'wo melden bei Problemen am Arbeitsplatz'
    ],
    h1: 'Erste Orientierung, wenn Sie sich am Arbeitsplatz nicht mehr sicher fühlen',
    lead: 'Vielleicht spüren Sie seit einiger Zeit, dass etwas an Ihrem Arbeitsplatz nicht stimmt, können es aber noch nicht klar benennen. Das ist ein guter Zeitpunkt, um sich zu orientieren – nicht erst, wenn die Situation bereits eskaliert ist. Diese Seite hilft Ihnen, einen ersten Überblick zu gewinnen.',
    sections: [
      {
        title: 'Was ist eine berufliche Krise?',
        sectionType: 'brand',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/02_betroffene_erste_orientierung_illustration_a.png',
          alt: 'Illustration: Eine Person steht ruhig an einem Weg, der sich in zwei Richtungen teilt.'
        },
        content: [
          'Als berufliche Krise bezeichnen wir Situationen, in denen Sie sich an Ihrem Arbeitsplatz wiederholt oder anhaltend belastet, unter Druck gesetzt, ungerecht behandelt oder in Ihrer Würde verletzt fühlen. Das kann sich in ganz unterschiedlicher Form zeigen: als Konflikt mit einer vorgesetzten oder gleichgestellten Person, als systematisches Ausgrenzen oder Herabsetzen, als Diskriminierung aufgrund persönlicher Merkmale, als sexuelle Belästigung, als Missbrauch von Macht oder Position, oder als psychische Belastung, die durch die Arbeitssituation entstanden ist oder verstärkt wird. Diese Situationen unterscheiden sich stark voneinander, haben aber eines gemeinsam: Sie wirken sich auf Ihr Wohlbefinden und Ihre Handlungsfähigkeit aus.'
        ]
      },
      {
        title: 'Woran erkenne ich, dass ich Unterstützung brauche?',
        sectionType: 'default',
        content: [
          'Es gibt keine feste Checkliste, die für alle gilt. Häufige Anzeichen dafür, dass ein Gespräch mit einer aussenstehenden Person hilfreich sein könnte, sind zum Beispiel: Sie denken auch ausserhalb der Arbeitszeit ständig an die Situation. Sie fühlen sich zunehmend erschöpft, angespannt oder isoliert. Sie sind unsicher, ob ein bestimmtes Verhalten "normal" ist oder bereits eine Grenze überschreitet. Sie wissen nicht, an wen Sie sich wenden sollen, oder befürchten, dass eine Meldung Nachteile für Sie hätte. Diese Anzeichen sind keine Diagnose und kein Test – sie sind lediglich ein Hinweis darauf, dass ein Gespräch sinnvoll sein kann.'
        ]
      },
      {
        title: 'Muss meine Situation schon eskaliert sein?',
        sectionType: 'blue',
        content: [
          'Nein. Sie müssen nicht warten, bis eine Situation aus Kontrolle gerät, bis Sie krankgeschrieben sind oder bis eine Kündigung im Raum steht. Gerade eine frühe Einordnung kann helfen, Handlungsspielraum zu behalten und selbst zu entscheiden, welche nächsten Schritte für Sie sinnvoll sind. Pro Laboris steht Ihnen unabhängig davon zur Verfügung, wie weit fortgeschritten Ihre Situation bereits ist.'
        ]
      },
      {
        title: 'Welche Situationen deckt Pro Laboris ab?',
        sectionType: 'default',
        content: [
          'Damit Sie Ihre Situation besser einordnen können, haben wir die häufigsten Themen einzeln beschrieben:',
          '• Mobbing: systematisches Anfeinden, Schikanieren oder Ausgrenzen über einen längeren Zeitraum.',
          '• Konflikte am Arbeitsplatz: zwischenmenschliche Spannungen, die sich zuspitzen oder festfahren.',
          '• Diskriminierung: Benachteiligung aufgrund von Merkmalen wie Herkunft, Geschlecht, Alter, Gesundheit oder anderen persönlichen Eigenschaften.',
          '• Sexuelle Belästigung: unerwünschtes Verhalten mit sexuellem Bezug.',
          '• Machtmissbrauch: missbräuchliche Ausnutzung einer hierarchischen oder fachlichen Machtposition.',
          '• Psychische Belastung & Stress: anhaltender Druck, der sich auf Ihre psychische Gesundheit auswirkt.',
          'Jedes dieser Themen ist auf einer eigenen Seite ausführlicher beschrieben – mit typischen Anzeichen, Abgrenzungen und weiterführenden Informationen.'
        ]
      },
      {
        title: 'Was, wenn ich mir immer noch unsicher bin?',
        sectionType: 'neutral',
        content: [
          'Das ist normal, und Sie müssen diese Unsicherheit nicht allein auflösen. Auf der Seite "Bin ich hier richtig?" finden Sie eine strukturierte Übersicht, für welche Situationen Pro Laboris eine passende Anlaufstelle ist – und für welche nicht. Wenn Sie danach immer noch unsicher sind, ist auch das kein Hindernis für ein Erstgespräch: Die Einordnung Ihrer Situation ist selbst Teil dessen, wobei wir Sie unterstützen.'
        ]
      }
    ],
    ctaBlock: {
      text: 'Sie müssen Ihre Situation nicht allein einordnen. Lesen Sie weiter, für welche Situationen Pro Laboris die richtige Anlaufstelle ist, oder nehmen Sie direkt mit uns Kontakt auf – auch wenn Sie sich noch unsicher sind.',
      primaryButtonText: 'Bin ich hier richtig?',
      primaryButtonUrl: '/hilfe/bin-ich-hier-richtig/',
      secondaryButtonText: 'Kontakt aufnehmen',
      secondaryButtonUrl: '/kontakt/'
    },
    faqs: [
      {
        question: 'Muss ich schon genau wissen, was mit mir los ist, bevor ich mich melde?',
        answer: 'Nein. Die Einordnung Ihrer Situation ist Teil des Erstgesprächs, nicht eine Voraussetzung dafür.'
      },
      {
        question: 'Gilt das auch, wenn ich nicht sicher bin, ob es sich um Mobbing oder "nur" einen Konflikt handelt?',
        answer: 'Ja. Der Unterschied zwischen Konflikt und Mobbing ist oft nicht auf den ersten Blick klar. Mehr dazu im Wissen-Bereich.'
      },
      {
        question: 'Kann ich mich auch melden, wenn eine andere Person betroffen ist, nicht ich selbst?',
        answer: 'Ja, auch als Angehörige, Angehöriger oder Vertrauensperson können Sie sich orientieren. Beachten Sie aber, dass eine direkte Beratung in der Regel die betroffene Person selbst einbezieht.'
      }
    ],
    internalLinks: [
      { title: 'Hilfe/Bin ich hier richtig?', url: '/hilfe/bin-ich-hier-richtig/' },
      { title: 'Themen/Mobbing', url: '/themen/mobbing/' },
      { title: 'Themen/Konflikte am Arbeitsplatz', url: '/themen/konflikte-am-arbeitsplatz/' },
      { title: 'Themen/Diskriminierung', url: '/themen/diskriminierung/' },
      { title: 'Themen/Sexuelle Belästigung', url: '/themen/sexuelle-belaestigung/' },
      { title: 'Themen/Machtmissbrauch', url: '/themen/machtmissbrauch/' },
      { title: 'Themen/Psychische Belastung & Stress', url: '/themen/psychische-belastung-und-stress/' },
      { title: 'Hilfe/Dokumentation & Gesprächsvorbereitung', url: '/hilfe/dokumentation-und-gespraeche/' },
      { title: 'Kontakt', url: '/kontakt/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' }
    ]
  },
  {
    slug: '/hilfe/erste-orientierung/',
    filename: '02_betroffene_erste_orientierung.txt',
    title: 'Erste Orientierung | Pro Laboris',
    metaTitle: 'Erste Orientierung bei Krisen am Arbeitsplatz',
    metaDescription: 'Sie wissen nicht genau, wie Sie Ihre Situation am Arbeitsplatz einordnen sollen? Erste Orientierung, verständlich erklärt – ohne Diagnose, ohne Vorbedingung.',
    pageType: 'Orientierungsseite',
    status: 'neue Seite',
    primaryTargetGroup: 'Personen, die eine belastende Situation am Arbeitsplatz erleben, ihre Situation aber noch nicht einordnen können',
    secondaryTargetGroup: 'Angehörige und Vertrauenspersonen, die eine betroffene Person unterstützen möchten',
    primaryCta: 'Weiterlesen: Bin ich hier richtig?',
    secondaryCta: 'Kontakt aufnehmen',
    mainKeyword: 'Orientierung berufliche Krise',
    complementaryKeywords: [
      'bin ich gemobbt',
      'Konflikt am Arbeitsplatz erkennen',
      'wann Hilfe suchen Arbeitsplatz',
      'Anzeichen belastende Arbeitssituation',
      'wo melden bei Problemen am Arbeitsplatz'
    ],
    h1: 'Erste Orientierung, wenn Sie sich am Arbeitsplatz nicht mehr sicher fühlen',
    lead: 'Vielleicht spüren Sie seit einiger Zeit, dass etwas an Ihrem Arbeitsplatz nicht stimmt, können es aber noch nicht klar benennen. Das ist ein guter Zeitpunkt, um sich zu orientieren – nicht erst, wenn die Situation bereits eskaliert ist. Diese Seite hilft Ihnen, einen ersten Überblick zu gewinnen.',
    sections: [
      {
        title: 'Was ist eine berufliche Krise?',
        sectionType: 'brand',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/02_betroffene_erste_orientierung_illustration_a.png',
          alt: 'Illustration: Eine Person steht ruhig an einem Weg, der sich in zwei Richtungen teilt.'
        },
        content: [
          'Als berufliche Krise bezeichnen wir Situationen, in denen Sie sich an Ihrem Arbeitsplatz wiederholt oder anhaltend belastet, unter Druck gesetzt, ungerecht behandelt oder in Ihrer Würde verletzt fühlen. Das kann sich in ganz unterschiedlicher Form zeigen: als Konflikt mit einer vorgesetzten oder gleichgestellten Person, als systematisches Ausgrenzen oder Herabsetzen, als Diskriminierung aufgrund persönlicher Merkmale, als sexuelle Belästigung, als Missbrauch von Macht oder Position, oder als psychische Belastung, die durch die Arbeitssituation entstanden ist oder verstärkt wird. Diese Situationen unterscheiden sich stark voneinander, haben aber eines gemeinsam: Sie wirken sich auf Ihr Wohlbefinden und Ihre Handlungsfähigkeit aus.'
        ]
      },
      {
        title: 'Woran erkenne ich, dass ich Unterstützung brauche?',
        sectionType: 'default',
        content: [
          'Es gibt keine feste Checkliste, die für alle gilt. Häufige Anzeichen dafür, dass ein Gespräch mit einer aussenstehenden Person hilfreich sein könnte, sind zum Beispiel: Sie denken auch ausserhalb der Arbeitszeit ständig an die Situation. Sie fühlen sich zunehmend erschöpft, angespannt oder isoliert. Sie sind unsicher, ob ein bestimmtes Verhalten "normal" ist oder bereits eine Grenze überschreitet. Sie wissen nicht, an wen Sie sich wenden sollen, oder befürchten, dass eine Meldung Nachteile für Sie hätte. Diese Anzeichen sind keine Diagnose und kein Test – sie sind lediglich ein Hinweis darauf, dass ein Gespräch sinnvoll sein kann.'
        ]
      },
      {
        title: 'Muss meine Situation schon eskaliert sein?',
        sectionType: 'blue',
        content: [
          'Nein. Sie müssen nicht warten, bis eine Situation aus der Kontrolle gerät, bis Sie krankgeschrieben sind oder bis eine Kündigung im Raum steht. Gerade eine frühe Einordnung kann helfen, Handlungsspielraum zu behalten und selbst zu entscheiden, welche nächsten Schritte für Sie sinnvoll sind. Pro Laboris steht Ihnen unabhängig davon zur Verfügung, wie weit fortgeschritten Ihre Situation bereits ist.'
        ]
      },
      {
        title: 'Welche Situationen deckt Pro Laboris ab?',
        sectionType: 'default',
        content: [
          'Damit Sie Ihre Situation besser einordnen können, haben wir die häufigsten Themen einzeln beschrieben:',
          '• Mobbing: systematisches Anfeinden, Schikanieren oder Ausgrenzen über einen längeren Zeitraum.',
          '• Konflikte am Arbeitsplatz: zwischenmenschliche Spannungen, die sich zuspitzen oder festfahren.',
          '• Diskriminierung: Benachteiligung aufgrund von Merkmalen wie Herkunft, Geschlecht, Alter, Gesundheit oder anderen persönlichen Eigenschaften.',
          '• Sexuelle Belästigung: unerwünschtes Verhalten mit sexuellem Bezug.',
          '• Machtmissbrauch: missbräuchliche Ausnutzung einer hierarchischen oder fachlichen Machtposition.',
          '• Psychische Belastung & Stress: anhaltender Druck, der sich auf Ihre psychische Gesundheit auswirkt.',
          'Jedes dieser Themen ist auf einer eigenen Seite ausführlicher beschrieben – mit typischen Anzeichen, Abgrenzungen und weiterführenden Informationen.'
        ]
      },
      {
        title: 'Was, wenn ich mir immer noch unsicher bin?',
        sectionType: 'neutral',
        content: [
          'Das ist normal, und Sie müssen diese Unsicherheit nicht allein auflösen. Auf der Seite "Bin ich hier richtig?" finden Sie eine strukturierte Übersicht, für welche Situationen Pro Laboris eine passende Anlaufstelle ist – und für welche nicht. Wenn Sie danach immer noch unsicher sind, ist auch das kein Hindernis für ein Erstgespräch: Die Einordnung Ihrer Situation ist selbst Teil dessen, wobei wir Sie unterstützen.'
        ]
      }
    ],
    ctaBlock: {
      text: 'Sie müssen Ihre Situation nicht allein einordnen. Lesen Sie weiter, für welche Situationen Pro Laboris die richtige Anlaufstelle ist, oder nehmen Sie direkt mit uns Kontakt auf – auch wenn Sie sich noch unsicher sind.',
      primaryButtonText: 'Bin ich hier richtig?',
      primaryButtonUrl: '/hilfe/bin-ich-hier-richtig/',
      secondaryButtonText: 'Kontakt aufnehmen',
      secondaryButtonUrl: '/kontakt/'
    },
    faqs: [
      {
        question: 'Muss ich schon genau wissen, was mit mir los ist, bevor ich mich melde?',
        answer: 'Nein. Die Einordnung Ihrer Situation ist Teil des Erstgesprächs, nicht eine Voraussetzung dafür.'
      },
      {
        question: 'Gilt das auch, wenn ich nicht sicher bin, ob es sich um Mobbing oder "nur" einen Konflikt handelt?',
        answer: 'Ja. Der Unterschied zwischen Konflikt und Mobbing ist oft nicht auf den ersten Blick klar. Mehr dazu im Wissen-Bereich.'
      },
      {
        question: 'Kann ich mich auch melden, wenn eine andere Person betroffen ist, nicht ich selbst?',
        answer: 'Ja, auch als Angehörige, Angehöriger oder Vertrauensperson können Sie sich orientieren. Beachten Sie aber, dass eine direkte Beratung in der Regel die betroffene Person selbst einbezieht.'
      }
    ],
    internalLinks: [
      { title: 'Bin ich hier richtig?', url: '/hilfe/bin-ich-hier-richtig/' },
      { title: 'Mobbing', url: '/themen/mobbing/' },
      { title: 'Konflikte am Arbeitsplatz', url: '/themen/konflikte-am-arbeitsplatz/' },
      { title: 'Diskriminierung', url: '/themen/diskriminierung/' },
      { title: 'Sexuelle Belästigung', url: '/themen/sexuelle-belaestigung/' },
      { title: 'Machtmissbrauch', url: '/themen/machtmissbrauch/' },
      { title: 'Psychische Belastung & Stress', url: '/themen/psychische-belastung-und-stress/' },
      { title: 'Dokumentation & Gesprächsvorbereitung', url: '/hilfe/dokumentation-und-gespraeche/' },
      { title: 'Kontakt', url: '/kontakt/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' },
      { title: 'Erste Orientierung', url: '/hilfe/erste-orientierung/' }
    ]
  },
  {
    slug: '/hilfe/bin-ich-hier-richtig/',
    filename: '03_betroffene_bin_ich_hier_richtig.txt',
    title: 'Bin ich hier richtig? | Pro Laboris',
    metaTitle: 'Bin ich bei Pro Laboris richtig? – Selbsteinschätzung',
    metaDescription: 'Ist Pro Laboris die richtige Anlaufstelle für Ihre Situation? Konkrete Beispiele, wofür wir da sind – und wofür nicht. Ohne Diagnose, ohne Verpflichtung.',
    pageType: 'Selbsttest-Text/FAQ',
    status: 'neue Seite',
    primaryTargetGroup: 'Betroffene, die schnell einschätzen möchten, ob Pro Laboris die richtige Anlaufstelle für ihre Situation ist',
    secondaryTargetGroup: 'Angehörige, Vertrauenspersonen, verweisende Fachpersonen (z. B. Hausärztinnen und Hausärzte)',
    primaryCta: 'Kontakt aufnehmen',
    secondaryCta: 'Weiterlesen: Soforthilfe – nächste Schritte',
    mainKeyword: 'bin ich bei Pro Laboris richtig',
    complementaryKeywords: [
      'welche Anlaufstelle bei Mobbing',
      'wer hilft bei Konflikten am Arbeitsplatz',
      'ist das ein Fall für Pro Laboris',
      'Beratungsstelle Arbeitsplatzkonflikt Schweiz'
    ],
    h1: 'Bin ich hier richtig?',
    lead: 'Diese Seite ist kein klinischer Test und stellt keine Diagnose. Sie soll Ihnen lediglich helfen, in wenigen Minuten einzuschätzen, ob Pro Laboris für Ihre Situation eine passende Anlaufstelle ist – und ehrlich zu benennen, wofür wir nicht zuständig sind.',
    sections: [
      {
        title: 'Was bietet Pro Laboris?',
        sectionType: 'brand',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/02_betroffene_erste_orientierung_illustration_b.png',
          alt: 'Illustration: Eine Person steht ruhig an einem Weg, der sich in zwei Richtungen teilt.'
        },
        content: [
          'Pro Laboris bietet Arbeitnehmenden in der Schweiz und in Liechtenstein eine kostenlose Erstberatung bei Herausforderungen am Arbeitsplatz. Dazu gehören die Aufbereitung Ihrer Situation, eine erste fachliche Einschätzung, das Aufzeigen möglicher Perspektiven und – falls sinnvoll – die gezielte Vermittlung an Fachpersonen aus Psychologie, Recht oder Laufbahnberatung. In besonderen Härtefällen kann zusätzlich eine finanzielle Unterstützung geprüft werden. Wir bleiben dabei so lange mit Ihnen in Kontakt, bis eine Lösung gefunden ist.'
        ]
      },
      {
        title: 'Was bietet Pro Laboris nicht?',
        sectionType: 'neutral',
        content: [
          'Pro Laboris ist keine Notfallorganisation, keine Anwaltskanzlei und keine Arztpraxis. Wir übernehmen keine rechtliche Vertretung vor Gericht, stellen keine medizinischen oder psychologischen Diagnosen und führen selbst keine Therapie durch. Wo eine solche Unterstützung nötig ist, vermitteln wir Sie an Fachpersonen, die genau dafür ausgebildet sind. Mehr zu diesen Grenzen finden Sie auf der Seite "Grenzen des Angebots & Notfälle".'
        ]
      },
      {
        title: 'Sie könnten bei Pro Laboris richtig sein, wenn...',
        sectionType: 'blue',
        content: [
          '• ... Sie sich in einem Konflikt, bei Mobbing, Diskriminierung, sexueller Belästigung oder Machtmissbrauch am Arbeitsplatz befinden und nicht wissen, wie Sie vorgehen sollen.',
          '• ... Sie unter psychischer Belastung leiden, die mit Ihrer Arbeitssituation zusammenhängt.',
          '• ... Sie eine erste, unabhängige Einschätzung Ihrer Situation möchten, bevor Sie weitere Schritte unternehmen.',
          '• ... Sie nicht wissen, an welche Fachperson (Recht, Psychologie, Laufbahn) Sie sich wenden sollen.',
          '• ... Sie sich eine Begleitung wünschen, die nicht von Ihrem Arbeitgeber beauftragt oder finanziert wird.',
          '• ... Sie unsicher sind, ob Ihre Situation "schlimm genug" ist, um sich zu melden. Das ist keine Voraussetzung – im Zweifel dürfen Sie sich melden.'
        ]
      },
      {
        title: 'Pro Laboris ist eher nicht die richtige Stelle für...',
        sectionType: 'warm',
        content: [
          '• Akute Selbst- oder Fremdgefährdung, Gewalt oder medizinische Notfälle: Hier ist sofort eine Notfallstelle zu kontaktieren, nicht Pro Laboris. Details auf der Seite "Grenzen des Angebots & Notfälle".',
          '• Private oder familiäre Konflikte ohne Bezug zum Arbeitsplatz: Dafür sind andere Beratungsstellen besser geeignet.',
          '• Den Wunsch nach klassischer anwaltlicher Prozessvertretung vor Gericht: Wir können an eine Anwältin oder einen Anwalt vermitteln, übernehmen die Vertretung aber nicht selbst.',
          '• Eine laufende medizinische Behandlung oder Psychotherapie: Diese führen wir nicht durch, wir können aber beim Finden einer passenden Fachperson unterstützen.',
          '• Rein betriebliche oder organisatorische Anliegen ohne persönliche Betroffenheit, z. B. allgemeine HR-Prozessfragen eines Unternehmens.'
        ]
      },
      {
        title: 'Was, wenn ich immer noch unsicher bin?',
        sectionType: 'default',
        content: [
          'Wenn Sie nach dieser Übersicht immer noch nicht sicher sind, ist das kein Problem. Ein kurzes, unverbindliches Erstgespräch kann diese Unsicherheit oft schneller klären als eine lange Liste. Sie gehen dabei keine Verpflichtung ein.'
        ]
      }
    ],
    ctaBlock: {
      text: 'Wenn mindestens einer der obigen Punkte auf Sie zutrifft, sind Sie bei Pro Laboris richtig. Nehmen Sie über unser Kontaktformular mit uns Kontakt auf – kostenlos und vertraulich.',
      primaryButtonText: 'Jetzt Kontakt aufnehmen',
      primaryButtonUrl: '/kontakt/',
      secondaryButtonText: 'Nächste Schritte ansehen',
      secondaryButtonUrl: '/hilfe/soforthilfe/'
    },
    faqs: [
      {
        question: 'Muss ich sicher sein, dass es sich um "echtes" Mobbing handelt?',
        answer: 'Nein. Der Unterschied zwischen einem Konflikt und Mobbing ist oft nicht eindeutig, und Sie müssen diese Einordnung nicht selbst vornehmen, bevor Sie sich melden.'
      },
      {
        question: 'Was, wenn mehrere Punkte auf mich zutreffen, z. B. ein rechtliches und ein psychologisches Thema gleichzeitig?',
        answer: 'Das ist normal und genau der Grund, warum Pro Laboris interdisziplinär arbeitet. Wir ordnen Ihre Situation gesamthaft ein, statt Sie an eine einzelne Fachrichtung zu verweisen.'
      },
      {
        question: 'Was, wenn meine Situation eigentlich ein Notfall ist?',
        answer: 'Dann ist Pro Laboris nicht die richtige erste Anlaufstelle. Lesen Sie dazu unbedingt die Seite "Grenzen des Angebots & Notfälle".'
      },
      {
        question: 'Kostet mich diese Einschätzung etwas?',
        answer: 'Nein, weder diese Seite noch ein Erstgespräch mit Pro Laboris sind kostenpflichtig.'
      }
    ],
    internalLinks: [
      { title: 'Grenzen des Angebots & Notfälle', url: '/hilfe/grenzen-und-notfaelle/' },
      { title: 'Soforthilfe', url: '/hilfe/soforthilfe/' },
      { title: 'Erste Orientierung', url: '/hilfe/erste-orientierung/' },
      { title: 'So funktioniert die Unterstützung', url: '/hilfe/so-funktioniert-die-unterstuetzung/' },
      { title: 'Themen/Mobbing', url: '/themen/mobbing/' },
      { title: 'Kontakt', url: '/kontakt/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' },
      { title: 'Bin ich hier richtig?', url: '/hilfe/bin-ich-hier-richtig/' }
    ]
  },
  {
    slug: '/hilfe/soforthilfe/',
    filename: '04_betroffene_soforthilfe_naechste_schritte.txt',
    title: 'Soforthilfe – nächste Schritte | Pro Laboris',
    metaTitle: 'Soforthilfe bei Krisen am Arbeitsplatz',
    metaDescription: 'Konkrete erste Schritte, wenn Sie am Arbeitsplatz unter Druck stehen. Kostenlose Erstberatung von Pro Laboris, Rückmeldung in der Regel innert einem Werktag.',
    pageType: 'Handlungsseite',
    status: 'neue Seite',
    primaryTargetGroup: 'Betroffene, die konkrete, sofort umsetzbare nächste Schritte suchen',
    secondaryTargetGroup: 'Angehörige und Vertrauenspersonen',
    primaryCta: 'Kontakt aufnehmen',
    secondaryCta: 'Weiterlesen: So funktioniert die Unterstützung',
    mainKeyword: 'Soforthilfe Arbeitsplatz Konflikt',
    complementaryKeywords: [
      'was tun bei Mobbing',
      'erste Schritte bei Konflikt am Arbeitsplatz',
      'sofort Hilfe Arbeitsplatz Schweiz',
      'Erstberatung Arbeitnehmende'
    ],
    h1: 'Soforthilfe: Was Sie jetzt konkret tun können',
    lead: 'Wenn Sie sich gerade in einer belastenden Situation am Arbeitsplatz befinden, müssen Sie nicht alles auf einmal lösen. Diese Seite zeigt Ihnen, wie Sie mit Pro Laboris Kontakt aufnehmen und welche einfachen Schritte Sie schon jetzt, auf eigene Faust, unternehmen können.',
    sections: [
      {
        title: 'So nehmen Sie Kontakt mit uns auf',
        sectionType: 'brand',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/05_betroffene_so_funktioniert_die_unterstuetzung_illustration.png',
          alt: 'Illustration: Soforthilfe und nächste Schritte'
        },
        content: [
          'Der einfachste Weg zu uns führt über unser Kontaktformular. Sie beschreiben Ihre Situation kurz, und wir melden uns bei Ihnen zurück – in der Regel per Videoanruf über eine Drittplattform, in selteneren Fällen per Telefon. Wir bemühen uns, uns innerhalb eines Werktages bei Ihnen zu melden; garantieren können wir diese Frist allerdings nicht in jedem Fall. Pro Laboris behält sich zudem vor, die Gesamtdauer der Beratung sowie die Dauer einzelner Gespräche zu begrenzen, damit die Kapazitäten allen Ratsuchenden zugutekommen.'
        ]
      },
      {
        title: 'Sechs Dinge, die Sie jetzt tun können',
        sectionType: 'default',
        content: [
          '• Bleiben Sie sich bewusst, dass die Situation nicht Ihre Schuld ist. Das gilt unabhängig davon, wie andere reagieren.',
          '• Halten Sie kurz und sachlich fest, was vorgefallen ist – Datum, Ort, was geschehen ist, wer anwesend war. Mehr dazu auf der Seite "Dokumentation & Gesprächsvorbereitung".',
          '• Suchen Sie sich mindestens eine Vertrauensperson, mit der Sie über die Situation sprechen können, sei es privat oder im Betrieb.',
          '• Isolieren Sie sich nicht. Belastende Situationen am Arbeitsplatz wirken oft schwerer, wenn man sie ganz allein trägt.',
          '• Achten Sie so gut wie möglich auf einfache Dinge wie Schlaf, Pausen und Bewegung, auch wenn das in einer belastenden Phase schwerfällt.',
          '• Nehmen Sie sich nicht vor, "alles auf einmal" zu klären. Ein erster Schritt – zum Beispiel ein Gespräch mit Pro Laboris – reicht als Anfang.'
        ]
      },
      {
        title: 'Was passiert nach der Kontaktaufnahme?',
        sectionType: 'blue',
        content: [
          'Nach Ihrer Anfrage über das Kontaktformular meldet sich eine Fachperson von Pro Laboris bei Ihnen. Im Erstgespräch nehmen wir uns Zeit, Ihre Situation zu verstehen, und zeigen Ihnen erste, unmittelbar anwendbare Handlungsmöglichkeiten auf. Falls sinnvoll, vermitteln wir Sie anschliessend an eine passende Fachperson aus unserem Netzwerk. Der gesamte Ablauf ist auf der Seite "So funktioniert die Unterstützung" im Detail beschrieben.'
        ]
      },
      {
        title: 'Wenn es kein akuter Notfall ist, aber schnell gehen soll',
        sectionType: 'default',
        content: [
          'Auch ausserhalb eines Notfalls kann sich eine Situation dringlich anfühlen. Das ist ein guter Grund, sich zu melden – Sie müssen nicht warten, bis eine Situation eskaliert. Sollten Sie sich jedoch in einer akuten Gefährdungssituation befinden, ist Pro Laboris nicht die richtige erste Anlaufstelle. Lesen Sie dazu unbedingt den nächsten Abschnitt.'
        ]
      },
      {
        title: 'Ist das ein Notfall?',
        sectionType: 'warm',
        content: [
          'Pro Laboris ist keine Notfallorganisation. Bei akuter Selbst- oder Fremdgefährdung, Gewalt oder einem medizinischen Notfall wenden Sie sich bitte sofort an eine Notfallstelle, nicht an Pro Laboris. Eine ausführliche Abgrenzung finden Sie auf der Seite "Grenzen des Angebots & Notfälle".'
        ]
      }
    ],
    ctaBlock: {
      text: 'Sie müssen nicht warten, bis sich Ihre Situation von selbst löst. Nehmen Sie noch heute über unser Kontaktformular mit uns Kontakt auf – kostenlos, vertraulich und unabhängig von Ihrem Arbeitgeber.',
      primaryButtonText: 'Jetzt Kontakt aufnehmen',
      primaryButtonUrl: '/kontakt/'
    },
    faqs: [
      {
        question: 'Wie schnell meldet sich Pro Laboris bei mir zurück?',
        answer: 'Wir bemühen uns um eine Rückmeldung innerhalb eines Werktages. Eine Garantie dafür können wir jedoch nicht geben.'
      },
      {
        question: 'Muss ich schon alles dokumentiert haben, bevor ich mich melde?',
        answer: 'Nein. Eine Dokumentation kann hilfreich sein, ist aber keine Voraussetzung für ein Erstgespräch.'
      },
      {
        question: 'Wie läuft das Erstgespräch technisch ab?',
        answer: 'In der Regel per Videoanruf über eine Drittplattform, in selteneren Fällen per Telefon.'
      },
      {
        question: 'Was, wenn ich eigentlich in einer akuten Notlage bin?',
        answer: 'Dann kontaktieren Sie bitte direkt eine Notfallstelle. Details dazu auf der Seite "Grenzen des Angebots & Notfälle".'
      }
    ],
    internalLinks: [
      { title: 'Grenzen des Angebots & Notfälle', url: '/hilfe/grenzen-und-notfaelle/' },
      { title: 'So funktioniert die Unterstützung', url: '/hilfe/so-funktioniert-die-unterstuetzung/' },
      { title: 'Dokumentation & Gesprächsvorbereitung', url: '/hilfe/dokumentation-und-gespraeche/' },
      { title: 'Vertraulichkeit & Datenschutz', url: '/hilfe/vertraulichkeit-und-datenschutz/' },
      { title: 'Kosten', url: '/hilfe/kosten/' },
      { title: 'Kontaktformular', url: '/kontakt/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' },
      { title: 'Soforthilfe', url: '/hilfe/soforthilfe/' }
    ]
  },
  {
    slug: '/hilfe/so-funktioniert-die-unterstuetzung/',
    filename: '05_betroffene_so_funktioniert_die_unterstuetzung.txt',
    title: 'So funktioniert die Unterstützung | Pro Laboris',
    metaTitle: 'So funktioniert die Unterstützung von Pro Laboris',
    metaDescription: 'Erstgespräch, Vermittlung, Begleitung: So läuft die Unterstützung von Pro Laboris konkret ab – transparent erklärt, Schritt für Schritt.',
    pageType: 'Prozessseite',
    status: 'neue Seite',
    primaryTargetGroup: 'Betroffene, die vor der Kontaktaufnahme wissen möchten, was sie erwartet',
    secondaryTargetGroup: 'Angehörige, verweisende Fachpersonen',
    primaryCta: 'Kontakt aufnehmen',
    secondaryCta: 'Weiterlesen: Vertraulichkeit & Datenschutz',
    mainKeyword: 'Ablauf Beratung Pro Laboris',
    complementaryKeywords: [
      'wie läuft eine Erstberatung ab',
      'Vermittlung an Fachperson Arbeitsplatzkonflikt',
      'Fallbegleitung Arbeitnehmende',
      'was passiert nach dem Erstgespräch'
    ],
    h1: 'So funktioniert die Unterstützung von Pro Laboris',
    lead: 'Viele Menschen zögern, sich zu melden, weil sie nicht wissen, was danach passiert. Deshalb erklären wir hier offen, wie unsere Unterstützung aufgebaut ist: in drei aufeinanderfolgenden Schritten, von der ersten Kontaktaufnahme bis zur Lösung.',
    sections: [
      {
        title: 'Schritt 1: Das Erstgespräch',
        sectionType: 'brand',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/05_betroffene_so_funktioniert_die_unterstuetzung_illustration.png',
          alt: 'Illustration: Ein ruhiges Dreistufen-Diagramm (Erstgespräch, Vermittlung, Nachbetreuung) führt schrittweise durch den Ablauf.'
        },
        content: [
          'Nach Ihrer Anfrage über unser Kontaktformular meldet sich eine Fachperson von Pro Laboris bei Ihnen zurück, in der Regel per Videoanruf über eine Drittplattform, seltener per Telefon. Im Erstgespräch hören wir Ihnen zu, ordnen gemeinsam mit Ihnen Ihre Situation ein und zeigen Ihnen erste, unmittelbar anwendbare Schritte auf. Ziel ist, dass Sie nach diesem Gespräch handlungsfähig bleiben, auch wenn die eigentliche Lösung Ihrer Situation noch aussteht. Wir bemühen uns, uns innerhalb eines Werktages bei Ihnen zu melden, können dies aber nicht in jedem Fall garantieren.'
        ]
      },
      {
        title: 'Schritt 2: Vermittlung an eine passende Fachperson',
        sectionType: 'blue',
        content: [
          'Wenn eine weiterführende fachliche Unterstützung sinnvoll ist, vermitteln wir Sie an eine Spezialistin oder einen Spezialisten aus unserem Netzwerk – etwa aus den Bereichen Recht, Psychologie oder Laufbahnberatung. Bei dieser Vermittlung berücksichtigen wir mehrere Faktoren: das passende Fachgebiet für Ihr Anliegen, die menschliche Passung, die Erreichbarkeit der Fachperson sowie Ihren bevorzugten Kommunikationskanal. Die vermittelten Fachpersonen agieren unabhängig und auf eigene Rechnung; Pro Laboris erhält dafür keine Provision oder Rückvergütung.'
        ]
      },
      {
        title: 'Schritt 3: Begleitung, bis eine Lösung gefunden ist',
        sectionType: 'default',
        content: [
          'Pro Laboris lässt Sie nach der Vermittlung nicht allein. Wir fragen regelmässig nach, wie es Ihnen geht und ob die vermittelte Unterstützung zu Ihrer Situation passt, und bemühen uns um eine sorgfältige Begleitung bis zur Lösung. Ihr Fall bleibt bei uns "pendent", bis Sie uns den erfolgreichen Abschluss melden, den Fall selbst abbrechen, oder länger als sechs Monate nicht mehr auf unsere Rückfragen reagieren – in diesem Fall wird der Fall automatisch als abgeschlossen betrachtet.'
        ]
      },
      {
        title: 'Was Sie von uns erwarten dürfen – und was nicht',
        sectionType: 'neutral',
        content: [
          'Wir bemühen uns um eine sorgfältige, aufmerksame Begleitung durch alle drei Schritte. Wir können jedoch keine Garantie für ein bestimmtes Ergebnis, für die Qualität der vermittelten Fachpersonen oder für eine bestimmte Reaktionszeit übernehmen. Pro Laboris ersetzt zudem keine medizinische, psychotherapeutische oder anwaltliche Behandlung beziehungsweise Vertretung – diese Leistungen erbringen die Fachpersonen, an die wir Sie vermitteln.'
        ]
      },
      {
        title: 'Wie lange dauert das Ganze?',
        sectionType: 'default',
        content: [
          'Das lässt sich nicht pauschal beantworten, da jede Situation unterschiedlich ist. Pro Laboris behält sich vor, die Gesamtdauer der Beratung sowie die Dauer einzelner Gespräche zu begrenzen, damit unsere Kapazitäten allen Ratsuchenden zugutekommen. Innerhalb dieses Rahmens richten wir uns nach Ihrem Tempo und Ihrer Situation.'
        ]
      }
    ],
    ctaBlock: {
      text: 'Jetzt, da Sie wissen, wie unsere Unterstützung abläuft: Der erste Schritt ist ein unverbindliches Erstgespräch. Nehmen Sie über unser Kontaktformular mit uns Kontakt auf.',
      primaryButtonText: 'Jetzt Kontakt aufnehmen',
      primaryButtonUrl: '/kontakt/'
    },
    faqs: [
      {
        question: 'Muss ich nach dem Erstgespräch zwingend eine Vermittlung annehmen?',
        answer: 'Nein. Die Vermittlung erfolgt nur, wenn sie für Ihre Situation sinnvoll ist und Sie damit einverstanden sind.'
      },
      {
        question: 'Kostet mich die Vermittlung an eine Fachperson etwas?',
        answer: 'Die Vermittlung selbst ist für Sie kostenlos. Mehr zu den Kosten der vermittelten Fachpersonen finden Sie auf der Seite "Kosten".'
      },
      {
        question: 'Was passiert, wenn ich mich nach der Vermittlung nicht mehr melde?',
        answer: 'Ihr Fall bleibt bis zu sechs Monate offen ("pendent"). Melden Sie sich in dieser Zeit nicht zurück, wird der Fall danach automatisch als abgeschlossen betrachtet.'
      },
      {
        question: 'Kann ich die Unterstützung jederzeit abbrechen?',
        answer: 'Ja, Sie können den Kontakt zu Pro Laboris jederzeit beenden.'
      }
    ],
    internalLinks: [
      { title: 'Kontakt', url: '/kontakt/' },
      { title: 'Vertraulichkeit & Datenschutz', url: '/hilfe/vertraulichkeit-und-datenschutz/' },
      { title: 'Kosten', url: '/hilfe/kosten/' },
      { title: 'Soforthilfe', url: '/hilfe/soforthilfe/' },
      { title: 'Qualitätssicherung & Governance', url: '/ueber-uns/qualitaetssicherung-und-governance/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' },
      { title: 'So funktioniert die Unterstützung', url: '/hilfe/so-funktioniert-die-unterstuetzung/' }
    ]
  },
  {
    slug: '/hilfe/dokumentation-und-gespraeche/',
    filename: '06_betroffene_dokumentation_und_gespraechsvorbereitung.txt',
    title: 'Dokumentation & Gesprächsvorbereitung | Pro Laboris',
    metaTitle: 'Vorfälle dokumentieren & Gespräche vorbereiten',
    metaDescription: 'Wie Sie Vorfälle am Arbeitsplatz sachlich festhalten und ein Gespräch mit Vorgesetzten oder HR vorbereiten – praktische Tipps von Pro Laboris.',
    pageType: 'Ratgeberseite',
    status: 'neue Seite',
    primaryTargetGroup: 'Betroffene, die sich auf ein Gespräch mit Vorgesetzten, HR oder Fachpersonen vorbereiten oder Vorfälle festhalten möchten',
    secondaryTargetGroup: 'Angehörige und Vertrauenspersonen, die Betroffene begleiten',
    primaryCta: 'Kontakt aufnehmen',
    secondaryCta: 'Weiterlesen: Vertraulichkeit & Datenschutz',
    mainKeyword: 'Mobbing dokumentieren Vorlage',
    complementaryKeywords: [
      'Mobbingtagebuch führen',
      'Gespräch mit Vorgesetzten vorbereiten',
      'Konflikt am Arbeitsplatz dokumentieren',
      'Vorfälle am Arbeitsplatz festhalten'
    ],
    h1: 'Vorfälle dokumentieren und Gespräche vorbereiten',
    lead: 'Zwei Dinge helfen vielen Betroffenen, in einer belastenden Arbeitssituation handlungsfähig zu bleiben: eine sachliche Dokumentation der Vorfälle und eine gute Vorbereitung auf schwierige Gespräche. Diese Seite zeigt Ihnen, wie Sie beides angehen können – ohne dass daraus zusätzlicher Druck entsteht.',
    sections: [
      {
        title: 'Vorfälle dokumentieren',
        sectionType: 'brand',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/06_betroffene_dokumentation_und_gespraechsvorbereitung_illustration.png',
          alt: 'Illustration: Dokumentation und Gesprächsvorbereitung'
        },
        content: [
          'Eine schriftliche Dokumentation von Vorfällen kann Ihnen helfen, Ihre Situation klarer zu sehen, sie in Gesprächen nachvollziehbar zu schildern und – falls nötig – auch bei späteren rechtlichen Schritten. Halten Sie dabei zu jedem relevanten Vorfall möglichst zeitnah fest: das Datum, den Ort, was konkret geschehen ist, wer anwesend war und wie Sie oder andere reagiert haben. Kurze, sachliche Stichworte genügen meist völlig.',
          'Ein wichtiger Hinweis aus der Fachliteratur: Ein dauerhaft sehr detailliertes "Mobbingtagebuch" kann dazu führen, dass sich Ihre Wahrnehmung der eigenen Arbeitssituation zunehmend auf das Negative fokussiert. Die Empfehlung lautet deshalb, gezielt und sachlich zu dokumentieren – nicht zwanghaft jedes Detail für immer festzuhalten. Wenn Ihnen das Führen einer Dokumentation selbst zur Belastung wird, ist das ein Zeichen, eine Pause davon einzulegen oder das Thema in einem Gespräch mit uns anzusprechen.'
        ]
      },
      {
        title: 'Ein Gespräch mit Vorgesetzten oder HR vorbereiten',
        sectionType: 'default',
        content: [
          'Ein Gespräch mit einer vorgesetzten Person oder mit HR kann ein wichtiger Schritt sein, ist aber oft mit Unsicherheit verbunden. Einige einfache Grundsätze können helfen:',
          '• Schildern Sie die Situation sachlich, nicht anklagend. Beschreiben Sie, was geschehen ist, statt die andere Person von Anfang an zu verurteilen.',
          '• Nennen Sie konkrete Beispiele statt allgemeiner Vorwürfe. "Am [Datum] wurde ich in der Teamsitzung wiederholt unterbrochen" lässt sich besser besprechen als "Ich werde immer schlecht behandelt".',
          '• Benennen Sie klar, was Sie sich von diesem Gespräch wünschen – zum Beispiel eine Klärung, eine konkrete Massnahme oder einfach, dass die Situation zur Kenntnis genommen wird.',
          '• Scheuen Sie sich nicht, eine Begleitperson zum Gespräch mitzunehmen, wenn das für Sie hilfreich ist, oder sich vorab fachlich beraten zu lassen.'
        ]
      },
      {
        title: 'Wie Pro Laboris Sie dabei unterstützen kann',
        sectionType: 'blue',
        content: [
          'Im Erstgespräch können wir gemeinsam mit Ihnen Ihre Notizen ordnen und ein bevorstehendes Gespräch mit Vorgesetzten oder HR konkret vorbereiten. Falls eine tiefergehende rechtliche oder psychologische Begleitung sinnvoll ist, vermitteln wir Sie an eine passende Fachperson aus unserem Netzwerk.'
        ]
      },
      {
        title: 'Was Dokumentation nicht ersetzt',
        sectionType: 'neutral',
        content: [
          'Eine Dokumentation ist eine Unterstützung, kein Ersatz für professionelle Beratung. Sie ersetzt weder eine rechtliche Einschätzung noch eine psychologische Begleitung. Wenn Sie unsicher sind, wie Sie Ihre Notizen einordnen oder in einem Gespräch verwenden sollen, ist das genau der richtige Moment, um mit Pro Laboris Kontakt aufzunehmen.'
        ]
      }
    ],
    ctaBlock: {
      text: 'Möchten Sie Ihre Notizen ordnen oder ein bevorstehendes Gespräch konkret vorbereiten? In einem Erstgespräch unterstützen wir Sie dabei – kostenlos und vertraulich.',
      primaryButtonText: 'Jetzt Kontakt aufnehmen',
      primaryButtonUrl: '/kontakt/'
    },
    faqs: [
      {
        question: 'Wie oft sollte ich Vorfälle dokumentieren?',
        answer: 'So oft, wie es für Sie sachlich sinnvoll ist – nicht zwanghaft jedes Detail. Wichtiger als Vollständigkeit ist, dass die Einträge nachvollziehbar sind.'
      },
      {
        question: 'Muss ich meine Dokumentation Pro Laboris zeigen?',
        answer: 'Nein. Sie entscheiden, was Sie mit uns teilen möchten. Eine Dokumentation kann das Gespräch erleichtern, ist aber keine Voraussetzung.'
      },
      {
        question: 'Kann ich meine Notizen später auch bei einem Anwalt oder einer Anwältin verwenden?',
        answer: 'Möglicherweise, dazu können wir jedoch keine rechtliche Einschätzung abgeben. Bei Bedarf vermitteln wir Sie an eine Fachperson aus dem Recht.'
      },
      {
        question: 'Was, wenn ich niemanden habe, den ich zum Gespräch mitnehmen kann?',
        answer: 'Das ist kein Hindernis. Wir können mit Ihnen gemeinsam überlegen, wie Sie das Gespräch auch allein gut vorbereiten können.'
      }
    ],
    internalLinks: [
      { title: 'Vertraulichkeit & Datenschutz', url: '/hilfe/vertraulichkeit-und-datenschutz/' },
      { title: 'So funktioniert die Unterstützung', url: '/hilfe/so-funktioniert-die-unterstuetzung/' },
      { title: 'Soforthilfe', url: '/hilfe/soforthilfe/' },
      { title: 'Artikel: Gespräch mit Vorgesetzten vorbereiten', url: '/wissen/gespraech-mit-vorgesetzten-vorbereiten/' },
      { title: 'Kontakt', url: '/kontakt/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' },
      { title: 'Dokumentation & Gesprächsvorbereitung', url: '/hilfe/dokumentation-und-gespraeche/' }
    ]
  },
  {
    slug: '/hilfe/vertraulichkeit-und-datenschutz/',
    filename: '07_betroffene_vertraulichkeit_und_datenschutz.txt',
    title: 'Vertraulichkeit & Datenschutz | Pro Laboris',
    metaTitle: 'Vertraulichkeit & Datenschutz bei Pro Laboris',
    metaDescription: 'Wie vertraulich Ihre Angaben bei Pro Laboris behandelt werden: Schweigepflicht, Grenzen der Vertraulichkeit und Datenschutz einfach erklärt.',
    pageType: 'Vertrauensseite',
    status: 'neue Seite',
    primaryTargetGroup: 'Betroffene, die vor der Kontaktaufnahme wissen möchten, wie vertraulich ihre Angaben behandelt werden',
    secondaryTargetGroup: 'Angehörige, verweisende Fachpersonen',
    primaryCta: 'Kontakt aufnehmen',
    mainKeyword: 'Vertraulichkeit Beratung Pro Laboris',
    complementaryKeywords: [
      'ist die Beratung vertraulich',
      'Schweigepflicht Berater Arbeitsplatzkonflikt',
      'Datenschutz Erstberatung',
      'anonyme Beratung Mobbing Schweiz'
    ],
    h1: 'Vertraulichkeit & Datenschutz: Was mit Ihren Angaben passiert',
    lead: 'Wenn Sie über eine belastende Situation am Arbeitsplatz sprechen, ist Vertrauen entscheidend. Diese Seite erklärt in einfacher Sprache, wie Pro Laboris mit Ihren Angaben umgeht, wo die Grenzen dieser Vertraulichkeit liegen und wo Sie weiterführende rechtliche Informationen finden.',
    sections: [
      {
        title: 'Schweigepflicht unserer Beraterinnen und Berater',
        sectionType: 'brand',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/07_betroffene_vertraulichkeit_und_datenschutz_illustration.png',
          alt: 'Illustration: Eine Person sitzt ruhig und geschützt in einem privaten, vertraulichen Rahmen.'
        },
        content: [
          'Alle Beraterinnen und Berater von Pro Laboris sind zur Verschwiegenheit verpflichtet – und zwar auch nach dem Ende ihres Engagements bei Pro Laboris. Das bedeutet: Was Sie uns erzählen, wird nicht einfach weitergegeben. Eine Aufhebung dieser Vertraulichkeit ist nur mit Ihrer ausdrücklichen Zustimmung möglich.'
        ]
      },
      {
        title: 'Wofür Ihre Angaben verwendet werden',
        sectionType: 'default',
        content: [
          'Schützenswerte Informationen aus Ihren Gesprächen und aus der Kommunikation über digitale Kanäle behandeln wir streng vertraulich. Sie dienen ausschliesslich der internen Reflexion und der Qualitätssicherung unserer Beratung – nicht der Weitergabe an Dritte. Mit Ihrer ausdrücklichen Zustimmung können anonymisierte Fallschilderungen für Beiträge oder einen öffentlichen Frage-und-Antwort-Bereich verwendet werden. Dabei stellen wir sicher, dass keine Rückschlüsse auf Ihre Identität möglich sind.'
        ]
      },
      {
        title: 'Wo die Grenzen der Vertraulichkeit liegen',
        sectionType: 'warm',
        content: [
          'Vertraulichkeit ist bei Pro Laboris die Regel, hat aber gesetzliche Grenzen, über die wir offen informieren möchten:',
          '• Gegenüber Strafverfolgungsbehörden besteht eine gesetzliche Auskunftspflicht.',
          '• Wenn eine ernsthafte Gefahr für Sie selbst oder für Dritte besteht, behält sich Pro Laboris vor, die Polizei zu informieren.',
          '• Fallinformationen werden nur auf richterliche Anordnung an Behörden weitergegeben.',
          'Diese Grenzen bestehen bei praktisch jeder vertraulichen Beratungsstelle und dienen dem Schutz aller Beteiligten.'
        ]
      },
      {
        title: 'Wie lange bleibt mein Fall bei Pro Laboris offen?',
        sectionType: 'blue',
        content: [
          'Ihr Fall bleibt bei uns "pendent", bis Sie uns den erfolgreichen Abschluss melden, den Fall selbst abbrechen, oder länger als sechs Monate nicht mehr auf unsere Rückfragen reagieren. Nach Ablauf dieser sechs Monate gilt der Fall automatisch als abgeschlossen.'
        ]
      },
      {
        title: 'Ausführliche rechtliche Datenschutzinformationen',
        sectionType: 'neutral',
        content: [
          'Diese Seite ist eine allgemeinverständliche Zusammenfassung. Die vollständigen, rechtlich verbindlichen Bestimmungen zu Datenerhebung, -verarbeitung und -speicherung finden Sie in unserer ausführlichen Datenschutzrichtlinie im Footer dieser Website. Diese Seite ersetzt die Datenschutzrichtlinie nicht, sondern ergänzt sie um eine leichter verständliche Einordnung speziell für Ratsuchende.'
        ]
      }
    ],
    ctaBlock: {
      text: 'Wenn Sie sich unsicher fühlen, ob Sie sich melden sollen: Ihre Angaben werden vertraulich behandelt, und Sie entscheiden selbst, was Sie mit uns teilen. Nehmen Sie über unser Kontaktformular mit uns Kontakt auf.',
      primaryButtonText: 'Jetzt Kontakt aufnehmen',
      primaryButtonUrl: '/kontakt/'
    },
    faqs: [
      {
        question: 'Erfährt mein Arbeitgeber, dass ich mich bei Pro Laboris gemeldet habe?',
        answer: 'Nein, nicht durch uns. Pro Laboris ist institutionell unabhängig von Arbeitgebern und gibt Ihre Angaben nicht an Ihren Arbeitgeber weiter.'
      },
      {
        question: 'Kann ich anonym bleiben?',
        answer: 'Für ein sinnvolles Erstgespräch benötigen wir in der Regel gewisse Kontaktangaben. Was darüber hinaus mit Ihrer Geschichte geschieht, entscheiden Sie – eine Veröffentlichung erfolgt nur anonymisiert und nur mit Ihrer ausdrücklichen Zustimmung.'
      },
      {
        question: 'Was passiert, wenn ich in einer Gefahrensituation bin?',
        answer: 'Wenn eine ernsthafte Gefahr für Sie oder Dritte besteht, behält sich Pro Laboris vor, die Polizei zu informieren. Dies ist eine Ausnahme, die dem Schutz aller Beteiligten dient.'
      },
      {
        question: 'Gilt die Schweigepflicht auch, nachdem meine Beraterin oder mein Berater Pro Laboris verlassen hat?',
        answer: 'Ja, die Verschwiegenheitspflicht gilt auch nach Beendigung des Engagements bei Pro Laboris weiter.'
      }
    ],
    internalLinks: [
      { title: 'Kosten', url: '/hilfe/kosten/' },
      { title: 'So funktioniert die Unterstützung', url: '/hilfe/so-funktioniert-die-unterstuetzung/' },
      { title: 'Grenzen des Angebots & Notfälle', url: '/hilfe/grenzen-und-notfaelle/' },
      { title: 'Ausführliche Datenschutzrichtlinie', url: '/ueber-uns/datenschutz/' },
      { title: 'Kontakt', url: '/kontakt/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' },
      { title: 'Vertraulichkeit & Datenschutz', url: '/hilfe/vertraulichkeit-und-datenschutz/' }
    ]
  },
  {
    slug: '/hilfe/kosten/',
    filename: '08_betroffene_kosten.txt',
    title: 'Kosten | Pro Laboris',
    metaTitle: 'Kosten der Beratung bei Pro Laboris',
    metaDescription: 'Ist die Beratung von Pro Laboris kostenlos? Ja. Was das für Sie bedeutet und wie es sich mit den Kosten vermittelter Fachpersonen verhält.',
    pageType: 'Vertrauensseite',
    status: 'neue Seite',
    primaryTargetGroup: 'Betroffene, die vor der Kontaktaufnahme wissen möchten, ob und was die Unterstützung kostet',
    secondaryTargetGroup: 'Angehörige, Fördernde (Verständnis der Mittelverwendung)',
    primaryCta: 'Kontakt aufnehmen',
    mainKeyword: 'Pro Laboris Beratung kostenlos',
    complementaryKeywords: [
      'kostenlose Beratung Arbeitsplatz Schweiz',
      'kostet Erstberatung etwas',
      'Vermittlungsgebühr Fachperson',
      'Härtefallunterstützung Pro Laboris'
    ],
    h1: 'Was die Unterstützung von Pro Laboris kostet',
    lead: 'Die Kostenfrage ist oft eine der ersten Hürden, bevor sich jemand meldet. Deshalb sagen wir es klar: Die Erstberatung und die Vermittlung durch Pro Laboris sind für Sie kostenlos. Auf dieser Seite erklären wir, was das genau bedeutet – auch dort, wo es differenzierter wird.',
    sections: [
      {
        title: 'Die Erstberatung ist kostenlos',
        sectionType: 'brand',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/08_betroffene_kosten_illustration.png',
          alt: 'Illustration: Eine Person sitzt an einem Tisch mit einem offen aufgeschlagenen Buch, die Hände offen sichtbar.'
        },
        content: [
          'Für Sie als betroffene Person entstehen bei Pro Laboris zu keinem Zeitpunkt Kosten. Das Erstgespräch, die Einordnung Ihrer Situation und die Vermittlung an eine passende Fachperson sind vollständig kostenlos. Eine Mitgliedschaft bei Pro Laboris ist dafür nicht erforderlich.'
        ]
      },
      {
        title: 'Keine Vermittlungsgebühr, keine versteckten Interessen',
        sectionType: 'blue',
        content: [
          'Pro Laboris erhält von keiner vermittelten Fachperson eine Provision oder Rückvergütung. Diese sogenannte Zero-Kickback-Policy bedeutet: Wir empfehlen Ihnen eine Fachperson, weil sie fachlich und menschlich zu Ihrer Situation passt – nicht, weil uns eine Vermittlung finanziell nützt.'
        ]
      },
      {
        title: 'Was die vermittelten Fachpersonen kosten',
        sectionType: 'default',
        content: [
          'Die Spezialistinnen und Spezialisten, an die wir Sie vermitteln – etwa aus den Bereichen Recht oder Psychologie –, agieren unabhängig und arbeiten auf eigene Rechnung. Das heisst: Ihre eigentliche Zusammenarbeit mit einer Anwältin, einem Anwalt oder einer Therapeutin erfolgt zu deren eigenen, unabhängigen Honoraren, auf die Pro Laboris keinen Einfluss hat. Pro Laboris ist nicht Auftraggeberin dieser Fachpersonen und schuldet Ihnen deren Honorar nicht. Wir empfehlen Ihnen, die Kostenfrage direkt mit der jeweiligen Fachperson zu klären, bevor Sie eine Zusammenarbeit beginnen – häufig lohnt sich auch ein Blick auf eine allfällige Rechtsschutzversicherung oder auf Leistungen der Grundversicherung.'
        ]
      },
      {
        title: 'Unterstützung in besonderen Härtefällen',
        sectionType: 'neutral',
        content: [
          'In besonderen Härtefällen kann Pro Laboris eine finanzielle Unterstützung prüfen. Diese Unterstützung ist keine automatische Leistung und kein fest zugesagter Betrag, sondern wird im Einzelfall geprüft. Wenn Sie sich in einer finanziellen Notlage befinden, die mit Ihrer Situation am Arbeitsplatz zusammenhängt, sprechen Sie dies im Erstgespräch offen an.'
        ]
      }
    ],
    ctaBlock: {
      text: 'Die Kostenfrage soll für Sie kein Hindernis sein, sich zu melden. Nehmen Sie über unser Kontaktformular Kontakt auf – die Erstberatung ist für Sie kostenlos.',
      primaryButtonText: 'Jetzt Kontakt aufnehmen',
      primaryButtonUrl: '/kontakt/'
    },
    faqs: [
      {
        question: 'Muss ich Mitglied bei Pro Laboris werden, um Hilfe zu erhalten?',
        answer: 'Nein. Unser Angebot für Betroffene ist kostenlos und ohne Mitgliedschaft zugänglich.'
      },
      {
        question: 'Zahle ich eine Gebühr, wenn ich an eine Fachperson vermittelt werde?',
        answer: 'Nein, die Vermittlung selbst ist kostenlos. Die spätere Zusammenarbeit mit der vermittelten Fachperson erfolgt zu deren eigenen Honoraren.'
      },
      {
        question: 'Was, wenn ich mir die vermittelte Fachperson finanziell nicht leisten kann?',
        answer: 'Sprechen Sie das offen im Erstgespräch an. Pro Laboris kann in besonderen Härtefällen eine finanzielle Unterstützung prüfen, und wir können gemeinsam nach Alternativen suchen, etwa Rechtsschutzversicherung oder Grundversicherung.'
      },
      {
        question: 'Woher finanziert sich Pro Laboris, wenn nicht über die Betroffenen?',
        answer: 'Über Spenden und Förderbeiträge. Mehr dazu auf der Seite "Pro Laboris unterstützen".'
      }
    ],
    internalLinks: [
      { title: 'Kontakt', url: '/kontakt/' },
      { title: 'So funktioniert die Unterstützung', url: '/hilfe/so-funktioniert-die-unterstuetzung/' },
      { title: 'Vertraulichkeit & Datenschutz', url: '/hilfe/vertraulichkeit-und-datenschutz/' },
      { title: 'Härtefälle unterstützen', url: '/unterstuetzen/haertefaelle/' },
      { title: 'Pro Laboris unterstützen', url: '/unterstuetzen/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' },
      { title: 'Kosten', url: '/hilfe/kosten/' }
    ]
  },
  {
    slug: '/hilfe/grenzen-und-notfaelle/',
    filename: '09_betroffene_grenzen_und_notfaelle.txt',
    title: 'Grenzen des Angebots & Notfälle | Pro Laboris',
    metaTitle: 'Grenzen des Angebots & Notfälle | Pro Laboris',
    metaDescription: 'Pro Laboris ist keine Notfallorganisation. Was im akuten Notfall zu tun ist und wo die fachlichen Grenzen unseres Angebots liegen – klar erklärt.',
    pageType: 'Sicherheitsseite',
    status: 'neue Seite',
    primaryTargetGroup: 'Personen in einer akuten Gefährdungssituation oder in einer Situation ausserhalb des Angebots von Pro Laboris',
    secondaryTargetGroup: 'Angehörige, Vertrauenspersonen, alle übrigen Nutzerinnen und Nutzer der Hilfe-Seiten',
    primaryCta: 'Im Notfall sofort eine Notfallstelle kontaktieren',
    secondaryCta: 'Kontakt aufnehmen (nur ausserhalb eines Notfalls)',
    mainKeyword: 'Pro Laboris Notfall',
    complementaryKeywords: [
      'Notfallnummer Schweiz psychische Krise',
      'was tun bei akuter Gefährdung',
      'Grenzen Beratungsangebot Arbeitsplatz',
      'keine Notfallorganisation'
    ],
    hasEmergencyNotice: true,
    h1: 'Grenzen des Angebots & Notfälle',
    lead: 'Diese Seite ist wichtig, bitte lesen Sie sie aufmerksam. Pro Laboris ist keine Notfallorganisation. Wenn Sie sich in einer akuten Gefährdung befinden, wenden Sie sich bitte sofort an eine Notfallstelle – nicht an Pro Laboris.',
    sections: [
      {
        title: 'Pro Laboris ist keine Notfallorganisation',
        sectionType: 'warm',
        image: {
          url: 'https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Illustrationen/09_betroffene_grenzen_und_notfaelle_illustration.png',
          alt: 'Illustration: Eine Person blickt ruhig auf ein schützendes Schild mit sanft leuchtendem Notfall-Symbol.'
        },
        content: [
          'Pro Laboris bietet eine kostenlose Erstberatung und Vermittlung bei beruflichen Krisen. Wir sind jedoch kein Ersatz für Polizei, Rettungsdienst oder psychiatrische Notfallversorgung. Unser Angebot ist nicht für akute Krisensituationen ausgelegt, in denen sofortiges, professionelles Eingreifen erforderlich ist.'
        ]
      },
      {
        title: 'Wann Sie sofort eine Notfallstelle kontaktieren sollten',
        sectionType: 'brand',
        content: [
          'Kontaktieren Sie unverzüglich eine Notfallstelle, wenn eine der folgenden Situationen auf Sie oder auf jemand anderen zutrifft:',
          '• Sie denken daran, sich selbst etwas anzutun, oder befinden sich in einer akuten psychischen Krise.',
          '• Sie oder eine andere Person sind unmittelbar durch Gewalt gefährdet.',
          '• Es liegt ein medizinischer Notfall vor.',
          'In all diesen Fällen ist Pro Laboris nicht die richtige Anlaufstelle.',
          'Wichtige Schweizer Notfallkontakte:',
          '• Die Dargebotene Hand: Telefon 143 (24/7 anonyme Beratung)',
          '• Sanitätsnotruf / Rettungsdienst: Telefon 144',
          '• Polizei Notruf: Telefon 117',
          '• Regionaler Psychiatrischer Notfalldienst oder Notfallaufnahme des nächsten Spitals'
        ]
      },
      {
        title: 'Was Pro Laboris in einer akuten Gefährdungssituation tut',
        sectionType: 'default',
        content: [
          'Sollte sich während eines Gesprächs mit Pro Laboris herausstellen, dass eine ernsthafte Gefahr für Sie selbst oder für Dritte besteht, behalten wir uns vor, die Polizei zu informieren. Dies ist eine bewusste Ausnahme von unserer sonstigen Vertraulichkeit und dient dem Schutz aller Beteiligten. Mehr zur Vertraulichkeit unserer Beratung finden Sie auf der Seite "Vertraulichkeit & Datenschutz".'
        ]
      },
      {
        title: 'Weitere Grenzen unseres Angebots',
        sectionType: 'neutral',
        content: [
          'Auch ausserhalb akuter Notfälle hat die Unterstützung von Pro Laboris klare fachliche Grenzen:',
          '• Wir übernehmen keine rechtliche Vertretung vor Gericht. Bei rechtlichem Bedarf vermitteln wir Sie an eine Anwältin oder einen Anwalt.',
          '• Wir stellen keine medizinischen oder psychologischen Diagnosen. Für eine Abklärung vermitteln wir Sie an eine entsprechende Fachperson.',
          '• Wir führen selbst keine Therapie oder medizinische Behandlung durch. Auch hierfür vermitteln wir an spezialisierte Fachpersonen aus unserem Netzwerk.',
          '• Wir ersetzen keine bestehenden Angebote wie Hausärztinnen und Hausärzte, Psychotherapie, interne HR- oder Vertrauensstellen, Gewerkschaften oder Rechtsschutzversicherungen. Diese können eine wertvolle, sich ergänzende Unterstützung bieten – Pro Laboris versteht sich als Ergänzung, nicht als Ersatz.'
        ]
      },
      {
        title: 'Sie sind sich nicht sicher, ob es ein Notfall ist?',
        sectionType: 'default',
        content: [
          'Im Zweifel gilt: Bei jeder unmittelbaren Gefahr für Leib oder Leben zählt jede Minute – kontaktieren Sie in diesem Fall zuerst eine Notfallstelle. Ist Ihre Situation belastend, aber nicht akut lebensbedrohlich, sind Sie bei Pro Laboris richtig aufgehoben. Eine Übersicht dazu finden Sie auf der Seite "Bin ich hier richtig?".'
        ]
      }
    ],
    ctaBlock: {
      text: 'Befinden Sie sich gerade in keiner akuten Gefährdung, aber in einer belastenden Situation am Arbeitsplatz? Dann nehmen Sie über unser Kontaktformular mit uns Kontakt auf.',
      primaryButtonText: 'Kontakt aufnehmen (kein Notfall)',
      primaryButtonUrl: '/kontakt/',
      secondaryButtonText: 'Bin ich hier richtig?',
      secondaryButtonUrl: '/hilfe/bin-ich-hier-richtig/'
    },
    faqs: [
      {
        question: 'Kann ich Pro Laboris statt eines Notfalldienstes kontaktieren, weil es sich vertrauter anfühlt?',
        answer: 'Nein. In einer akuten Gefährdungssituation zählt jede Minute, und Pro Laboris ist für solche Situationen nicht ausgerüstet. Kontaktieren Sie in diesem Fall direkt eine Notfallstelle.'
      },
      {
        question: 'Was passiert, wenn ich mich bei Pro Laboris melde und sich erst im Gespräch zeigt, dass eine akute Gefahr besteht?',
        answer: 'Dann behalten wir uns vor, die Polizei zu informieren, um Sie oder Dritte zu schützen. Dies ist eine bewusste Ausnahme von der sonst geltenden Vertraulichkeit.'
      },
      {
        question: 'Vertritt mich Pro Laboris vor Gericht?',
        answer: 'Nein. Wir vermitteln Sie bei Bedarf an eine Anwältin oder einen Anwalt, die rechtliche Vertretung selbst übernehmen wir nicht.'
      },
      {
        question: 'Ersetzt Pro Laboris eine Psychotherapie?',
        answer: 'Nein. Wir können Sie an eine geeignete Fachperson vermitteln, führen selbst aber keine Therapie durch.'
      }
    ],
    internalLinks: [
      { title: 'Bin ich hier richtig?', url: '/hilfe/bin-ich-hier-richtig/' },
      { title: 'Soforthilfe', url: '/hilfe/soforthilfe/' },
      { title: 'Vertraulichkeit & Datenschutz', url: '/hilfe/vertraulichkeit-und-datenschutz/' },
      { title: 'Themen/Psychische Belastung & Stress', url: '/themen/psychische-belastung-und-stress/' },
      { title: 'Kontakt (kein Notfall)', url: '/kontakt/' }
    ],
    breadcrumbs: [
      { title: 'Startseite', url: '/' },
      { title: 'Hilfe', url: '/hilfe/' },
      { title: 'Grenzen des Angebots & Notfälle', url: '/hilfe/grenzen-und-notfaelle/' }
    ]
  }
];
