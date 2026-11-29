# Wave 5 Regional Councils Plan (Prompt 49 Part C)

**Status:** Plan only — no pages, URL map rows, or rollout entries created in Prompt 49. Build only after checker demand (Prompt 48) and GoAccess traffic confirm regional interest, and after every candidate local fact marked **to verify** is opened and verified on its official source.

All dwelling counts, postcode lists, and VEU Table A splits below are computed directly from `site/src/data/postcodes.json` (ABS ASGS 2021 Census dwelling allocations + VEU Specifications v25.0 Table A). None of the proposed slugs below clash with `site/src/data/url-map.json`.

---

## Summary Table (ranked by 2021 dwellings and local-fact strength)

| Order | Council (LGA) | 2021 Dwellings | Postcodes | VEU Table A Split (Area · Gas · Climate · HP Zone) | Proposed Slug | Overlap Risk |
|---:|---|---:|---:|---|---|---|
| 1 | **East Gippsland** | 26,229 | 23 | Regional · 3 gas / 20 off-gas · Cold/Mild · Zone 4 & 5 | `/victoria/east-gippsland/` | Low–medium with `/victoria/solstice-gas-shutdown-towns/` (Lakes Entrance `3909` & Orbost `3888`) and `/victoria/latrobe-valley/` |
| 2 | **Wodonga** | 20,043 | 2 | Regional · 2 gas / 0 off-gas · Cold · Zone 4 | `/victoria/wodonga/` | Low–medium with `/victoria/shepparton/` (both Regional + Cold + Hume provider list); distinct NSW border / Albury–Wodonga context |
| 3 | **Warrnambool** | 15,969 | 2 | Regional · 2 gas / 0 off-gas · Mild · Zone 4 | `/victoria/warrnambool/` | Low with `/victoria/geelong/` (distinct Barwon South West / Great South Coast; coastal Mild climate) |
| 4 | **Bass Coast** | 29,988 | 10 | Regional · 3 gas / 7 off-gas · Mild · Zone 4 | `/victoria/bass-coast/` | Medium with `/victoria/mornington-peninsula/` (coastal off-gas holiday homes); distinct Gippsland provider directory |
| 5 | **Baw Baw** | 23,369 | 11 | Regional · 6 gas / 5 off-gas · Mild/Cold · **Zone 5** | `/victoria/baw-baw/` | Medium–high with `/victoria/latrobe-valley/` (Gippsland neighbours); **all 11 postcodes are Heat Pump Zone 5** (strong differentiator) |
| 6 | **Wellington** | 23,052 | 12 | Regional · 5 gas / 7 off-gas · Mild/Cold · Zone 4 & 5 | `/victoria/wellington/` | Medium–high with `/victoria/latrobe-valley/` and proposed Baw Baw; distinct Sale/Maffra/Yarram coastal-to-alpine split |
| 7 | **Surf Coast** | 20,302 | 8 | Regional · 4 gas / 4 off-gas · Mild · Zone 4 | `/victoria/surf-coast/` | Medium–high with `/victoria/geelong/` (shares `3221` / Barwon South West); distinct Great Ocean Road off-gas towns |
| 8 | **Campaspe** | 17,853 | 14 | Regional · 8 gas / 6 off-gas · **Cold/Hot** · Zone 4 | `/victoria/campaspe/` | Medium with `/victoria/shepparton/` and `/victoria/bendigo/`; **Cold/Hot split** (Echuca `3564` Hot vs Rochester/Kyabram Cold) is unique |
| 9 | **South Gippsland** *(>15k extra)* | 17,560 | 19 | Regional · 3 gas / 16 off-gas · Mild/Cold · Zone 4 | `/victoria/south-gippsland/` | Medium with proposed Bass Coast & Latrobe Valley; 16/19 postcodes off-gas |

---

## Per-Council Details & Candidate Local Facts (all marked "to verify")

### 1. Bass Coast (`/victoria/bass-coast/`)
- **2021 dwellings:** 29,988 · **Postcodes (10):** `3922, 3923, 3925, 3979, 3984, 3990, 3991, 3992, 3995, 3996`
- **VEU Table A:** Regional · 3 mains gas / 7 off-gas · Mild · Heat pump zone 4
- **Candidate local facts (to verify):**
  - VEU Table A 3 gas vs 7 off-gas split (Phillip Island `3922`/`3923`/`3925`, Inverloch `3996`, Wonthaggi `3995`) — *to verify* against `vic-veu-spec-v25`.
  - ABCB NCC climate zone for Wonthaggi & Cowes — *to verify* on `abcb-climate-zones-data`.
  - Energy Victoria Gippsland regional accredited provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.
  - Bass Coast Shire Council / Gippsland Alliance for Climate Action (GACA) household energy programs — *to verify* on Bass Coast Shire Council website (`basscoast.vic.gov.au`).
  - Regional + Mild ceiling insulation estimate (`vic-veu-insulation-est-regional-mild`) — *to verify* on `vic-veu-spec-v25`.

### 2. East Gippsland (`/victoria/east-gippsland/`)
- **2021 dwellings:** 26,229 · **Postcodes (23):** `3864, 3865, 3875, 3878, 3880, 3882, 3885, 3886, 3887, 3888, 3889, 3890, 3891, 3892, 3893, 3895, 3896, 3898, 3900, 3902, 3903, 3904, 3909`
- **VEU Table A:** Regional · 3 mains gas / 20 off-gas · Cold/Mild · Heat pump zone 4 & 5
- **Candidate local facts (to verify):**
  - Solstice CNG shutdown towns Lakes Entrance (`3909`) and Orbost (`3888`) — *to verify* on `solarvic-solstice`.
  - 20/23 off-gas postcodes and Zone 4/5 split (Bairnsdale `3875`, Paynesville `3880`, Omeo `3898`) — *to verify* against `vic-veu-spec-v25`.
  - ABCB NCC climate zone split (coastal vs high country) — *to verify* on `abcb-climate-zones-data`.
  - East Gippsland Shire Council energy / sustainability support — *to verify* on `eastgippsland.vic.gov.au`.
  - Energy Victoria Gippsland regional accredited provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.

### 3. Baw Baw (`/victoria/baw-baw/`)
- **2021 dwellings:** 23,369 · **Postcodes (11):** `3816, 3818, 3820, 3821, 3822, 3823, 3824, 3831, 3832, 3833, 3835`
- **VEU Table A:** Regional · 6 mains gas / 5 off-gas · Mild/Cold · **Heat pump zone 5 (all 11)**
- **Candidate local facts (to verify):**
  - All 11 postcodes (Warragul `3820`, Drouin `3818`, Trafalgar `3824`, Neerim South `3831`, Noojee `3833`) sit in VEU Heat Pump Zone 5 — *to verify* on `vic-veu-spec-v25`.
  - Mild vs Cold climatic region split across Warragul/Drouin corridor vs northern foothills — *to verify* on `vic-veu-spec-v25`.
  - ABCB NCC climate zone for Warragul — *to verify* on `abcb-climate-zones-data`.
  - Baw Baw Shire Council sustainability / energy programs — *to verify* on `bawbawshire.vic.gov.au`.
  - Energy Victoria Gippsland regional provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.

### 4. Wellington (`/victoria/wellington/`)
- **2021 dwellings:** 23,052 · **Postcodes (12):** `3847, 3850, 3851, 3852, 3857, 3858, 3859, 3860, 3862, 3873, 3874, 3971`
- **VEU Table A:** Regional · 5 mains gas / 7 off-gas · Mild/Cold · Heat pump zone 4 & 5
- **Candidate local facts (to verify):**
  - Mains gas in Sale (`3850`), Maffra (`3860`), Stratford (`3862`), Rosedale (`3847`), Heyfield (`3858`) vs off-gas Yarram (`3971`) & Loch Sport (`3851`) — *to verify* on `vic-veu-spec-v25`.
  - Heat pump zone 4 vs 5 boundary across Wellington Shire — *to verify* on `vic-veu-spec-v25`.
  - ABCB NCC climate zone for Sale — *to verify* on `abcb-climate-zones-data`.
  - Wellington Shire Council energy programs — *to verify* on `wellington.vic.gov.au`.
  - Energy Victoria Gippsland regional provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.

### 5. Surf Coast (`/victoria/surf-coast/`)
- **2021 dwellings:** 20,302 · **Postcodes (8):** `3221, 3228, 3230, 3231, 3232, 3235, 3240, 3241`
- **VEU Table A:** Regional · 4 mains gas / 4 off-gas · Mild · Heat pump zone 4
- **Candidate local facts (to verify):**
  - 4 gas (Torquay `3228`, Anglesea `3230`, Winchelsea `3241`, Moriac `3240`) vs 4 off-gas (Lorne `3232`, Aireys Inlet `3231`, Deans Marsh `3235`, `3221`) — *to verify* on `vic-veu-spec-v25`.
  - ABCB NCC climate zone for Torquay & Lorne — *to verify* on `abcb-climate-zones-data`.
  - Surf Coast Shire Council / Barwon South West Climate Alliance energy programs — *to verify* on `surfcoast.vic.gov.au`.
  - Energy Victoria Barwon South West regional provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.
  - Regional + Mild ceiling insulation estimate (`vic-veu-insulation-est-regional-mild`) — *to verify* on `vic-veu-spec-v25`.

### 6. Wodonga (`/victoria/wodonga/`)
- **2021 dwellings:** 20,043 · **Postcodes (2):** `3690, 3691`
- **VEU Table A:** Regional · 2 mains gas / 0 off-gas · Cold · Heat pump zone 4
- **Candidate local facts (to verify):**
  - Victorian-side VEU eligibility for Wodonga (`3690`) and Barnawartha/Baranduda (`3691`) vs NSW Albury (`2640`, outside VEU) — *to verify* on `vic-veu-spec-v25` & `energyvic-about-veu`.
  - Regional + Cold classification matching Energy Victoria's regional cold 150 m² insulation benchmark (`vic-veu-insulation-regional`) — *to verify* on `energyvic-insulation`.
  - ABCB NCC climate zone for Wodonga — *to verify* on `abcb-climate-zones-data`.
  - City of Wodonga / Indigo–Wodonga sustainability or Solar Savers participation — *to verify* on `wodonga.vic.gov.au` and `gmca.org.au`.
  - Energy Victoria Hume regional accredited provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.

### 7. Campaspe (`/victoria/campaspe/`)
- **2021 dwellings:** 17,853 · **Postcodes (14):** `3559, 3561, 3562, 3563, 3564, 3565, 3566, 3572, 3612, 3620, 3621, 3622, 3623, 3624`
- **VEU Table A:** Regional · 8 mains gas / 6 off-gas · **Cold/Hot** · Heat pump zone 4
- **Candidate local facts (to verify):**
  - Distinct **Hot** (Echuca `3564`) vs **Cold** (Kyabram `3620`, Rochester `3561`, Tongala `3621`, Rushworth `3612`) VEU climate split within one council — *to verify* on `vic-veu-spec-v25`.
  - Victorian Echuca (`3564`) vs NSW Moama (`2731`, outside VEU) border distinction — *to verify* on `vic-veu-spec-v25`.
  - ABCB NCC climate zone for Echuca — *to verify* on `abcb-climate-zones-data`.
  - Campaspe Shire Council energy/efficiency programs — *to verify* on `campaspe.vic.gov.au`.
  - Energy Victoria Loddon Mallee regional provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.

### 8. Warrnambool (`/victoria/warrnambool/`)
- **2021 dwellings:** 15,969 · **Postcodes (2):** `3277, 3280`
- **VEU Table A:** Regional · 2 mains gas / 0 off-gas · Mild · Heat pump zone 4
- **Candidate local facts (to verify):**
  - Both postcodes (`3280` Warrnambool, `3277` Allansford) are Regional, Mild, mains gas, Heat Pump Zone 4 — *to verify* on `vic-veu-spec-v25`.
  - Regional + Mild ceiling insulation estimate (`vic-veu-insulation-est-regional-mild`) — *to verify* on `vic-veu-spec-v25`.
  - ABCB NCC climate zone for Warrnambool — *to verify* on `abcb-climate-zones-data`.
  - Warrnambool City Council energy programs / home energy kits — *to verify* on `warrnambool.vic.gov.au`.
  - Energy Victoria Barwon South West regional provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.

### 9. South Gippsland (`/victoria/south-gippsland/`) *(additional regional council > 15,000 dwellings)*
- **2021 dwellings:** 17,560 · **Postcodes (19):** `3871, 3945, 3946, 3950, 3951, 3953, 3954, 3956, 3957, 3958, 3959, 3960, 3962, 3964, 3965, 3966, 3967, 3987, 3988`
- **VEU Table A:** Regional · 3 mains gas / 16 off-gas · Mild/Cold · Heat pump zone 4
- **Candidate local facts (to verify):**
  - 16/19 off-gas postcodes (Korumburra `3950`, Leongatha `3953`, Mirboo North `3871`, Foster `3960` mostly LPG/electric) — *to verify* on `vic-veu-spec-v25`.
  - Mild vs Cold climatic region split across South Gippsland — *to verify* on `vic-veu-spec-v25`.
  - ABCB NCC climate zone for Leongatha — *to verify* on `abcb-climate-zones-data`.
  - South Gippsland Shire Council sustainability / energy programs — *to verify* on `southgippsland.vic.gov.au`.
  - Energy Victoria Gippsland regional provider counts — *to verify* on `energyvic-hot-water` / `energyvic-heating-cooling`.
