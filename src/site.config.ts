// Single source of truth for site-wide values.
// Every value marked [EDIT] must be replaced with your real details before launch.

/** Year shown in calculator titles. Switch to 2027 on 1 January 2027 (one-line change). */
export const TITLE_YEAR = 2026;

export const SITE_NAME = 'Finvoix'; // brand name — must NOT contain platform trademarks
export const SITE_URL = 'https://finvoix.com'; // production URL, no trailing slash

/**
 * true = pages can be indexed by search engines (set 2026-12-09 at the owner's request).
 * false = every page is marked noindex (live but hidden from Google).
 */
export const INDEXABLE = true;
export const SITE_TAGLINE = 'Free fee and profit calculators for US online sellers';

export const AUTHOR = {
  name: 'Riley Bell',
  bioUrl: '/about/#author',
  jobTitle: 'Editor, Finvoix',
  /** Short factual bio shown in the author box. Add real experience/credentials only if true. */
  bio: 'Riley Bell builds and maintains the Finvoix fee calculators. Every rate on the site is checked by Riley against the platform’s own official fee page, recorded with its source and date, and re-checked when platforms change their fees.',
  sameAs: [] as string[], // [EDIT] optional: Riley's real LinkedIn / X profile URLs
};

export const ORG = {
  name: SITE_NAME,
  operator: 'Riley Bell', // person who runs the site (Terms & Conditions)
  email: 'contact@finvoix.com', // mail runs on Zoho (MX, SPF and DKIM live 2026-12-17)
  location: 'United States',
  governingLaw: 'the United States',
  /** Effective date shown on Privacy Policy and Terms & Conditions. */
  policiesEffective: { iso: '2026-12-08', text: 'December 8, 2026' },
};

/**
 * Google Tag Manager container ID (Google Analytics 4 is configured inside this container).
 * Empty = analytics OFF. When set, the Privacy and Cookie policies automatically describe Google Analytics.
 */
export const GTM_CONTAINER_ID = 'GTM-WXNV656B';
export const GA_ENABLED = /^GTM-[A-Z0-9]{4,}$/.test(GTM_CONTAINER_ID);
/** GA data retention chosen in Admin → Data collection → Data retention (2 or 14 months). */
export const GA_RETENTION_MONTHS = 14;
/** Date Google Analytics went live (shown as "Last updated" on the Privacy and Cookie policies). */
export const GA_SINCE = { iso: '2026-12-09', text: 'December 9, 2026' };

/** Default high end of the buyer sales-tax range when the buyer's state is unknown. User can change it. */
export const DEFAULT_TAX_RANGE = { min: 0, max: 10 };
