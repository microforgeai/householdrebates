# Fix prompt – Goulburn Murray Solar Savers has ended (29 Nov 2026)

## Goal
Claude reviewed `release/p46-53` (tip `d2e96d0`). The build, all guards, Vitest (115) and Playwright (45) pass. **One blocker before merge:**

GMCA's own page (https://www.gmca.org.au/goulburn-murray-solar-savers.html) says the Goulburn Murray Solar Savers trial "finalised … in July 2026". The site still presents the program as open or active:
- **On this branch:** the new Shepparton page.
- **Already live:** the Mitchell and Melbourne North pages.

Guri's rule for prompt 49 was to include the program only if GMCA confirms it is running. It doesn't, so every claim must become past tense or be removed.

## Standing rules
- **Branch:** create `fix/gmca-solar-savers-ended` from `release/p46-53`. Commit on that branch, then merge it into `release/p46-53` with `--no-ff`.
- **Don't merge to `main`, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings. Every flag stays false.
- **SEO guard:** only these `docs/design/p42/seo-before.json` changes are allowed:
  - `/victoria/mitchell/` description (live URL);
  - `/victoria/shepparton/` description (new URL, not yet live).

  Report before and after for each.
- **Facts:** official sources only, opened today, with `checkedOn` set to today. Nothing UNVERIFIED. No `$` in SEO fields or FAQ answers.
- **Banned phrases (`check-copy`):** these must pass, and so must FAQ caps, overlap, CSP, the JS budgets and the election banner.
- **Privacy:** never write the server login username in any file, commit or report.

## Steps
1. **Log the source.** Re-open the GMCA Solar Savers page. Record the exact wording about the trial ending, the URL and today's date in `docs/expansion-log.md`.
2. **Program status.** In `site/src/data/council-programs.json`, set Goulburn Murray Solar Savers to the closed/ended status the model supports:
   - `statusNote`: "Two-year GMCA trial across seven councils; finished July 2026 (GMCA)."
   - `statusCheckedOn`: today.

   `check-council-status` must pass.
3. **Source record.** In `site/src/content/sources/gmca-solar-savers.yaml`:
   - point `url` to the Solar Savers page;
   - update the title and notes to say the trial ended in July 2026;
   - set `checkedOn` to today.
4. **Rewrite every claim** that says the program is open, active, "participates" or "is open". Make it past tense or remove it, and never imply it can still be joined:
   - **`site/src/content/areas/vic/shepparton.mdx`:**
     - the description (update its `seo-before.json` entry);
     - the "Goulburn Murray Solar Savers (GMCA) and Hume accredited providers" section;
     - the Solar Savers localFact and the `councilPrograms` entry;
     - `site/src/content/faqs/shepparton-solar-savers-gmca.yaml`.

     Shepparton must keep **at least 5 verified localFacts**. A sourced fact such as "GMCA ran a two-year Solar Savers trial here until July 2026" is fine, or add another verified fact.
   - **`site/src/content/areas/vic/mitchell.mdx`:**
     - the localFact and the `councilPrograms` entry;
     - the "Goulburn Murray Solar Savers in Mitchell Shire" section, including "Unlike outer-metro councils whose programs are paused…";
     - the `answer:` field;
     - `site/src/content/faqs/mitchell-is-solar-savers-available.yaml`.

     The meta description mentions "Solar Savers". Change it to an accurate one (70–155 characters, no `$`) and update `seo-before.json` for the `/victoria/mitchell/` description **only**.
   - **`site/src/content/areas/vic/melbourne-north.mdx`:** the Mitchell localFact, the `councilPrograms` entry, and the "Mitchell Shire (active)" line.
   - **Benalla and Moira:** `site/src/content/faqs/benalla-council-rebates-gmca.yaml`, and the Benalla and Moira notes in `docs/url-map.csv` (then re-run `npm --workspace=site run import:urlmap`). Change "not one of the seven councils participating" to "was not part of GMCA's Solar Savers trial, which ended in July 2026".
5. **Search.** Run `git grep -n -i "solar savers"` and paste the output into the report. Only City of Boroondara's separate Solar Savers program and past-tense GMCA mentions may remain.
6. **Test** with every flag off:
   - `npm run build`
   - `npm run check`
   - `npm test`
   - `npm --workspace=site run test:e2e`
7. **Merge** `fix/gmca-solar-savers-ended` into `release/p46-53` with `--no-ff`. Add a short "Fix: GMCA Solar Savers ended (29 Nov 2026)" section to `docs/review/chain-46-53-report.md`.

## Guri's answers to the chain's open questions (record them in the chain report)
- **Homepage H1:** "Energy Upgrade Discounts for Victorian Homes & Businesses" is accepted.
- **Concession page H1:** "Victorian Energy Concessions for Card Holders" is accepted.

## Report
- Commits and the merge commit on `release/p46-53`.
- The `git grep` output.
- Before and after for the Mitchell and Shepparton descriptions, with character counts.
- The Shepparton localFacts count.
- The `council-programs.json` status change.
- Test results.

**STOP.** Claude checks this before the merge-and-deploy prompt.
