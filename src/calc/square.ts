// Square fee calculation — pure function. Rates come from src/fees/square.ts.
import { finalize, pct, type Breakdown, type FeeLine } from './core';
import { SQUARE_FEES, type SquareFees, type Plan } from '../fees/square';

export type SquareMethod = 'inPerson' | 'online' | 'manual' | 'achInvoice';

export interface SquareInput {
  amount: number;
  plan?: Plan;
  method?: SquareMethod;
  international?: boolean; // card issued outside the US
  itemCost?: number;
}

export function calcSquare(i: SquareInput, fees: SquareFees = SQUARE_FEES): Breakdown {
  const plan = i.plan ?? 'free';
  const method = i.method ?? 'inPerson';
  const a = i.amount;
  const lines: FeeLine[] = [];
  if (a > 0) {
    if (method === 'achInvoice') {
      const r = fees.achInvoice[plan];
      let fee = Math.max(a * r.rate, r.min);
      if (r.cap !== null) fee = Math.min(fee, r.cap);
      lines.push({ label: 'ACH bank transfer fee', amount: fee, note: `${pct(r.rate)}, min $${r.min}${r.cap !== null ? `, max $${r.cap}` : ''}` });
    } else {
      const r = fees[method][plan];
      lines.push({ label: 'Card processing fee', amount: a * r.rate + r.fixed, note: `${pct(r.rate)} + ${Math.round(r.fixed * 100)}¢` });
      const intl = fees.internationalAddOn;
      if (i.international && intl !== null) lines.push({ label: 'International card', amount: a * intl, note: `+${pct(intl)}` });
    }
  }
  return finalize(a, 0, lines, { itemCost: i.itemCost });
}
