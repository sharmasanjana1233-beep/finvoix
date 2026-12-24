// TCGplayer fee calculation (Level 1–4 marketplace sellers) — pure function.
import { finalize, pct, roundCentsBankers, type Breakdown, type FeeLine } from './core';
import { TCGPLAYER_FEES, type TcgplayerFees } from '../fees/tcgplayer';

export interface TcgplayerInput {
  price: number; // price per item
  quantity?: number; // copies of the same product in the order
  shipping?: number; // shipping charged to the buyer
  taxRate?: number; // fraction, on items + shipping
  international?: boolean;
  itemCost?: number; // total cost of the items
  labelCost?: number;
}

export function calcTcgplayer(i: TcgplayerInput, fees: TcgplayerFees = TCGPLAYER_FEES): Breakdown {
  const qty = Math.max(1, Math.floor(i.quantity ?? 1));
  const items = i.price * qty;
  const shipping = i.shipping ?? 0;
  const revenue = items + shipping;
  const tax = revenue * (i.taxRate ?? 0);
  const lines: FeeLine[] = [];
  if (revenue > 0) {
    const perItem = Math.min(i.price * fees.commissionRate, fees.commissionCapPerItem);
    lines.push({ label: 'Marketplace commission (items)', amount: perItem * qty, note: `${pct(fees.commissionRate)} per item, capped at $${fees.commissionCapPerItem} per item` });
    if (shipping > 0) lines.push({ label: 'Marketplace commission (shipping)', amount: shipping * fees.shippingCommissionRate, note: `${pct(fees.shippingCommissionRate)}, no cap` });
    const t = i.international ? fees.internationalTransaction : fees.transaction;
    lines.push({ label: 'Transaction fee', amount: (revenue + tax) * t.rate + t.fixed, note: `${pct(t.rate)} of items + shipping + tax, + $${t.fixed.toFixed(2)}` });
  }
  return finalize(revenue, tax, lines, { itemCost: i.itemCost, labelCost: i.labelCost }, roundCentsBankers);
}
