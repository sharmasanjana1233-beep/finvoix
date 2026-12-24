// Square US processing fees — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-07';
export const sourceUrl = 'https://squareup.com/us/en/pricing';
/** The detailed per-method table moved here (linked from the pricing page as "Learn more about our fees"). */
export const feesPageUrl = 'https://squareup.com/us/en/payments/our-fees';

type Rate = { rate: number; fixed: number };
export const plans = ['free', 'plus', 'premium'] as const;
export type Plan = (typeof plans)[number];
export const planLabels: Record<Plan, string> = { free: 'Free ($0/mo)', plus: 'Plus ($49/mo)', premium: 'Premium ($149/mo)' };

export const SQUARE_FEES = {
  checkedOn,
  sourceUrl,
  inPerson: { free: { rate: 0.026, fixed: 0.15 }, plus: { rate: 0.025, fixed: 0.15 }, premium: { rate: 0.024, fixed: 0.15 } } as Record<Plan, Rate>,
  online: { free: { rate: 0.033, fixed: 0.3 }, plus: { rate: 0.029, fixed: 0.3 }, premium: { rate: 0.029, fixed: 0.3 } } as Record<Plan, Rate>, // online and invoice card payments
  manual: { free: { rate: 0.035, fixed: 0.15 }, plus: { rate: 0.035, fixed: 0.15 }, premium: { rate: 0.035, fixed: 0.15 } } as Record<Plan, Rate>, // manual entry / card on file
  // ACH bank transfer via invoice. Free plan: no cap printed on the official page (modelled as printed).
  achInvoice: { free: { rate: 0.01, min: 1, cap: null }, plus: { rate: 0.01, min: 1, cap: 10 }, premium: { rate: 0.01, min: 1, cap: 10 } } as Record<Plan, { rate: number; min: number; cap: number | null }>,
  // NOT VERIFIED since 2026-12-07: the +1.5% international-card add-on (seen on 2026-12-01) is no longer
  // published on Square's pricing or our-fees pages, so it is not applied. Set a number here only after
  // re-confirming it on an official Square page.
  internationalAddOn: null as number | null,
};
export type SquareFees = typeof SQUARE_FEES;
