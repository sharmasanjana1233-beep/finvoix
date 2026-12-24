# Blog Audit Report: finvoix.com guides

**Audit date:** 2026-12-14
**Scope:** all 7 guides in `src/pages/guides/` (Astro pages), scored from the HTML that the current source builds (`dist/guides/*/index.html`).
- `/guides/stripe-fees/` is built but **not deployed yet**.
- Calculator pages are not blog posts. They were included only in the link-graph and FAQ-overlap checks.

**Method**
- **Analyzer:** `analyze_blog.py --batch --format json` (100-point rubric: Content 30, SEO 25, E-E-A-T 15, Technical 15, AI citation 15).
- **Site checks:** link graph, structured data, sitemap and duplicate FAQs, from the built HTML.
- Every analyzer flag was checked against the real page. Corrections are noted where the analyzer misread an Astro page.

## Summary
| Metric | Count |
|---|---|
| Total posts | 7 |
| Average analyzer score | **72.9 / 100** |
| 90+ (Excellent) | 0 |
| 70–89 (Good / Acceptable) | 6 |
| 50–69 (Needs work) | 1 (platform-fee-comparison, 57) |
| Under 50 (Poor) | 0 |
| Orphan pages (0 inbound links) | **0** |
| Dead-end pages (0 outbound links) | **0** |
| Broken internal links | **0** |
| Cannibalization issues | 2 keyword groups + 5 duplicate FAQ topics |
| Stale content | 0 stale; 2 on volatile tax topics (re-check due Q1 2027) |

## Per-post scores (analyzer)
| Post | Score | Content /30 | SEO /25 | E-E-A-T /15 | Technical /15 | AI citation /15 | Words | Tables | Images | FAQs |
|---|---|---|---|---|---|---|---|---|---|---|
| are-selling-fees-tax-deductible | 79 | 25 | 23 | 10 | 10 | 11 | 745 | 0 | 0 | 0 |
| ebay-fees | 78 | 24 | 22 | 8 | 14 | 10 | 2,129 | 7 | 1 | 6 |
| **stripe-fees** (not live) | 78 | 24 | 22 | 8 | 14 | 10 | 1,785 | 5 | 1 | 7 |
| ebay-fees-by-price | 74 | 25 | 22 | 7 | 11 | 9 | 685 | 2 | 0 | 0 |
| paypal-fees | 73 | 18 | 23 | 10 | 14 | 8 | 1,990 | 6 | 1 | 7 |
| ebay-1099-k | 71 | 20 | 23 | 11 | 10 | 7 | 788 | 0 | 0 | 0 |
| platform-fee-comparison | **57** | 16 | 21 | 4 | 11 | 5 | 518 | 2 | 0 | 0 |

### Analyzer flags checked by hand
| Analyzer flag | Reality on the page | Verdict |
|---|---|---|
| "No author attribution" (all 7) | A visible "By Riley Bell" byline and a Person schema exist. But the Article schema references the author only by `@id` (no name), and there is no `<meta name="author">`. | **Partly real.** Add the author name to the Article schema plus a meta author tag. |
| "No differentiated evidence / reader utility limited" (paypal-fees, ebay-1099-k) | paypal-fees has 6 tables, worked examples, a reverse calculator and 7 FAQs, so the flag is wrong there. ebay-1099-k really has no example, table or FAQ. | **False for PayPal; real for 1099-K.** |
| "No entity definitions" (5 posts) | Leads start "**eBay fees** for most US sellers are…", which is a definition, just not in the "**X** is/are" form the analyzer looks for. | Low priority. A wording tweak lifts AI-citation scores. |
| "No source citations" (platform-fee-comparison) | The only source is a link to /how-we-check-fees/. There are **no official fee-page links** at all. | **Real.** |
| Sentences over 40 words (all) | 1–4 per post | Low. Split the longest. |

## Prioritized action queue (lowest score first)
| # | Post | Score | Top issue | Recommended action | Effort |
|---|---|---|---|---|---|
| 1 | platform-fee-comparison | 57 | Thin (518 words); no official sources; no FAQ or image; covers only 5 marketplaces | Add official source links for all 5 platforms, a "Which platform has the lowest fees?" answer, 4–5 FAQs (lowest fees at $10/$50/$100, Poshmark vs eBay, fees on shipping/tax), and a comparison chart image. Keep only verified rates from the calculators. | Moderate |
| 2 | ebay-1099-k | 71 | No example, table or FAQ; IRS threshold topic is volatile | Add a "Do I get a 1099-K?" table (payments vs transactions), 4 FAQs from the IRS pages already cited, and a PayPal/Venmo note | Moderate |
| 3 | paypal-fees | 73 | Analyzer misreads its utility; real gap is entity wording and a long lead | Rephrase the lead as "**PayPal fees** are…", split long sentences | Light |
| 4 | ebay-fees-by-price | 74 | Competes with /guides/ebay-fees/ on "ebay fees"; no FAQ/chart | Differentiate (see cannibalization); add 3 price-specific FAQs ("eBay fees on a $20 / $50 / $500 sale") | Light |
| 5 | ebay-fees | 78 | Shares FAQ questions with the eBay calculator | Fix duplicate FAQs (see below); entity wording | Light |
| 6 | stripe-fees | 78 | Not deployed; shares the "$1,000" FAQ with the Stripe calculator | Deploy after owner approval; differentiate the duplicate FAQ | Light |
| 7 | are-selling-fees-tax-deductible | 79 | No FAQ; tax topic | Add 3–4 FAQs from the IRS pages already cited; re-check in Q1 2027 | Light |

**Site-wide (all 7 guides, one code change):**
- Add `datePublished` to the Article schema. It is **missing on every guide**, and Google's Article guidance recommends it alongside `dateModified`.
- Add the author name and URL to the Article schema, plus `<meta name="author">`.

## Topic cannibalization
| Keyword / question | Competing pages | Recommendation |
|---|---|---|
| "ebay fees" | /guides/ebay-fees/ (hub), /guides/ebay-fees-by-price/, /ebay-fee-calculator/ | **Differentiate.** The hub keeps "ebay fees". The calculator keeps "ebay fee calculator". Retitle by-price toward price-specific searches (e.g. "eBay Fees on a $20, $50, $100… Sale: Payout Table") and make its lead link up to the hub. |
| "how much does ebay take from a $100 sale" (identical question) | /ebay-fee-calculator/, /guides/ebay-fees/ | **Differentiate.** Keep the full answer on the guide. On the calculator, reword it to a tool question (e.g. "What will I receive from a $100 eBay sale?") or shorten it with a link to the guide. |
| "how much are stripe fees on $1,000" (identical question) | /stripe-fee-calculator/, /guides/stripe-fees/ | **Differentiate.** Same approach. |
| eBay "what percentage does eBay take" | calculator + guide (near-identical) | **Differentiate.** |
| PayPal / Stripe "fees back on refund" | calculator + guide pairs (near-identical) | **Differentiate.** Keep the full answer on the guide; shorten it on the calculator with a link. |

Search Console query-to-URL data is too thin to confirm any of these yet: 8 real-page impressions in December. The fixes above are preventive.

## Orphan pages
**None.** Inbound internal links per guide:

| Guide | Inbound links |
|---|---|
| platform-fee-comparison | 9 |
| paypal-fees | 7 |
| are-selling-fees-tax-deductible | 6 |
| ebay-1099-k | 6 |
| ebay-fees | 4 |
| ebay-fees-by-price | 4 |
| stripe-fees | 3 |

**Link opportunities:**
- /guides/stripe-fees/ should also get links from the Square calculator and /guides/are-selling-fees-tax-deductible/.
- /guides/ebay-fees/ should get links from /guides/platform-fee-comparison/ and the Etsy calculator.

## Stale content
| Post | dateModified (= visible "Last checked") | Age | Priority | Effort |
|---|---|---|---|---|
| are-selling-fees-tax-deductible | 2026-12-01 | 13 days | Medium (tax rules change) | Light re-check Q1 2027 |
| ebay-1099-k | 2026-12-01 | 13 days | Medium (IRS 1099-K threshold history is volatile) | Light re-check before tax season (Jan 2027) |
| platform-fee-comparison | 2026-12-06 | 8 days | Low (driven by calculator rates) | Re-check with the calculators |
| ebay-fees, ebay-fees-by-price | 2026-12-06 | 8 days | Low | Quarterly fee re-check |
| paypal-fees | 2026-12-11 | 3 days | Low | Quarterly |
| stripe-fees | 2026-12-07 | 7 days | Low. Key facts were re-read 2026-12-14, but `checkedOn` is left at 12-07 because ACH and Terminal weren't re-read. | Full re-check, then bump the date |

Date parity: in all 7 posts, the schema `dateModified` equals the visible "Last checked" date. ✅

## Schema validation
| Check | Result |
|---|---|
| Article (headline, url, description, dateModified, image, inLanguage, publisher) | ✅ all 7 |
| Article `datePublished` | ❌ missing on all 7 |
| Author in Article | ⚠ `@id` reference only (resolves to a Person on the same page with a name) |
| Person, Organization, BreadcrumbList | ✅ all 7 |
| FAQPage | ✅ on ebay-fees (6), paypal-fees (7), stripe-fees (7). Optional markup only; Google no longer shows FAQ rich results. |

## Technical and AI readiness
- **Sitemap:** all 7 guides listed in the built sitemap. ✅ stripe-fees will appear live once deployed.
- **Canonical tags, single H1, titles of 41–52 characters, descriptions under 155 characters:** ✅ (`check:pages`, 27 pages, 0 problems).
- **Rendering:** static HTML (SSG), so all content is in the HTML with nothing gated behind JavaScript. ✅
- **robots.txt:** `Allow: /` for every crawler. ✅
- **Cloudflare AI Crawl Control:** on 2026-12-13 the "AI Assistant" bots (ChatGPT-User, Claude-User, Perplexity-User, DuckAssistBot and others) were blocked. **Owner to confirm the switches were turned off.** Search crawlers were already allowed: Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot, Applebot.
- **llms.txt:** absent. Optional; Google ignores it. Not recommended as a priority.

## Not checked
- **GSC per-guide queries:** SKIPPED. Too little data: the guides were indexed Dec 11–12 and Search Console data stops about Dec 11.
- **Core Web Vitals per guide:** SKIPPED. No new field data for pages this new. Lab checks on 2026-12-12 were LCP ≤ 2.9 s and CLS 0.
- **Live check of the Stripe guide:** not deployed.

## Next steps
1. **Site-wide:** add `datePublished` and the author name to the Article schema, plus a meta author tag. Small code change, all 7 guides.
2. **Rebuild platform-fee-comparison** (score 57), then ebay-1099-k.
3. **Differentiate** the 5 duplicate or near-duplicate FAQ pairs and the "ebay fees" title overlap.
4. **Deploy the Stripe guide** once the owner approves.

## Update after fixes (same day, not deployed)
| Post | Before | After |
|---|---|---|
| platform-fee-comparison | 57 | **82** |
| are-selling-fees-tax-deductible | 79 | 83 |
| ebay-fees | 78 | 82 |
| stripe-fees | 78 | 82 |
| ebay-fees-by-price | 74 | 78 |
| paypal-fees | 73 | 77 |
| ebay-1099-k | 71 | 75 |
| **Average** | **72.9** | **79.9** |

**Fixed:**
- **All 7 guides:**
  - Article schema now has `datePublished`, `mainEntityOfPage`, and an author with name and URL.
  - Every page now has `<meta name="author">`.
  - The visible line now reads "Published … · Fees last checked …".
  - `dateModified` = the later of the publish date and the fee check.
- **platform-fee-comparison:**
  - official fee-page links for all 5 platforms
  - a "selling fees are…" definition
  - a key points box
  - a "Which platform has the lowest fees?" table
  - 5 FAQs
  - a new chart image (`/charts/marketplace-fees-50.svg`) with alt text
  - links to the eBay, PayPal and Stripe guides
  - "Fees last checked" = the oldest of the 5 platforms' check dates

**Still open:**
- the duplicate FAQ pairs and the "ebay fees" title overlap
- 1099-K examples and FAQs
- entity-definition wording
