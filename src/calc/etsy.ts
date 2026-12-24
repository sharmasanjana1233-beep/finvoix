// Etsy fee calculation — pure function. Rates come from src/fees/etsy.ts.
import { finalize, pct, type Breakdown, type FeeLine } from './core';
import { ETSY_FEES, type EtsyFees } from '../fees/etsy';

export interface EtsyInput {
  price: number;
  shipping?: number;
  taxRate?: number; // buyer sales tax, fraction, applied to item + shipping
  offsiteAds?: 'none' | 'standard' | 'highVolume';
  itemCost?: number;
  labelCost?: number;
}

export function calcEtsy(i: EtsyInput, fees: EtsyFees = ETSY_FEES): Breakdown {
  const shipping = i.shipping ?? 0;
  const revenue = i.price + shipping;
  const tax = revenue * (i.taxRate ?? 0);
  const lines: FeeLine[] = [
    { label: 'Listing fee', amount: fees.listingFee },
    { label: 'Transaction fee', amount: revenue * fees.transactionRate, note: `${pct(fees.transactionRate)} of item + shipping` },
    {
      label: 'Payment processing fee',
      amount: (revenue + tax) * fees.processing.rate + fees.processing.fixed,
      note: `${pct(fees.processing.rate)} + $${fees.processing.fixed.toFixed(2)} of item + shipping + tax`,
    },
  ];
  const ads = i.offsiteAds ?? 'none';
  if (ads !== 'none') {
    const rate = ads === 'highVolume' ? fees.offsiteAds.highVolumeRate : fees.offsiteAds.standardRate;
    lines.push({
      label: 'Offsite Ads fee',
      amount: Math.min(revenue * rate, fees.offsiteAds.capPerOrder),
      note: `${pct(rate)} of item + shipping, max $${fees.offsiteAds.capPerOrder}`,
    });
  }
  return finalize(revenue, tax, lines, { itemCost: i.itemCost, labelCost: i.labelCost });
}
