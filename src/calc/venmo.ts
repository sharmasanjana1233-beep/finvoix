// Venmo fee calculation — pure function. Rates come from src/fees/venmo.ts.
import { finalize, pct, roundCents, type Breakdown, type FeeLine } from './core';
import { VENMO_FEES, type VenmoFees } from '../fees/venmo';

export type VenmoType = keyof VenmoFees['receive'];

export interface VenmoInput {
  amount: number; // payment received
  type?: VenmoType;
  instantTransfer?: boolean; // move the net amount to a bank/debit card instantly
  itemCost?: number;
}

export type VenmoSendMethod = 'balance' | 'creditCard';

/** Fee the SENDER pays to send money (Venmo or US PayPal recipient unless nonUsPayPal). Rounded to cents. */
export function venmoSendFee(amount: number, method: VenmoSendMethod, nonUsPayPal = false, fees: VenmoFees = VENMO_FEES): number {
  if (amount <= 0) return 0;
  let fee = method === 'creditCard' ? amount * fees.creditCardSendRate : 0;
  if (nonUsPayPal) {
    const x = fees.sendToNonUsPayPal;
    fee += Math.min(Math.max(amount * x.rate, x.min), x.max);
  }
  return roundCents(fee);
}

export function calcVenmo(i: VenmoInput, fees: VenmoFees = VENMO_FEES): Breakdown {
  const t = fees.receive[i.type ?? 'goodsServices'];
  const lines: FeeLine[] = [];
  const receiveFee = i.amount > 0 ? i.amount * t.rate + t.fixed : 0;
  if (receiveFee > 0) {
    lines.push({ label: 'Venmo seller fee', amount: receiveFee, note: t.fixed ? `${pct(t.rate)} + $${t.fixed.toFixed(2)}` : pct(t.rate) });
  }
  if (i.instantTransfer) {
    const net = i.amount - receiveFee;
    if (net > 0) {
      const it = fees.instantTransfer;
      lines.push({
        label: 'Instant Transfer fee',
        amount: Math.min(Math.max(net * it.rate, it.min), it.max),
        note: `${pct(it.rate)} of the amount moved (min $${it.min.toFixed(2)}, max $${it.max})`,
      });
    }
  }
  return finalize(i.amount, 0, lines, { itemCost: i.itemCost });
}
