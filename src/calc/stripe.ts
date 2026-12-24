// Stripe fee calculation — pure function. Rates come from src/fees/stripe.ts.
import { finalize, pct, type Breakdown, type FeeLine } from './core';
import { STRIPE_FEES, type StripeFees } from '../fees/stripe';

export type StripeMethod = 'card' | 'ach' | 'terminal';
export type StripeService = 'none' | 'invoice' | 'invoicePlus' | 'subscription';

const SERVICE_LABEL = { invoice: 'Invoicing Starter fee', invoicePlus: 'Invoicing Plus fee', subscription: 'Subscriptions fee' };

export interface StripeInput {
  amount: number;
  method?: StripeMethod;
  international?: boolean; // card issued outside the US (card / terminal)
  manualEntry?: boolean; // online card typed in manually
  currencyConversion?: boolean; // online card needing conversion
  tapToPay?: boolean; // Terminal: Tap to Pay
  service?: StripeService; // Stripe Invoicing or Subscriptions, charged on top (not for in-person payments)
  instantPayout?: boolean; // pay the net amount out instantly
  itemCost?: number;
}

export function calcStripe(i: StripeInput, fees: StripeFees = STRIPE_FEES): Breakdown {
  const a = i.amount;
  const lines: FeeLine[] = [];
  const method = i.method ?? 'card';
  if (a > 0) {
    if (method === 'ach') {
      lines.push({ label: 'ACH Direct Debit fee', amount: Math.min(a * fees.ach.rate, fees.ach.cap), note: `${pct(fees.ach.rate)}, max $${fees.ach.cap.toFixed(2)}` });
    } else if (method === 'terminal') {
      lines.push({ label: 'In-person card fee', amount: a * fees.terminal.rate + fees.terminal.fixed, note: `${pct(fees.terminal.rate)} + ${Math.round(fees.terminal.fixed * 100)}¢` });
      if (i.international) lines.push({ label: 'International card', amount: a * fees.terminal.internationalAddOn, note: `+${pct(fees.terminal.internationalAddOn)}` });
      if (i.tapToPay) lines.push({ label: 'Tap to Pay', amount: fees.terminal.tapToPayPerAuth, note: 'per authorization' });
    } else {
      lines.push({ label: 'Card processing fee', amount: a * fees.card.rate + fees.card.fixed, note: `${pct(fees.card.rate)} + ${Math.round(fees.card.fixed * 100)}¢` });
      if (i.manualEntry) lines.push({ label: 'Manually entered card', amount: a * fees.manualEntryAddOn, note: `+${pct(fees.manualEntryAddOn)}` });
      if (i.international) lines.push({ label: 'International card', amount: a * fees.internationalAddOn, note: `+${pct(fees.internationalAddOn)}` });
      if (i.currencyConversion) lines.push({ label: 'Currency conversion', amount: a * fees.currencyConversionAddOn, note: `+${pct(fees.currencyConversionAddOn)}` });
    }
    const service = i.service ?? 'none';
    if (service !== 'none' && method !== 'terminal') {
      lines.push({ label: SERVICE_LABEL[service], amount: a * fees.service[service], note: pct(fees.service[service]) });
    }
    if (i.instantPayout) {
      const net = a - lines.reduce((s, l) => s + l.amount, 0);
      if (net > 0) lines.push({ label: 'Instant Payout fee', amount: Math.max(net * fees.instantPayout.rate, fees.instantPayout.min), note: `${pct(fees.instantPayout.rate)}, min ${Math.round(fees.instantPayout.min * 100)}¢` });
    }
  }
  return finalize(a, 0, lines, { itemCost: i.itemCost });
}

export type ManyMode = 'card' | 'subscription' | 'ach';

/** Fees when a total is taken as `count` equal payments (monthly sales or a payment plan). US cards; rounds once, at the end. */
export function stripeManyPayments(total: number, count: number, mode: ManyMode, fees: StripeFees = STRIPE_FEES) {
  if (!(total > 0) || !Number.isInteger(count) || count < 1) return null;
  const cents = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;
  const raw = (n: number) => {
    if (mode === 'ach') return n * Math.min((total / n) * fees.ach.rate, fees.ach.cap);
    return total * (fees.card.rate + (mode === 'subscription' ? fees.service.subscription : 0)) + n * fees.card.fixed;
  };
  const f = cents(raw(count));
  return { each: cents(total / count), fees: f, payout: cents(total - f), feesIfOne: cents(raw(1)) };
}
