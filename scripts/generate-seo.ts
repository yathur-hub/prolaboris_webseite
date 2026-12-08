/**
 * Erzeugt sitemap.xml, robots.txt (Produktion) und robots-staging.txt (Vorschau) aus den Seitendaten.
 * Läuft automatisch vor jedem Build (npm "prebuild").
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ALL_PAGES } from '../src/data/pagesData';
import { SITE } from '../src/data/site';

const out = (f: string) => resolve(import.meta.dirname, '..', 'public', f);
const today = new Date().toISOString().slice(0, 10);

const priority = (slug: string) =>
  slug === '/' ? '1.0' : ['/hilfe/', '/themen/', '/kontakt/'].includes(slug) ? '0.9' : slug.startsWith('/themen/') || slug.startsWith('/hilfe/') ? '0.8' : '0.6';

const urls = ALL_PAGES.filter((p) => !p.noindex)
  .map((p) => `  <url>\n    <loc>${SITE.productionOrigin}${p.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(p.slug)}</priority>\n  </url>`)
  .join('\n');

writeFileSync(out('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(out('robots-staging.txt'), `# Vorschau-/Staging-Umgebung – nicht indexieren\nUser-agent: *\nDisallow: /\n`);
console.log(`SEO: ${ALL_PAGES.filter((p) => !p.noindex).length} URLs in sitemap.xml`);
