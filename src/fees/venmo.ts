// Venmo US fees — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-16'; // re-read venmo.com/resources/our-fees and /legal/fees; unchanged
export const sourceUrl = 'https://venmo.com/resources/our-fees/';
export const agreementUrl = 'https://venmo.com/legal/us-user-agreement'; // refunds, goods and services rule; effective Aug 24, 2026
export const limitsUrl = 'https://help.venmo.com/hc/en-us/articles/221010968'; // personal account limits

export const VENMO_FEES = {
  checkedOn,
  sourceUrl,
  receive: {
    goodsServices: { label: 'Personal account – goods & services payment', rate: 0.0299, fixed: 0 },
    business: { label: 'Business profile payment', rate: 0.019, fixed: 0.1 },
    tapToPay: { label: 'Business profile – Tap to Pay', rate: 0.0229, fixed: 0.09 },
    charity: { label: 'Charity profile payment', rate: 0.019, fixed: 0.1 },
    friends: { label: 'Personal payment between friends (no fee)', rate: 0, fixed: 0 },
  },
  instantTransfer: { rate: 0.0175, min: 0.25, max: 25 },
  creditCardSendRate: 0.03, // sending to a Venmo or US PayPal account funded by credit card
  sendToNonUsPayPal: { rate: 0.05, min: 0.99, max: 4.99 }, // from balance/debit/bank; + creditCardSendRate if card-funded
};
export type VenmoFees = typeof VENMO_FEES;
