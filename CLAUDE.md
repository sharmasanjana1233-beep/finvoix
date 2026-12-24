# CLAUDE.md — Fee Calculator Site

Instructions for Claude Code working in this repository. Read fully before any change.

## What this site is
Free fee & profit calculators for US online sellers and people paid through payment apps
(eBay, Etsy, Whatnot, Venmo, Poshmark, Cash App, Mercari, Grailed, TCGplayer, Depop, Stripe, PayPal, Square).
Audience: US resellers and small online sellers. Money topic (YMYL): **accuracy and trust come first.**

## Tech stack
- Astro (static output, pre-rendered HTML for SEO, minimal JS), TypeScript.
- Calculator logic in plain TypeScript modules, no framework lock-in.
- Tests: Vitest. Hosting: static (Cloudflare Pages / Netlify).
- No trackers or heavy scripts beyond Analytics + AdSense (added later).

## Folder structure
```
src/
  fees/            # one data file per platform: rates ONLY, no logic
    ebay.ts  etsy.ts  whatnot.ts  venmo.ts ...
  calc/            # pure functions: (inputs, feeData) -> breakdown
    ebay.ts  etsy.ts ...
  pages/           # one page per calculator + guides
  components/      # Calculator UI, FeeTable, Breakdown, FAQ, SourceBox
tests/
  ebay.test.ts ... # >= 20 cases per calculator
docs/fee-sources.md  # every rule: value, official URL, date checked
```

## Fee data rules (critical)
1. Every rate comes from the platform's **official** fee page only. Never from competitor calculators, blogs, or memory.
2. Before writing or changing a fee file, fetch the official page and record value + URL + date in `docs/fee-sources.md`.
3. Each fee file exports `checkedOn` (ISO date) and `sourceUrl`; pages display "Fees checked: <date>" with the link.
4. If an official page can't be reached, stop and tell the user. Do not guess.

## Calculation rules
- Fee base must match the platform's real rule (e.g. eBay charges on item + shipping charged + sales tax).
- Handle tiers/caps/thresholds by slicing the amount per tier; never apply one rate to the whole amount when tiers exist.
- Round only at the end, to cents.
- Always return a full breakdown: each fee line, total fees, payout, profit (after item cost + label), margin, ROI.
- Provide reverse mode: price needed for a target payout/profit.
- When an input is unknown (buyer's state sales tax), show a **range** (min–max), not one number.

## Tests (must pass before any commit)
- >= 20 cases per calculator: <= $10 order, typical ($25/$50/$100), every tier boundary (just below/above),
  large amounts, free vs charged shipping, 0% vs ~10% tax, each category, with/without promotions, reverse mode.
- Expected values come from the official rules (and the platform's own fee preview screenshots when available), never from our own code's output.
- Run `npm test` after every change to `src/fees` or `src/calc`.

## Page requirements (each calculator page)
- Calculator above the fold; intro answers the query in 2–3 sentences with the current rate.
- Title: "<Platform> Fee Calculator <Year> – <benefit>" (< 60 chars); meta description < 155 chars; exactly one H1.
- Sections: worked examples, fee table by price and category, "why your payout may differ", FAQ (real seller questions), related calculators, changelog.
- Trust: author name + bio link, "Fees checked" date + official source link, financial/tax disclaimer.
- JSON-LD: WebApplication (FinanceApplication, price 0), BreadcrumbList, Person/Organization.
- Mobile: LCP < 2.5s, CLS < 0.1, works at 360px width, inputs have labels, 16px input font.
- Internal links: each calculator links to 3–5 related tools/guides.

## Never
- Never put platform trademarks in the domain or brand name.
- Never invent user counts, testimonials, ratings, or "no ads" claims.
- Never copy competitor text or numbers.
- Never mass-generate thin pages; one useful page per real search intent.
- Never deploy with failing tests.

## Workflow for a new calculator
1. Fetch official fee page -> update `docs/fee-sources.md`.
2. Write `src/fees/<platform>.ts` (data only).
3. Write `src/calc/<platform>.ts` (pure function).
4. Write `tests/<platform>.test.ts` (>= 20 cases) -> `npm test` until green.
5. Build the page with all page requirements above.
6. `npm run build` and check the page at 360px and desktop.
7. Summarise changes and any fee rule you could not verify.
