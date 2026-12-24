// Expected values hand-computed from PayPal's official US fee pages (docs/fee-sources.md).
import { describe, it, expect } from 'vitest';
import { calcPaypal } from '../src/calc/paypal';
import { solvePrice } from '../src/calc/core';

const fees = (a: number, type?: string, extra: object = {}) => calcPaypal({ amount: a, type, ...extra }).totalFees;

describe('PayPal — Checkout 3.49% + $0.49', () => {
  it('$1: 0.5249 -> 0.52', () => expect(fees(1)).toBe(0.52));
  it('$10: 0.84, payout 9.16', () => expect(calcPaypal({ amount: 10 }).payout).toBe(9.16));
  it('$40: 1.886 -> 1.89', () => expect(fees(40)).toBe(1.89));
  it('$100: 3.98, payout 96.02', () => expect(calcPaypal({ amount: 100 }).payout).toBe(96.02));
  it('$100 with $50 cost: profit 46.02', () => expect(calcPaypal({ amount: 100, itemCost: 50 }).profit).toBe(46.02));
  it('$0: no fee', () => expect(fees(0)).toBe(0));
});

describe('PayPal — other payment types', () => {
  it('goods & services $100: 2.99', () => expect(fees(100, 'goodsServices')).toBe(2.99));
  it('goods & services $1,000: 29.90', () => expect(fees(1000, 'goodsServices')).toBe(29.9));
  it('standard cards $100: 2.99 + 0.49 = 3.48', () => expect(fees(100, 'cards')).toBe(3.48));
  it('Pay Later $100: 4.99 + 0.49 = 5.48', () => expect(fees(100, 'payLater')).toBe(5.48));
  it('QR $10: 0.229 + 0.09 = 0.32', () => expect(fees(10, 'qr')).toBe(0.32));
  it('QR $100: 2.38', () => expect(fees(100, 'qr')).toBe(2.38));
  it('Advanced cards $100: 2.89 + 0.29 = 3.18', () => expect(fees(100, 'advancedCards')).toBe(3.18));
  it('Card present $100: 2.38; manual entry $100: 3.58', () => {
    expect(fees(100, 'cardPresent')).toBe(2.38);
    expect(fees(100, 'manualCard')).toBe(3.58);
  });
  it('Micropayments $5: 0.2495 + 0.09 = 0.34', () => expect(fees(5, 'micropayments')).toBe(0.34));
});

describe('PayPal — invoice Pay by Bank (1%, max $10)', () => {
  it('$100: 1.00', () => expect(fees(100, 'invoiceBank')).toBe(1));
  it('$999: 9.99', () => expect(fees(999, 'invoiceBank')).toBe(9.99));
  it('$1,000: 10.00', () => expect(fees(1000, 'invoiceBank')).toBe(10));
  it('$2,000: 10.00 (cap)', () => expect(fees(2000, 'invoiceBank')).toBe(10));
});

describe('PayPal — international (+1.50%)', () => {
  it('Checkout $100: 3.98 + 1.50 = 5.48', () => expect(fees(100, 'checkout', { international: true })).toBe(5.48));
  it('Goods & services $100: 2.99 + 1.50 = 4.49', () => expect(fees(100, 'goodsServices', { international: true })).toBe(4.49));
  it('QR $100: 2.38 + 1.50 = 3.88 (listed as a commercial transaction)', () => expect(fees(100, 'qr', { international: true })).toBe(3.88));
  it('not applied in person at the POS: $100 -> 2.38', () => expect(fees(100, 'cardPresent', { international: true })).toBe(2.38));
});

describe('PayPal — business instant transfer (1.5%, min $0.50)', () => {
  it('Checkout $100: net 96.02 x 1.5% = 1.44 -> 5.42', () => expect(fees(100, 'checkout', { instantTransfer: true })).toBe(5.42));
  it('G&S $20: 0.60 + min 0.50 = 1.10', () => expect(fees(20, 'goodsServices', { instantTransfer: true })).toBe(1.1));
});

describe('PayPal — reverse mode', () => {
  it('G&S: receive $100 -> $103.08', () => expect(solvePrice((p) => calcPaypal({ amount: p, type: 'goodsServices' }), 100, 'payout')).toBe(103.08));
  it('Checkout: receive $100 -> $104.12 (104.11 gives 99.99)', () => expect(solvePrice((p) => calcPaypal({ amount: p }), 100, 'payout')).toBe(104.12));
});
