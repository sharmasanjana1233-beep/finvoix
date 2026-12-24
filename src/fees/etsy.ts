// Etsy US seller fees — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-06'; // re-checked: Fees policy (05 Oct 2026) + Payments policy (24 Nov 2026); unchanged
export const sourceUrl = 'https://www.etsy.com/legal/fees/';
export const paymentsSourceUrl = 'https://www.etsy.com/legal/etsy-payments/';
export const offsiteAdsSourceUrl = 'https://help.etsy.com/hc/en-us/articles/360000338367-How-Etsy-s-Offsite-Ads-Work';

export const ETSY_FEES = {
  checkedOn,
  sourceUrl,
  listingFee: 0.2, // per listing / per auto-renewal after each multi-quantity sale
  transactionRate: 0.065, // on item price + shipping (+ gift wrap); US: not on sales tax
  processing: { rate: 0.03, fixed: 0.25 }, // US bank account; on total incl. shipping and sales tax
  offsiteAds: { standardRate: 0.15, highVolumeRate: 0.12, capPerOrder: 100, threshold: 10000 }, // base excludes US sales tax
};
export type EtsyFees = typeof ETSY_FEES;
