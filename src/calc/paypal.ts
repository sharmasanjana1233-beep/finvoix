// PayPal fee calculation — pure function. Rates come from src/fees/paypal.ts.
import { finalize, pct, type Breakdown, type FeeLine } from './core';
import { PAYPAL_FEES, type PaypalFees } from '../fees/paypal';

export interface PaypalInput {
  amount: number;
  type?: string; // key of PAYPAL_FEES.types
  international?: boolean; // buyer outside the US (commercial +1.50%)
  /** Instant transfer of the net amount; `true` means a business account. */
  instantTransfer?: boolean | 'none' | 'business' | 'personal';
  itemCost?: number;
}

export function calcPaypal(i: PaypalInput, fees: PaypalFees = PAYPAL_FEES): Breakdown {
  const t = fees.types[i.type ?? 'checkout'] ?? fees.types.checkout;
  const a = i.amount;
  const lines: FeeLine[] = [];
  if (a > 0) {
    const raw = a * t.rate + t.fixed;
    const fixedText = t.fixed ? ` + $${t.fixed.toFixed(2)}` : '';
    lines.push({ label: 'PayPal fee', amount: t.cap !== undefined ? Math.min(raw, t.cap) : raw, note: `${pct(t.rate)}${fixedText}${t.cap !== undefined ? `, max $${t.cap.toFixed(2)}` : ''}` });
    if (i.international && t.international) lines.push({ label: 'International fee', amount: a * fees.internationalAddOn, note: `+${pct(fees.internationalAddOn)}` });
    if (i.instantTransfer && i.instantTransfer !== 'none') {
      const net = a - lines.reduce((s, l) => s + l.amount, 0);
      const it = i.instantTransfer === 'personal' ? fees.instantTransferPersonal : fees.instantTransferBusiness;
      if (net > 0) lines.push({ label: 'Instant transfer fee', amount: Math.min(Math.max(net * it.rate, it.min), it.max), note: `${pct(it.rate)}, min $${it.min.toFixed(2)}${Number.isFinite(it.max) ? `, max $${it.max}` : ''}` });
    }
  }
  return finalize(a, 0, lines, { itemCost: i.itemCost });
}

const cents = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;

/** Fee to move money out of PayPal instantly. Standard transfers are free. */
export function paypalInstantFee(amount: number, account: 'personal' | 'business', fees: PaypalFees = PAYPAL_FEES): number {
  if (!(amount > 0)) return 0;
  const it = account === 'personal' ? fees.instantTransferPersonal : fees.instantTransferBusiness;
  return cents(Math.min(Math.max(amount * it.rate, it.min), it.max));
}

/** Sender's fee for a friends-and-family payment from a US account, before any currency conversion. */
export function paypalSendFee(amount: number, funding: 'bank' | 'card', abroad: boolean, fees: PaypalFees = PAYPAL_FEES): number {
  if (!(amount > 0)) return 0;
  const { card, abroad: x } = fees.personalSend;
  const base = funding === 'card' ? amount * card.rate + card.fixed : 0;
  return cents(base + (abroad ? Math.min(Math.max(amount * x.rate, x.min), x.max) : 0));
}
