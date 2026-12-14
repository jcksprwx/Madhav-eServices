import { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/business';

interface SEOOptions {
  title?: string;
  description?: string;
  path?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSEO({ title, description, path = '/', type = 'website', noIndex = false }: SEOOptions) {
  useEffect(() => {
    const fullTitle = title
      ? BUSINESS_CONFIG.seo.titleTemplate.replace('%s', title)
      : BUSINESS_CONFIG.seo.defaultTitle;
    const desc = description ?? BUSINESS_CONFIG.seo.defaultDescription;
    const canonicalUrl = `${BUSINESS_CONFIG.siteUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', desc);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    // Open Graph
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', BUSINESS_CONFIG.name);

    // Twitter Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', desc);

    // Canonical link
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path, type, noIndex]);
}
