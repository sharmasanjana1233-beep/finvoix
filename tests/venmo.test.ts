// Expected values hand-computed from Venmo's official fee page (docs/fee-sources.md):
// goods & services 2.99%; business profile 1.9% + $0.10; Tap to Pay 2.29% + $0.09;
// Instant Transfer 1.75% of the amount moved, min $0.25, max $25.
import { describe, it, expect } from 'vitest';
import { calcVenmo, venmoSendFee } from '../src/calc/venmo';
import { solvePrice } from '../src/calc/core';

describe('Venmo — goods & services (personal)', () => {
  it('$5: 0.1495 -> 0.15', () => expect(calcVenmo({ amount: 5 }).payout).toBe(4.85));
  it('$10: 0.30, payout 9.70', () => expect(calcVenmo({ amount: 10 }).payout).toBe(9.7));
  it('$40: 1.196 -> 1.20', () => expect(calcVenmo({ amount: 40 }).totalFees).toBe(1.2));
  it('$100: 2.99, payout 97.01', () => expect(calcVenmo({ amount: 100 }).payout).toBe(97.01));
  it('$1,000: 29.90', () => expect(calcVenmo({ amount: 1000 }).totalFees).toBe(29.9));
  it('$60 with $30 cost: fee 1.79, profit 28.21', () => {
    const r = calcVenmo({ amount: 60, itemCost: 30 });
    expect(r.totalFees).toBe(1.79);
    expect(r.profit).toBe(28.21);
    expect(r.roi).toBeCloseTo(28.21 / 30, 10);
  });
});

describe('Venmo — business profile and Tap to Pay', () => {
  it('business $1: 0.019 + 0.10 = 0.12', () => expect(calcVenmo({ amount: 1, type: 'business' }).totalFees).toBe(0.12));
  it('business $10: 0.29', () => expect(calcVenmo({ amount: 10, type: 'business' }).totalFees).toBe(0.29));
  it('business $100: 2.00, payout 98.00', () => expect(calcVenmo({ amount: 100, type: 'business' }).payout).toBe(98));
  it('business $2,500: 47.50 + 0.10 = 47.60', () => expect(calcVenmo({ amount: 2500, type: 'business' }).totalFees).toBe(47.6));
  it('Tap to Pay $100: 2.29 + 0.09 = 2.38', () => expect(calcVenmo({ amount: 100, type: 'tapToPay' }).totalFees).toBe(2.38));
  it('Tap to Pay $20: 0.458 + 0.09 = 0.55', () => expect(calcVenmo({ amount: 20, type: 'tapToPay' }).totalFees).toBe(0.55));
  it('friends payment: no fee', () => expect(calcVenmo({ amount: 100, type: 'friends' }).totalFees).toBe(0));
  it('$0 business payment: no fixed fee charged', () => expect(calcVenmo({ amount: 0, type: 'business' }).totalFees).toBe(0));
});

describe('Venmo — Instant Transfer (min $0.25, max $25)', () => {
  it('personal $10: net 9.70 x 1.75% = 0.17 -> min 0.25; payout 9.45', () => {
    const r = calcVenmo({ amount: 10, instantTransfer: true });
    expect(r.totalFees).toBe(0.55);
    expect(r.payout).toBe(9.45);
  });
  it('business $14: 0.37 + min 0.25 = 0.62', () => expect(calcVenmo({ amount: 14, type: 'business', instantTransfer: true }).totalFees).toBe(0.62));
  it('business $20: 0.48 + 19.52 x 1.75% = 0.34 -> 0.82', () => expect(calcVenmo({ amount: 20, type: 'business', instantTransfer: true }).totalFees).toBe(0.82));
  it('personal $100: 2.99 + 97.01 x 1.75% = 1.70 -> 4.69, payout 95.31', () => {
    const r = calcVenmo({ amount: 100, instantTransfer: true });
    expect(r.totalFees).toBe(4.69);
    expect(r.payout).toBe(95.31);
  });
  it('business $1,500: 28.60 + capped 25 = 53.60', () => expect(calcVenmo({ amount: 1500, type: 'business', instantTransfer: true }).totalFees).toBe(53.6));
  it('personal $2,000: 59.80 + capped 25 = 84.80', () => expect(calcVenmo({ amount: 2000, instantTransfer: true }).payout).toBe(1915.2));
});

// Sending (fee paid by the sender), from Venmo's fee page: balance/debit/bank to Venmo or US PayPal $0;
// credit card 3.00%; to a non-US PayPal account 5.00% (min $0.99, max $4.99), + 3.00% if card-funded.
describe('Venmo — sending money (sender pays)', () => {
  it('$2,000 from balance/bank/debit: $0', () => expect(venmoSendFee(2000, 'balance')).toBe(0));
  it('$2,000 with a credit card: 3% = $60.00', () => expect(venmoSendFee(2000, 'creditCard')).toBe(60));
  it('$400 with a credit card: $12.00', () => expect(venmoSendFee(400, 'creditCard')).toBe(12));
  it('$10 to non-US PayPal from balance: 5% = 0.50 -> min $0.99', () => expect(venmoSendFee(10, 'balance', true)).toBe(0.99));
  it('$50 to non-US PayPal from balance: 5% = $2.50', () => expect(venmoSendFee(50, 'balance', true)).toBe(2.5));
  it('$500 to non-US PayPal from balance: capped at $4.99', () => expect(venmoSendFee(500, 'balance', true)).toBe(4.99));
  it('$500 to non-US PayPal by credit card: 4.99 + 15.00 = $19.99', () => expect(venmoSendFee(500, 'creditCard', true)).toBe(19.99));
  it('$0: no fee', () => expect(venmoSendFee(0, 'creditCard', true)).toBe(0));
});

describe('Venmo — reverse mode', () => {
  it('personal: receive $100 net -> ask $103.08', () => expect(solvePrice((p) => calcVenmo({ amount: p }), 100, 'payout')).toBe(103.08));
  it('business: receive $100 net -> ask $102.04', () =>
    expect(solvePrice((p) => calcVenmo({ amount: p, type: 'business' }), 100, 'payout')).toBe(102.04));
});
