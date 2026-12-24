// Mercari fee calculation — pure function. Rates come from src/fees/mercari.ts.
import { finalize, pct, type Breakdown, type FeeLine } from './core';
import { MERCARI_FEES, type MercariFees } from '../fees/mercari';

export interface MercariInput {
  price: number;
  buyerShipping?: number; // shipping paid by the buyer
  instantPay?: boolean; // cash out with Instant Pay (flat fee per cash-out)
  itemCost?: number;
  labelCost?: number;
}

export function calcMercari(i: MercariInput, fees: MercariFees = MERCARI_FEES): Breakdown {
  const revenue = i.price + (i.buyerShipping ?? 0);
  const lines: FeeLine[] = [{ label: 'Selling fee', amount: revenue * fees.sellingRate, note: `${pct(fees.sellingRate)} of item + buyer-paid shipping` }];
  if (i.instantPay && revenue > 0) lines.push({ label: 'Instant Pay fee', amount: fees.instantPayFee, note: 'Flat fee per cash-out' });
  return finalize(revenue, 0, lines, { itemCost: i.itemCost, labelCost: i.labelCost });
}
