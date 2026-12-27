# Ship prompt – Source updates, then merge `release/p46-53` to `main` and deploy (30 Nov 2026)

## Goal
Claude has reviewed `release/p46-53` at tip `8784d2b`, which includes the GMCA Solar Savers fix. In a clean copy, the build, `npm run check`, Vitest (100 site + 15 api) and Playwright (45) all pass. The Solar Savers copy is now past tense everywhere, Shepparton has 5 local facts, and the SEO baseline changed only for the Mitchell and Shepparton descriptions. **Guri approves merging and deploying.**

Before the merge, make four small source-record updates (Part A). Then ship (Part B). The goal is to have prompt 47's election kit on `main` and live before the post-election re-check (30 Nov–5 Dec 2026).

**Done means:** `main` contains `release/p46-53` plus the Part A updates, it's pushed, deployed with `INDEXNOW=1`, the live checks pass, and the report is written.

## Standing rules
- **Only one deployer.** Before Part B, confirm no other deploy is running. Don't touch DNS, Hostinger or GitHub settings. Every flag stays false.
- **Never write the server login username** in any file, commit, report or chat. That includes deploy-script output: redact it if it appears.
- **Don't change any figure value or figure id** in `site/src/content/figures/vic-veu.yaml`. Only the one `checkedOn` named in A3 may change.
- **SEO guard:** no `seo-before.json` changes in Part A.
- **Official sources only,** opened today. Some government sites block scripts: `energy.vic.gov.au` and `bpc.vic.gov.au` return 403 to curl, so open them in a real browser. If a page can't be opened, don't guess: leave that record unchanged and say so in the report.
- **Don't stash or delete Guri's untracked files** in `prompts/`.

---

## Part A – Source updates (branch `fix/sources-2026-11-30` from `release/p46-53`)

### A1. Energy Victoria caretaker banner (`site/src/content/sources/energyvic-caretaker-banner.yaml`)
- The `notes` field still quotes the pre-election banner: "The State election will be held on Saturday 28 November 2026…". Claude found that no built page renders "will be held"; it appears only in this source record.
- Re-open the source page in a browser. Replace `notes` with the banner's **current** wording, quoted exactly, and set `checkedOn` to today.
- **Don't change the Election watch notice text.** `rule-status.json` `electionWatch.text` and `election-copy.json` stay as they are, for two reasons:
  - prompt 47 locks the pending text by SHA-256 (`check-election`);
  - the live wording ("The Victorian election on 28 November 2026 may change these rules…") is still accurate.

  The wording change happens through prompt 47's switch, after the re-check.
- **STOP and report, without editing,** if the banner now says anything about the 2027 gas, new-home or rental rules (kept, paused, changed, under review). That's the re-check's job, not this prompt's.

### A2. CAV rental minimum standards (`site/src/content/sources/cav-min-energy-standards.yaml`)
- Claude checked this page today. It shows "Last updated: 27 November 2026", and the standards still "come into effect in phases from 1 March 2027".
- Re-open https://www.consumer.vic.gov.au/resources-and-tools/legislation/public-consultations-and-reviews/new-minimum-energy-efficiency-standards. Set `checkedOn: 2026-11-30` and add `pageLastUpdated: 2026-11-27`; the field already exists on other source records.
- Compare the page with what `/victoria/landlords-rental-standards-2027/` and `/victoria/renters/` say: the start date, the phases and the items covered. If anything differs, **don't fix it here.** List it in the report and STOP before Part B.

### A3. Plumbing compliance certificates (`site/src/content/sources/bpc-plumbing-compliance.yaml`)
- Open https://www.bpc.vic.gov.au/plumbers/compliance-certificates in a browser.
- **If it loads and confirms the threshold** behind `vic-plumbing-cert-threshold` (`amountMax: 750`, qualifier `more-than`):
  - change `url` to that page and set `checkedOn` to today;
  - update `publisher` to the name the page uses;
  - set that figure's `checkedOn` to today. Its value stays the same.
- **If it doesn't load, or the threshold differs:** change nothing and report what you saw. A different threshold is a STOP before Part B.

### A4. Premier media release (`site/src/content/sources/premier-latrobe-pilot.yaml`)
- Claude confirmed today that the URL now redirects to the premier.vic.gov.au homepage. This is typical while media releases are offline during caretaker.
- Keep the `url` and every claim that cites it, and don't change `checkedOn`. Add to `notes`: "From 30 Nov 2026 this URL redirects to the premier.vic.gov.au homepage (caretaker period). Claims kept; re-check by 7 Dec 2026."
- In the report, give this source's 45-day expiry date from its current `checkedOn`, so Guri knows the deadline.

### A5. Shepparton url-map note
- The Shepparton row in `docs/url-map.csv` still has an old Wave 3 note: "INCLUDED. Goulburn Murray Solar Savers is confirmed through GMCA…". Add "(trial ended July 2026; see 29 Nov fix)" to that note, then re-run `npm --workspace=site run import:urlmap`.
- This data isn't rendered on the site; the change keeps the records consistent.

### A6. Test and merge
- `git grep -n -i "will be held" -- site/src` must return nothing.
- Run `npm run build`, `npm run check`, `npm test` and `npm --workspace=site run test:e2e`, with every flag off.
- Add a `CHANGELOG.md` line under 30 Nov 2026.
- Commit, then merge `fix/sources-2026-11-30` into `release/p46-53` with `--no-ff`.

---

## Part B – Merge to `main`, push, deploy

1. **Preflight:**
   - `git status`: the only untracked files should be Guri's prompt files.
   - `main` must equal `origin/main`, and should be at `0963b02`. If `main` has moved, STOP and report.
2. **Merge:**
   ```bash
   git checkout main
   git merge --no-ff release/p46-53 -m "Merge release/p46-53 (prompts 46, 47, 49-53, GMCA fix, 30 Nov source updates)"
   ```
3. **Full tests on `main`:** `npm run build`, `npm run check`, `npm test`, `npm --workspace=site run test:e2e`. If anything fails, don't push: STOP and report.
4. **Push and deploy:**
   ```bash
   git push origin main
   INDEXNOW=1 ./ops/deploy-site.sh
   ```
   Record the release ID and the IndexNow response code.
5. **Live checks.** Use curl against https://householdrebates.com.au and paste a short result for each:
   - `/sitemap.xml` has **76** URLs, and `/llms.txt` matches.
   - `/victoria/shepparton/`, `/victoria/benalla/`, `/victoria/moira/` and `/victoria/surf-coast/` return 200 with the expected `<title>`.
   - The `/` `<title>` and H1 match the chain report.
   - The `/victoria/mitchell/` meta description is the new one, and the page body has no Solar Savers "open", "is available" or "participates" wording.
   - The `/victoria/shepparton/` program row shows closed.
   - The Election watch notice is still present and unchanged on `/victoria/gas-to-electric-hot-water-2027/`.
   - The independence notice is present on `/` (leads-off wording).
   - `/victoria/concession-card-holders/` shows the new H1 "Victorian Energy Concessions for Card Holders".
   - `http://householdrebates.com.au/` and `http://www.householdrebates.com.au/` return 301 to https.
   - The CSP header is present on `/`.
6. **Branches:** keep `release/p46-53` and the `feat/` and `fix/` branches locally; don't delete them yet. Don't push them.

## Report
- **Part A:**
  - commits and the merge commit;
  - for each source, the before and after values;
  - the new banner wording quoted in A1;
  - the A2 comparison result and the A3 threshold result;
  - the A4 expiry date;
  - test results.
- **Part B:**
  - the merge commit on `main`;
  - the push result;
  - the release ID;
  - the IndexNow response;
  - each live check with pass or fail.
- **Request indexing in Search Console**, most important first:
  1. `/victoria/concession-card-holders/`
  2. `/victoria/shepparton/`
  3. `/victoria/benalla/`
  4. `/victoria/moira/`
  5. `/victoria/surf-coast/`
  6. `/`
  7. `/victoria/mitchell/` (corrected Solar Savers claim)
  8. `/victoria/eligibility-checker/`
  9. `/victoria/postcode/`
  10. `/victoria/air-conditioner-rebate/`

**STOP** after the report. Next steps, as separate prompts:
- the post-election re-check (30 Nov–5 Dec);
- prompt 47's switch;
- prompt 54;
- prompt 48 on its own.
