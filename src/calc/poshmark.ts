// Poshmark fee calculation — pure function. Rates come from src/fees/poshmark.ts.
import { finalize, pct, type Breakdown } from './core';
import { POSHMARK_FEES, type PoshmarkFees } from '../fees/poshmark';

export interface PoshmarkInput {
  price: number; // final order price (after offers / seller discounts); buyer pays shipping separately
  itemCost?: number;
  labelCost?: number; // e.g. label upgrade over 5 lb paid by the seller
}

export function calcPoshmark(i: PoshmarkInput, fees: PoshmarkFees = POSHMARK_FEES): Breakdown {
  const under = i.price < fees.threshold;
  const fee = i.price <= 0 ? 0 : under ? fees.flatFee : i.price * fees.rate;
  return finalize(i.price, 0, [
    { label: 'Poshmark fee', amount: fee, note: under ? `Flat $${fees.flatFee.toFixed(2)} (sales under $${fees.threshold})` : `${pct(fees.rate)} (sales $${fees.threshold} and above)` },
  ], { itemCost: i.itemCost, labelCost: i.labelCost });
}

export const poshmarkBreakpoints = (fees: PoshmarkFees = POSHMARK_FEES) => [fees.threshold];
