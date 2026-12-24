// JSON-LD builders. Only factual properties — no ratings, review counts or user numbers.
import { AUTHOR, ORG, SITE_NAME, SITE_URL } from '../site.config';

export const abs = (path: string) => new URL(path, SITE_URL).toString();

export interface Crumb { name: string; path: string }

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function organizationLd() {
  return { '@context': 'https://schema.org', '@type': 'Organization', '@id': abs('/#org'), name: ORG.name, url: abs('/') };
}

export function personLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': abs('/about/#author'),
    name: AUTHOR.name,
    url: abs(AUTHOR.bioUrl),
    jobTitle: AUTHOR.jobTitle,
    ...(AUTHOR.sameAs.length ? { sameAs: AUTHOR.sameAs } : {}),
  };
}

export function webAppLd(opts: { name: string; path: string; description: string; dateModified?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: opts.name,
    url: abs(opts.path),
    description: opts.description,
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    image: abs('/og-default.png'),
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript for live results',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@id': abs('/about/#author') },
    publisher: { '@id': abs('/#org') },
  };
}

export function articleLd(opts: { headline: string; path: string; description: string; dateModified: string; datePublished: string; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    url: abs(opts.path),
    mainEntityOfPage: abs(opts.path),
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    image: abs(opts.image ?? '/og-default.png'),
    inLanguage: 'en-US',
    author: { '@type': 'Person', '@id': abs('/about/#author'), name: AUTHOR.name, url: abs(AUTHOR.bioUrl) },
    publisher: { '@id': abs('/#org') },
  };
}

/** FAQPage markup. Note: Google no longer shows FAQ rich results; this is kept as valid, descriptive markup. */
export function faqLd(items: { q: string; a: string }[]) {
  const text = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: text(it.a) } })),
  };
}

export { SITE_NAME };
