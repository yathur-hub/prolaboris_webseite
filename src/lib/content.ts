import { PageData } from '../types';
import { ALL_PAGES } from '../data/pagesData';
import { readingMinutes } from '../data/journeys';

export function pageWords(page: PageData): number {
  const parts = [page.lead];
  for (const s of page.sections) {
    parts.push(...s.content);
    for (const sub of s.subsections || []) parts.push(...sub.content);
  }
  return parts.join(' ').split(/\s+/).filter(Boolean).length;
}

export function readingTime(page: PageData): string {
  return `${readingMinutes(pageWords(page))} Min. Lesezeit`;
}

/** Wissensbeiträge (Level 3), gruppiert nach Kategorie über die Links der Kategorieseiten */
export function getArticles(): PageData[] {
  return ALL_PAGES.filter((p) => p.pageType === 'Blogartikel');
}

export function getCategories(): PageData[] {
  return ALL_PAGES.filter((p) => p.pageType === 'Kategorieseite');
}

/** Beiträge, die eine Kategorieseite verlinkt (oder die sie verlinken) */
export function articlesForCategory(category: PageData): PageData[] {
  const articles = getArticles();
  return articles.filter(
    (a) =>
      category.internalLinks.some((l) => l.url === a.slug) ||
      a.internalLinks.some((l) => l.url === category.slug) ||
      a.breadcrumbs?.some((b) => b.url === category.slug),
  );
}

/** Seiten, die auf eine bestimmte Seite verlinken (für «verwandte Inhalte») */
export function backlinks(slug: string): PageData[] {
  return ALL_PAGES.filter((p) => p.slug !== slug && p.internalLinks.some((l) => l.url === slug));
}
