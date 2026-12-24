// Mercari US seller fees — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-07'; // re-checked article 169 (Updated 10/23/2026); unchanged
export const sourceUrl = 'https://www.mercari.com/us/help_center/article/169/';
export const faqSourceUrl = 'https://www.mercari.com/us/help_center/article/2518/';

export const MERCARI_FEES = {
  checkedOn,
  sourceUrl,
  sellingRate: 0.1, // on item price + buyer-paid shipping (listings created/updated on or after Jan 6, 2025)
  paymentProcessing: 0, // none under the current structure
  instantPayFee: 3, // flat per cash-out
  directDepositFee: 0,
};
export type MercariFees = typeof MERCARI_FEES;
