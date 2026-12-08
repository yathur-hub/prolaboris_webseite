import { useEffect } from 'react';
import { PageData } from '../types';
import { SITE } from '../data/site';

/**
 * Setzt Titel, Meta-Description, Canonical, Open Graph, Robots und strukturierte Daten.
 *
 * Indexierungsschutz: Ausserhalb der produktiven Domain (z. B. *.vercel.app, localhost)
 * wird immer "noindex, nofollow" gesetzt. Zusätzlich liefert vercel.json für *.vercel.app
 * den Header X-Robots-Tag und eine Staging-robots.txt aus.
 */

const PRODUCTION_HOSTS = ['www.prolaboris.ch', 'prolaboris.ch'];

export function isProductionHost(): boolean {
  return PRODUCTION_HOSTS.includes(window.location.hostname);
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id: string, data: object | null) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function useDocumentMeta(page: PageData | undefined, path: string) {
  useEffect(() => {
    const title = page ? page.metaTitle || page.title : 'Seite nicht gefunden | Pro Laboris';
    const description = page?.metaDescription || SITE.description;
    const canonical = SITE.productionOrigin + (page?.slug || path);
    const indexable = Boolean(page) && !page?.noindex && isProductionHost();

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', indexable ? 'index, follow' : 'noindex, nofollow');
    setLink('canonical', canonical);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:type', page?.pageType === 'Blogartikel' ? 'article' : 'website');

    if (!page) {
      setJsonLd('ld-breadcrumb', null);
      setJsonLd('ld-faq', null);
      return;
    }

    const crumbs = page.breadcrumbs && page.breadcrumbs.length > 1 ? page.breadcrumbs : null;
    setJsonLd(
      'ld-breadcrumb',
      crumbs && {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          item: SITE.productionOrigin + c.url,
        })),
      },
    );

    setJsonLd(
      'ld-faq',
      page.faqs && page.faqs.length > 0
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: page.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          }
        : null,
    );
  }, [page, path]);
}
