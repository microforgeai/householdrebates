# Goal prompt – Check prompts 50–54 against the codebase and update them (27 Nov 2026)

## Goal
Prompts 50–54 (`prompts/50-…` to `prompts/54-…`, plus `prompts/INDEX-50-54.md`) were written by Claude from a **read-only** view of the repo and the Search Console export, using the audit in `docs/seo/seo-audit-2026-11-27.md`. Before any of them runs, check every concrete reference in them (file paths, field names, script names, current values, counts, assumptions about prompts 45–49) against the actual codebase, and **update the prompt files** so each one can run without surprises.

This is a **documentation-only** job. You edit the five prompt files, the index, and `.gitignore`. You don't change the site, its content, data, scripts or tests.

**Done means:** every fact a prompt relies on is either confirmed, corrected in the prompt, or turned into an explicit check that the prompt's runner must do, because it depends on 45–49 having merged first. A findings report explains each change.

## Standing rules
- **Branch:** create `docs/p50-54-preflight` from the current `main`. Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **Scope of edits:** only `prompts/50-…md` to `prompts/54-…md`, `prompts/INDEX-50-54.md`, `.gitignore`, and the new report `docs/review/prompts-50-54-preflight.md`. **Don't edit or commit prompts 45–49 or `INDEX-45-49.md`**; their own first commits handle that.
- **Keep Guri's decisions** (27 Nov 2026), and don't weaken them:
  1. Run after 45–49.
  2. Titles and descriptions change for named pages only.
  3. Town pages may be built, with at least 5 verified facts or not at all.
  4. Election-neutral work now; prompt 54 stays on **HOLD**.
- **Keep every safety rule** in the prompts: figures only via the collection, banned phrases, FAQ caps, overlap cap, CSP, JS budgets, flags off, the election banner, STOP at the end, and never writing the server login username. You may make a rule more precise; you may not remove or loosen it.
- **SEO values:** if you change a proposed title or description, it must stay a title of 60 characters or fewer (no brand; note whether the layout will append " | Household Rebates") and a description of 70–155 characters, with no `$` and no figures. Recount every changed value and update the "Chars" column.
- **No new facts about rebates.** Don't add rebate amounts, eligibility rules or program statuses to the prompts. The prompts tell the runner to verify those on official pages at run time; keep it that way.
- **Privacy:** the repo is public. Never commit the Search Console export folder, and never write the server login username anywhere.

---

## Part A – Repo state
1. Record `main`'s HEAD, and whether prompts 45–49 have been run or merged (branches, commits, CHANGELOG). Claude's read-only check on 27 Nov 2026 found **none of 45–49 run yet**: prompts 45–54 are untracked, and only `main` exists.
2. List everything prompts 50–54 assume 45–49 will create or change, for example:
   - 46: the homepage title and H1, the solar "legislated"→"announced" wording, business hub changes.
   - 47: the election kit and its switch variants.
   - 49: `docs/wave5-regional-plan.md` (doesn't exist yet), the A–Z towns list on `/victoria/postcode/`, Shepparton's release, links to 13 guides.

   For each one, make the dependent prompt say exactly what to check before starting, and what to do if it isn't there (STOP, or the fallback).

## Part B – Check each prompt against the code
For every concrete reference, confirm it or fix it. At minimum:

**Prompt 50**
- **Current values.** For each Part A URL, the current title, description and H1 as served and as stored in `docs/design/p42/seo-before.json`. Add a "current value" column to the Part A table so Guri can review old vs new.
- **Hub page.** `/victoria/` is `site/src/pages/victoria/index.astro`, not an MDX file. Say exactly where its title, description and H1 live, and how to keep the H1 unchanged.
- **H1 fallback.** Confirm how the H1 falls back when there's no `h1:` field (the schema has `h1: z.string().min(1).optional()` in `site/src/content.config.ts`). Claude found **no `h1:` field** on these Part A pages, so their H1 may follow the title:
  - `find-an-accredited-provider`
  - `air-conditioner-rebate`
  - `heat-pump-rebate`
  - `ducted-gas-to-ducted-reverse-cycle`
  - `heat-pump-hot-water-size-guide`

  Name in the prompt every page that needs an `h1:` field added, and the value to keep.
- **Brand suffix.** Confirm the brand-suffix rule in the layout and `check-seo` (`site/scripts/check-seo.mjs`), and show the rendered title each new value will produce.
- **Checker steps.** Confirm the checker's step count ("Step X of 6") in `site/src/components/CheckerApp.tsx` or `site/src/lib/tools.ts`, and fix the description if it differs.
- **FAQs.** FAQ counts per page, so the prompt knows where a FAQ fits and where only body sections fit.
- **Money-page links.** Today's in-body inbound link counts for the two money pages, from a fresh `site/dist` build. Is 9 realistic? List the candidate source pages in the prompt.
- **Overlap with 46.** Whether 46 touches any Part A URL or field (business hub, checker). Resolve it in the prompt.

**Prompt 51**
- The current structure, H1 and FAQ count of `site/src/content/guides/vic/concession-card-holders.mdx`.
- Any concession figures or DFFH sources already in the figures collection or `site/src/content/sources/`.
- Whether the new title, description and H1 conflict with any other page (`check-overlap`, `check-faqs`).

**Prompt 52**
- From `site/src/data/postcodes.csv`, re-derive the council table: postcodes, dwellings, gas, climate and `primary_lga`. Correct any numbers in the prompt's table that are wrong.
- The rule and current assignment for the shared postcode `3221` (Geelong vs Surf Coast).
- The real paths and names of the files the prompt touches:
  - the `AreaLayout` component;
  - the footer area groups and homepage "Find your area" chips (their data source, for example `metro-regions.json`);
  - the `specificLgaAreaUrls` key format in `site/src/lib/checker/links-data.json`;
  - `council-programs.json`;
  - `docs/expansion-log.md`;
  - `docs/url-map.csv` and `.md`;
  - `rollout.json` `enabledRows`.
- The next free URL-map row numbers (expected 75–77; they may shift if 49 adds rows).
- **Overlap risk for Part D** ("Towns and suburbs covered"): estimate whether shared postcodes push any area-page pair over 0.25. If likely, write the fallback into the prompt (for example, list only localities without a more specific page).

**Prompt 53**
- FAQ room on each target page. Claude's counts were:

  | Page | FAQs |
  |---|---|
  | scams | 3 |
  | draught-proofing | 3 |
  | business-led-lighting | 4 |
  | heat-pump-rebate | 3 |
  | what-is-a-veec | 4 |
  | other-veu-discounts | 4 |

- Whether the scams page already has a "free offers" section.
- Whether co-payment figures already exist in `site/src/content/figures/vic-veu.yaml`, and their keys.
- How `other-veu-discounts` describes glazing today.

**Prompt 54 (stays HOLD)**
- Check structural references only:
  - the solar page's `h1:` field and current H1;
  - the five 2027 page paths;
  - the homepage `reviewBy`;
  - prompt 47's switch variants.
- **Don't** change any outcome wording, proposed titles' meaning, or preconditions.

**All prompts**
- **Script names.** Check every script and command named, for example:
  - `npm --workspace=site run import:urlmap`
  - `npm run check`
  - `check-seo-unchanged`
  - `check-sources`
  - Vitest and Playwright commands
  - `serve-dist`
- **Sources.** How sources are registered (`site/src/content/sources/*.yaml`, field names such as `checkedOn`).
- **Changelog.** The `CHANGELOG.md` entry format.
- **"First commit" lines.** Update these so they still make sense once this branch has committed the prompt files, for example: "if the prompt file on `main` already matches, skip saving it".

## Part C – Repo hygiene in this branch
1. Add `householdrebates.com.au-Performance-on-Search-*/` to `.gitignore`, and confirm with `git status` that the export folder no longer appears.
2. Commit:
   - `docs/seo/seo-audit-2026-11-27.md`
   - prompts 50–54
   - `prompts/INDEX-50-54.md`
   - this goal prompt, as `prompts/GOAL-50-54-preflight.md`
3. Before committing, check that the audit doc contains only summaries (no raw export rows pasted in bulk) and no server username. Report anything you're unsure about rather than committing it.
4. Update prompt 50's "First commit" rule and the INDEX to say these were committed by the preflight.

## Part D – Report
Write `docs/review/prompts-50-54-preflight.md` with:
- the repo state from Part A;
- a table per prompt: *reference / what the prompt said / what the code shows / change made*;
- every changed SEO value with its old and new character counts;
- open questions for Guri: anything you couldn't settle without a decision;
- a short "re-check before running" list per prompt: the items that will only be true after 45–49 merge, which the runner of each prompt must confirm first.

## Acceptance
- Only the allowed files changed; no site code, content, data or tests touched.
- Every Part B item is confirmed or fixed in the prompt, or listed as an open question.
- All proposed titles are 60 characters or fewer and descriptions 70–155, with no `$` or figures. Prompt 54 is still marked HOLD.
- The Search Console export is ignored by git and not committed.
- `npm run check` still passes on the branch (it should, since only docs changed). Paste the summary line.

## Report back
Branch and commits, the path of the preflight report, the number of changes per prompt, and the open questions.

**STOP.** Guri asks Claude to review the updated prompts before this branch is merged. Then run the prompts in the order in `INDEX-50-54.md`, after 45–49.
