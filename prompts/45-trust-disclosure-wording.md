# Prompt 45 – Make the payment disclosure true today (16 Nov 2026)

## Goal
Venture Architect's live review (16 Nov 2026) found that the site-wide independence notice says, in the present tense, that installers pay us and that we only show installers who pay us. That isn't true today: the quote form is off (`PUBLIC_LEADS_ENABLED=false`), no installer has signed, none pays us and none is shown. A present-tense claim that isn't true is an Australian Consumer Law accuracy risk, and it undercuts the trust advantage the site is built on.

Fix it so every page tells the truth today, keeps the meaning of the independence disclosure (how we will be paid, and that we won't show every installer), and switches back to the reviewed present-tense wording automatically when the quote form is turned on.

This is P1. Keep it small so Guri can review and ship it on its own.

## Standing rules (apply to every part)
- **Branch:** create `feat/p45-trust-wording` from the current `main` (expected at `6ae81ce` or later; if an earlier prompt from 45–49 has been merged since, start from that newer `main`). Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** save this prompt as `prompts/45-trust-disclosure-wording.md` (exact text).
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
- **The independence notice wording is unlocked for this change only.** Earlier prompts (40, 42, 43) said not to change a word of it. This prompt overrides that for the second sentence of `IndependenceNotice.astro` only. The first sentence ("Not a government website. Independent guide run by …") doesn't change. Layout rules from prompt 42 still apply: visible on every page without a click, not collapsible or dismissible, above the fold on a 375×812 phone.
- No figure, source or rule changes. No SEO field changes except the optional Part D, which only runs if Guri says so.

---

## Part A – Read-only check of http → https (IB-1, no change expected)
Venture Architect's crawl reported HTTP 500 on `http://`. Guri has confirmed from his Mac that both `http://householdrebates.com.au` and `http://www.householdrebates.com.au` return **301** from nginx; the 500 came from the reviewer's outbound proxy. The repo config already does this (`ops/nginx/householdrebates.com.au.conf`, port 80 server block, `return 301 https://householdrebates.com.au$request_uri`).

From your Mac only (no SSH, no server changes), run once and paste the output into the report:
```
curl -sI http://householdrebates.com.au/victoria/bendigo/ | head -3
curl -sI http://www.householdrebates.com.au/victoria/bendigo/ | head -3
```
Expected: `301` with `Location: https://householdrebates.com.au/victoria/bendigo/`. If you see anything else, say so in the report and change nothing.

## Part B – Reword the independence notice (IB-2)
File: `site/src/components/IndependenceNotice.astro`, line 11, currently:
> Installers pay us for enquiries, and we only show installers who pay us, not every installer in your area.

1. Make the second sentence depend on `SITE.flags.leadsEnabled` (from `site/src/data/site.ts`):
   - **Leads off (today):** use the new wording below.
   - **Leads on:** use the current wording exactly as it is now (it's the wording the legal review covered for when the form is open).
2. New wording, **Option A (use this unless Guri picks B):**
   > Our quote service isn't open yet, so no installer pays us today. When it opens, installers will pay us for enquiries, and we'll only show installers who pay us, not every installer in your area. [How we're paid](/about/#how-we-are-paid).

   **Option B (shorter, if A won't fit the phone layout):**
   > Quote service not open yet, so no installer pays us. When it opens, installers will pay us for enquiries and we'll only show those who pay us. [How we're paid](/about/#how-we-are-paid).
3. Keep the `How we're paid` link and `aria-label="Independence disclosure"`.
4. Measure the header plus notice height at 375×812 before and after. If Option A pushes the H1 below 300px or breaks the p42 layout targets, use Option B and say so. If neither fits, STOP and report; don't shorten the meaning further.
5. Update the Playwright test in `site/tests/e2e/p42-ui-refresh.spec.ts` (it asserts the notice text exactly) to assert the new exact text with leads off. Add a Vitest or build-level test that renders the leads-on variant and asserts the old exact text, so a future change can't drift silently.

## Part C – Find every other present-tense payment claim
Search the source **and** the built output (`site/src`, `site/scripts`, `site/public`, and `site/dist` after a build), case-insensitive, for at least: `pay us`, `pays us`, `paid by installers`, `installers pay`, `lead fee`, `fee for each`, `we earn`, `participating installer`, `signed installer`.

For each hit, decide and record in a table in the report (file, line, current text, action):
- **Already conditional or future** ("when our quote form is open", "when open", "will pay"): leave it.
- **Present tense and untrue today:** make it conditional with the smallest possible change. Known ones:
  - `site/src/content/pages/privacy.mdx` section 1: "Because installers pay us a fee for each enquiry, we only pass on your details with your express consent." → "When our quote form is open, installers will pay us a fee for each enquiry, so we'll only pass on your details with your express consent." Bump the privacy `version` string in the callout (for example `2026-11-16-v3`) and `updatedOn`.
  - Check `site/src/content/pages/about.mdx` ("How we are paid" list), `how-quotes-work.mdx`, `faq.mdx`, `terms.mdx`, the FAQ YAMLs (for example `faqs/author-how-site-paid.yaml`), `llms.txt` generation in `site/scripts/build-llms.mjs`, and the home trust chips in `site/src/layouts/HomeLayout.astro`.
- **Don't change** the About page's "Named installer enquiries (when open)" wording; it's already accurate.
- The homepage trust chip is only a "How we're paid →" link. Confirm it makes no claim, and leave it.

## Part D – OPTIONAL: About page meta description (only if Guri writes "yes, Part D")
The `/about/` meta description says "…and how we earn lead fees from participating installers." That's present tense too, but it's an SEO field. If Guri approves, change it to "…and how we'll earn lead fees from participating installers once our quote service opens." (check it's 160 characters or fewer), update the SEO baseline for `/about/` description only, and report the before and after. Otherwise leave it and list it as open in the report.

## Part E – Privacy: name the alerts mail provider as planned (IB-9, privacy item)
`privacy.mdx` sections 4 and 8 say alerts "are sent for us by our email service provider, Hostinger Mail". `docs/CHECKLIST.md` still lists "Pick email provider for alerts" as open. Until Guri ticks that item, reword both places to "our planned email service provider, Hostinger Mail (Hostinger International Ltd), which may store email delivery data in France and Germany". Keep France and Germany. Don't touch anything else in sections 4 and 8.

## Part F – Lawyer pack and docs
- `docs/lawyer-pack.md`: add an item "Independence notice, leads-off wording (prompt 45)" quoting the new text, the leads-on text, and the privacy section 1 change, marked as an Australian Consumer Law accuracy item for the lawyer check.
- `CHANGELOG.md` and `docs/CHECKLIST.md` as per the standing rules. In the checklist add under "Before go-live": "[ ] Lawyer checks the independence notice wording (both variants)".

---

## Acceptance
- With leads off, no built page says or implies that an installer pays us now, or that installers are shown now. Show the Part C table and a final `grep` over `site/dist` proving it.
- The leads-on variant renders the old text exactly (test passes).
- The notice is still visible on every page, above the fold at 375×812, H1 top ≤ 300px on the homepage, and axe is clean.
- `check-seo-unchanged` passes with no baseline change (or, if Part D ran, with only the `/about/` description changed).
- All standing-rule tests pass.

## Report
Branch and commits. The Part A curl output. Which option (A or B) you used and the before and after phone measurements. The Part C table. The privacy diff. Part D status. Test results.

**STOP.** Guri reviews the wording before anything is merged or deployed.
