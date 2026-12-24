// Expected values hand-computed from each platform's official rules (see the platform test files):
// max buy = payout - label - other costs - target profit, or (payout - label - other) / (1 + ROI); rounded down to the cent.
import { describe, it, expect } from 'vitest';
import { maxBuyPrice } from '../src/calc/maxbuy';
import { calcEbay } from '../src/calc/ebay';

describe('Max buy — eBay', () => {
  it('$100, label 5, profit 20: payout 86.00 -> 61.00', () => expect(maxBuyPrice({ platform: 'ebay', price: 100, labelCost: 5, targetProfit: 20 }).maxBuy).toBe(61));
  it('$100, label 5, ROI 50%: 81 / 1.5 = 54.00', () => expect(maxBuyPrice({ platform: 'ebay', price: 100, labelCost: 5, targetRoi: 0.5 }).maxBuy).toBe(54));
  it('both targets: the stricter one wins (54.00)', () => expect(maxBuyPrice({ platform: 'ebay', price: 100, labelCost: 5, targetProfit: 20, targetRoi: 0.5 }).maxBuy).toBe(54));
  it('$50 at 10% tax: payout 42.12, profit 10 -> 32.12', () => expect(maxBuyPrice({ platform: 'ebay', price: 50, taxRate: 0.1, targetProfit: 10 }).maxBuy).toBe(32.12));
  it('$10: payout 8.34, profit 5 -> 3.34', () => expect(maxBuyPrice({ platform: 'ebay', price: 10, targetProfit: 5 }).maxBuy).toBe(3.34));
  it('$25 + $5 shipping, label 4.50, profit 10: 25.52 - 14.50 = 11.02', () => expect(maxBuyPrice({ platform: 'ebay', price: 25, shipping: 5, labelCost: 4.5, targetProfit: 10 }).maxBuy).toBe(11.02));
  it('other costs: $100, label 5, other 3, profit 20 -> 58.00', () => expect(maxBuyPrice({ platform: 'ebay', price: 100, labelCost: 5, otherCosts: 3, targetProfit: 20 }).maxBuy).toBe(58));
  it('zero target: $100 -> 86.00', () => expect(maxBuyPrice({ platform: 'ebay', price: 100, targetProfit: 0 }).maxBuy).toBe(86));
  it('$10,000: payout 8,920.85, profit 1,000 -> 7,920.85', () => expect(maxBuyPrice({ platform: 'ebay', price: 10000, targetProfit: 1000 }).maxBuy).toBe(7920.85));
  it('buying at the max gives exactly the target profit', () => expect(calcEbay({ price: 100, itemCost: 61, labelCost: 5 }).profit).toBe(20));
  it('buying at the max gives exactly the target ROI', () => expect(calcEbay({ price: 100, itemCost: 54, labelCost: 5 }).roi).toBeCloseTo(0.5, 10));
});

describe('Max buy — other platforms', () => {
  it('Etsy $100, label 5, profit 30: payout 90.05 -> 55.05', () => expect(maxBuyPrice({ platform: 'etsy', price: 100, labelCost: 5, targetProfit: 30 }).maxBuy).toBe(55.05));
  it('Etsy $100, label 5, ROI 100%: 85.05 / 2 = 42.525 -> 42.52 (rounded down)', () => expect(maxBuyPrice({ platform: 'etsy', price: 100, labelCost: 5, targetRoi: 1 }).maxBuy).toBe(42.52));
  it('Whatnot $100 (Other 8%): payout 88.80, profit 20 -> 68.80', () => expect(maxBuyPrice({ platform: 'whatnot', price: 100, targetProfit: 20 }).maxBuy).toBe(68.8));
  it('Poshmark $40: payout 32, profit 10 -> 22.00', () => expect(maxBuyPrice({ platform: 'poshmark', price: 40, targetProfit: 10 }).maxBuy).toBe(22));
  it('Poshmark $10: payout 7.05, profit 5 -> 2.05', () => expect(maxBuyPrice({ platform: 'poshmark', price: 10, targetProfit: 5 }).maxBuy).toBe(2.05));
  it('Poshmark $10, profit 10: unreachable -> 0', () => {
    const r = maxBuyPrice({ platform: 'poshmark', price: 10, targetProfit: 10 });
    expect(r.maxBuy).toBe(0);
    expect(r.reachable).toBe(false);
  });
  it('Mercari $30, label 6, profit 10: payout 27 -> 11.00', () => expect(maxBuyPrice({ platform: 'mercari', price: 30, labelCost: 6, targetProfit: 10 }).maxBuy).toBe(11));
  it('Mercari $30, label 6, ROI 25%: 21 / 1.25 = 16.80', () => expect(maxBuyPrice({ platform: 'mercari', price: 30, labelCost: 6, targetRoi: 0.25 }).maxBuy).toBe(16.8));
  it('TCGplayer $100: payout 86.45, profit 30 -> 56.45', () => expect(maxBuyPrice({ platform: 'tcgplayer', price: 100, targetProfit: 30 }).maxBuy).toBe(56.45));
  it('TCGplayer $100, ROI 33%: 86.45 / 1.33 = 65.00 exactly', () => expect(maxBuyPrice({ platform: 'tcgplayer', price: 100, targetRoi: 0.33 }).maxBuy).toBe(65));
});
