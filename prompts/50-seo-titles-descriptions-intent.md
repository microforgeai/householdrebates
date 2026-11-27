# Prompt 50 – Titles, descriptions, search intent and links to two money pages (27 Nov 2026)

## Goal
The Search Console export of 27 Nov 2026 (`householdrebates.com.au-Performance-on-Search-2026-11-27/`, analysed in `docs/seo/seo-audit-2026-11-27.md`) shows 1,427 impressions but only 8 clicks. Several pages are close to page 1 but their titles don't match what people search for:
- The checker sits at **position 5.8** with 24 impressions and 0 clicks.
- "VEU accredited providers near me" ranks 11–32.
- About 40 impressions of "heating rebate" searches land on a page titled only "Air Conditioner".
- "What size hot water system do I need" ranks 76.

Two core money pages (`/victoria/gas-hot-water-to-heat-pump/`, `/victoria/ducted-gas-to-ducted-reverse-cycle/`) have **zero** impressions.

This prompt changes the title and description of the named pages only, adds short sections that answer the matching searches, and adds internal links to the two money pages. It is **election-neutral**: nothing here touches the 2027 rules or solar wording (that's prompt 54, held until after the re-check).

**Run after prompts 45–49 are merged.** 46 changes the homepage title and H1; 49 adds links to 13 other guides. Don't touch `/` here.

### Pre-run checks (confirm before editing)
- Confirm prompts 45–49 have merged onto `main` (check `git log` and `CHANGELOG.md`). If 46 or 49 hasn't merged yet, **STOP** and report which prompt is missing.
- Confirm `/` has prompt 46's updated title/H1 and do not touch `/` in this prompt.

## Standing rules (apply to every part)
- **Branch:** create `feat/p50-seo-titles-intent` from the current `main` (after 45–49 are merged). Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** the preflight branch (`docs/p50-54-preflight`) already committed prompts 50–54, `prompts/INDEX-50-54.md`, `docs/seo/seo-audit-2026-11-27.md`, and the `.gitignore` entry for `householdrebates.com.au-Performance-on-Search-*/`. If `prompts/50-seo-titles-descriptions-intent.md` on `main` already matches this prompt, skip saving it (and never commit raw Search Console exports).
- **SEO guard:** `npm --workspace=site run check:seo-unchanged` (also run inside `npm run check`) must pass. After Part 0 fixes `site/scripts/snapshot-seo.mjs` and regenerates the baseline for previously truncated descriptions, only the URLs and fields named in Part A may change. Update `docs/design/p42/seo-before.json` **only for those URLs and fields**, and paste before and after values into your report. No canonical, robots, `og:title`-only, or JSON-LD type changes (`og:title` follows the title automatically; that's expected).
- **Lengths & brand suffix:** frontmatter `title` 60 characters or fewer, no brand (`site/src/lib/seo.ts` `formatRenderedTitle` appends `" | Household Rebates"` (+20 chars) **only when** `title.length + 20 <= 60`, i.e., frontmatter title ≤ 40 chars); `description` 70–155 characters. `site/scripts/check-seo.mjs` enforces both. **No `$` and no figures in titles or descriptions.** Because every new title in Part A is 51–55 chars, **none** will get the brand suffix appended (each renders identically to its frontmatter `title`; `/victoria/eligibility-checker/` and `/victoria/melbourne-south-east/` currently have 35-char frontmatter titles that render with `" | Household Rebates"`, so their rendered titles will drop the brand suffix).
- **Figures:** every dollar figure, percentage or date-bound rule in body copy goes through the figures collection (`site/src/content/figures/vic-veu.yaml`) and `<Money>` / `<MoneyPair>` / `HeroBlock`, with label, scenario, source and check date. Never type a number into copy. Nothing UNVERIFIED. A new source goes in `site/src/content/sources/<id>.yaml` (required fields: `title`, `publisher`, `url`, `official`, `state`, `checkedOn`; optional `kind`, `notes`, etc.) with `checkedOn` set to the day you opened it; verify with `npm run check:sources` (or `--stale-only`).
- **Claims:** no "you qualify", "guaranteed", "free air con" or other `check-copy` banned phrases. Say "may apply" and "indicative". We don't list or endorse providers.
- **FAQs:** `check-faqs` allows 3–5 canonical FAQs per page and each FAQ on exactly one page. Current counts on Part A/B pages: `/victoria/business-energy-upgrades/` has **4** (room for 1); all other Part A/B pages have **3** (room for 2). Prefer body sections as specified in Part B; if a page is at 5, add body sections instead of FAQs.
- **Security and size:** CSP unchanged, no inline styles or scripts, no new runtime dependencies, island JS budgets unchanged.
- **Banners and flags:** the `RuleStatusNotice` election banner stays wherever a VEU, gas-rule or Solar Homes figure shows. `PUBLIC_LEADS_ENABLED`, `PUBLIC_ALERTS_ENABLED`, `legalReviewed`, `alertsLegalReviewed` stay false.
- **Tests (all must pass with flags off):** `npm run build`, `npm run check` (runs all site guards incl. `check-seo-unchanged`, `check-seo`, `check-copy`, `check-faqs`, `check-overlap`, `check-links`, `astro check`, Vitest, plus API typecheck), `npm test` (Vitest for site + API), `npm --workspace=site run test:e2e` (Playwright incl. axe).
- **Privacy:** never write the server login username in any file, commit or report.
- **Docs:** dated `CHANGELOG.md` entry (`## DD Mon YYYY`, bullets starting with `**Added:**` / `**Changed:**` / `**Fixed:**` / `**Ops:**` / `**Docs:**`, referencing `(prompt 50)`).

---

## Part 0 – Fix `snapshot-seo.mjs` quote/apostrophe truncation (first commit)
Before changing any page SEO fields, fix the bug in `site/scripts/snapshot-seo.mjs` where `extractMeta()` uses `content=["']([^"']*)["']`, which truncates any meta description containing an apostrophe `'` or quote `"` in `docs/design/p42/seo-before.json`:
1. Update `extractMeta()` in `site/scripts/snapshot-seo.mjs` so double-quoted `content="..."` captures everything up to `"` and single-quoted `content='...'` captures everything up to `'` (capturing descriptions containing `'` or `"` in full).
2. Regenerate `docs/design/p42/seo-before.json` (with `FORCE_SEO_SNAPSHOT=1 node site/scripts/snapshot-seo.mjs`) before making any Part A edits.
3. Confirm with `git diff docs/design/p42/seo-before.json` that the **only** baseline diffs are the previously truncated descriptions, and that every updated value is identical to what the built HTML already serves. Report each one before/after.
4. Confirm `npm --workspace=site run check:seo-unchanged` passes, and commit Part 0 as the first commit on the branch.

## Part A – Titles and descriptions (named URLs and fields only)
Change exactly these frontmatter fields. Character counts are checked; if `check-seo` disagrees, report it and shorten minimally. All 9 new titles are 51–55 chars, so `formatRenderedTitle` renders each verbatim without `" | Household Rebates"`.

| URL (source file) | Field | Current value (frontmatter / served) | New value | Chars |
|---|---|---|---|---|
| `/victoria/eligibility-checker/` (`site/src/content/pages/eligibility-checker.mdx`) | title | `Victoria Rebate Eligibility Checker` (35; served with ` \| Household Rebates`, 55) | `VEU Rebate Checker: Indicative Discounts by Postcode` | 52 |
| | description | `Check Victorian home and business eligibility across VEU discounts, Solar Homes rebates and the federal battery discount by postcode.` (133) | `Answer a few quick questions to see which VEU discounts, Solar Homes rebates and federal battery discounts may apply to your Victorian home or business.` | 152 |
| `/victoria/find-an-accredited-provider/` (`site/src/content/guides/vic/find-an-accredited-provider.mdx`) | title | `How to Find a VEU Accredited Provider in Victoria` (49) | `VEU Accredited Providers: How to Find and Check One` | 51 |
| | description | `How to check genuine Victorian Energy Upgrades (VEU) accredited providers in your region, how installers partner with providers, and Easy Electric SEC.` (151) | `Use the official list to find VEU accredited providers and approved installers in your region, check their accreditation, and spot cold-call red flags.` | 151 |
| `/victoria/air-conditioner-rebate/` (`site/src/content/guides/vic/air-conditioner-rebate.mdx`) | title | `Air Conditioner Rebate Victoria: 2026 VEU Guide` (47) | `Heating & Air Conditioner Rebate Victoria (VEU 2026)` | 52 |
| | description | `Compare Victorian Energy Upgrades (VEU) reverse-cycle air conditioner discounts by scenario, from single splits to ducted gas heater replacements.` (146) | `Indicative VEU discounts when you replace a gas or electric heater with a split or ducted reverse-cycle system, plus co-payment rules. Check by postcode.` | 153 |
| `/victoria/business-energy-upgrades/` (`site/src/content/guides/vic/business-energy-upgrades.mdx`) | title | `Victorian Business Energy Upgrades (VEU) Guide (2026)` (53) | `Business Energy Rebates Victoria: VEU Discounts (2026)` | 54 |
| | description | `Indicative VEU discounts for Victorian businesses across commercial HVAC, LED lighting, cold rooms, solar PV, hot water, motors, and custom upgrades.` (149) | `Indicative VEU discounts for Victorian businesses: commercial heating and cooling, LED lighting, cold rooms, hot water and motors. Check your business.` | 151 |
| `/victoria/` (hub; routed by `site/src/pages/victoria/index.astro`, content in `site/src/content/pages/victoria.mdx`) | title | `Victorian Home Energy Rebates and Discounts (2026)` (50) | `Victorian Energy Upgrades (VEU) Rebates: 2026 Guide` | 51 |
| | description | `Independent guide to Victorian Energy Upgrades (VEU) discounts, Solar Homes rebates, and Victoria's 2027 electrification rules across every upgrade.` (148; truncated at `'` in `seo-before.json`) | `Every Victorian Energy Upgrades (VEU) discount in one guide: heating, cooling, hot water, insulation, appliances and business upgrades, with sources.` | 149 |
| `/victoria/heat-pump-hot-water-size-guide/` (`site/src/content/pages/heat-pump-hot-water-size-guide.mdx`) | title | `Heat Pump Hot Water Size Guide Victoria (Litres)` (48) | `What Size Heat Pump Hot Water System Do I Need? (Vic)` | 53 |
| | description | `Look up Energy Victoria's recommended heat pump hot water tank size by household bedrooms, when to size up, STC 425 L rules, and cold-climate zones.` (148; truncated at `'` in `seo-before.json`) | `Find the right heat pump hot water tank size in litres for your household, using Energy Victoria's bedroom guide, plus when to size up in cold areas.` | 149 |
| `/victoria/heat-pump-rebate/` (`site/src/content/guides/vic/heat-pump-rebate.mdx`) | title | `Heat Pump Rebate Victoria: 2026 Hot Water Guide` (47) | `Heat Pump Hot Water Rebate Victoria: 2026 VEU Guide` | 51 |
| `/victoria/melbourne-south-east/` (`site/src/content/areas/vic/melbourne-south-east.mdx`) | title | `Melbourne South-East Energy Rebates` (35; served with ` \| Household Rebates`, 55) | `South-East Melbourne Energy Rebates: Casey to Frankston` | 55 |
| | description | `VEU discounts and council rebates across 67 south-east Melbourne postcodes: Pakenham metro status, Casey DIY rebate, Kingston, and Koo Wee Rup cold.` (148) | `VEU discounts and council energy programs across Casey, Cardinia, Greater Dandenong, Kingston, Frankston and the Mornington Peninsula, by postcode.` | 147 |
| `/victoria/melbourne-north/` (`site/src/content/areas/vic/melbourne-north.mdx`) | description | `VEU discounts and council energy programs across Melbourne's north: 66 postcodes, Mitchell cold and off-gas towns, Whittlesea help, and Hume pause.` (147; truncated at `'` in `seo-before.json`) | `VEU discounts and council energy programs in Hume, Whittlesea, Darebin, Banyule, Merri-bek, Nillumbik and Mitchell, with checks by postcode.` | 140 |
| `/victoria/ducted-gas-to-ducted-reverse-cycle/` (`site/src/content/guides/vic/ducted-gas-to-ducted-reverse-cycle.mdx`) | title | `Ducted Gas to Ducted Reverse Cycle Rebate Victoria` (50) | `Ducted Heating Rebate Victoria: Gas to Reverse Cycle` | 52 |

Rules for Part A:
- **H1s don't change** on any URL. All layouts (`GuideLayout.astro`, `ToolLayout.astro`, `AreaLayout.astro`, `HomeLayout.astro`) render `d.h1 ?? d.title`. The following **6** Part A pages currently have **no `h1:` field**, so you MUST add `h1:` set to their current value so the H1 does not follow the new title:
  - `site/src/content/guides/vic/find-an-accredited-provider.mdx` → `h1: "How to Find a VEU Accredited Provider in Victoria"`
  - `site/src/content/guides/vic/air-conditioner-rebate.mdx` → `h1: "Air Conditioner Rebate Victoria: 2026 VEU Guide"`
  - `site/src/content/pages/victoria.mdx` → `h1: "Victorian Home Energy Rebates and Discounts (2026)"`
  - `site/src/content/pages/heat-pump-hot-water-size-guide.mdx` → `h1: "Heat Pump Hot Water Size Guide Victoria (Litres)"`
  - `site/src/content/guides/vic/heat-pump-rebate.mdx` → `h1: "Heat Pump Rebate Victoria: 2026 Hot Water Guide"`
  - `site/src/content/guides/vic/ducted-gas-to-ducted-reverse-cycle.mdx` → `h1: "Ducted Gas to Ducted Reverse Cycle Rebate Victoria"`
  (`eligibility-checker.mdx`, `business-energy-upgrades.mdx`, `melbourne-south-east.mdx`, and `melbourne-north.mdx` already have explicit `h1:` fields.) The H1 must be identical in `seo-before.json` before and after.
- **Checker steps:** `CheckerApp.tsx` starts at `Step 1 of 6` before `S1` is chosen, then dynamically expands `visibleFields.length` (typically 7–12+ steps) depending on the upgrades selected. The description above uses "a few quick questions" to stay accurate across all branches.
- **Overlap with prompt 46:** prompt 46 only changes SEO fields on `/` (not `/victoria/business-energy-upgrades/` or `/victoria/eligibility-checker/`). If 46 touched any body or frontmatter on those pages, keep 46's work intact and report it.

## Part B – Sections that answer the searches (body only, no SEO fields)
Keep each addition short (one H2 and 1–3 short paragraphs or a list). Plain English, answer first.
1. **`/victoria/find-an-accredited-provider/`** – H2 "Finding an accredited provider near you": how to use the official Energy Victoria or ESC search by region (link the official page; set its source `checkedOn`), that installers often work under an accredited provider, and that we don't list or rank providers. No "near me" keyword stuffing.
2. **`/victoria/air-conditioner-rebate/`** – a first-paragraph sentence that names heating: replacing a gas or electric heater with reverse-cycle is where the larger VEU discounts are (figures via `<Money>` only), linking to `/victoria/gas-room-heater-to-split-system/` and `/victoria/ducted-gas-to-ducted-reverse-cycle/`. Add the H2 "Is there a rebate for a new gas heater?" answering from official sources (Energy Victoria / ESC: gas space heating is no longer a VEU activity; cite the source and its date). If you can't confirm the date or wording on an official page, leave the date out and report it.
3. **`/victoria/heat-pump-hot-water-size-guide/`** – make the first sentence answer "What size heat pump hot water system do I need?" using the tool's existing data (no new numbers in copy), then point to the size picker.
4. **`/victoria/`** (hub) – make the first sentence name the Victorian Energy Upgrades (VEU) program and what the hub covers. No 2027 or solar-rule wording changes.
5. **`/victoria/gas-hot-water-to-heat-pump/`** – make sure the first 100 words include the phrase people search for ("gas to heat pump rebate" or "gas to electric hot water rebate") naturally, once. No other change.

## Part C – Internal links to two money pages
`/victoria/gas-hot-water-to-heat-pump/` and `/victoria/ducted-gas-to-ducted-reverse-cycle/` have zero impressions after 10 days, probably overshadowed by the broader heat pump and air conditioner guides.
- **Preflight baseline (27 Nov 2026, before 45–49):** `/victoria/gas-hot-water-to-heat-pump/` already has **18** unique source pages in `[data-body]` (**21** in `<main>` incl. `RelatedLinks`); `/victoria/ducted-gas-to-ducted-reverse-cycle/` has **7** in `[data-body]` (**11** in `<main>`). Both are already in `site/src/lib/checker/links-data.json` (`guide-gas-hw-to-hp` and `guide-ducted-gas-to-ducted`).
1. Count unique in-body (`[data-body]`, excluding header, footer, and `RelatedLinks`) inbound links from the built `site/dist` (after 49 has merged) and save it to `docs/review/inbound-links-p50-before.csv`.
2. Add contextual links so **each has at least 9 unique in-body (`[data-body]`) source pages** (for `ducted-gas-to-ducted-reverse-cycle`, good candidates not yet linking in `[data-body]` include `/victoria/ducted-gas-to-split-systems/`, `/victoria/gas-room-heater-to-split-system/`, `/victoria/reverse-cycle-vs-gas-heater/`, `/victoria/veu-minimum-co-payment/`, `/victoria/get-off-gas-planner/`, `/victoria/gas-vs-heat-pump-running-costs/`, `/victoria/melbourne-east/`, `/victoria/melbourne-north/`, `/victoria/melbourne-south-east/`, `/victoria/geelong/`, and `/victoria/bendigo/`). Use descriptive and varied anchor text, at most 2 new links per source page, and no link to a gated page. The checker must stay within its JS budget.
3. On `/victoria/heat-pump-rebate/` and `/victoria/air-conditioner-rebate/`, make the link to each money page prominent near the top ("Replacing gas hot water? See …" / "Replacing ducted gas heating? See …").
4. Save the after counts to `docs/review/inbound-links-p50-after.csv`.

---

## Acceptance
- Part 0: `site/scripts/snapshot-seo.mjs` captures descriptions containing `'` or `"` in full, `docs/design/p42/seo-before.json` diffs in the Part 0 commit are only the previously truncated descriptions (matching served HTML), and `check-seo-unchanged` passes.
- Only the Part A URL/field pairs differ from the Part 0 `seo-before.json`; every H1 is unchanged; all titles ≤ 60 and descriptions 70–155.
- Part B sections are present; no new figures typed into copy; FAQ caps respected.
- Both money pages have ≥ 9 in-body inbound links; before/after CSVs committed.
- All standing-rule tests pass.

## Report
Branch and commits (one per part, starting with Part 0). Part 0: before/after table of every previously truncated description fixed in `seo-before.json`. A before/after table for every Part A field (rendered title as served, including the brand where added). Part B: the sources you opened and their dates. The Part C before/after link counts. Anything skipped and why.

**STOP.** Guri reviews before anything is merged or deployed. After deploy (separate yes): `INDEXNOW=1`, and Guri requests indexing in Search Console for the Part A URLs and the two money pages.
