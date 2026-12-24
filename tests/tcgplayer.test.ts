// Expected values hand-computed from TCGplayer's official rules (docs/fee-sources.md):
// commission 10.75% of item (cap $75 per item) + 10.75% of shipping (no cap);
// transaction 2.5% of items + shipping + tax + $0.30 (international 3.5% + $0.30); bankers rounding.
import { describe, it, expect } from 'vitest';
import { calcTcgplayer } from '../src/calc/tcgplayer';
import { solvePrice, roundCentsBankers } from '../src/calc/core';

const fees = (r: ReturnType<typeof calcTcgplayer>) => r.totalFees;

describe('TCGplayer — official worked example', () => {
  it('$65.31 + $0.99 shipping + 7% tax: 7.02 + 0.11 + 2.07 = 9.20', () => {
    const r = calcTcgplayer({ price: 65.31, shipping: 0.99, taxRate: 0.07 });
    expect(r.lines.map((l) => l.amount)).toEqual([7.02, 0.11, 2.07]);
    expect(fees(r)).toBe(9.2);
  });
});

describe('TCGplayer — bankers rounding', () => {
  it('helper: 0.325 -> 0.32, 0.375 -> 0.38, 1.075 -> 1.08', () => {
    expect(roundCentsBankers(0.325)).toBe(0.32);
    expect(roundCentsBankers(0.375)).toBe(0.38);
    expect(roundCentsBankers(1.075)).toBe(1.08);
  });
  it('$1: 0.11 + 0.325 -> 0.32 = 0.43', () => expect(fees(calcTcgplayer({ price: 1 }))).toBe(0.43));
  it('$2: 0.215 -> 0.22 + 0.35 = 0.57', () => expect(fees(calcTcgplayer({ price: 2 }))).toBe(0.57));
  it('$3: 0.32 + 0.375 -> 0.38 = 0.70', () => expect(fees(calcTcgplayer({ price: 3 }))).toBe(0.7));
  it('$5: 0.54 + 0.425 -> 0.42 = 0.96', () => expect(fees(calcTcgplayer({ price: 5 }))).toBe(0.96));
  it('$10: 1.075 -> 1.08 + 0.55 = 1.63, payout 8.37', () => expect(calcTcgplayer({ price: 10 }).payout).toBe(8.37));
});

describe('TCGplayer — typical orders', () => {
  it('$25 + $5 shipping: 2.69 + 0.54 + 1.05 = 4.28, payout 25.72', () => {
    const r = calcTcgplayer({ price: 25, shipping: 5 });
    expect(fees(r)).toBe(4.28);
    expect(r.payout).toBe(25.72);
  });
  it('$50 at 10% tax: 5.375 -> 5.38 + 1.675 -> 1.68 = 7.06', () => expect(fees(calcTcgplayer({ price: 50, taxRate: 0.1 }))).toBe(7.06));
  it('$100: 10.75 + 2.80 = 13.55, payout 86.45', () => expect(calcTcgplayer({ price: 100 }).payout).toBe(86.45));
  it('$20, cost 8, label 1: fees 2.95, profit 8.05', () => expect(calcTcgplayer({ price: 20, itemCost: 8, labelCost: 1 }).profit).toBe(8.05));
  it('$0: no fees', () => expect(fees(calcTcgplayer({ price: 0 }))).toBe(0));
});

describe('TCGplayer — $75 per-item commission cap', () => {
  it('$697.67 (just below cap): 75.00 + 17.74 = 92.74', () => expect(fees(calcTcgplayer({ price: 697.67 }))).toBe(92.74));
  it('$700 (above cap): 75 + 17.80 = 92.80', () => expect(fees(calcTcgplayer({ price: 700 }))).toBe(92.8));
  it('$1,000: 75 + 25.30 = 100.30', () => expect(fees(calcTcgplayer({ price: 1000 }))).toBe(100.3));
  it('$2,000 + $10 shipping: 75 + 1.08 (no cap on shipping) + 50.55 = 126.63', () =>
    expect(fees(calcTcgplayer({ price: 2000, shipping: 10 }))).toBe(126.63));
  it('2 x $1,000 cards: cap applies to each = 150 + 50.30 = 200.30', () => expect(fees(calcTcgplayer({ price: 1000, quantity: 2 }))).toBe(200.3));
});

describe('TCGplayer — fee bases and international', () => {
  it('tax in transaction fee: $100 at 10% -> 3.05', () =>
    expect(calcTcgplayer({ price: 100, taxRate: 0.1 }).lines.find((l) => l.label === 'Transaction fee')?.amount).toBe(3.05));
  it('tax not in commission: $100 at 10% -> 10.75', () => expect(calcTcgplayer({ price: 100, taxRate: 0.1 }).lines[0].amount).toBe(10.75));
  it('international $100: 10.75 + 3.80 = 14.55', () => expect(fees(calcTcgplayer({ price: 100, international: true }))).toBe(14.55));
});

describe('TCGplayer — reverse mode', () => {
  it('payout $86.45 -> $100.00', () => expect(solvePrice((p) => calcTcgplayer({ price: p }), 86.45, 'payout')).toBe(100));
  it('profit $10 with cost 5 -> $17.64 (17.63 gives 14.99 payout)', () =>
    expect(solvePrice((p) => calcTcgplayer({ price: p, itemCost: 5 }), 10, 'profit')).toBe(17.64));
});
