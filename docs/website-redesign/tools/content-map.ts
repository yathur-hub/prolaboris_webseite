/** Erzeugt die Content-Map-Tabelle (07_content-mapping.md) aus den Seitendaten. */
import { ALL_PAGES } from '../../../src/data/pagesData';
import { PRIMARY_NAV, FOOTER_NAV } from '../../../src/data/sitemapData';
import { SITUATIONS, getWorld } from '../../../src/data/journeys';
import { pageWords } from '../../../src/lib/content';

const level = (p: (typeof ALL_PAGES)[number]) => {
  if (p.slug === '/' || PRIMARY_NAV.some((n) => n.url === p.slug)) return 'L1 Orientierung';
  if (p.slug === '/kontakt/' || p.slug === '/unterstuetzen/spenden/' || p.slug === '/hilfe/soforthilfe/') return 'L4 Handlung';
  if (['Themenseite', 'Kategorieseite', 'Orientierungsseite', 'Selbsttest-Text/FAQ', 'Prozessseite', 'Landingpage'].includes(p.pageType)) return 'L2 Themenwelt';
  return 'L3 Vertiefung';
};
const role = (p: (typeof ALL_PAGES)[number]) => {
  const s = SITUATIONS.find((x) => x.topic === p.slug);
  if (s) return `Situationsseite «${s.label}»`;
  const d = SITUATIONS.filter((x) => x.deepen.includes(p.slug)).map((x) => x.label);
  if (d.length) return `Vertiefung für: ${d.join(', ')}`;
  return p.pageType;
};
const nav = (p: (typeof ALL_PAGES)[number]) => {
  const out: string[] = [];
  if (PRIMARY_NAV.some((n) => n.url === p.slug)) out.push('Hauptnav');
  if (PRIMARY_NAV.some((n) => n.panel?.links.some((l) => l.url === p.slug))) out.push('Nav-Panel');
  if (SITUATIONS.some((s) => s.topic === p.slug)) out.push('Wegweiser');
  if (FOOTER_NAV.some((g) => g.links.some((l) => l.url === p.slug))) out.push('Footer');
  if (p.noindex) out.push('**noindex**');
  return out.join(', ') || 'kontextuell';
};
const world: Record<string, string> = { start: 'Start', hilfe: 'Hilfe finden', themen: 'Ihre Situation', wissen: 'Wissen', unterstuetzen: 'Unterstützen', ueber: 'Über uns', kontakt: 'Kontakt', rechtliches: 'Rechtliches' };
const inbound = (slug: string) => ALL_PAGES.filter((p) => p.slug !== slug && p.internalLinks.some((l) => l.url === slug)).length;

console.log('| URL | Typ | Themenwelt | Ebene | Rolle in der Journey | Erreichbar über | Eingehende Inhaltslinks | Wörter | Status |');
console.log('|---|---|---|---|---|---|---|---|---|');
for (const p of ALL_PAGES) {
  console.log(`| \`${p.slug}\` | ${p.pageType} | ${world[getWorld(p.slug)]} | ${level(p)} | ${role(p)} | ${nav(p)} | ${inbound(p.slug)} | ${pageWords(p)} | ${p.isLegacy || p.slug === '/rechtliches/' ? 'übernommen von prolaboris.ch' : 'erhalten'} |`);
}
