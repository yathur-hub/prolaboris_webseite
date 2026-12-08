import { PageData } from '../types';
import { startPages } from './pages/startPages';
import { hilfePages } from './pages/hilfePages';
import { themenPages } from './pages/themenPages';
import { wissenPages } from './pages/wissenPages';
import { unterstuetzenPages } from './pages/unterstuetzenPages';
import { ueberPages } from './pages/ueberPages';
import { archivPages } from './pages/archivPages';

export const ALL_PAGES: PageData[] = [
  ...startPages,
  ...hilfePages,
  ...themenPages,
  ...wissenPages,
  ...unterstuetzenPages,
  ...ueberPages,
  ...archivPages
];

// Helper map for fast lookup by slug
const pageMapBySlug = new Map<string, PageData>();
ALL_PAGES.forEach((page) => {
  // Normalize slug with and without trailing slash
  const cleanSlug = page.slug.replace(/\/$/, '') || '/';
  pageMapBySlug.set(cleanSlug, page);
  pageMapBySlug.set(page.slug, page);
});

export function getPageBySlug(slug: string): PageData | undefined {
  const cleanSlug = slug.replace(/\/$/, '') || '/';
  return pageMapBySlug.get(cleanSlug) || pageMapBySlug.get(slug);
}

export function searchPages(query: string): PageData[] {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();
  
  return ALL_PAGES.filter((page) => {
    if (page.noindex) return false;
    return (
      page.title.toLowerCase().includes(q) ||
      page.h1.toLowerCase().includes(q) ||
      page.lead.toLowerCase().includes(q) ||
      page.mainKeyword.toLowerCase().includes(q) ||
      page.complementaryKeywords?.some((kw) => kw.toLowerCase().includes(q)) ||
      page.sections.some(
        (sec) =>
          sec.title.toLowerCase().includes(q) ||
          sec.content.some((p) => p.toLowerCase().includes(q))
      )
    );
  });
}
