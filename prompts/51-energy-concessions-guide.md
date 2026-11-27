# Prompt 51 – Turn the concession page into the Victorian energy concessions guide (27 Nov 2026)

## Goal
Concession searches are the site's quietest win. With almost no effort they already rank well (Search Console, 14–24 Nov 2026):
- "origin concession" ranks 5, "energy australia concessions" 4, "winter energy concession" 10, "energy concessions" 12, "gas concession vic" 13, "non mains energy concession" 14 and "excess gas concession" 15.
- `/victoria/concession-card-holders/` earned 2 of the site's 8 clicks (position 23).

Guide sites barely cover this. The audience (pensioners, Health Care and DVA card holders) also gets real value from VEU, which serves the site's purpose.

Expand the **existing** page (no new URL, so the ranking it has is kept) into a complete, plain-English guide to the Victorian energy concessions and how to apply. Keep its VEU-for-card-holders content.

See `docs/seo/seo-audit-2026-11-27.md` §3 and §5. **Run after prompt 50 is merged** (confirm 45–50 are merged on `main` before starting; if not, STOP).

## Standing rules (apply to every part)
- **Branch:** create `feat/p51-energy-concessions` from the current `main`. Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** if `prompts/51-energy-concessions-guide.md` on `main` already matches this prompt (committed by the preflight branch), skip saving it; otherwise save it (exact text).
- **SEO guard:** only `/victoria/concession-card-holders/` title, description and H1 may change (Part C). Update `docs/design/p42/seo-before.json` for those three fields of that URL only (`ogTitle` follows `title`) and paste before/after into the report.
- **Facts:** use **official sources only**: the Department of Families, Fairness and Housing concessions pages (`services.dffh.vic.gov.au`), the Victorian concessions guide, Energy Victoria, and the Energy and Water Ombudsman Victoria (EWOV) for complaints. Open each page and set each source's `checkedOn` to that day in `site/src/content/sources/<id>.yaml`. **Existing sources to update/reuse:** `dffh-electricity-concession.yaml`, `dffh-winter-gas-concession.yaml`, `energyvic-energy-assistance.yaml` (all other DFFH concession pages and EWOV will be new source files). Retailer websites may be used **only** to confirm that retailers apply the concessions; never as the source for an amount or rule.
- **Figures:** every amount, percentage, threshold or date goes through the figures collection (`site/src/content/figures/vic-veu.yaml`) with label, scenario, source and check date. **Existing concession figures:** `vic-concession-electricity-rate`, `vic-concession-electricity-excluded`, `vic-concession-gas-rate`, `vic-concession-gas-excluded` (plus `vic-solar-homes-income-cap`; note `docs/expansion-log.md` currently lists excess-bill thresholds under UNVERIFIED). Only use figures for the **current** concession year (2026–27). If an official page still shows an older year's threshold, don't publish that number: describe the concession without the amount and list it under UNVERIFIED in `docs/expansion-log.md`. No `$` in title, description, schema or FAQ answers.
- **Claims:** "may be eligible", never "you qualify". Don't imply we apply on anyone's behalf. No retailer logos, no "partner" wording, no ranking of retailers.
- **FAQs:** the page has 3 canonical FAQs (`concession-veu-income-test`, `concession-going-off-gas`, `concession-bill-help-eap`); it may have at most 5 (`check-faqs`). Add at most 2 new canonical FAQs; everything else goes in body sections.
- **Overlap:** `check-overlap` (containment ≤ 0.25) must pass, especially against `/victoria/lpg-homes/`, `/victoria/gas-vs-heat-pump-running-costs/` and `/victoria/renters/`. Link to them; don't repeat them.
- **Security, banners, flags, tests, privacy, docs:** same as prompt 50: CSP unchanged; no inline styles; no new dependencies; JS budgets unchanged; the election banner stays wherever a VEU or Solar Homes figure shows; all flags stay false; `npm run build`, `npm run check`, `npm test` (Vitest) and `npm --workspace=site run test:e2e` (Playwright incl. axe) all pass; never write the server login username; dated `CHANGELOG.md` entry (`**Added:**`/`**Changed:**` format, referencing `(prompt 51)`).

---

## Part A – Verify the concessions (read-only, log first)
In `docs/expansion-log.md` under "Energy concessions verification, <date>", record for each concession below: whether the official page lists it as current, who is eligible (card types), what it covers, how to apply (retailer, form, or the Concessions Information Line), and any current-year amount or threshold with its exact sentence and URL.
- Annual Electricity Concession
- Winter Gas Concession
- Non-Mains Energy Concession (LPG, firewood, heating oil, embedded networks)
- Excess Gas Concession
- Medical Cooling Concession
- Life Support Concession
- Utility Relief Grant Scheme (URGS)
- Service to Property Charge Concession
- Electricity Transfer Fee Waiver (if still listed)

Include only concessions the official pages show as **current**. Note anything renamed or closed. If the Concessions Information Line number differs from the existing site copy, use the official one and report it.

## Part B – Page content
Restructure `site/src/content/guides/vic/concession-card-holders.mdx`. Keep the existing VEU sections, updated where needed:
1. **Answer first:** one or two sentences saying what Victorian energy concessions are, who can get them (concession card types) and that most are applied by your energy retailer.
2. **"Which energy concessions can I get?"**: one short block per verified concession (who, what it does, how to apply), with amounts only through figures.
3. **"How to apply through your energy retailer"**: give the retailer your card details; what to do if you're on an embedded network (non-mains route); what to do if a retailer hasn't applied a concession (Concessions Information Line, then EWOV). You may say that every Victorian retailer applies the state concessions and, if verified on their own pages, that this includes large retailers such as Origin, AGL and EnergyAustralia. One plain sentence, no links to retailers, no comparison.
4. **"Using bottled LPG, wood or an embedded network?"**: the Non-Mains Energy Concession, then link to `/victoria/lpg-homes/`.
5. **"Concessions and VEU discounts together"**: keep and tidy the existing card-holder VEU content (VEU discounts have no income test; link the checker and the main upgrade guides).
6. **"Bill help beyond concessions"**: URGS and retailer hardship programs (official wording only), and the existing Energy Assistance Program content.
7. A short "Sources and checked dates" note is already rendered by the layout; make sure every new source is in `sources:` frontmatter.

## Part C – Title, description, H1 (this URL only)
Current values in `site/src/content/guides/vic/concession-card-holders.mdx`: `title` is `Energy Rebates for Concession Card Holders in Victoria` (54 chars; `h1:` is omitted so H1 equals title), `description` is `Victorian energy concessions and VEU discounts for Pensioner, Health Care, and DVA Gold card holders, plus the free Energy Assistance Program.` (142 chars). The new 55-char title renders verbatim without `" | Household Rebates"`.

| Field | New value | Chars |
|---|---|---|
| title | `Victorian Energy Concessions & Rebates for Card Holders` | 55 |
| description | `Winter gas, non-mains and excess gas concessions, how to apply through your retailer, and VEU discounts for Pensioner, Health Care and DVA card holders.` | 152 |
| h1 | `Victorian Energy Concessions and Rebates for Concession Card Holders` | — |

If Part A finds that any concession named in the description isn't current, change the description to name only verified ones (70–155 characters) and report it. If the H1 wraps to more than 3 lines at 375px, use `Victorian Energy Concessions for Card Holders` and say so.

## Part D – Links in
Add contextual links to the page from `/victoria/lpg-homes/`, `/victoria/gas-vs-heat-pump-running-costs/`, `/victoria/renters/`, `/victoria/help-in-your-language/` and the checker result links (`site/src/lib/checker/links-data.json` — add a new `linkCatalog` entry, since none exists yet for `/victoria/concession-card-holders/`), where the reader would genuinely want it (at most 1 new link per source page; checker within budget).

---

## Acceptance
- Every concession on the page is backed by an official source opened on the run date; amounts only via current-year figures; the UNVERIFIED list is updated for anything left out.
- Only the Part C fields of this URL changed in `seo-before.json`; FAQ count 3–5; overlap ≤ 0.25.
- All standing-rule tests pass.

## Report
Branch and commits. The Part A verification table (concession, status, source URL, date, amount used or "no amount: reason"). Title, description and H1 before/after. Overlap numbers against the three related pages. Anything skipped and why.

**STOP.** Guri reviews before anything is merged or deployed.
