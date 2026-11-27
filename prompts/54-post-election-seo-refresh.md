# Prompt 54 – Post-election SEO refresh: solar Q&A and the 2027 pages (27 Nov 2026) — **HOLD**

> **Do not run until all three are true:**
> 1. Prompt 23's post-election re-check is finished (30 Nov–5 Dec 2026) and Guri has its report.
> 2. Prompt 47's election kit has been switched to the right variant and merged (or Guri has decided no switch is needed).
> 3. Guri says "run 54" and names the outcome: **rules kept**, **under review**, or **changed** (with a short note of what changed).
>
> If any of these isn't true, STOP immediately and say which one is missing.

## Goal
Solar is the biggest search theme (333 impressions, 14–24 Nov 2026), but `/victoria/solar-panel-rebate/` sits at position 55. Solar Victoria owns the head term ("solar rebate victoria"), so the realistic win is the **question** searches it answers poorly:
- "$7000 solar rebate victoria eligibility" (8 impressions)
- "solar victoria rebate application form"
- "solar rebate victoria eligibility", "solar vic rebate eligibility" (position 10)
- "free solar panels victoria" (6)
- "solar panel and battery rebate victoria"

The page's description also mentions an "interest-free loan" (Solar Victoria says battery loans have stopped; the PV loan status must be checked) and the "1 July 2027 shift into VEU" (election-exposed).

The 2027 rule pages will get a traffic spike as people ask what the election changed. `/victoria/gas-to-electric-hot-water-2027/` already ranks 21. This prompt refreshes those pages **from the verified outcome**, so they rank for the moment without saying anything unverified.

See `docs/seo/seo-audit-2026-11-27.md` §3, §4 and §5.

## Standing rules (apply to every part)
- **Branch:** create `feat/p54-post-election-seo` from the current `main`. Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** if `prompts/54-post-election-seo-refresh.md` on `main` already matches this prompt (committed by the preflight branch), skip saving it; otherwise save it (exact text).
- **Source of truth:** prompt 23's re-check report and the official pages it cites (Solar Victoria, Energy Victoria, legislation.vic.gov.au, the Premier's media releases). Re-open each page you rely on and set `checkedOn` to that day. **Never** cite news or party material as the source for what the rules are; you may cite official media releases for announcements, worded as announcements.
- **SEO guard:** only the URL/field pairs named in Parts A and B may change. Update `docs/design/p42/seo-before.json` for those only, and paste before/after into the report. Titles 60 characters or fewer (no brand), descriptions 70–155, **no `$` and no figures** in either.
- **Figures, claims, FAQs, overlap, security, banners, flags, tests, privacy, docs:** as in prompt 50 (`npm run build`, `npm run check`, `npm test`, `npm --workspace=site run test:e2e`; `CHANGELOG.md` entry referencing `(prompt 54)`). "Announced", "legislated" and "under review" are used exactly as the official sources support. The election banner logic follows prompt 47's switch (`site/src/data/rule-status.json` `electionWatch.outcome`: `"pending"` | `"kept"` | `"under-review"`; note that if Guri names `"changed"`, 47's pre-built kit only has `"kept"` and `"under-review"`, so Part B copy will need custom verified wording rather than reusing a 47 variant).

---

## Part A – `/victoria/solar-panel-rebate/`
1. **Re-verify** on Solar Victoria: eligibility (owner-occupier or rental provider, household income cap, property value cap if any, the 10-year rule, approved products), how to apply (eligibility check and application through an authorised retailer or the portal, as Solar Victoria describes it), rebate amount and interest-free loan status for PV, and the status of the move into VEU. Log each fact with its URL and date in `docs/expansion-log.md`.
2. **Body**: an answer-first eligibility summary, then sections that answer:
   - "Who is eligible for the solar panel rebate?"
   - "How do I apply? Is there an application form?" (explain the real process; link only official pages)
   - "Is there a $7,000 solar rebate?": find out what searchers mean from official pages (for example a combined amount, an older program or a loan). Answer **only** with verified facts: if no single official program of that amount exists, say so plainly and point to what does exist (amounts via figures). If you can't establish it, leave the section out and report it.
   - "Are free solar panels real?": a short answer, linking to the "free offers" section on `/victoria/veu-scams-cold-calls/` (prompt 53).
   - "Can I get a battery rebate as well?": link `/victoria/battery-rebate/` (federal program; figures via the collection).
   - The VEU move, worded exactly as the verified outcome supports.
3. **SEO fields** (this URL — `site/src/content/guides/vic/solar-panel-rebate.mdx`, currently 4 FAQs, explicit `h1: "Solar Panel Rebate in Victoria: Solar Homes Rules and 2027 VEU Shift"`):
   - title: `Solar Panel Rebate Victoria: Eligibility & How to Apply` (55)
   - description: `Who can get Solar Victoria's solar panel rebate, income and property caps, how to apply through an authorised retailer, and how to spot free-panel offers.` (154 characters). Drop "and property" if there's no property cap, and "authorised retailer" if Solar Victoria no longer applies through retailers; keep it 70–155.
   - h1: replace "…and 2027 VEU Shift" so the H1 matches the verified outcome, for example `Solar Panel Rebate in Victoria: Eligibility, Applying and What's Changing`. If nothing is changing, use `Solar Panel Rebate in Victoria: Who's Eligible and How to Apply`.
   - If the solar rebate itself has closed or changed: STOP after step 1 and report, because the page needs a rewrite plan, not a refresh.

## Part B – The 2027 rule pages
Pages (all 5 under `site/src/content/guides/vic/`, each currently 3 FAQs): `/victoria/gas-to-electric-hot-water-2027/` *(no `h1:`)*, `/victoria/gas-hot-water-ban-exemptions/` *(no `h1:`)*, `/victoria/gas-hot-water-broken-before-or-after-march-2027/` *(has `h1:`)*, `/victoria/new-homes-all-electric-2027/` *(no `h1:`)*, `/victoria/landlords-rental-standards-2027/` *(has `h1:`)*.
1. **Body:** on each page, add near the top a short "What the 28 November 2026 election changed" section (or "…means for this rule"), dated, matching the verified outcome and prompt 47's switched copy (reuse it; don't write a second version). Update the page's `updatedOn`.
2. **SEO fields:** title and description of each page, **only if** the current wording is no longer accurate or a clearer outcome-led title is now true. *(Note: the three pages marked "no `h1:`" above fall back to `title` for their H1, so add an explicit `h1:` if you want to keep their H1 unchanged when changing `title`, and update `seo-before.json` accordingly.)* Proposed title for the main page by outcome:
   - rules kept: `Victoria 2027 Gas Hot Water Rule: What You Need to Know` (55)
   - under review: `Victoria's 2027 Gas Hot Water Rule After the Election` (53)
   - changed: `Victoria Gas Hot Water Rule: What Changed After the Election` (60)

   For the other four pages, draft new values in the same spirit, list them in the report for Guri, and apply them only where the old wording is now inaccurate (for example the `new-homes-all-electric-2027` description "Under currently legislated rules…"). Every changed field is reported before/after.
3. **FAQs:** update existing FAQ answers that the outcome changes (no `$`). Don't exceed 5 per page.
4. Remove `reviewBy: 2026-12-05` on `site/src/content/pages/home.mdx` (and check `site/src/content/pages/victoria.mdx`, which also has `reviewBy: 2026-12-05`) only if prompt 47's instructions (`docs/election/README.md`) say to, and report it.

## Part C – Battery page (date-triggered)
Only if today is **1 January 2027 or later**: refresh the `/victoria/battery-rebate/` description so it no longer anticipates the "1 January 2027 factor drop", from the federal source (DCCEEW / Clean Energy Regulator), re-verified. Otherwise skip Part C and say so.

## Part D – After deploy (list only; Guri runs these)
In the report, list:
- the deploy command with `INDEXNOW=1`;
- the URLs for Guri to "Request indexing" in Search Console (the Part A and B URLs, most important first, up to 10);
- the queries to watch in the next export ("gas hot water ban victoria", "solar rebate victoria eligibility", and similar).

---

## Acceptance
- The three preconditions were confirmed and are quoted in the report.
- Every new or changed statement matches an official source opened on the run date and the prompt 23 report.
- Only the named URL/field pairs changed in `seo-before.json`; titles ≤ 60, descriptions 70–155, no `$` or figures in SEO fields.
- All standing-rule tests pass.

## Report
Branch and commits (one per part). The outcome used and its sources. The verification log for solar. Before/after for every changed SEO field. Proposed (not applied) values for Guri. The Part D list. Anything skipped and why.

**STOP.** Guri reviews before anything is merged or deployed.
