// Expected values are hand-computed from eBay's official rules (docs/fee-sources.md), not from code output.
// FVF base = item + shipping + sales tax. Per-order fee $0.30 if order total <= $10, else $0.40.
import { describe, it, expect } from 'vitest';
import { calcEbay, ebayBreakpoints } from '../src/calc/ebay';
import { solvePrice } from '../src/calc/core';

const fees = (r: ReturnType<typeof calcEbay>) => r.totalFees;
const line = (r: ReturnType<typeof calcEbay>, label: string) => r.lines.find((l) => l.label === label)?.amount;

describe('eBay — official worked examples (selling-fees help page id=4822)', () => {
  // eBay: "$424 is the total amount of the sale (includes 6% sales tax)"; FVF "(13.6% of $424, + $0.40)" = $58.06
  it('$400 smartphone, free shipping, 6% tax: FVF + per-order = $58.06', () =>
    expect(fees(calcEbay({ price: 400, taxRate: 0.06 }))).toBe(58.06));
  // eBay: total $10,070 incl. 6% tax; "(13.25% of $7,500, + 2.35% of $2,570, + $0.40)" = $1,054.55
  it('$9,500 trading card, free shipping, 6% tax: $1,054.55', () =>
    expect(fees(calcEbay({ price: 9500, taxRate: 0.06, category: 'cards' }))).toBe(1054.55));
});

describe('eBay — official worked examples (Store selling fees page id=4809)', () => {
  // Basic Store handbag: total $424 incl. 6% tax; "13% of $424 + $0.40" = $55.52
  it('Basic Store, $400 handbag, 6% tax: $55.52', () =>
    expect(fees(calcEbay({ price: 400, taxRate: 0.06, category: 'bags', store: 'basic' }))).toBe(55.52));
  // Starter Store ski jacket: total $68.90 incl. 6% tax; "13.6% of $68.90 + $0.40" = $9.77
  it('Starter Store, $65 ski jacket, 6% tax: $9.77', () =>
    expect(fees(calcEbay({ price: 65, taxRate: 0.06, store: 'starter' }))).toBe(9.77));
});

describe('eBay — small orders and per-order fee boundary', () => {
  it('$5 item: 13.6% = 0.68 + 0.30 = 0.98', () => {
    const r = calcEbay({ price: 5 });
    expect(fees(r)).toBe(0.98);
    expect(r.payout).toBe(4.02);
  });
  it('$10.00 exactly: 1.36 + 0.30 = 1.66', () => expect(fees(calcEbay({ price: 10 }))).toBe(1.66));
  it('$10.01: 1.36136 -> 1.36 + 0.40 = 1.76', () => {
    const r = calcEbay({ price: 10.01 });
    expect(fees(r)).toBe(1.76);
    expect(r.payout).toBe(8.25);
  });
  it('$8 + $3 shipping = $11 total -> per-order $0.40; FVF 1.496 -> 1.50', () => {
    const r = calcEbay({ price: 8, shipping: 3 });
    expect(line(r, 'Per-order fee')).toBe(0.4);
    expect(fees(r)).toBe(1.9);
  });
});

describe('eBay — typical sales', () => {
  it('$25 + $5 shipping, item cost $10, label $4.50: fees 4.48, payout 25.52, profit 11.02', () => {
    const r = calcEbay({ price: 25, shipping: 5, itemCost: 10, labelCost: 4.5 });
    expect(fees(r)).toBe(4.48);
    expect(r.payout).toBe(25.52);
    expect(r.profit).toBe(11.02);
  });
  it('$50 with 10% tax: base 55 -> FVF 7.48 + 0.40 = 7.88, payout 42.12, buyer pays 55', () => {
    const r = calcEbay({ price: 50, taxRate: 0.1 });
    expect(fees(r)).toBe(7.88);
    expect(r.payout).toBe(42.12);
    expect(r.buyerTotal).toBe(55);
  });
  it('$100, no tax: 13.60 + 0.40 = 14.00', () => expect(fees(calcEbay({ price: 100 }))).toBe(14));
  it('$100 + $10 shipping + 8% tax: base 118.80 -> FVF 16.16 + 0.40 = 16.56, payout 93.44', () => {
    const r = calcEbay({ price: 100, shipping: 10, taxRate: 0.08 });
    expect(fees(r)).toBe(16.56);
    expect(r.payout).toBe(93.44);
  });
  it('free shipping $20 item, cost 5, label 5: fees 3.12, profit 6.88', () => {
    const r = calcEbay({ price: 20, itemCost: 5, labelCost: 5 });
    expect(fees(r)).toBe(3.12);
    expect(r.profit).toBe(6.88);
  });
});

describe('eBay — tier boundaries (most categories, $7,500)', () => {
  it('$7,499.99: 1019.99864 -> 1020.00 + 0.40', () => expect(fees(calcEbay({ price: 7499.99 }))).toBe(1020.4));
  it('$7,500.00: 1020.00 + 0.40', () => expect(fees(calcEbay({ price: 7500 }))).toBe(1020.4));
  it('$7,600: 1020 + 100 x 2.35% = 1022.35 + 0.40', () => expect(fees(calcEbay({ price: 7600 }))).toBe(1022.75));
  it('Store most categories $2,600: 317.50 + 2.35 + 0.40 = 320.25', () =>
    expect(fees(calcEbay({ price: 2600, store: 'basic' }))).toBe(320.25));
  it('Starter Store uses non-Store rates: $100 -> 14.00', () => expect(fees(calcEbay({ price: 100, store: 'starter' }))).toBe(14));
});

describe('eBay — categories', () => {
  it('Books $20: 15.3% = 3.06 + 0.40 = 3.46', () => expect(fees(calcEbay({ price: 20, category: 'books' }))).toBe(3.46));
  it('Trading cards, Store, $100: 12.35 + 0.40 = 12.75', () =>
    expect(fees(calcEbay({ price: 100, category: 'cards', store: 'basic' }))).toBe(12.75));
  it('Coins, Store, $5,000: 4000 x 9% + 1000 x 2.35% = 383.50 + 0.40', () =>
    expect(fees(calcEbay({ price: 5000, category: 'coins', store: 'basic' }))).toBe(383.9));
  it('Watches $2,000: 150 + 65 = 215 + 0.40', () => expect(fees(calcEbay({ price: 2000, category: 'watches' }))).toBe(215.4));
  it('Watches $10,000: 150 + 422.50 + 75 = 647.50 + 0.40', () =>
    expect(fees(calcEbay({ price: 10000, category: 'watches' }))).toBe(647.9));
  it('Heavy equipment $20,000: 450 + 25 = 475 + 0.40', () => expect(fees(calcEbay({ price: 20000, category: 'heavy' }))).toBe(475.4));
  it('NFT $50: 5% = 2.50 + 0.40', () => expect(fees(calcEbay({ price: 50, category: 'nft' }))).toBe(2.9));
  it('Store electronics $200: 9.35% = 18.70 + 0.40', () =>
    expect(fees(calcEbay({ price: 200, category: 'electronics', store: 'basic' }))).toBe(19.1));
});

describe('eBay — whole-amount threshold categories', () => {
  it('Sneakers $150: 8% = 12.00, no per-order fee', () => {
    const r = calcEbay({ price: 150, category: 'sneakers' });
    expect(fees(r)).toBe(12);
    expect(line(r, 'Per-order fee')).toBeUndefined();
  });
  it('Sneakers $149.99: 13.6% = 20.40 + 0.40 = 20.80', () => expect(fees(calcEbay({ price: 149.99, category: 'sneakers' }))).toBe(20.8));
  it('Bags $2,000: 15% = 300 + 0.40', () => expect(fees(calcEbay({ price: 2000, category: 'bags' }))).toBe(300.4));
  it('Bags $2,000.01: 9% = 180.00 + 0.40', () => expect(fees(calcEbay({ price: 2000.01, category: 'bags' }))).toBe(180.4));
});

describe('eBay — promotions and international', () => {
  it('Promoted 5% on $100 + $10 ship: FVF 14.96 + ad 5.50 + 0.40 = 20.86, payout 89.14', () => {
    const r = calcEbay({ price: 100, shipping: 10, promotedRate: 0.05 });
    expect(fees(r)).toBe(20.86);
    expect(r.payout).toBe(89.14);
  });
  it('International $100: + 1.65% = 1.65 -> 15.65', () => expect(fees(calcEbay({ price: 100, international: true }))).toBe(15.65));
});

describe('eBay — reverse mode', () => {
  it('payout target $86, no tax -> price $100.00', () => {
    const p = solvePrice((x) => calcEbay({ price: x }), 86, 'payout', ebayBreakpoints(0, 0));
    expect(p).toBe(100);
  });
  it('profit target $20 with cost 10 + label 5 -> $40.97 (40.96 gives 34.99 payout)', () => {
    const p = solvePrice((x) => calcEbay({ price: x, itemCost: 10, labelCost: 5 }), 20, 'profit', ebayBreakpoints(0, 0));
    expect(p).toBe(40.97);
  });
});
