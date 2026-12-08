"""Convert legacy Wix markdown exports (prolaboris.ch) into PageData entries.

Output: src/data/pages/archivPages.ts in the website repo.
Text is kept verbatim (only markdown syntax, images and tracking links are removed).
"""
import json
import re
import sys
from pathlib import Path

SRC = Path('/Users/yathur/Documents/Pro Laboris/Webseite/prolaboris-markdown')
OUT = Path(sys.argv[1])


def clean_inline(text: str) -> str:
    text = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', text)            # images
    text = re.sub(r'\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)', '', text)  # linked images
    text = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', text)          # links -> text
    text = re.sub(r'<(https?://[^>]+)>', r'\1', text)
    text = text.replace('**', '').replace('__', '')
    text = re.sub(r'(?<!\w)\*([^*]+)\*(?!\w)', r'\1', text)        # italics
    return re.sub(r'\s+', ' ', text).strip()


def body_lines(path: Path):
    raw = path.read_text(encoding='utf-8')
    raw = re.sub(r'^---.*?---\s*', '', raw, flags=re.S)
    return raw.splitlines()


def parse(path: Path, default_title: str, bold_headings=True, stop_at=None):
    """Return (h1, sections). '##'/'####' and bold-only lines open a section, '#####' a subsection."""
    h1 = None
    sections = []
    cur = None
    sub = None
    for line in body_lines(path):
        s = line.strip()
        if stop_at and stop_at(s):
            break
        if not s or s.startswith('!['):
            continue
        if s.startswith('[![') or re.fullmatch(r'\[!\[.*', s):
            continue
        m = re.match(r'^(#{1,6})\s+(.*)$', s)
        is_bold_heading = bold_headings and re.fullmatch(r'\*\*[^*]{2,90}\*\*', s)
        if m and len(m.group(1)) == 1:
            h1 = clean_inline(m.group(2))
            continue
        if (m and len(m.group(1)) in (2, 3, 4)) or is_bold_heading:
            title = clean_inline(m.group(2) if m else s)
            title = title[:1] + title[1:].lower() if title.isupper() else title
            cur = {'title': title, 'content': [], 'subsections': []}
            sub = None
            sections.append(cur)
            continue
        if m and len(m.group(1)) >= 5:
            if cur is None:
                cur = {'title': default_title, 'content': [], 'subsections': []}
                sections.append(cur)
            sub = {'title': clean_inline(m.group(2)), 'content': []}
            cur['subsections'].append(sub)
            continue
        if cur is None:
            cur = {'title': default_title, 'content': [], 'subsections': []}
            sections.append(cur)
        bullet = re.match(r'^([-*•]|\d+\.)\s+(.*)$', s)
        text = clean_inline(bullet.group(2) if bullet else s)
        if not text:
            continue
        if bullet:
            text = '• ' + text
        (sub['content'] if sub else cur['content']).append(text)
    for sec in sections:
        if not sec['subsections']:
            del sec['subsections']
    sections = [s for s in sections if s['content'] or s.get('subsections')]
    return h1, sections


def wordcount(sections):
    n = 0
    for s in sections:
        n += sum(len(c.split()) for c in s['content'])
        for sub in s.get('subsections', []):
            n += sum(len(c.split()) for c in sub['content'])
    return n


pages = []

# 1. Legal page: Nutzungsbedingungen, Datenschutzerklärung, Impressum
h1, legal = parse(SRC / 'kopie-von-mitwirkung-1.md', 'Allgemeines', bold_headings=False)
pages.append({
    'slug': '/rechtliches/',
    'filename': 'legacy:kopie-von-mitwirkung-1.md',
    'title': 'Rechtliches, Datenschutzerklärung & Impressum | Pro Laboris',
    'metaTitle': 'Rechtliches, Datenschutzerklärung & Impressum | Pro Laboris',
    'metaDescription': 'Nutzungsbedingungen, ausführliche Datenschutzerklärung und Impressum des Vereins Pro Laboris, Davos.',
    'pageType': 'Rechtsseite',
    'status': 'bestehender Inhalt (übernommen von prolaboris.ch, unverändert)',
    'primaryTargetGroup': 'alle Zielgruppen',
    'primaryCta': 'Kontakt aufnehmen',
    'mainKeyword': 'Pro Laboris Impressum Datenschutz',
    'h1': 'Rechtliches, Datenschutzerklärung und Impressum',
    'lead': 'Nutzungsbedingungen, ausführliche Datenschutzerklärung und Impressum des Vereins Pro Laboris. Der Text wurde unverändert von der bisherigen Website übernommen und ist vor der Veröffentlichung juristisch zu prüfen.',
    'sections': legal,
    'ctaBlock': {
        'text': 'Haben Sie Fragen zum Umgang mit Ihren Daten? Schreiben Sie uns.',
        'primaryButtonText': 'Kontakt aufnehmen',
        'primaryButtonUrl': '/kontakt/',
    },
    'internalLinks': [
        {'title': 'Datenschutz in Kürze', 'url': '/ueber-uns/datenschutz/'},
        {'title': 'Vertraulichkeit & Datenschutz in der Beratung', 'url': '/hilfe/vertraulichkeit-und-datenschutz/'},
    ],
    'breadcrumbs': [{'title': 'Startseite', 'url': '/'}, {'title': 'Rechtliches', 'url': '/rechtliches/'}],
})

# 2. Evergreen posts from the former "Impulse" blog
posts = [
    {
        'file': 'post/zuhoeren-helfen-und-einen-unterschied-machen.md',
        'slug': '/wissen/impulse/zuhoeren-helfen-und-einen-unterschied-machen/',
        'default': 'Warum ich mich bei Pro Laboris als Case Managerin engagiere',
        'meta': 'Erfahrungsbericht einer Case Managerin von Pro Laboris: wie Zuhören, Einordnen und gezielte Vermittlung Menschen in schwierigen Arbeitssituationen helfen.',
        'keyword': 'Case Management Arbeitsplatz Erfahrungsbericht',
        'links': ['/hilfe/so-funktioniert-die-unterstuetzung/', '/ueber-uns/team-und-fachnetzwerk/'],
    },
    {
        'file': 'post/die-perfekte-work-life-balance.md',
        'slug': '/wissen/impulse/die-perfekte-work-life-balance/',
        'default': 'Ein persönlicher Weg',
        'meta': 'Gastbeitrag: sieben «Brücken» auf dem persönlichen Weg zu mehr Work-Life-Balance – ein Erfahrungsbericht zur Burnout-Prävention.',
        'keyword': 'Work-Life-Balance Burnout-Prävention',
        'links': ['/themen/psychische-belastung-und-stress/', '/wissen/emotionale-erschoepfung-erste-schritte/'],
    },
    {
        'file': 'post/psychische-gesundheit-als-wettbewerbsvorteil-warum-unternehmen-jetzt-handeln-muessen.md',
        'slug': '/wissen/impulse/psychische-gesundheit-als-wettbewerbsvorteil/',
        'default': 'Was Studien zeigen',
        'meta': 'Warum psychische Gesundheit am Arbeitsplatz Führungsaufgabe ist – mit Schweizer Anlaufstellen für Führungskräfte und Unternehmen.',
        'keyword': 'psychische Gesundheit Unternehmen Führungskräfte',
        'links': ['/wissen/praevention-und-fuehrung/', '/wissen/psychische-gesundheit/'],
    },
]

for p in posts:
    h1, sections = parse(SRC / p['file'], p['default'])
    pages.append({
        'slug': p['slug'],
        'filename': 'legacy:' + p['file'],
        'title': f"{h1} | Pro Laboris",
        'metaTitle': f"{h1} | Pro Laboris",
        'metaDescription': p['meta'],
        'pageType': 'Blogartikel',
        'status': 'bestehender Inhalt (übernommen von prolaboris.ch, Impulse)',
        'primaryTargetGroup': 'Interessierte, Betroffene, Führungskräfte',
        'primaryCta': 'Kontakt aufnehmen',
        'mainKeyword': p['keyword'],
        'h1': h1,
        'lead': 'Beitrag aus der bisherigen Rubrik «Impulse» von Pro Laboris.',
        'sections': sections,
        'ctaBlock': {
            'text': 'Erkennen Sie sich in einer schwierigen Situation am Arbeitsplatz wieder? Wir helfen Ihnen, sie einzuordnen – kostenlos und vertraulich.',
            'primaryButtonText': 'Beratung anfragen',
            'primaryButtonUrl': '/kontakt/',
            'secondaryButtonText': 'Zum Wissen-Bereich',
            'secondaryButtonUrl': '/wissen/',
        },
        'internalLinks': [{'title': '', 'url': u} for u in p['links']],
        'breadcrumbs': [{'title': 'Startseite', 'url': '/'}, {'title': 'Wissen', 'url': '/wissen/'}, {'title': h1, 'url': p['slug']}],
        'isLegacy': True,
    })

for pg in pages:
    print(pg['slug'], wordcount(pg['sections']), 'words,', len(pg['sections']), 'sections', file=sys.stderr)

body = json.dumps(pages, ensure_ascii=False, indent=2)
OUT.write_text(
    "// Generated from the legacy prolaboris.ch export (Webseite/prolaboris-markdown) by\n"
    "// docs/website-redesign/tools/convert_legacy.py. Text kept verbatim; see 08_url-mapping.md.\n"
    "import { PageData } from '../../types';\n\n"
    f"export const archivPages: PageData[] = {body};\n",
    encoding='utf-8',
)
