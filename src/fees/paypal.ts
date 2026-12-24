// PayPal US fees — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-17'; // re-read merchant (Last Updated Nov 4, 2026) and consumer (May 19, 2026) pages; rates unchanged
export const sourceUrl = 'https://www.paypal.com/us/business/paypal-business-fees'; // Last Updated: November 4, 2026
export const consumerSourceUrl = 'https://www.paypal.com/us/digital-wallet/paypal-consumer-fees'; // Last Updated: May 19, 2026

export interface PaypalRate {
  label: string;
  rate: number;
  fixed: number;
  cap?: number;
  /** International commercial +1.50% is listed for this type on PayPal's page */
  international: boolean;
}

export const types: Record<string, PaypalRate> = {
  goodsServices: { label: 'Goods and services', rate: 0.0299, fixed: 0, international: true },
  checkout: { label: 'PayPal Checkout / Guest / Pay with Venmo', rate: 0.0349, fixed: 0.49, international: true },
  cards: { label: 'Standard credit & debit card payments', rate: 0.0299, fixed: 0.49, international: true },
  payLater: { label: 'Pay Later', rate: 0.0499, fixed: 0.49, international: true },
  advancedCards: { label: 'Advanced credit & debit card payments', rate: 0.0289, fixed: 0.29, international: true },
  micropayments: { label: 'Micropayments', rate: 0.0499, fixed: 0.09, international: true },
  qr: { label: 'QR code transactions', rate: 0.0229, fixed: 0.09, international: true },
  cardPresent: { label: 'In person (PayPal POS), card present', rate: 0.0229, fixed: 0.09, international: false },
  manualCard: { label: 'In person (PayPal POS), manual card entry', rate: 0.0349, fixed: 0.09, international: false },
  invoiceBank: { label: 'Invoice paid by bank (Pay by Bank)', rate: 0.01, fixed: 0, cap: 10, international: false },
  donations: { label: 'Donations (Donate button)', rate: 0.0289, fixed: 0.49, international: true },
  charity: { label: 'Confirmed charity (PayPal approval needed)', rate: 0.0199, fixed: 0.49, international: true },
};

export const PAYPAL_FEES = {
  checkedOn,
  sourceUrl,
  types,
  internationalAddOn: 0.015,
  instantTransferBusiness: { rate: 0.015, min: 0.5, max: Infinity }, // no maximum listed
  instantTransferPersonal: { rate: 0.0175, min: 0.25, max: 25 },
  /** Friends and family, US accounts. Balance or bank: free. Abroad adds 5% (min $0.99, max $4.99). */
  personalSend: { card: { rate: 0.029, fixed: 0.3 }, abroad: { rate: 0.05, min: 0.99, max: 4.99 } },
};
export type PaypalFees = typeof PAYPAL_FEES;
