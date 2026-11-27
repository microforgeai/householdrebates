# Prompt 53 – "Is it really free?" answers, the old VESI name, and glazing in the intro (27 Nov 2026)

## Goal
People search for "free" upgrades. Search Console (14–24 Nov 2026) shows:
- "free heat pump hot water system victoria" (7 impressions, position 94)
- "free door seals victoria" (5)
- "free led lights for business" (5)
- "free draught proofing", "free hot water upgrade vic", "free led light replacement scheme victoria"

These searches attract cold-call and "free upgrade" offers, which Victoria restricts. A clear, sourced answer ("VEU discounts usually leave a customer co-payment; here's what's real and what to watch for") serves readers, builds trust, and catches these searches.

Two smaller gaps:
- "vesi" ranks 18: VESI is the former public name of the scheme.
- "double glazing rebate" ranks 60, though `/victoria/other-veu-discounts/` covers glazing.

Election-neutral (VEU rules only). **Solar "free panels" questions are not here**; they're in prompt 54, held until after the election re-check. See `docs/seo/seo-audit-2026-11-27.md`. **Run after prompt 50 is merged** (confirm 45–50 are merged on `main` before starting; 51 and 52 can be before or after).

## Standing rules (apply to every part)
- **Branch:** create `feat/p53-is-it-free` from the current `main`. Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** if `prompts/53-is-it-free-myth-busters.md` on `main` already matches this prompt (committed by the preflight branch), skip saving it; otherwise save it (exact text).
- **SEO guard:** **no** title, description, canonical, robots, H1, `og:title` or schema-type change on any URL. `npm --workspace=site run check:seo-unchanged` (also in `npm run check`) must pass with no baseline edits.
- **Facts & existing co-payment figures:** official sources only (Energy Victoria VEU pages, Essential Services Commission, Consumer Affairs Victoria). Open each and set `checkedOn` to that day in `site/src/content/sources/<id>.yaml`. Every figure (co-payments and so on) goes through `site/src/content/figures/vic-veu.yaml`; never type a number. Nothing UNVERIFIED. **Existing co-payment keys to reuse (don't duplicate):** `vic-veu-hw-min-contribution` (hot water), `vic-veu-copay-split-under-10kw`, `vic-veu-copay-nonducted-10kw-plus`, `vic-veu-copay-multisplit-under-10kw`, `vic-veu-copay-multisplit-10kw-plus`, `vic-veu-copay-ducted`, `vic-veu-copay-insulation`, `vic-veu-copay-induction`, `vic-veu-copay-business-large`, `vic-veu-biz-coldroom-copay`, `vic-veu-biz-motor-copay`. There is currently **no** weather-sealing or business LED lighting co-payment figure in `vic-veu.yaml`—verify those on official pages before adding or citing any.
- **Tone:** helpful, not alarmist. Say a deal that looks free is usually a discount with a co-payment, or a scam, and show how to check. Don't accuse named businesses. Don't name or link any offer.
- **Banned phrases:** `check-copy` must pass. Headings must not contain "free air con", "free air-con", "you qualify" or other banned phrases. Questions like "Can I get a heat pump for free?" are fine.
- **FAQs:** each page holds 3–5 canonical FAQs (`check-faqs`). Verified counts (27 Nov 2026): `veu-scams-cold-calls` **3** (room for 2), `draught-proofing-rebate` **3** (room for 2), `business-led-lighting` **4** (room for 1), `heat-pump-rebate` **3** (room for 2; `gas-hot-water-to-heat-pump` and `air-conditioner-rebate` also **3**), `what-is-a-veec` **4** (room for 1), `other-veu-discounts` **4** (room for 1). Prefer short body sections (H2 plus 1–3 paragraphs); add a FAQ only where the page has room. No `$` in FAQ answers.
- **Overlap:** `check-overlap` ≤ 0.25. Write each section for its page; don't paste the same paragraph on several pages. The central explanation lives on the scams page; others give a 2–3 sentence answer and link to it.
- **Security, banners, flags, tests, privacy, docs:** as in prompt 50 (`npm run build`, `npm run check`, `npm test`, `npm --workspace=site run test:e2e`). Dated `CHANGELOG.md` entry (`**Added:**`/`**Changed:**` format, referencing `(prompt 53)`).

---

## Part A – Central explainer on `/victoria/veu-scams-cold-calls/`
Currently `veu-scams-cold-calls.mdx` has no dedicated "free offers" section (only one bullet inside "Red flags" mentioning zero-dollar upgrades). Add an H2 "'Free' upgrade offers: what's real?" covering:
- that VEU discounts come off the quote and, for most activities, a minimum customer co-payment applies (figures via `<Money>`; cite the official co-payment source);
- that some low-cost activities have very small co-payments, which marketers may call "free" (only if an official page supports it; otherwise leave it out);
- the telemarketing and doorknocking rules already on the page;
- how to check an offer: accredited provider name, written quote showing the VEU discount, and the official provider search (link `/victoria/find-an-accredited-provider/`).

## Part B – Short answers on the topic pages
Each a 2–3 sentence section (or a FAQ where there's room) linking to the Part A section:
1. `/victoria/heat-pump-rebate/` (or `/victoria/gas-hot-water-to-heat-pump/` if it fits better): "Can I get a heat pump hot water system for free?"
2. `/victoria/draught-proofing-rebate/`: "Are free door seals or draught proofing real?"
3. `/victoria/business-led-lighting/`: "Is there a free LED lighting upgrade for businesses?" (business co-payment rules from official pages only).
4. `/victoria/air-conditioner-rebate/`: one sentence in an existing section only if it fits naturally. No new heading if the page already has the gas-heater section from prompt 50.

## Part C – VESI and glazing
1. `/victoria/what-is-a-veec/`: one or two sentences explaining that the scheme was previously known by other names (for example the Victorian Energy Efficiency Target, VEET, and the "Victorian Energy Saver Incentive", VESI), **only** as far as an official ESC or Energy Victoria page confirms. If no official page confirms "VESI", leave VESI out and report it.
2. `/victoria/other-veu-discounts/`: `answer:` already mentions `"double glazing"` and `"secondary glazing"` in the top `AnswerBlock`, while the first body paragraph under the first H2 says only `"smaller thermal-shell and appliance activities"`. Confirm `"double glazing"` (or `"double-glazed windows"`) also appears naturally in the first body paragraph without repeating the `answer:` sentence verbatim. No new claims.

---

## Acceptance
- No SEO-field changes; `check-seo-unchanged` passes with no baseline edits.
- Every new statement is backed by an official source opened on the run date; figures only via the collection.
- `check-copy`, `check-faqs` and `check-overlap` pass; all standing-rule tests pass.

## Report
Branch and commits. Each section added (page, heading, sources and dates). The VESI finding (confirmed or left out). Anything skipped and why.

**STOP.** Guri reviews before anything is merged or deployed.
