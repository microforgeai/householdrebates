# FIX – Prompt 56 leftovers (27 Dec 2026)

Venture Architect tested commit `a9a980b` on `release/p56-gas-rule-and-december`. Build, `npm run check` and all unit tests pass, all 76 live URLs are kept, and the four main gas pages are well written. **It isn't ready to ship:** the checker and nine or more pages still state the revoked rule, no figures dated 13–15 Nov were rechecked, and 11 of 45 Playwright tests fail.

Stay on the same branch. All of prompt 56's facts and standing rules still apply. **Don't merge, push or deploy.** Commit each part separately.

**Deadline:** 72 figures dated 13 Nov block every deploy from 29 Dec 2026. Do Parts 1–4 first, but Part 5 must be finished before shipping.

## Part 1 – The checker still gives the old advice (most important)
`rules-meta.json` has the right text, but the built checker page doesn't use it. `EligibilityChecker.astro` replaces RW-8, RH-9 and RI-5 with text from `election-copy.json` whenever the outcome isn't `pending`, and `getElectionCopyText()` returns the old `pending` text for `mixed`. The built page therefore still says a failed mains-gas water heater "must be replaced with an electric system".

1. For `mixed`, use the corrected `rules-meta.json` text for all three rules.
2. `getElectionCopyText()` must never return `pending` text for `mixed`. Make it throw, then fix each caller.
3. `<ElectionCopy>` has the same fault: for `mixed` it adds the old text above the page's own text. Wherever it's used, show the page's current wording once, with no election text.
4. Add a test that reads the **built** checker page, not the JSON, and checks that RW-8 says the rule was revoked. Add a browser test of an owner-occupier with failed mains-gas hot water (no compulsory-electric message) and of a rental (rental rule still shown).

## Part 2 – Pages that still state the old rule as current
Paths are under `site/src/`. Line numbers are from `a9a980b`.

| File | Problem |
|---|---|
| `content/pages/victoria.mdx` 50–53 | "Three major changes… currently legislated": all-electric new homes and compulsory electric hot water. Contradicts the same page's own answer. |
| `content/areas/vic/geelong.mdx` 113 | "must generally switch to an electric unit" |
| `content/faqs/frankston-coastal-warranty-and-gas.yaml` | "existing homes… fall under" the 1 March 2027 rule |
| `content/guides/vic/heat-pump-rebate.mdx` 116–120 | "cannot be replaced with another mains gas unit", and "before or after 1 March 2027" |
| `lib/tools.ts` 125 | Planner trigger note says it "cannot be replaced" with gas |
| `content/faqs/planner-which-appliance-first.yaml` | "The one currently legislated trigger… is 1 March 2027" |
| `content/areas/vic/north-west-corridor.mdx` 190 and `content/faqs/corridor-new-estate-home-veu.yaml` | "all new homes must be built all-electric" |
| `content/guides/vic/lpg-homes.mdx` 82–86 | Describes regulation 45E "as currently legislated" |
| `content/faqs/solar-hot-water-gas-vs-electric-boosted.yaml` | "new mains gas replacements are phased out from 1 March 2027" |
| `content/areas/vic/mornington-peninsula.mdx` 52, 111 and `content/faqs/mornington-peninsula-electric-and-lpg-pockets.yaml` | Treats the mandate as current |
| `content/pages/faq.mdx` 44 | "2027 gas hot water phase-out" |
| `content/areas/vic/ballarat.mdx` 93, `content/areas/vic/melbourne.mdx` 185, `content/guides/vic/renters.mdx` 65, `content/guides/vic/landlords-rental-standards-2027.mdx` | Send readers to 45E "exemptions" as if they were still needed. For rentals, link to Consumer Affairs Victoria's rental exemptions. |
| `content/guides/vic/gas-cooktop-to-induction.mdx` 9, `content/guides/vic/already-installed-retrospective-discount.mdx` 61, `content/guides/vic/solar-hot-water-rebate.mdx` 69, `content/guides/vic/apartments-and-units.mdx` 70 | Wording or headings that imply the rule is current |
| `content/sources/energyvic-electrification.yaml`, `lib/urls.ts` 54 | Old rule in notes and link label |
| `llms.txt` line 3 (find its generator) | "Victoria's 2027 electrification rules" |

- **Rentals:** keep the 1 March 2027 standards, but replace "currently legislated" with "Energy Victoria still lists" plus the check date, unless you verify the regulation itself.
- **Consent text:** don't edit `data/consent/alerts-v1.ts`. It's a legal record of what subscribers agreed to. If the sign-up form is live and shows it, report that to Guri.
- Recheck pages whose `reviewBy` was moved forward without being corrected: `victoria`, `lpg-homes`, `renters`, `landlords`, `get-off-gas-planner`, `north-west-corridor`.

## Part 3 – Make the guard catch this
The new check in `check-rule-status.mjs` passed while every page above was wrong. It only matches one phrase and ignores the checker's embedded data.

1. Scan the full built HTML, including embedded JSON and FAQ schema.
2. Fail on: "cannot be replaced with another mains gas", "must generally switch to an electric", "must be built all-electric", "fall under… gas hot water replacement rule", "phased out from 1 March 2027", "failed mains-gas water heater… must be replaced", and any "currently legislated" sentence about gas hot water or new homes.
3. Allow a match only when **that sentence** is about rentals or says the rule was revoked.
4. Prove it: run it against `a9a980b` output, show that it fails on the pages above, then show that it passes after the fixes.

## Part 4 – Fix the 11 failing Playwright tests
All 11 fail because they expect the retired election notice. Prompt 56 required the full Playwright run before reporting.

- `checker.spec.ts` (8 tests): expect **no** election notice in the result. Keep every other assertion.
- `p46-checker-cases.spec.ts` (1): add the removed notice as an expected difference, plus the battery and gas-rule text changes. List each one; don't regenerate the baseline.
- `site.spec.ts` (2, lines 62 and 400): expect the new "Rule update (22 Dec 2026)" notice and `gas-rule-revoked`. Keep the 320px, `role="note"` and accessibility checks.

Don't skip or delete any test.

## Part 5 – Recheck figures (Part D of prompt 56 wasn't done)
Still unchecked: 72 figures dated 13 Nov, 51 dated 14 Nov and 2 dated 15 Nov.

1. Open each official page, compare each amount, then update that figure's date. No bulk date changes. energy.vic.gov.au and planning.vic.gov.au block scripted requests, so use a real browser.
2. Do the same for sources, FAQs and `postcodes.json` where an age limit applies.
3. Report a table: figure, stored value, value on the page, URL, result.
4. If a page can't be opened, leave its date alone and report it.

## Part 6 – Small fixes
- **Battery guide:** says the DCCEEW page was "updated 11 December 2026". It was updated on 15 December. Recheck it and correct the text and FAQ.
- **Boroondara:** marked `closed`, but it was listed as open until 31 December. Use a status that's true before and after that date, or don't show a status.
- **`CHANGELOG.md`:** add the 27 December entry referencing `(prompt 56)`.

## Checks
Run `npm run build`, `npm run check`, `npm test` and the **full** Playwright suite. All must pass, with 45 or more browser tests. Confirm 77 sitemap URLs, including all 76 live ones.

## Report, then STOP
Include:
1. The exact pass/fail totals from each command.
2. The guard failing on the old build and passing on the new one.
3. Before and after text for every row in Part 2.
4. The figure recheck table.
5. Screenshots at 375 and 1280 of `/victoria/`, the planner, and the checker result for an owner-occupier with broken gas hot water.

The author profile is already approved. **Wait for Guri to say "ship 56", then follow Part F of prompt 56.**
