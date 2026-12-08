/**
 * Prüft alle internen Verweise (Seitendaten, Navigation, Footer, Journeys) und findet verwaiste Seiten.
 * Aufruf: npm run check:links  – Exit-Code 1 bei defekten Links.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ALL_PAGES, getPageBySlug } from '../src/data/pagesData';
import { PRIMARY_NAV, FOOTER_NAV, LEGAL_NAV, PRIMARY_CTA } from '../src/data/sitemapData';
import { SITUATIONS, AUDIENCES, TRUST_PRINCIPLES, getNextSteps } from '../src/data/journeys';

const broken: string[] = [];
const inbound = new Map<string, Set<string>>();
const add = (from: string, to: string) => {
  const clean = to.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return;
  if (!getPageBySlug(clean)) broken.push(`${from} → ${to}`);
  const key = getPageBySlug(clean)?.slug ?? clean;
  if (!inbound.has(key)) inbound.set(key, new Set());
  inbound.get(key)!.add(from);
};

for (const p of ALL_PAGES) {
  p.internalLinks.forEach((l) => add(p.slug, l.url));
  if (p.ctaBlock.primaryButtonUrl) add(p.slug, p.ctaBlock.primaryButtonUrl);
  if (p.ctaBlock.secondaryButtonUrl) add(p.slug, p.ctaBlock.secondaryButtonUrl);
  p.breadcrumbs?.filter((b) => b.url !== p.slug).forEach((b) => add(`${p.slug} (breadcrumb)`, b.url));
  getNextSteps(p.slug).forEach((s) => add(`${p.slug} (next step)`, s.url));
}
PRIMARY_NAV.forEach((n) => {
  add('nav', n.url);
  n.panel?.links.forEach((l) => add('nav-panel', l.url));
  if (n.panel) add('nav-panel', n.panel.footerLink.url);
});
add('nav', PRIMARY_CTA.url);
FOOTER_NAV.forEach((g) => g.links.forEach((l) => add('footer', l.url)));
LEGAL_NAV.forEach((l) => add('footer-legal', l.url));
SITUATIONS.forEach((s) => [s.topic, ...s.deepen, ...s.practical].forEach((u) => add(`situation:${s.id}`, u)));
AUDIENCES.forEach((a) => a.links.forEach((l) => add(`audience:${a.id}`, l.url)));
TRUST_PRINCIPLES.forEach((t) => add('trust', t.url));

// Hart codierte href="/..." in Komponenten
const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : f.endsWith('.tsx') ? [join(d, f)] : []));
for (const file of walk(resolve(import.meta.dirname, '../src/components'))) {
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(/(?:href|url)[=:]\s*[{"'`]+(\/[a-z0-9\-/]*\/)[#?"'`]/g)) add(file.split('/src/')[1], m[1]);
}

const orphans = ALL_PAGES.filter((p) => p.slug !== '/' && !p.noindex && !(inbound.get(p.slug)?.size));
console.log(`Seiten: ${ALL_PAGES.length} · geprüfte Ziele: ${inbound.size}`);
console.log(`Defekte Links: ${broken.length}`);
broken.forEach((b) => console.log('  ✗ ' + b));
console.log(`Verwaiste Seiten (ohne eingehenden Link): ${orphans.length}`);
orphans.forEach((o) => console.log('  ! ' + o.slug));
const weak = ALL_PAGES.filter((p) => !p.noindex && (inbound.get(p.slug)?.size ?? 0) > 0 && (inbound.get(p.slug)?.size ?? 0) < 3);
console.log(`Schwach verlinkt (<3 Quellen): ${weak.length}`);
weak.forEach((w) => console.log(`  · ${w.slug} (${[...inbound.get(w.slug)!].join(', ')})`));
process.exit(broken.length ? 1 : 0);
