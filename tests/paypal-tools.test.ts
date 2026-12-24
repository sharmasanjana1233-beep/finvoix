import { describe, expect, it } from 'vitest';
import { calcPaypal, paypalInstantFee, paypalSendFee } from '../src/calc/paypal';
import { solvePrice } from '../src/calc/core';
import { paypalExtras, paypalMoveHtml } from '../src/client/paypal-extras';

const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// Worked out by hand from PayPal's US merchant and consumer fee pages (docs/fee-sources.md, 2026-12-17).
describe('donations and charities', () => {
  it('$100 donation: 2.89 + 0.49', () => expect(calcPaypal({ amount: 100, type: 'donations' }).totalFees).toBe(3.38));
  it('$100 charity: 1.99 + 0.49', () => expect(calcPaypal({ amount: 100, type: 'charity' }).totalFees).toBe(2.48));
  it('$100 donation from abroad: 3.38 + 1.50', () => expect(calcPaypal({ amount: 100, type: 'donations', international: true }).totalFees).toBe(4.88));
});

describe('goods and services on the amounts people search', () => {
  it.each([[400, 11.96], [1000, 29.9], [2500, 74.75], [3000, 89.7], [5000, 149.5]])('$%d', (amount, fee) =>
    expect(calcPaypal({ amount, type: 'goodsServices' }).totalFees).toBe(fee));
  // 1000 / 0.9701 = 1030.8216 -> 1030.82: fee 30.8215 -> 999.9985 -> $1,000.00
  it('reverse: receive $1,000 -> $1,030.82', () => expect(solvePrice((p) => calcPaypal({ amount: p, type: 'goodsServices' }), 1000, 'payout')).toBe(1030.82));
});

describe('instant transfers', () => {
  it.each([[800, 14], [10, 0.25], [100, 1.75], [1428, 24.99], [1429, 25], [5000, 25]])('personal $%d', (a, f) => expect(paypalInstantFee(a, 'personal')).toBe(f));
  it.each([[800, 12], [20, 0.5], [5000, 75]])('business $%d (no maximum)', (a, f) => expect(paypalInstantFee(a, 'business')).toBe(f));
  // G&S $100: 2.99, then 97.01 x 1.75% = 1.6977 -> 4.6877
  it('inside the main calculator, personal', () => expect(calcPaypal({ amount: 100, type: 'goodsServices', instantTransfer: 'personal' }).totalFees).toBe(4.69));
  // 2,000: 59.80, then 1,940.20 x 1.75% = 33.95 -> capped at 25
  it('personal cap applies', () => expect(calcPaypal({ amount: 2000, type: 'goodsServices', instantTransfer: 'personal' }).totalFees).toBe(84.8));
  it('"none" adds nothing', () => expect(calcPaypal({ amount: 100, instantTransfer: 'none' }).totalFees).toBe(3.98));
});

describe('friends and family', () => {
  it('bank or balance in the US: free', () => expect(paypalSendFee(3000, 'bank', false)).toBe(0));
  it.each([[100, 3.2], [1000, 29.3], [3000, 87.3]])('card in the US $%d', (a, f) => expect(paypalSendFee(a, 'card', false)).toBe(f));
  it.each([[10, 0.99], [50, 2.5], [100, 4.99], [1000, 4.99]])('abroad from bank $%d (5%%, 0.99 to 4.99)', (a, f) => expect(paypalSendFee(a, 'bank', true)).toBe(f));
  it('abroad by card $100: 3.20 + 4.99', () => expect(paypalSendFee(100, 'card', true)).toBe(8.19));
});

describe('result text', () => {
  it('card send', () => expect(text(paypalMoveHtml(1000, 'card'))).toContain('PayPal fee $29.30 You pay in total $1,029.30'));
  it('cash out', () => expect(text(paypalMoveHtml(800, 'personal'))).toContain('PayPal fee $14.00 Arrives in your account $786.00'));
  it('empty and tiny amounts', () => {
    expect(text(paypalMoveHtml(0, 'card'))).toContain('Enter an amount');
    expect(text(paypalMoveHtml(0.2, 'personal'))).toContain('too small');
  });
  it('goods and services shows Checkout', () => expect(paypalExtras({ amount: 100, type: 'goodsServices' })!.map((e) => e.value)).toEqual(['2.99%', 'You keep $96.02']));
  it('Checkout shows goods and services', () => expect(paypalExtras({ amount: 100, type: 'checkout' })!.map((e) => e.value)).toEqual(['3.98%', 'You keep $97.01']));
});
