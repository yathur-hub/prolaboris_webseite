import { ALL_PAGES, getPageBySlug } from '../data/pagesData';

export interface UnresolvedLink {
  sourcePageSlug: string;
  sourcePageTitle: string;
  targetUrl: string;
  targetTitle: string;
}

export function checkUnresolvedLinks(): UnresolvedLink[] {
  const unresolved: UnresolvedLink[] = [];

  ALL_PAGES.forEach((page) => {
    page.internalLinks?.forEach((link) => {
      // Check if target URL exists in page map
      const found = getPageBySlug(link.url);
      if (!found) {
        unresolved.push({
          sourcePageSlug: page.slug,
          sourcePageTitle: page.title,
          targetUrl: link.url,
          targetTitle: link.title,
        });
      }
    });

    // Check CTA button targets
    if (page.ctaBlock.primaryButtonUrl) {
      const found = getPageBySlug(page.ctaBlock.primaryButtonUrl);
      if (!found && !page.ctaBlock.primaryButtonUrl.startsWith('#')) {
        unresolved.push({
          sourcePageSlug: page.slug,
          sourcePageTitle: page.title,
          targetUrl: page.ctaBlock.primaryButtonUrl,
          targetTitle: page.ctaBlock.primaryButtonText,
        });
      }
    }

    if (page.ctaBlock.secondaryButtonUrl) {
      const found = getPageBySlug(page.ctaBlock.secondaryButtonUrl);
      if (!found && !page.ctaBlock.secondaryButtonUrl.startsWith('#')) {
        unresolved.push({
          sourcePageSlug: page.slug,
          sourcePageTitle: page.title,
          targetUrl: page.ctaBlock.secondaryButtonUrl,
          targetTitle: page.ctaBlock.secondaryButtonText || 'Sekundärer CTA',
        });
      }
    }
  });

  return unresolved;
}
