# Goal prompt – Run prompts 46, 47, 49, 50, 51, 52 and 53 as one chain (27 Nov 2026)

## Goal
Run these prompts **one after another, in this order**, on a single integration branch, so that each one builds on the last:

**46 → 47 → 49 → 50 → 51 → 52 → 53**

Then stop with one combined report. Guri and Claude review the integration branch once. After that, a separate prompt merges it to `main` and deploys it.

**Prompt 48 is not in this chain.** It adds a personal-data store and API routes, so it runs on its own afterwards. Prompt 54 and prompt 47's switch are also left out: they wait for the 30 Nov–5 Dec post-election re-check.

**Done means:**
- `release/p46-53` holds each prompt's work as its own merge commit, and every test passes at its tip.
- `docs/review/chain-46-53-report.md` contains every prompt's full report.

Or the chain stopped cleanly at the first problem, and the report says exactly where and why.

## How the chain works
1. **Setup.** Create `release/p46-53` from the current `main`, which should be `0963b02` or later. Each prompt file must be in `prompts/`; if one is missing, STOP before you start.
2. **For each prompt, in order:**
   1. Read the prompt file in full and follow it exactly, with only these changes:
      - **Where it says "branch from `main`":** create its `feat/…` branch from the **current tip of `release/p46-53`** instead.
      - **Where it says "confirm prompt X has merged onto `main`":** read that as merged onto `release/p46-53`.
      - **Where it says "STOP. Guri reviews…":** that's not a stop in this chain. If the prompt's own acceptance criteria and every test pass, merge its `feat/…` branch into `release/p46-53` with `--no-ff`, write its report section, and go on to the next prompt.
   2. Run the full test set before each merge into `release/p46-53`, with every flag off:
      - `npm run build`
      - `npm run check`
      - `npm test`
      - `npm --workspace=site run test:e2e`
   3. Keep prompt 50's **Part 0** (the `snapshot-seo.mjs` fix) as its first commit, as written.
3. **Stop the whole chain** at the first case below. Leave every branch as it is, and finish the report up to that point:
   - A prompt hits one of its own STOP conditions. For example: the 49 size budget, 52's `wave5-regional-plan.md`, 52's overlap fallback still over 0.25, 51's sources not confirming the facts, or the 54-style "rebate closed" cases.
   - A test or guard fails and you can't fix it **within that prompt's own scope**.
   - A prompt would need a decision that isn't in the list below.

   **Exception for prompt 52:** if a town page can't reach 5 verified facts, skip that page only (as 52 already says) and carry on.

## Guri's decisions for this chain (27 Nov 2026)
- **46:** the new homepage title `Victoria Energy Rebates for Homes & Businesses (2026)` and H1 `Victorian Energy Upgrade Discounts for Homes & Small Businesses` are approved. Business button: use whichever target works (the checker's business path or the business hub), and say which in the report.
- **47:** build the kit in **pending mode only**: byte-identical to the live site, with no switch.
- **49:**
  - **Shepparton:** release it. Include the Goulburn Murray Solar Savers program **only if** GMCA's own page confirms it is running on the run date, citing `gmca-solar-savers` only. Otherwise release the page without the program, and say so.
  - **Size:** if the A–Z of towns breaks the 45 KB size budget or the Lighthouse score, use the separate `/victoria/towns/` page.
- **50:** the preflight decisions recorded in `docs/review/prompts-50-54-preflight.md` apply.
- **51:** one plain sentence may name Origin, AGL and EnergyAustralia, but only if each is verified on an official page.
- **52:** each town page is built only with at least 5 verified local facts. The Part D overlap fallback is accepted.
- **53:** as written.

## Rules that apply to the whole chain
- **No merge to `main`, no push, no deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings. Every flag stays false.
- **Fixing things already on `main`:** if a test that was already on `main` breaks because of the date (as happened in 45), you may fix it in its own commit. Name it clearly in the report.
- **Every prompt's rules still apply in full:** SEO guard (baseline changes only for that prompt's named URLs and fields), figures, sources and their `checkedOn` dates, banned phrases, FAQ caps, overlap, CSP, JS budgets, the election banner, privacy.
- **Never write the server login username** in any file, commit or report.
- **Official sources only.** Open each one on the run date. Never take a figure or fact from memory or from another prompt's notes. If a fact can't be verified, follow that prompt's rule: leave it out or STOP.
- **Keep the tree clean between prompts.** Don't stash or delete Guri's untracked files. If something needs a clean tree, use a separate worktree instead.

## Report
Write `docs/review/chain-46-53-report.md` and commit it on `release/p46-53`. It contains:
1. **Summary table:** prompt, `feat/` branch, merge commit on `release/p46-53`, status (merged / skipped part / stopped), and the test results.
2. **Each prompt's full report section**, exactly as that prompt's own "Report" heading asks.
3. **Every SEO-field change in one table:** URL, field, before, after, characters.
4. **Every new URL**, and the sitemap and `llms.txt` counts at the start and at the end.
5. **Everything skipped or left out, and why:** town pages not built, facts not verified, VESI, and so on.
6. **Open questions for Guri.**
7. **After merge to `main` (for later, don't run):** the deploy command with `INDEXNOW=1`, and the URLs for Guri to request indexing for, most important first, up to 10.

Paste a short summary in chat: the summary table, the stop point if there was one, and the open questions.

**STOP** when the chain finishes or stops. Guri asks Claude to review `release/p46-53` before anything is merged into `main`.
