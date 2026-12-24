// Stripe US standard pricing — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-17'; // re-read stripe.com/pricing and /payments/pricing (en-US); unchanged
export const sourceUrl = 'https://stripe.com/pricing';
export const paymentsPricingUrl = 'https://stripe.com/payments/pricing';
export const invoicingUrl = 'https://stripe.com/invoicing/pricing';
export const subscriptionsUrl = 'https://stripe.com/billing/subscriptions/pricing';
export const methodsUrl = 'https://stripe.com/pricing/local-payment-methods';
export const surchargeUrl = 'https://docs.stripe.com/payments/cards/surcharge';

export const STRIPE_FEES = {
  checkedOn,
  sourceUrl,
  card: { rate: 0.029, fixed: 0.3 }, // online, domestic cards
  manualEntryAddOn: 0.005,
  internationalAddOn: 0.015,
  currencyConversionAddOn: 0.01,
  ach: { rate: 0.008, cap: 5 },
  terminal: { rate: 0.027, fixed: 0.05, internationalAddOn: 0.015, tapToPayPerAuth: 0.1 },
  instantPayout: { rate: 0.015, min: 0.5 },
  disputeFee: 15,
  service: { invoice: 0.004, invoicePlus: 0.005, subscription: 0.007 }, // on top of the payment fee; pay-as-you-go
};
export type StripeFees = typeof STRIPE_FEES;
