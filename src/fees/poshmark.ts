// Poshmark US seller fees — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-07'; // re-checked Fee Policy + Shipping Policy; unchanged
export const sourceUrl = 'https://poshmark.com/terms?poshmark=fee-policy#fee-policy';
export const shippingSourceUrl = 'https://poshmark.com/terms?poshmark=shipping-policy#shipping-policy';

export const POSHMARK_FEES = {
  checkedOn,
  sourceUrl,
  threshold: 15, // sales under $15: flat fee; $15 and above: percentage
  flatFee: 2.95,
  rate: 0.2,
};
export type PoshmarkFees = typeof POSHMARK_FEES;
