# PROGRESS

This file is the resume point for the fee-calculator build. It is updated after every phase and calculator.

## Reminders
- **On 1 January 2027:** change `TITLE_YEAR` in `src/site.config.ts` from 2026 to 2027 (one line).
- **Environment notes:**
  - Node v22.17.0 is too old for Astro 7, so the project is pinned to Astro 5.18.
  - git is not installed, so no commits have been made.
  - Edit files with the editor, not PowerShell `Set-Content`. PowerShell 5.1 corrupts UTF-8 characters such as en dashes.

## Phase status
- [x] Phase 0: plan approved, with PayPal (#13) and Square (#14) added.
- [x] Phase 1: foundation.
  - Layout, components, SEO and JSON-LD, sitemap and robots.txt.
  - Seven base pages.
  - Core tests.
- [x] Phase 2: calculators. 11 are live and 3 are NOT VERIFIED and skipped; 266 tests pass and the build is clean.
- [x] Phase 3: four guides live.
  - eBay 1099-K
  - eBay fees by price (tables generated from the eBay calculation)
  - Platform comparison
  - Are selling fees tax deductible
  - Sources are in docs/guide-sources.md.
- [x] Phase 4: final checks, 2026-12-01.
  - `npm test`: 266 tests in 12 files, all passing.
  - `npm run build`: 23 pages, no errors.
  - `npm run check:pages`: 22 pages, 0 problems. Every page has one H1, title under 60, meta under 155, canonical, JSON-LD and 3–5 related links, with no broken links.
  - 360px browser check: no page overflow (wide tables scroll inside their own box). Every input is labelled and uses 16px text.
  - **Not measured:** LCP and CLS on a real deployment. The pages are static, with inline CSS, no images and under 4 KB of JavaScript per calculator page.

## Deployment (2026-12-02)
- **Live** on Cloudflare Pages at https://sitename-a56.pages.dev (project `sitename`, owner's Cloudflare account).
- **Brand: Finvoix; domain: finvoix.com** (set 2026-12-06 in `src/site.config.ts`).
  - finvoix.com already uses Cloudflare nameservers. Before connecting it returned Cloudflare error 530 (no working site), and www had no record.
  - **finvoix.com is LIVE** (checked 2026-12-06): HTTPS is valid, and the home page, calculators and robots.txt return 200.
  - **www.finvoix.com skipped** by owner's choice (2026-12-06). It doesn't resolve, so visitors who type www get an error. To add it later: Custom domains → www.finvoix.com.
  - **Cloudflare "Managed robots.txt" is ON** for the zone. It prepends rules that block AI training crawlers and AI assistants (GPTBot, ChatGPT-User, Perplexity-User, Claude-User, Google-Extended and others). Googlebot and Bingbot are still allowed. This is the owner's decision; turn it off in the dashboard if AI-answer citations are wanted.
- **Redeploy** with `npm run deploy`. It runs the tests, build and page checks, then uploads; a failing test stops the deploy.
- **Hidden from Google** (`INDEXABLE = false`) until the [EDIT] placeholders are filled. Then set it to `true` and redeploy.
- **Own domain:** add it in the Cloudflare dashboard (Pages → sitename → Custom domains), then change `SITE_URL` in `src/site.config.ts` and redeploy.
- **Checked live:** all 25 URLs return 200; canonical, sitemap and robots point to the pages.dev URL; the calculator works.

## Calculator page redesign + "US dollar" palette (2026-12-01)
- **Palette:** paper, ink and dollar green, in `src/styles/global.css`. No violet, purple or gradients.
- **Dark mode OFF** (owner's request): the site always shows the dollar "paper" look. The dark tokens are kept but disabled; re-enabling them is a one-line change, explained in a comment in global.css.
- **Colour rules:**
  - `--accent` is used only for the profit bar and selected chips, never for text.
  - `--warning` is used only for borders. As text on the light page background it is 4.25:1, which fails AA.
- **Shared components:** `CalculatorShell.astro`, `CalculatorLayout.astro` and `render.ts` (display only).
- **Page layout:**
  - Above the calculator: H1, a one-sentence rate line, and a trust strip (fees checked · source · author).
  - Desktop (≥ 900px): inputs 60% and result 40%, with the result card sticky.
  - Phones: a sticky "You keep" bar that hides when the result is visible.
- **Result card:** big "You keep", a stacked bar (fees, costs, profit), a line list, and a loss warning. It has a 3px double border.
- **Controls:**
  - 3 presets on every calculator.
  - Selects with 8 or fewer options become chips.
  - A segmented mode switch.
  - A receipt logo mark in the header.
- **Tests and calculation code unchanged:** all 268 tests pass.

## Previous design system (superseded)
- All colour tokens live in `src/styles/global.css`, for light and dark mode (prefers-color-scheme). No violet, purple or gradients.
- Inter is self-hosted via `@fontsource-variable/inter`. Money values use tabular-nums.
- The result card shows a big "You keep" (payout, in brand colour), fee lines in `--fee`, and payout and profit in `--profit`.
- WCAG AA contrast was checked for every token pair in both modes. The lowest ratio is 5.05:1.
- Checks passed:
  - 268 tests
  - build: 23 pages
  - check:pages: 0 problems
  - 360px: no overflow; visible inputs are 44px tall with 16px text

## Next steps (owner)
1. Fill every `[EDIT]` placeholder (see the README and the final report).
2. (Done: the eBay whole-sale rule was verified from eBay's own page and worked examples.)
3. Recheck the NOT VERIFIED platforms (Cash App, Grailed, Depop) by opening their official fee pages in a normal US browser.
4. Install git and make a first commit.

## Calculators
| # | Calculator | Status |
|---|---|---|
| 1 | eBay | Done: 30 tests, page live. Some rules are NOT VERIFIED (see below). |
| 2 | Etsy | Done: 21 tests, page live |
| 3 | Whatnot | Done: 21 tests, page live |
| 4 | Venmo | Done: 22 tests, page live |
| 5 | Poshmark | Done: 22 tests, page live |
| 6 | Cash App | **NOT VERIFIED**, skipped. All cash.app fee pages returned 403 or "not available in your region". |
| 7 | Mercari | Done: 21 tests, page live |
| 8 | Grailed | **NOT VERIFIED**, skipped. The support.grailed.com fee pages returned 403, and the Terms give no rates. |
| 9 | TCGplayer | Done: 22 tests, page live. Level 1–4 sellers only. Matches TCGplayer's own worked example. |
| 10 | Depop | **NOT VERIFIED**, skipped. The help-centre fee pages returned 403, and the newsroom gives no processing or boosting rate. |
| 11 | Stripe | Done: 23 tests, page live |
| 12 | Max buy price | Done: 21 tests, page live. Reuses the eBay, Etsy, Whatnot, Poshmark, Mercari and TCGplayer calculations. |
| 13 | PayPal | Done: 26 tests, page live |
| 14 | Square | Done: 23 tests, page live. The Free-plan ACH invoice has no cap, modelled exactly as printed. |

## "Fees explained" articles (2026-12-11)
- **Keyword research:** `docs/article-keyword-map.md` (Ubersuggest US, 3 reports). It gives each platform a primary, secondary and long-tail keyword, plus placement rules and an intent split from the calculators (to avoid cannibalization).
- `GuideLayout` now takes optional `faqs` and outputs a visible FAQ and FAQPage JSON-LD.
- **Article 1 live:** `/guides/ebay-fees/`
  - Targets "ebay fees" (33.1K) and "ebay fees for selling" / "selling on ebay costs".
  - About 1,900 words, answer first, 5 tables (fees by price, full fee list, category rates, sales-tax range, Store break-even), 6 FAQs and a method section.
  - Every number comes from `calcEbay` and the fee data.
  - Linked from the eBay calculator and the registry. In the sitemap; sent to IndexNow. 360px checked, no overflow.
- **Next, in opportunity order:** PayPal, Stripe, Venmo, Etsy, Square, Poshmark, Whatnot, TCGplayer, Mercari.
- **Competitor content gaps:** `docs/content-gaps.md`. Top-ranking articles for all 10 platforms were read, recording topics only. Each article must cover its ➕ items. ⚠ items need official verification before writing.
- **eBay article updated with its gaps:**
  - a profit, margin and ROI worked example, with and without Promoted Listings
  - Store break-even for 5 categories
  - a refund credit table by reason
  - the "not as described" surcharge
  - Redeployed and sent to IndexNow.

## PayPal calculator upgrade from page-one research (2026-12-17), DEPLOYED 2026-12-17 (owner approved)
- **Research:** `docs/paypal-calculator-serp-gaps.md` (12 keywords, 10 ranking pages read). The top result still shows 2021 rates.
- **Added:** friends and family and instant transfer calculator, "How to avoid the 3% PayPal fee", what-to-charge table, "why other calculators differ", international section, donation and charity rates, personal instant transfers, fee on $100 per type, amounts to $10,000, 5 FAQs. New title and intro. No sections removed.
- **Changed:** the calculator now opens on goods and services instead of PayPal Checkout.
- **Fixed:** QR code payments from abroad now include the 1.50% international fee (PayPal applies it to all commercial transactions).
- Rates re-read on PayPal's US pages 2026-12-17: unchanged. 408 tests.

## Stripe calculator upgrade from page-one research (2026-12-17), DEPLOYED 2026-12-17 (owner approved)
- **Research:** `docs/stripe-calculator-serp-gaps.md` (10 keywords; 9 ranking pages opened, 8 readable).
- **Added:** invoicing and subscription fees in the calculator, a monthly sales and payment plan calculator, card vs ACH comparison line, what-to-charge table, payment method table, 6 FAQs, amounts to $10,000. New title and intro. No sections removed.
- Rates re-read on Stripe's US pages 2026-12-17: unchanged. New rates logged in `docs/fee-sources.md`. 23 new tests (372 total).
- `stripe.com/pricing` redirects to India from here; `stripe.com/en-us/pricing` opens the US page.

## Venmo calculator upgrade from page-one research (2026-12-16), DEPLOYED 2026-12-17 (owner approved)
- **Research:** `docs/venmo-calculator-serp-gaps.md` (9 keywords, 9 ranking pages read). Results are much weaker than eBay's: Facebook pages, old videos, spam.
- **Added:** sending and Instant Transfer calculator, "How to avoid the 3% Venmo fee", Venmo vs PayPal, refunds and taxes, quick formula, charity profile, comparison lines, amounts to $10,000, 6 FAQs. New title. One FAQ answer strengthened from Venmo's user agreement. No sections removed.
- Fees re-read 2026-12-16: unchanged. 11 new tests (349 total).

## eBay calculator upgrade from page-one research (2026-12-16), DEPLOYED 2026-12-16 (owner approved)
- **Research:** `docs/ebay-calculator-serp-gaps.md` (12 keywords, 16 ranking pages read).
- **Calculator:** break-even price, highest ad rate before a loss, Top Rated Plus discount, other costs. "Copy link to these numbers" on every calculator (values stay after `#` and are removed from the address bar on load).
- **Page:** trading card table, ad rate table, $100 comparison with other sites, 3 more amounts, 4 FAQs. No sections removed; one heading reworded.
- 19 new tests (338 total). Checked at 360px: no overflow, no layout shift.
- **Keyword pass:** targets ebay fee calculator (27.1K, KD 16), ebay calculator fee and ebay fees calculator (5.4K each), us ebay fee calculator (2.4K), Semrush US. New H1, rule-first intro, quick formula, how-to steps.
- **Not modelled:** Below Standard 6% (eBay's wording is ambiguous).
## eBay 1099-K guide upgrade (2026-12-16), DEPLOYED 2026-12-16 (owner approved)
- **Target:** "ebay taxes form" (2,400, SD 27) and "ebay 1099 k" (1,300, SD 26) before the January-February form season.
- **Added:** "Why doesn't my 1099-K match my sales?" table, a mismatch checker (`src/calc/form1099k.ts`, 26 tests), detailed-report steps, state list (tax year 2025), 6 FAQs. Nothing removed. New title and H1.
- **Independent review** found the first formula was wrong when a seller pays refunds or fees from a bank or card. Fixed with a "Money you paid eBay" field. Its other should-fix points were applied too.
- **Known limit:** negative amounts typed into the checker are treated as 0 without a message.
## Why we are not ranking (2026-12-16)
- **Not hidden, not penalised:** Removals lists only `/products/` (owner screenshot). Manual actions and Security issues were clean on Dec 13. No noindex; robots.txt open.
- **Correction:** `site:` searches don't work in the built-in browser (a control site failed too), so "0 results" was a false alarm. A unique sentence from the Etsy page returns finvoix.com in US results.
- **Indexed:** 20 of 27 pages.
- **Likely cause:** crowded, near-identical competition. Six US searches checked, including long-tail ones: Finvoix was not in the first results for any. About 30 different fee-calculator sites appeared. Finvoix is the newest of them with no mentions from other sites, and its domain has a spam history.
- **Duplicate versions:** 7 of 9 no-slash URLs checked are indexed separately, all last crawled Dec 9-11. The two re-crawled on Dec 15 show "Page with redirect", so this is clearing.
- GA4 since Dec 9: 14 users, 25 sessions, 13 users from Bengaluru, 0 from the US.
- `www` record and 301 redirect set up by the owner on 2026-12-15 and tested.
- **Transaction report / yearly profit tool: DON'T BUILD (demand checked 2026-12-16).** US searches a month: "ebay transaction report" 50, "ebay profit tracker" 10, "ebay bookkeeping" 40. Reseller Ledger (Chrome) already does it locally with no ratings; two similar extensions also have none (one shows 12 users). eBay's own Earnings report gives order earnings free and lets sellers add item cost.
- **Better opening, not started:** improve `/guides/ebay-1099-k/` before the January-February form season. "ebay taxes form" 2,400 (SD 27), "ebay 1099 k" 1,300 (SD 26). Add "why your 1099-K doesn't match your sales" and a small mismatch checker. Use IRS and eBay pages only.
## eBay final value fee guide (2026-12-15), DEPLOYED 2026-12-15 (owner approved)
- **Trigger:** owner asked to move "final value fee calculator" from position 38 (1 impression) to the top 10. Ubersuggest shows only 20 searches a month, so the page targets the larger "ebay final value fee" group (1,300–1,600) and the calculator page targets "calculator" searches.
- **New:** `/guides/ebay-final-value-fee/`: formula, worked example, the two kinds of rates, shipping rule, several items per order, Top Rated Plus 10% discount, 6 FAQs (4 from People Also Ask).
- **eBay calculator:** heading "How the eBay final value fee is calculated", one new FAQ, Top Rated Plus note, link to the guide.
- New rules logged in `docs/fee-sources.md`. Top Rated Plus is not in the calculator itself yet.

## AdSense plan (2026-12-15): owner chose AdSense over partner programs
- **Google's rules read:** support.google.com/adsense answers 9724, 7299563, 81904, 12176698, 1348695, 48182, 1709871, 180195, 13554116. They state no minimum traffic, page count or site age. Rejection reasons include too little original content, auto-generated pages and "under construction".
- **Home page "Not available yet" section:** kept. The owner will update it; don't remove it.
- **Owner, before applying:** confirm contact@finvoix.com exists in Zoho (domain mail runs on Zoho since 2026-12-17: MX, SPF and DKIM live); fix `www`; apply with the payee's real legal name.
- **When the owner has a publisher ID (ca-pub-…):** add the ad code (loaded late, with reserved space so the layout doesn't shift), ads.txt, and ad-cookie wording in the Privacy Policy, Cookie Policy and consent banner (all three currently say there are no ads or ad cookies). Use a Google-certified consent tool for EEA/UK/Swiss visitors.
- Partner program research is kept in `docs/partner-programs.md`.

## US targeting pass (2026-12-15), DEPLOYED 2026-12-15 (owner approved)
- **Why:** the owner said the site isn't optimised for the US. A scan confirmed it: the fees were US-only, but most titles, descriptions and intros never said so.
- **Titles now say US:** home, eBay, Etsy, Whatnot and Square calculators (platforms that also run in other countries).
- **US added to the description and/or intro** of every other calculator and guide that lacked it. Home H1 is now "Fee and profit calculators for US online sellers".
- `<html lang>` is now `en-US`. Remaining day-month dates changed to US format (Mercari, PayPal, Poshmark).
- **Traffic check:** GA4 Dec 9–15: 13 users, 22 sessions, all from Bengaluru, 0 from the US. GSC: 0 impressions on Dec 11–13.
- **Still open (owner):** `www.finvoix.com` does not resolve.

## Blog audit + fixes (2026-12-14), DEPLOYED 2026-12-14 (owner approved)
- **Report:** `reports/blog-audit-2026-12-14.md` / `.json`. Analyzer average 72.9 → 79.9 after fixes.
- **Fixed:**
  - Article `datePublished` and author name on all guides; meta author on every page; visible "Published · Fees last checked" line.
  - Rebuilt `platform-fee-comparison` (57 → 82): official sources, FAQ, lowest-fee table, new chart `/charts/marketplace-fees-50.svg`.
- **Open:** duplicate FAQ pairs between calculators and guides; "ebay fees" title overlap with ebay-fees-by-price; 1099-K FAQ.

## Article 3: Stripe fees (2026-12-14), DEPLOYED 2026-12-14 (owner approved); IndexNow submitted 2026-12-14 (8 URLs, HTTP 200)
- `/guides/stripe-fees/` targets "stripe fees" (5.4K, SD 10), "stripe fees per transaction" and "calculate stripe fees". The questions came from Google autocomplete via Ubersuggest, because Google showed a CAPTCHA in the browser.
- **Gaps covered:**
  - a small-payment table ($1–$5,000)
  - the gross-up formula and "charge to keep $X" table
  - ACH vs card
  - refund loss
  - disputes
  - payouts
  - Stripe vs Square vs PayPal at 5 amounts
  - how to lower fees
  - chart
- **Independent review:** 3 blockers.
  - **Tax wording:** now matches the tax guide.
  - **"Standard payouts free":** now verified on stripe.com/payments/pricing (US) on 2026-12-14 and logged.
  - **PayPal Advanced cards cheaper than Stripe:** now stated.
  - **Also fixed:** custom pricing, disputes (countered fee returned on a win) and the refund "may carry a fee" line were verified and logged; the surcharge sentence now cites Square's official article; wording fixes.
- Linked from the Stripe calculator, the PayPal guide and the registry.

## Google SEO Starter Guide check (2026-12-14), DEPLOYED 2026-12-14 (owner approved)
- **Read in full:** https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- **Passed:**
  - descriptive URLs; one URL per page (http → https 301; no-slash and index.html → 308); canonical tags
  - Googlebot gets the full HTML
  - unique titles and descriptions
  - no meta keywords; no vague link text ("click here")
  - "<platform> fee(s)" keyword density 0.4–1.3% (no stuffing)
  - no ads; original content with dated updates
- **Fixed:**
  - removed `nofollow` from every link to official sources (eBay, PayPal, IRS…). The guide says nofollow is only for sources you don't trust.
  - added real image files: `/charts/<platform>.svg` "Where your $100 goes" bar charts for 10 platforms, built from the calc functions, with numeric alt text and a caption, on each calculator page and both guides (`src/lib/charts.ts`, `FeeChart.astro`). The guide says to add images near relevant text, with alt text; before this, there were 0 content images site-wide. Checked at 360px: no overflow, CLS 0.
- **Owner action:** `www.finvoix.com` does not resolve. Add a www DNS record in Cloudflare plus a redirect to finvoix.com.

## Penalty check (2026-12-13)
- Owner screenshots show GSC **Manual actions: no issues** and **Security issues: no issues**. No penalty.
- US SERPs (Ubersuggest, Oct–Nov collection): sites with authority 2–8 rank top 10 for "ebay fee calculator", "whatnot fee calculator" and "paypal fees goods and services". Links are not the blocker; time in the index is.
- **Re-check rankings around Dec 20 and Dec 27.**

## GSC snapshot (2026-12-13, data through about Dec 11)
- **Indexed: 13 of 25** (up from 2 on Dec 10):
  - home
  - calculators: eBay, Etsy, PayPal, Venmo, Whatnot, Poshmark, TCGplayer, Square, Stripe
  - guides: ebay-fees, paypal-fees, ebay-1099-k
- **Discovered, not indexed:** about, cookie-policy, disclaimer, are-selling-fees-tax-deductible, max-buy-price-calculator
- **Unknown to Google:** contact, privacy, terms, how-we-check-fees, mercari-fee-calculator, ebay-fees-by-price, platform-fee-comparison
- **Real-page search data so far (Dec 1–11):** 8 impressions, 2 clicks.
  - USA: home at position 38 for "final value fee calculator" and 67 for "venmo goods and services fee calculator"
  - eBay calculator: average position 8 (2 impressions)
  - Etsy calculator: position 2 (1 impression, the URL without the slash, which 308-redirects)
  - Spam URLs: still 54 impressions (410, fading)

## Article 2: PayPal fees (2026-12-11)
- **Live:** `/guides/paypal-fees/`, targeting "paypal fees" (9.9K, SD 29) and "paypal fees goods and services" (12.1K, SD 9). It is the best easy target with high volume.
- **People Also Ask:** taken from Google (US) in the built-in browser. 7 questions are answered as FAQs: $100 / $1,000 / $2,500 / $3,000, "avoid 3% fee", "is there a charge for G&S", "why charged to receive", refunds.
- **Gaps covered (docs/content-gaps.md):**
  - invoice fees table
  - who-pays table
  - personal vs business accounts
  - PayPal vs Venmo
  - "amount to charge to keep $X" reverse table and formula
  - refund loss
  - 1099-K
  - how to lower fees
- **Independent review:** a reviewer agent found 2 blockers (free personal payments were not in fee-sources; the "every rate" claim). Fixed by re-reading both PayPal pages on 2026-12-11 and logging the new rows in fee-sources.md, and by renaming to "main US rates". `paypal.ts` checkedOn is now 2026-12-11.
- **Open (owner):** the reviewer noted the Riley Bell bio says Riley personally checks every rate. Confirm that matches reality, or reword it (bio still on hold).

## Long-tail FAQs, batch 2 (2026-12-11)
New facts are logged in `docs/fee-sources.md` ("Added 2026-12-11": Mercari, Square, Stripe). Numbers come from the calc functions and were checked by hand.
- **Etsy** (+1): Etsy vs eBay on a $50 sale.
- **Poshmark** (+1): Poshmark vs eBay vs Mercari on a $50 sale.
- **Mercari** (+3): no listing fee, $100 sale, vs eBay/Poshmark.
- **Square** (+3): tap/dip/swipe rate, credit card surcharging (3% cap, state limits), vs Stripe/PayPal online.
- **Stripe** (+4): refunds keep the fee, international cards, fees on $1,000, vs Square/PayPal.
- **TCGplayer** (+2): what percent it takes, vs eBay.
- **Not claimed:**
  - Stripe "same rate for all card brands": the US pricing page served the India version to the fetcher.
  - Square card-brand wording: not found.
- Deployed and submitted to IndexNow (6 URLs, HTTP 200).

## Long-tail FAQs, batch 1 (2026-12-11)
Keyword list: `docs/longtail-keywords.md`. Every answer comes from official pages (new eBay facts logged in `docs/fee-sources.md`). Numbers come from the tested calc functions and were checked by hand.
- **eBay** (+4): fees credited on refunds, insertion fees (250 free, then $0.35), auction vs Buy It Now, international fee 1.65%.
- **Venmo** (+2): large payments (no cap except Instant Transfer), who pays the fee.
- **Whatnot** (+3): Pokémon/TCG cards, coins and bullion, processing fee on sales tax.
- **PayPal** (+2): invoice rates, personal vs business accounts.
- **Not done:** Whatnot buyer fees and new-seller promotions. The Whatnot help pages returned 403 on 2026-12-11, so nothing was claimed. eBay business vs private seller fees are not stated on the US page, so they are not claimed either.
- Deployed and submitted to IndexNow (4 URLs, HTTP 200).

## IndexNow (2026-12-10)
- Key file: `public/789ed040be702d734ffe9e99b1423467.txt`, live. Script: `npm run indexnow` submits every sitemap URL; `npm run indexnow -- /path/` submits only the paths given.
- First submission on 2026-12-10: 23 URLs → HTTP 202 Accepted.
- Run it after deploying new or changed pages; it is not part of `npm run deploy`.
- The older Bing IndexNow entry (15 Sep 2026, source "Rankmath") came from the hacked IONOS WordPress.

## Old spam URLs from the hacked IONOS WordPress (2026-12-10, cause corrected 2026-12-17)
- **Not a previous owner:** the spam came from the owner's own WordPress on IONOS, hacked after registration on 2026-07-01. Full history: `docs/domain-history.md`. The owner confirmed on 2026-12-17 that the WordPress is deleted.
- Google had old spam pages under finvoix.com: `/products/<id>` (Shopify-style) and about 1,000 `/?shop/items/<id>/` addresses, crawled in Sep–Oct 2026, before the site moved to Cloudflare. They were never part of this site.
- **Search Console export (6 months to 2026-12-10):**
  - 38 clicks and 3,060 impressions, almost all on spam URLs: `?shop/items` (676 pages), `hiroshi.php` (301), `/products/` (20). Mostly Japanese queries; 75% of impressions came from Japan.
  - Spam was served and shown in Google from 2026-07-29 to about 2026-08-20, the period when the domain was set up at IONOS, before the move to Cloudflare. It faded to near zero after August.
  - RDAP shows registration on 2026-07-01 at Spaceship. The Wayback Machine has no captures.
- `/products/*` already return 404. The owner submitted a Search Console prefix removal for `https://finvoix.com/products/` on 2026-12-10.
- `/products/*`, `/hiroshi.php` and `/?shop/…` now return **410 Gone** through `functions/_middleware.js`.
  - `public/_routes.json` limits the Function to "/", "/products/*" and "/hiroshi.php"; everything else stays static.
  - Every other request to "/" (including utm/gclid parameters) gets the normal static home page.
  - Search Console showed about 118K old spam URLs as "Not found (404)" on Dec 5. That is harmless; they will move to 410 and drop off over time.

## Analytics + cookie consent (2026-12-09)
- **Google Tag Manager** `GTM-WXNV656B` (in `site.config.ts`: `GTM_CONTAINER_ID`) holds the GA4 tag `G-QRKR4D891L`. `src/components/Analytics.astro`:
  - Consent Mode v2, **opt-in for everyone**: analytics_storage is denied until Accept; ad_* always denied.
  - GTM starts on the first interaction (scroll, tap, click, key) or 5 s after load. Loading it immediately had caused mobile TBT of about 2.7 s.
- **Fix (2026-12-10):** the first page_view after Accept was being sent unconsented, and Realtime showed 0.
  - Cause: the container's Google tag fires on GTM Initialization, before it reads a later `consent update`.
  - Now the consent default is written only when GTM starts, from the saved choice. First-time visitors' GTM starts right after the banner choice, or after 30 s if they ignore it. Returning visitors' GTM starts on first interaction or after 5 s.
  - Verified live: Accept → page_view gcs=G101 with `_ga` cookies; returning visitor → G101; Reject → G100 with no cookies.
- **Cookie banner** (`src/components/ConsentBanner.astro`):
  - shown on every page until the visitor chooses;
  - Accept and Reject have equal prominence;
  - the choice is kept in localStorage `finvoix-consent`;
  - the footer "Cookie settings" button reopens it;
  - it hides the mobile "You keep" bar while open.
- **Tested locally:**
  - Reject → no _ga cookies; cookieless ping only (gcs=G100).
  - Accept → `_ga` and `_ga_QRKR4D891L` set; hits sent with gcs=G101.
- **Policies:** Privacy and Cookie switch automatically when `GTM_CONTAINER_ID` is set. Both are dated Dec 9, 2026 (`GA_SINCE`) and describe GA, the consent banner, the cookieless pings, 14-month retention and the opt-out add-on.
- **Cloudflare Web Analytics:** disabled by the owner on 2026-12-09. After a redeploy, the live pages carry no `cloudflareinsights` beacon.
- **Owner to-do in GA:** set data retention to 14 months; keep Google signals OFF; check the Realtime report.

## Performance fixes (2026-12-09)
- **CLS 0.475 → 0** (desktop and mobile). The cause was the Inter web font swapping in and re-wrapping the intro text (the calculator moved 27px). Fixes:
  - a metric-matched "Inter Fallback" @font-face (Arial with size-adjust and ascent/descent overrides)
  - Inter preloaded
  - Inter declared in BaseLayout with font-display: optional, latin subset only
  - only one woff2 file shipped (was 7)
- **Mobile LCP 2.6s → 2.5s** (Lighthouse simulated slow 4G). Desktop LCP is about 1.2s; TBT is 0 ms.
- **Caching:** `public/_headers` keeps `/_astro/*` (content-hashed) for 1 year, immutable; the favicon for 7 days.
- **Accessibility:** removed a mismatched aria-label on the mobile "You keep" bar.
- **Remaining insights come from Cloudflare's injected Web Analytics beacon** (static.cloudflareinsights.com): its 1-day cache, "legacy JavaScript" and its network chain. It is not in our code.
- **⚠ The beacon is analytics.** The Privacy and Cookie policies say "no analytics". Either turn off Web Analytics in Cloudflare, or update both policies to disclose it.
- **Search Console:** the verification file `public/google508209ba9119d21d.html` is served with a 200 at its exact URL via a 200 rewrite in `_redirects` (Pages would otherwise 308 it). check-pages skips it.

## Indexing ON (2026-12-09)
- `INDEXABLE = true` at the owner's request (Lighthouse SEO was 66 because of the noindex tag). All 23 pages are indexable; only 404.html keeps noindex.
- Live Lighthouse SEO on /ebay-fee-calculator/ is **92**. The only failure is "robots.txt is not valid", caused by the `Content-Signal:` line that **Cloudflare Managed robots.txt** injects (line 31, "Unknown directive").
- To reach 100: turn off Managed robots.txt in the Cloudflare dashboard (owner's account setting). Google ignores the line, so this doesn't affect indexing.
- **Search Console:** set up by the owner.
- **Sitemap (2026-12-09):** a single file at https://finvoix.com/sitemap.xml, generated by `src/pages/sitemap.xml.ts` from the page files, so new pages are added automatically.
  - It lists 23 URLs; the 404 page is excluded.
  - The `@astrojs/sitemap` plugin was removed.
  - `/sitemap-index.xml` and `/sitemap-0.xml` 301-redirect to /sitemap.xml (`public/_redirects`).
  - robots.txt points to /sitemap.xml.

## Topic clusters (2026-12-08)
- The full map is in `docs/topic-clusters.md`: the owner's eBay and Etsy keywords grouped by intent, with one hub per intent and no duplicate pages.
- **eBay hub:** added "eBay profit and payout" (for "ebay profit calculator" 5.4K and "payout calculator"), mentions "selling fees" and "US sellers", and 2 new FAQs.
- **Etsy hub:**
  - Added the People-Also-Ask FAQs: "Does Etsy take 20%?", "fees per month", and "$20 fee". The $20 answer says honestly that Etsy states no fixed set-up amount.
  - Added a digital downloads section and preset, and an Etsy profit section.
- **Deliberately not targeted:** "autods ebay fee calculator" (a competitor's brand). Etsy UK/Canada are out of US scope until the owner decides. An Etsy Excel template is an idea only.

## Top-5 page optimisation (2026-12-08)
- **eBay page:** rebuilt from the owner's brief `ebay-page-optimised.md` (Downloads).
  - Title, meta, intro and trust strip are as given; the sections follow the brief's order; there are 12 FAQs with FAQPage JSON-LD and 4 sources.
  - Every table comes from `src/lib/ebay-page.ts`, which uses the calc code. `tests/ebay-page.test.ts` (17 tests) checks every value in the brief, and all matched.
  - Brief claims verified on eBay's pages:
    - the Promoted Listings click definition (id=4164)
    - Seller Hub → Payments → Reports (id=4847); wording softened because eBay doesn't say the report has one row per sale
    - the Store URL and Basic Store price $27.95 monthly / $21.95 yearly renewal, both charged monthly
- **Etsy, Whatnot, Venmo, Poshmark:** same helpful structure.
  - Answer-first intro with the $100 result, then "how fees work", tables for common amounts, platform-specific tables, "why it differs", 8–10 FAQs and sources.
  - Everything is generated from the tested calculators, using only verified rules.
- **Layout:** `CalculatorLayout` has a "custom" mode (a `body` slot) with the section order Fee changes → FAQ → Sources → Related; `trustSources` for several source links; FAQPage JSON-LD on all calculator pages.
- **Note:** Google no longer shows FAQ rich results. The FAQPage markup is valid and descriptive only.
- **Titles:** they end in "| Finvoix".
- **Yearly title update:** the brief suggests switching the title year to 2027 on 26 Dec 2026 (`TITLE_YEAR`).
- **Not yet expanded:** Mercari, TCGplayer, Stripe, PayPal, Square, Max buy (classic layout).

## Placeholders filled (2026-12-08)
- **Values:** contact@finvoix.com; location United States; operator Riley Bell; governing law the United States; Privacy and Terms effective December 8, 2026. All are in `src/site.config.ts` (`ORG`).
- **Pages:**
  - Privacy now covers no analytics or ads, Cloudflare hosting, emails, children and changes.
  - Terms now covers who we are, external links and governing law.
  - The Disclaimer's review note was replaced with a contact line.
- **Check:** no visible [EDIT] placeholders remain on the live site.
- **Email:** Cloudflare's email obfuscation scrambles the email in the HTML; it is decoded for visitors by Cloudflare's script.
- **Still to do (owner):**
  1. Done 2026-12-17 with Zoho Mail (MX, SPF and DKIM live). Do not turn on Cloudflare Email Routing: it would conflict with Zoho. Still to confirm: a test email reaches contact@finvoix.com.
  2. Decide when to set `INDEXABLE = true`.
  3. Optionally have the legal pages reviewed.

## Author & footer (2026-12-08)
- **Author:** Riley Bell, "Editor, Finvoix", set in `src/site.config.ts` (`AUTHOR`).
  - The bio box (`src/components/AuthorBio.astro`) is on every calculator and guide page, and the About page has a full author section.
  - The bio states only Riley's real role. Add real experience or credentials only if true.
- **Header (2026-12-08):** the last menu link is "Contact us" (it replaced "How we check fees", which is still linked from the author bio and source boxes).
- **Footer (2026-12-08):** a "LEGAL" heading over a vertical list of Privacy Policy, Terms & Conditions (/terms/, renamed from Terms of Service), Disclaimer and Cookie Policy (/cookie-policy/). There are no calculator links.
- **Cookie Policy:**
  - Its facts were verified on 2026-12-08: no Set-Cookie headers, and no cookie or storage use in the code.
  - It says Cloudflare may set strictly necessary security cookies.
  - **Update it BEFORE adding analytics or ads.**
- **Footer "Company" column (2026-12-08):** About us, shown beside the LEGAL column.
- **Wrangler sign-in:** it expires after a while. If `npm run deploy` says "Authentication error", run `npx wrangler login` again.

## Re-checks done
- 2026-12-06: eBay (all modelled rates unchanged, plus 2 Store examples added as tests) and Etsy (unchanged).
- 2026-12-07: Whatnot, Venmo, Poshmark, Mercari, TCGplayer and PayPal unchanged.
- 2026-12-07: Square rates unchanged, but the +1.5% international-card add-on is no longer published, so it was removed (see below).
- 2026-12-07: Stripe unchanged. **All 11 live calculators have now been re-checked.**

## Fee rules not verified
- **Square:** the international-card +1.5% add-on stopped appearing on Square's pricing and our-fees pages on 2026-12-07. Removed from the calculator; re-add only if an official page shows it again.
- **eBay:**
  - The whole-sale rule was RESOLVED on 2026-12-01 from eBay's exact wording, and the calculator now matches both official worked examples ($58.06 and $1,054.55). No screenshots are needed.
  - Still open: some Store category rates are missing and not modelled.
  - eBay pages were read via a summarising fetcher; the browser pane was refused access to ebay.com.
  - The per-order fee threshold is assumed to use the total sale (including shipping and tax).
- **Etsy:** whether gift wrap is in the processing base; the Texas seller-fee tax; the pages were served in the en-IN locale.
- **Whatnot:** how sub-categories map to the six rate-card rows; sales tax charged on fees in some states.
- **Poshmark:** whether bundles count as one sale for the $15 threshold; seller shipping discounts; the Texas Seller Fee Tax. Buyer-paid shipping is assumed to be outside the fee base.
- **TCGplayer:** how the Pro seller cap applies (conflicting pages), so Pro is not modelled; Direct is not modelled.
- **Grailed, Depop, Cash App:** every rate.
