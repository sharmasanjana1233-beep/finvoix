// Extra answers under the eBay result: break-even price and highest ad rate. Used at build time and in the browser.
import { calcEbay, ebayBreakEven, ebayMaxAdRate, type EbayInput } from '../calc/ebay';
import { usd } from '../calc/core';
import { money, type RenderOpts } from './render';

export function ebayInput(v: Record<string, number | string | boolean>): EbayInput {
  return {
    price: Number(v.price),
    shipping: Number(v.shipping),
    taxRate: Number(v.taxRate) || 0,
    category: String(v.category),
    store: v.store as EbayInput['store'],
    promotedRate: Number(v.promoted) / 100,
    international: Boolean(v.international),
    topRatedPlus: Boolean(v.topRatedPlus),
    itemCost: Number(v.itemCost),
    labelCost: Number(v.labelCost),
    otherCosts: Number(v.otherCosts),
  };
}

const MIN_AD_RATE = 0.02; // eBay's lowest General ad rate
const p1 = (x: number) => `${+(x * 100).toFixed(1)}%`;

export function ebayExtras(i: EbayInput, rates: [number, number]): RenderOpts['extras'] {
  if (!i.price) return [];
  const at = (taxRate: number) => ({ ...i, taxRate });
  const be = rates.map((r) => ebayBreakEven(at(r)));
  const ads = rates.map((r) => ebayMaxAdRate(at(r)));
  const lo = Math.min(...ads);
  const hi = Math.max(...ads);
  const losing = calcEbay({ ...at(rates[0]), promotedRate: 0 }).profit <= 0;
  return [
    {
      label: 'Break-even sale price',
      note: 'lowest price with no loss',
      value: be[0] === null || be[1] === null ? '—' : be[0] === 0 && be[1] === 0 ? usd(0) : money(be[0], be[1]),
    },
    {
      label: 'Highest ad rate before a loss',
      note: 'Promoted Listings General',
      value: losing || hi < MIN_AD_RATE ? 'No room for ads' : p1(lo) === p1(hi) ? p1(lo) : `${p1(lo)} – ${p1(hi)}`,
    },
  ];
}
