// Whatnot fee calculation — pure function. Rates come from src/fees/whatnot.ts.
import { finalize, pct, type Breakdown, type FeeLine } from './core';
import { WHATNOT_FEES, type WhatnotFees } from '../fees/whatnot';

export interface WhatnotInput {
  price: number; // item sale price
  shipping?: number; // buyer-paid shipping
  taxRate?: number; // fraction, applied to item + shipping
  category?: string; // key of commission table
  tier?: string; // standard | t1..t6
  highValuePromo?: boolean; // eligible for the limited-time high-value order promotion
  itemCost?: number;
  labelCost?: number;
}

export function whatnotRate(category: string, tier: string, fees: WhatnotFees = WHATNOT_FEES): number {
  const row = fees.commission[category] ?? fees.commission.other;
  const idx = Math.max(0, fees.tiers.findIndex((t) => t.id === tier));
  return row.rates[idx];
}

export function calcWhatnot(i: WhatnotInput, fees: WhatnotFees = WHATNOT_FEES): Breakdown {
  const shipping = i.shipping ?? 0;
  const revenue = i.price + shipping;
  const tax = revenue * (i.taxRate ?? 0);
  const rate = whatnotRate(i.category ?? 'other', i.tier ?? 'standard', fees);
  const commissionBase = i.highValuePromo ? Math.min(i.price, fees.highValue.threshold) : i.price;
  const lines: FeeLine[] = [
    {
      label: 'Commission',
      amount: commissionBase * rate,
      note: i.highValuePromo && i.price > fees.highValue.threshold
        ? `${pct(rate)} of the first $${fees.highValue.threshold.toLocaleString('en-US')} (0% above, promotion)`
        : `${pct(rate)} of the item price`,
    },
    {
      label: 'Payment processing fee',
      amount: (revenue + tax) * fees.processing.rate + fees.processing.fixed,
      note: `${pct(fees.processing.rate)} + $${fees.processing.fixed.toFixed(2)} of item + shipping + tax`,
    },
  ];
  return finalize(revenue, tax, lines, { itemCost: i.itemCost, labelCost: i.labelCost });
}
