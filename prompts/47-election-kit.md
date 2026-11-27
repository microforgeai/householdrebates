# Prompt 47 – Election-day kit: "rules kept" and "under review" copy, ready behind a switch (16 Nov 2026)

## Goal
The Victorian state election is on **Saturday 28 November 2026**. The result could keep, delay or repeal the 2027 gas hot water rule, the new-homes rule, the rental standards and the announced solar → VEU move. It's also the best traffic moment of the year. We can't know the result, so we prepare two copy sets now, store them behind a single switch, and publish nothing until the official pages are re-checked between **30 November and 5 December 2026**.

Also: the build blocks figures older than 45 days. Figures checked on 13 Nov 2026 hit that limit around **28 December 2026**, so the re-check has to happen before then anyway.

This prompt builds the kit only. The live site must look **exactly** the same after it as before.

## Standing rules (apply to every part)
- **Branch:** create `feat/p47-election-kit` from the current `main` (expected at `6ae81ce` or later; if an earlier prompt from 45–49 has been merged since, start from that newer `main`). Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** save this prompt as `prompts/47-election-kit.md` (exact text).
- **SEO guard:** `check-seo-unchanged` must pass. No title, meta description, canonical, robots, H1, `og:title` or JSON-LD type may change on any existing URL unless a part below names that URL and field. Where a part does allow a change, update `docs/design/p42/seo-before.json` **only for the named URL and fields**, and paste the before and after values into your report.
- **Figures:** every dollar figure, percentage or date-bound rule goes through the existing figures collection (`site/src/content/figures/vic-veu.yaml`) and `<Money>` / `<MoneyPair>` / `HeroBlock`, with its label, scenario, source and check date. Never type a number into copy. No `$` in titles, schema or FAQ answers. Nothing UNVERIFIED. Any new source goes in `site/src/content/sources/` with `checkedOn` set to the day you actually opened the page.
- **Shepparton:** the local program (Goulburn Murray Solar Savers) cites GMCA only (`gmca-solar-savers`). Never cite or link the council's own Solar Savers page.
- **Security and size:** the CSP stays exactly as it is (`default-src 'self'` …, no inline styles or scripts). No new runtime dependencies (dev-only use of existing tools is fine). The island JS budgets in `check-bundles.mjs` stay; don't raise a cap.
- **Banners:** the `RuleStatusNotice` election banner stays on every page and section that shows a VEU, gas-rule or Solar Homes figure. `check-copy.mjs` banned phrases still apply.
- **Flags:** `PUBLIC_LEADS_ENABLED`, `PUBLIC_ALERTS_ENABLED`, `legalReviewed` and `alertsLegalReviewed` stay false. Any new flag added by this prompt defaults to **off**.
- **Tests (all must pass with every flag off):** `npm run build`, `npm run check` (every guard, including `check-seo-unchanged`, `check-legal`, `check-figures`, `check-overlap`, `check-bundles`), Vitest, and Playwright including the axe checks.
- **Docs:** add a dated entry (16 Nov 2026 or the day you run it) to `CHANGELOG.md` using its Added / Changed / Fixed / Ops / Docs format, and update `docs/CHECKLIST.md` (tick what this prompt finishes, add any new go-live steps it creates).
- **No secrets** in commits, reports or chat. Placeholders like `<<NAME>>` only.

### Rules just for this prompt
- **No predictions.** Neither copy set may say who won, guess what a government will do, or state a date, amount or rule that isn't already on an official page today. Where a variant needs a fact we can only know after the election (a date, a minister's announcement, a new source), write a `<<PLACEHOLDER>>` and list it. The build must fail if the **selected** variant contains any `<<…>>`.
- The pending (current) copy is exactly today's live text. With the switch on `pending`, the built HTML for every affected page must be **byte-identical** to `main` apart from build hashes.
- No SEO field changes. If a variant would need a title or description change (for example `/victoria/new-homes-all-electric-2027/`, whose description says "Under currently legislated rules"), don't build it into the switch; list it in `docs/election/README.md` as "needs a separate SEO-baseline change at switch time".

---

## Part A – The switch
1. Extend `site/src/data/rule-status.json` `electionWatch` with:
   - `outcome`: `"pending"` (default) | `"kept"` | `"under-review"`
   - `verifiedOn`: `null`, `verifiedBy`: `null` (filled at switch time)
2. Put the copy in one data file, `site/src/data/election-copy.json`, keyed by surface ID, each with `pending`, `kept` and `under-review` text (Markdown allowed only where the surface already renders Markdown) and the `sourceIds` each variant relies on.
3. Add a small component (for example `ElectionCopy.astro`, `<ElectionCopy id="…" />`) that renders the text for the current `outcome`. Use it in place of the affected paragraphs. Checker messages read the same data at build time (the checker bootstrap JSON), so no checker JS change should be needed; if it is, stay within the bundle budget.
4. New guard `site/scripts/check-election.mjs`, added to `npm run check`:
   - When `outcome` isn't `pending`: `verifiedOn` must be a date on or after `2026-11-30`, `verifiedBy` must be set, the selected variant must contain no `<<…>>`, and every `sourceId` it uses must have `checkedOn` on or after `2026-11-29`.
   - Every surface must have all three variants (no missing keys).
   - `pending` text must equal the current live text (store a hash of today's text in the data file and compare).

## Part B – Surfaces to cover
Write both variants for each of these (find the current text in the files; `grep -rn` for the rule IDs):
| Surface | Where |
|---|---|
| Home election notice | `electionWatch.text` / `RuleStatusNotice` |
| 2027 gas hot water rule | `site/src/content/guides/vic/gas-to-electric-hot-water-2027.mdx` (intro + rule summary) |
| Broken before or after March 2027 | `gas-hot-water-broken-before-or-after-march-2027.mdx` |
| Exemptions | `gas-hot-water-ban-exemptions.mdx` |
| New homes all-electric 2027 | `new-homes-all-electric-2027.mdx` (body only) |
| Landlords and rental standards 2027 | `landlords-rental-standards-2027.mdx` |
| Checker messages | rules **RW-8**, **RH-9** and **RI-5** (`site/src/data/eligibility/vic-rules.ts` / `site/src/lib/checker/*`) |
| Solar → VEU move | the sentences changed by prompt 46 Part B (if 46 has merged; otherwise skip and note it) |

Copy guidance:
- **"kept":** "Since the election, the Victorian Government has confirmed <<WHAT>> (<<DATE>>, source: <<SOURCE>>). The rules on this page still apply." Then today's guidance, unchanged.
- **"under-review":** "After the 28 November 2026 election, the Victorian Government has said it will <<repeal / review / delay>> <<WHAT>> (source: <<SOURCE>>, <<DATE>>). Until the change is made law, the current rules below still apply. We'll update this page when there's a final decision." Then today's guidance, unchanged. Don't add new advice that isn't on an official page today.
- Plain Australian English, no hype, no party names, no "you qualify". The VEU discounts themselves aren't changed by either variant; only the 2027-rule framing is.

## Part C – Re-check runbook
Write `docs/election/README.md`:
1. What to open between 30 Nov and 5 Dec (every source the surfaces use, plus Energy Victoria's caretaker banner source `energyvic-caretaker-banner`, Solar Victoria's solar → VEU page `solarvic-pv-into-veu`, and every figure checked on 13 Nov).
2. How to fill placeholders and switch: a single commit that sets `outcome`, `verifiedOn`, `verifiedBy`, fills placeholders and updates `checkedOn` for re-checked sources and figures.
3. The 45-day staleness date for the oldest figures (around 28 Dec 2026), so the re-check must also refresh `checkedOn` dates.
4. Items that need a separate decision at switch time: SEO title/description changes (list them), the Macedon bulk-buy note (remove after 30 Nov), and the `reviewBy: 2026-12-05` field on the homepage.

## Part D – Tests
- Vitest: for each `outcome`, render every surface and assert the right variant shows; assert `check-election` fails on a placeholder, a missing `verifiedOn`, or a stale source.
- Build with `outcome: pending`: diff `site/dist` against a build of `main` for the affected pages; it must be byte-identical apart from asset hashes. Paste the diff summary.
- Build once locally with `outcome: kept` and once with `under-review` **using dummy placeholder values in a throwaway working copy** (don't commit those) and capture screenshots of `/` and `/victoria/gas-to-electric-hot-water-2027/` at 375×812 into `docs/design/p47/` so Guri can see both looks.

---

## Acceptance
- Switch on `pending` (committed state): live output unchanged, `check-seo-unchanged` passes, every guard passes.
- Switching `outcome` swaps the copy with no code change, and the guard blocks a switch without verification.
- All standing-rule tests pass.

## Report
Branch and commits. The surface table with both variants' text (full text, so Guri and Venture Architect can read it without opening files). The placeholder list. The pending-mode diff. Screenshots. Items needing a separate decision.

**STOP.** Nothing switches until Venture Architect has re-verified the official pages (30 Nov–5 Dec 2026) and Guri says yes.
