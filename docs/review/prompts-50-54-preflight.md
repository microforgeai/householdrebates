# Preflight Audit Report: Prompts 50–54 (27 Nov 2026)

**Branch:** `docs/p50-54-preflight` (branched from `main` at `3b4bfe2`)
**Scope:** Documentation-only preflight audit of `prompts/50-…` through `prompts/54-…`, `prompts/INDEX-50-54.md`, `.gitignore`, and `docs/seo/seo-audit-2026-11-27.md`. No site code, content, data, or tests were modified.

---

## 1. Repo state (Part A)

- **`main` HEAD:** `3b4bfe2` (`docs(checklist): mark completed Nov 15 legal and VPS deploy milestones`), up to date with `origin/main`.
- **Branches:** Only `main` existed before creating `docs/p50-54-preflight`.
- **Prompts 45–49 status:** **None have been run or merged yet.** `prompts/45-…` through `prompts/49-…` and `prompts/INDEX-45-49.md` are all untracked; the latest `CHANGELOG.md` entry is `15 Nov 2026` (prompt 44).
- **Privacy / hygiene check on `docs/seo/seo-audit-2026-11-27.md`:** Confirmed clean—contains summaries only (no raw Search Console export rows pasted in bulk) and no server login username.
- **Search Console export ignored:** Added `householdrebates.com.au-Performance-on-Search-*/` to `.gitignore`; `git status` confirms the export folder is ignored and untracked.

### Dependencies prompts 50–54 assume prompts 45–49 will create or change

| Upstream prompt | Expected change / artifact | Dependent prompt(s) | Guard added in prompt |
|---|---|---|---|
| **46** | Homepage (`/`) title & H1 updated; solar "legislated" → "announced" on `solar-panel-rebate.mdx` & `veu-vs-solar-homes.mdx`; checker C1–C4 fixes; single check date per page; 0 inline `style=""` | 50, 51, 53, 54 | Pre-run check in 50/51/53 to confirm 45–49 merged and `/` untouched by 50 |
| **47** | Election kit: `site/src/data/rule-status.json` (`electionWatch.outcome`: `"pending"` \| `"kept"` \| `"under-review"`, `verifiedOn`, `verifiedBy`), `site/src/data/election-copy.json`, `<ElectionCopy>`, `site/scripts/check-election.mjs`, `docs/election/README.md` | 54 (HOLD) | Confirmed 47 defines 2 post-election variants (`"kept"`, `"under-review"`); noted custom copy needed if Guri names `"changed"` |
| **49** | Releases `/victoria/shepparton/` (row 48 in `rollout.json`, sitemap 72 → 73); adds crawlable A–Z of towns on `/victoria/postcode/` (or `/victoria/towns/` if >45 KB gz); creates `docs/wave5-regional-plan.md` (does not exist yet); adds inbound links to 13 under-linked guides | 50, 52 | Explicit STOP in 52 if `docs/wave5-regional-plan.md` is missing; fallback link sources if Guri kept Shepparton gated; check last row of `docs/url-map.csv` in case 49 added `/victoria/towns/` |

---

## 2. Prompt-by-prompt verification tables (Part B)

### Prompt 50 (`prompts/50-seo-titles-descriptions-intent.md`)

| Reference | What the prompt said | What the code shows | Change made |
|---|---|---|---|
| Part A current values | Only proposed values listed | Current frontmatter & served values extracted from MDX files and `docs/design/p42/seo-before.json` | Added **Current value (frontmatter / served)** and source file path to Part A table |
| Brand suffix rule | "layout adds `' | Household Rebates'` when it fits" | `site/src/lib/seo.ts` (`formatRenderedTitle`) appends ` | Household Rebates` (+20 chars) only when `title.length + 20 <= 60` (≤ 40 chars). All 9 new titles are 51–55 chars, so **none** get the brand suffix (dropping it from `eligibility-checker` and `melbourne-south-east`, currently 35 chars) | Documented exact rule (`≤ 40` chars) and noted all 9 new titles render verbatim without brand |
| `/victoria/` hub file | Referred to `/victoria/` (hub) without path | Routed by `site/src/pages/victoria/index.astro`, which loads `site/src/content/pages/victoria.mdx` via `getEntry('pages', 'victoria')` and renders `GuideLayout.astro`; `h1:` is omitted | Named both files and added `site/src/content/pages/victoria.mdx` to the `h1:` preservation list |
| H1 fallback on Part A pages | Generic note to add `h1:` where H1 equals old title | All layouts render `d.h1 ?? d.title`. **6** Part A pages lack `h1:`: `find-an-accredited-provider`, `air-conditioner-rebate`, `/victoria/`, `heat-pump-hot-water-size-guide`, `heat-pump-rebate`, `ducted-gas-to-ducted-reverse-cycle` (4 others already have `h1:`) | Listed all 6 exact files and exact `h1:` strings to add |
| Checker step count | Description said `"Answer 6 quick questions..."` | `CheckerApp.tsx` lines 269–271 start at `Step 1 of 6` before `S1` is chosen, then dynamically expand `visibleFields.length` (typically 7–12+ steps depending on upgrades chosen) | Updated proposed description to `"Answer a few quick questions..."` (152 chars) and documented dynamic step count |
| `snapshot-seo.mjs` apostrophe quirk | Not mentioned | `extractMeta()` in `site/scripts/snapshot-seo.mjs` uses `content=["']([^"']*)["']`, truncating descriptions with `'` in `seo-before.json` (affects `/victoria/`, `heat-pump-hot-water-size-guide`, `melbourne-north`, and the proposed `Energy Victoria's` description) | Added warning in Standing Rules to copy exact `extractSeoSnapshotFromDist` output for Part A fields in `seo-before.json` |
| FAQ counts on Part A/B pages | General 3–5 rule | `business-energy-upgrades` has **4** FAQs (room for 1); all other Part A/B pages have **3** (room for 2) | Recorded exact counts in Standing Rules |
| Money-page inbound links (fresh `site/dist`) | Assumed both needed boosts to reach ≥ 9 | Fresh build: `/victoria/gas-hot-water-to-heat-pump/` already has **18** in `[data-body]` (**21** in `<main>`); `/victoria/ducted-gas-to-ducted-reverse-cycle/` has **7** in `[data-body]` (**11** in `<main>`). Both already exist in `links-data.json` | Recorded preflight baseline, clarified `[data-body]` count, and listed 11 candidate source pages for `ducted-gas-to-ducted-reverse-cycle` |
| Overlap with prompt 46 | Asked to check if 46 touched business hub | Prompt 46 only changes SEO fields on `/` (not business hub or checker); no SEO conflict | Clarified in Part A rules and added pre-run check |
| First commit & script names | Instructed to commit prompts, audit, and `.gitignore`; named `check-seo-unchanged` | Preflight branch commits those files; npm scripts are `npm run build`, `npm run check`, `npm test`, `npm --workspace=site run test:e2e`, `npm --workspace=site run check:seo-unchanged`, `npm run check:sources` | Updated First Commit rule and exact script commands |

### Prompt 51 (`prompts/51-energy-concessions-guide.md`)

| Reference | What the prompt said | What the code shows | Change made |
|---|---|---|---|
| Current page structure & H1 | Said to restructure `concession-card-holders.mdx` | Current `title` is 54 chars (`Energy Rebates for Concession Card Holders in Victoria`), `h1:` is omitted (equals title), `description` is 142 chars, 3 H2 sections, 3 FAQs | Added current title/description/H1 values in Part C and exact FAQ IDs in Standing Rules |
| Existing DFFH sources & figures | Said to use official DFFH sources & figures collection | Existing sources: `dffh-electricity-concession.yaml`, `dffh-winter-gas-concession.yaml`, `energyvic-energy-assistance.yaml`. Existing figures: `vic-concession-electricity-rate`, `vic-concession-electricity-excluded`, `vic-concession-gas-rate`, `vic-concession-gas-excluded` (plus `vic-solar-homes-income-cap`; excess-bill thresholds in `expansion-log.md` UNVERIFIED) | Named all existing source files and figure keys to reuse/update |
| SEO conflict check | Proposed title (55), desc (152), H1 | Unique across all 72 pages, within 60 / 70–155 limits, no `$`, renders without brand suffix | Confirmed; noted rendered title drops no brand (54 → 55 chars) |
| Checker link catalog | Link from `links-data.json` | No `concession-card-holders` entry exists in `site/src/lib/checker/links-data.json` yet | Noted in Part D to add a new `linkCatalog` entry |
| First commit & scripts | Save prompt file; generic test names | Preflight commits prompt file | Updated First Commit rule, pre-run check, and exact npm commands |

### Prompt 52 (`prompts/52-regional-town-pages.md`)

| Reference | What the prompt said | What the code shows | Change made |
|---|---|---|---|
| Council table (`postcodes.csv`) | Benalla 6 pcs / 7,066 / 5 no-gas; Moira 13 pcs / 14,720 / 7 no-gas; Surf Coast 8 pcs / 20,302 / 4 no-gas | **All numbers confirmed exact.** Also found two PO-box / 0-dwelling postcodes: `3671` (Benalla, no gas) and `3643` (Moira, gas) | Confirmed table and annotated `3671` and `3643` as PO-box / 0-dwelling rows |
| Shared postcode `3221` | Check `primary_lga` and `check-postcodes` rules | `postcodes.csv` assigns `3221` (291 dwellings) `primary_lga: "Surf Coast"` (68% Surf Coast, 32% Greater Geelong); `check-postcodes.mjs` line 173 explicitly asserts `3221 primary_lga === 'Surf Coast'` and excludes it from Geelong | Documented that `3221` belongs on `/victoria/surf-coast/` |
| File paths & automatic lists | Mentioned `AreaLayout`, footer, homepage chips, `council-programs.json`, `links-data.json`, `rollout.json` | `site/src/layouts/AreaLayout.astro`; `Footer.astro` and `HomeLayout.astro` both dynamically query `getCollection('areas')` filtered by `isUrlEnabled` and `areaGroup === 'regional'` (`metro-regions.json` is for Melbourne hubs only); `specificLgaAreaUrls` keys match `primary_lga` (`"Benalla"`, `"Moira"`, `"Surf Coast"`); `site/src/content.config.ts` already enforces `localFacts.length >= 5` | Added exact paths and clarified footer/homepage chips are automatic |
| Next free URL-map rows | Expected 75–77 | `docs/url-map.csv` currently has 74 data rows (next free: 75–77; could shift to 76–78 if 49 adds `/victoria/towns/`) | Added pre-run check to verify last row of `docs/url-map.csv` |
| Part D overlap risk | Warned shared postcodes might push pairs over 0.25 | Full `check-overlap.mjs` simulation across all 72 pages: `/victoria/melbourne-east/` ↔ `/victoria/yarra-ranges/` rises from `0.2299` to `~0.2409` containment (only `0.0091` under the 0.25 cap); all other pairs ≤ `0.2315` | Documented simulation result, required terse item format, and wrote explicit metro-hub exclusion fallback into Part D |
| Prompt 49 dependencies | Referenced `docs/wave5-regional-plan.md`, Shepparton, A–Z | None exist yet (49 not merged) | Added Pre-run checks section with STOP if `wave5-regional-plan.md` missing and fallback if Shepparton stays gated |

### Prompt 53 (`prompts/53-is-it-free-myth-busters.md`)

| Reference | What the prompt said | What the code shows | Change made |
|---|---|---|---|
| FAQ counts on target pages | 3, 3, 4, 3, 4, 4 | **All 6 confirmed exact** (`veu-scams-cold-calls` 3, `draught-proofing-rebate` 3, `business-led-lighting` 4, `heat-pump-rebate` 3, `what-is-a-veec` 4, `other-veu-discounts` 4; also `gas-hot-water-to-heat-pump` 3, `air-conditioner-rebate` 3) | Recorded verified counts in Standing Rules |
| Scams page existing "free offers" section | Add H2 "'Free' upgrade offers: what's real?" | Confirmed no dedicated section exists (only one bullet inside "Red flags") | Noted in Part A |
| Co-payment figures in `vic-veu.yaml` | Use figures collection | 11 current co-payment keys exist (`vic-veu-hw-min-contribution`, 5 RCAC `copay` keys, `insulation`, `induction`, `business-large`, `biz-coldroom-copay`, `biz-motor-copay`); **no** weather-sealing or business LED co-payment key exists | Listed all existing keys to reuse and flagged the two missing ones to verify |
| `other-veu-discounts` glazing intro | Ensure "double glazing" in first 100 words | `answer:` already mentions `"double glazing"` and `"secondary glazing"`, but the first body paragraph under the first H2 says only `"smaller thermal-shell and appliance activities"` | Clarified Part C.2 to add `"double glazing"` naturally in the first body paragraph without repeating `answer:` verbatim |
| First commit & scripts | Save prompt file; generic test names | Preflight commits prompt file | Updated First Commit rule, pre-run check, and exact npm commands |

### Prompt 54 (`prompts/54-post-election-seo-refresh.md`) — **STAYS HOLD**

| Reference | What the prompt said | What the code shows | Change made |
|---|---|---|---|
| Solar page `h1:` | Replace `"…and 2027 VEU Shift"` | `site/src/content/guides/vic/solar-panel-rebate.mdx` has explicit `h1: "Solar Panel Rebate in Victoria: Solar Homes Rules and 2027 VEU Shift"` and 4 FAQs | Added exact file path, FAQ count, and current `h1:` (no change to proposed values or preconditions) |
| Five 2027 page paths | Listed 5 URLs | All 5 exist under `site/src/content/guides/vic/` with 3 FAQs each; **3 lack `h1:`** (`gas-to-electric-hot-water-2027`, `gas-hot-water-ban-exemptions`, `new-homes-all-electric-2027`), so changing `title` changes H1 unless `h1:` is added | Noted exact directory, FAQ counts, and which 3 pages lack `h1:` |
| Homepage `reviewBy` | Remove homepage `reviewBy: 2026-12-05` if 47 says to | Confirmed `reviewBy: 2026-12-05` in `site/src/content/pages/home.mdx` (and also in `site/src/content/pages/victoria.mdx`) | Added exact file paths and noted `victoria.mdx` also carries `reviewBy: 2026-12-05` |
| Prompt 47 switch variants | Follow 47's switch; Guri names `kept`, `under-review`, or `changed` | Prompt 47 defines `electionWatch.outcome`: `"pending" \| "kept" \| "under-review"` in `site/src/data/rule-status.json` (no `"changed"` variant pre-built) | Added structural note that `"changed"` requires custom verified copy beyond 47's two switch variants |
| First commit & scripts | Save prompt file | Preflight commits prompt file | Updated First Commit rule and exact npm commands; **HOLD, outcome wording, proposed titles, and preconditions untouched** |

---

## 3. Changed SEO values (character count check)

Only **one** proposed SEO value was changed across prompts 50–54:

| Prompt & URL | Field | Old proposed value (chars) | New proposed value (chars) | Checks |
|---|---|---|---|---|
| Prompt 50 — `/victoria/eligibility-checker/` | `description` | `Answer 6 quick questions to see which VEU discounts, Solar Homes rebates and federal battery discounts may apply to your Victorian home or business.` (148) | `Answer a few quick questions to see which VEU discounts, Solar Homes rebates and federal battery discounts may apply to your Victorian home or business.` (152) | 70–155 ✓, no `$` ✓, no figures ✓ |

All other proposed titles (46–60 chars) and descriptions (140–154 chars) across prompts 50–54 were verified within limits (`title ≤ 60`, `description 70–155`) with no `$` and no figures.

---

## 4. Open questions for Guri

1. **`snapshot-seo.mjs` apostrophe truncation:** `site/scripts/snapshot-seo.mjs` truncates meta descriptions containing `'` when writing `docs/design/p42/seo-before.json`. Prompt 50 currently tells the runner to copy `extractSeoSnapshotFromDist` output so `check-seo-unchanged` passes without touching scripts. Would you rather keep that workaround, or fix the regex in `snapshot-seo.mjs` (separate tiny PR) so `seo-before.json` stores full descriptions?
2. **Prompt 52 Part D overlap margin:** Adding `TownsCovered` to all existing area pages puts `/victoria/melbourne-east/` ↔ `/victoria/yarra-ranges/` at `~0.2409` containment (just under `0.25`). The prompt now includes an automatic fallback (exclude council-covered postcodes from metro hubs if any pair hits `≥ 0.25`). Confirm you're happy with that fallback rather than stopping.
3. **Prompt 54 `"changed"` outcome vs Prompt 47's two variants:** Prompt 47 builds `"kept"` and `"under-review"` variants only. If the 28 Nov 2026 election results in `"changed"` rules, Prompt 54 will need custom verified copy (or an extended 47 switch) rather than reusing a 47 variant—no action needed now while 54 is on HOLD, just flagging for 30 Nov–5 Dec.

---

## Decisions (27 Nov 2026)

1. **`snapshot-seo.mjs` apostrophe bug — YES, fix it:** Added **Part 0** to `prompts/50-seo-titles-descriptions-intent.md` as its first commit: fix the `content` regex in `site/scripts/snapshot-seo.mjs` so descriptions containing `'` or `"` are captured in full, regenerate `docs/design/p42/seo-before.json`, confirm the only baseline diffs are the previously truncated descriptions (matching served HTML), report each before/after, and pass `check-seo-unchanged`.
2. **Prompt 52 Part D overlap fallback — ACCEPTED as written:** Metro hubs list only localities not covered by a more specific enabled page if any pair hits `≥ 0.25` containment; STOP if any pair is still `≥ 0.25`.
3. **Prompt 54 `"changed"` outcome — no action now:** Prompt 54 stays on **HOLD**.

---

## 5. Re-check before running (after prompts 45–49 merge)

- **Before Prompt 50:** Confirm 45–49 are merged on `main`; confirm `/` has 46's title/H1 and is untouched; re-run `[data-body]` inbound link count on fresh `site/dist` (after 49's link additions).
- **Before Prompt 51:** Confirm 50 is merged; re-verify all DFFH concession pages and EWOV on the run date (2026–27 year figures only).
- **Before Prompt 52:** Confirm 49 is merged (`docs/wave5-regional-plan.md` exists, A–Z towns live on `/victoria/postcode/` or `/victoria/towns/`); check whether Shepparton (row 48) is enabled in `rollout.json`; check last row number of `docs/url-map.csv` (75–77 vs 76–78).
- **Before Prompt 53:** Confirm 50 is merged; verify weather-sealing and business LED co-payment rules and "VESI" on official Energy Victoria / ESC pages.
- **Before Prompt 54 (HOLD):** Confirm all three preconditions (Prompt 23 re-check report done, Prompt 47 switch merged or waived, Guri explicitly says `"run 54"` and names the outcome).
