## Release v2.11.4 · 26 December 2026

Follow-up to v2.11.3: the compact CGM navigation now invokes the existing refresh button rather than a function outside its scope. Opening the CGM tab refreshes every live panel; unavailable data is not shown as zero. The uploaded review remains unchanged. No dose or data-storage changes. Rollback: `backup/pre-v2.11.4-cgm-navigation`.

## Release v2.11.3 · 26 December 2026

Refreshed every dated CGM review section from the 90-day three-file review, with a single aggregate snapshot supporting the latest summary, goal references, learnt evidence, timeline and version. Live Nightscout cards refresh together on open/reconnect/resume and clearly report unavailable or stale history rather than displaying placeholder zeros. Historical review entries remain unchanged. The standard three-file review protocol is explicit in the UI. No insulin calculation, treatment setting, or Supabase data/schema change. Raw medical files remain private. Rollback: `backup/pre-v2.11.3-dec26-review`.

## Next app update — CGM provider migration (pending)

- Add FreeStyle Libre support alongside historical Dexcom ONE+ data, with Libre 3 and Libre 2 Plus supported as selectable sensor models.
- Make the active CGM provider/model and actual changeover date explicit in the signed-in app. Confirm both before switching the active status; do not infer them from a prescription request.
- Preserve existing Dexcom Clarity reports, raw CSV history, comparisons, and meal logs. Adapt the three-file review workflow to the selected provider (provider report PDF, raw glucose CSV, ICR Meal Dashboard CSV), checking source-specific exports and units against real samples first. Label source and coverage, including mixed-provider periods; do not silently combine or duplicate glucose data.
- Verify any Nightscout/live connection against the selected sensor source before claiming live support; retain manual entry and stale-reading safeguards.
- Keep historical reviews unchanged and do not change insulin dose logic, targets, cloud sync or existing safety rules. Apply normal release/backup/verification gates when implementing this work.
- This is a queued development requirement, not an implemented or published app release.

## Release v2.11.2 · 13 December 2026

Published the 13 December three-file CGM review in app v2.11.2. The Clarity summary stays separate from a sensitivity check for the user-identified 3 December overnight sensor failure. Meal-log mismatches and incomplete coverage are explicit. No dosing logic changed. Rollback branch `backup/pre-v2.11.2-dec13-review`. Raw exports remain private in Drive.

## v2.10.8 - CGM review update, 2 November 2026

Current production review: 19 Oct-1 Nov versus 5-18 Oct. TIR 85% vs 83%, mean 7.9 vs 8.2 mmol/L, GMI 6.7% vs 6.9%, CV 24.8% vs 25.6%. All three supplied files processed. Sensor-error exceptions and unconfirmed isolated lows are explicitly distinguished. 1:15 remains the working baseline for clinical review; no dosing or live-analysis logic changes. See `reviews/CGM_REVIEW_2026-11-01.md`.
Rollback: `backup/pre-v2.10.8-cgm-review-2026-11-02`. Older entries below retain historical context.

# PROJECT_BRAIN

## Purpose
Every published version must receive a rollback branch, private source-review archive, refreshed Google Drive source mirror, dated full-repository ZIP, updated manifest/recovery notes and a live-page check. Treat backup completion as a release gate.

This repository is the authoritative source for Darren's personal CGM/meal-analysis app. A fresh developer or AI agent should be able to continue the project from this repository without relying on an old chat thread.

## Current production state
- The 26 Dec 2026 production review is app v2.11.4. Dated uploaded aggregate metrics and live Nightscout remain separate; the known 3 Dec sensor-failure interval has separate sensitivity results. The review is not a dosing recommendation.
- Current production release: v2.11.4.
- Live app entry point: `index.html` on `main` via GitHub Pages.
- `smart-meal.html` contains the Smart Meal Assistant test/standalone implementation.
- Supabase is the cloud source of truth for meal and food-library data when signed in.
- Browser localStorage is only an offline queue/cache.
- GitHub `main` is the code/documentation source of truth.
- Rollback branches preserve known-good states before significant releases.

## Core product goal
Build a personal diabetes learning and logging tool that combines meal details, insulin, Smart Food nutrition capture and Dexcom review evidence. It should learn from Darren's own verified data rather than make generic assumptions.

## Current main features
- Meal logging with carbs, fat, meal type, starting glucose, ICR, actual insulin, bolus timing and notes.
- Default ICR 1:15 and target glucose 8.0 mmol/L.
- Meal-dose calculation only. No correction dose is calculated.
- Whole-unit dose prefill remains editable to record the actual dose taken. From v2.8.7, calculated doses use nearest-whole-unit rounding: 0.00-0.49 down and 0.50-0.99 up.
- Cloud meal storage in Supabase plus safe offline queueing.
- Unified cloud/offline meal log and CSV export.
- Delete-meal action with confirmation and cloud/local queue protection.
- Smart Food System: barcode, Open Food Facts lookup, nutrition-label OCR, manual nutrition, portion calculation and personal cloud food library.
- Smart Food suggests meal type from food name and actual portion nutrition while keeping the choice editable.
- Favourite foods quick-use panel and All/Favourites library filter provide fast reuse of cloud-synced saved foods.
- Favourite foods quick access and cloud-persisted favourite/unfavourite controls.
- CGM Progress dashboard uses verified 3-file reviews only.

## Meal type categories
- Balanced / mixed meal
- Pasta
- Rice / noodles
- Bread / sandwich
- Potato / chips
- Pizza
- Curry
- High-fat + high-carb
- Very high-carb (100g+)
- Lower-carb meal
- Dessert / sweet food
- Snack
- Other / unknown

Food-name matches should take priority over broad nutrition-only inference. Fat grams remain separate from meal type so later analysis can distinguish food category from fat effect.

## CGM evidence workflow
A full review requires all three files:
1. Dexcom Clarity PDF
2. Dexcom raw CSV
3. ICR Meal Dashboard CSV

Do not complete a full review if one is missing. Follow `CGM_ANALYSIS_PROTOCOL_v1.0.md`.

Evidence labels used in the app:
- PROVEN REPEATEDLY
- LIKELY
- UNDER INVESTIGATION
- ANALYSIS RULE

Do not turn one meal outcome into a proven response pattern.

## v2.9.0 compact navigation - 13 Sep 2026
- Production UI is organised into four main destinations: Meal, CGM, Foods and More.
- This is a presentation/navigation release. Existing clinical calculations, v2.8.7 nearest-whole-unit rounding, Supabase data model, Nightscout behaviour, food data and CGM analysis logic are preserved.
- Meal is the everyday default. Foods holds food capture/library tools. CGM combines live intelligence with expandable progress/review history. More holds lower-frequency settings, context, history and export.
- On mobile the main navigation is fixed at the bottom to reduce long-scroll navigation.
- Future UI additions should fit this information hierarchy rather than adding another long permanent section to Meal.

## Current verified CGM baseline
Latest verified review is 11 Sep 2026 for 29 Aug-11 Sep 2026:
- TIR 86%
- Average glucose 7.6 mmol/L
- GMI 6.6%
- CV 30.0%
- Very high 2%
- High 12%
- Low 0% headline (rounded; detailed statistics include low readings)
- Very low 0% headline (rounded)
- CGM active 99.9%

The current evidence continues to support 1:15 as the working baseline. Context-only untracked food is excluded from clean ICR evidence, closely spaced eating is grouped, and high-fat/high-carb meals are assessed over the full delayed trace. Any insulin-setting change remains a discussion point for the diabetes team rather than an automatic app decision.

## Important analysis rules
- Fast-acting insulin in Dexcom with no matching app meal is treated as unknown/best-guess nutrition dosing and excluded from clean ICR evidence.
- Documented sensor lows contradicted by finger-prick readings are sensor exceptions, not genuine hypos.
- High-fat meals may show delayed/extended rises. Review the full trace beyond the standard 4-hour meal card where relevant.
- Smart Food/OCR/barcode nutrition must be user-confirmed before being treated as reliable.
- Do not invent glucose outcomes or personalised rules that are not supported by the uploaded evidence.

## First verified Smart Food live case
29 Aug 2026 nutrition-label OCR case:
- App: 44.4 g carbs, 3 U fast-acting, 12:28 BST.
- Dexcom: 44 g carbs, 3 U fast-acting, 12:28 BST.
This verifies the scanner-to-meal-log workflow end to end. It is one glucose-response observation, not a proven food-response rule.

## Architecture
### Front end
Currently a lightweight static HTML/JavaScript app. `index.html` is the production app and still contains much of the application logic in one file.

### Cloud data
Supabase stores meal entries and the personal food library. Existing SQL setup/migrations in this repository must be kept with the project backup.

### Hosting
GitHub Pages serves the production site from the repository.

### Version control
GitHub `main` is production. Create a rollback branch before meaningful production changes. Update README/CHANGELOG when publishing a release.

## Development rules
- Read this file, `PROJECT_RULES.md`, `README.md`, `CHANGELOG.md` and the relevant feature/protocol documents before making major changes.
- Preserve existing working behaviour unless the requested change requires otherwise.
- Create a rollback branch before a meaningful production release.
- Do not silently rewrite data models or break Supabase compatibility.
- Keep UI language plain and practical.
- Treat data accuracy as more important than visual novelty.
- Never claim a release is tested unless the relevant behaviour was actually tested.
- Record successful real-world tests when Darren confirms them.

## Backup policy
GitHub remains the live source. Google Drive is the disaster-recovery mirror. After each production release, mirror the current repository files and recovery documentation into the CGM App Backup folder in Google Drive and retain a dated release archive. See `BACKUP_AND_RECOVERY.md`.

## Longer-term direction
Gradually move away from hard-coded CGM Progress values toward stored review records and an evidence database. Future goals include food outcomes, repeated-meal comparisons, confidence grading, automated review imports and personalised pattern detection. Do this incrementally without risking the stable working app.

## Pre-bolus evidence phase
From v2.5.0, every new meal can record the current Dexcom trend arrow. Continue treating `At first bite / eating time` as the usual observed timing unless Darren records something different. Do not infer a fixed pre-bolus formula yet. Future reviews should combine starting glucose, CGM trend, meal type, carbohydrate, fat, actual timing and later Dexcom response. See `PREBOLUS_EVIDENCE_PROTOCOL.md`.

## v2.5.1 live Nightscout
- Live Nightscout API access was proven on 5 Sep 2026 using `/api/v1/entries.json?count=1&token=...` and repeated 5-minute SGV data.
- Production app now supports a per-device Nightscout URL + dedicated readable token held in browser localStorage only.
- Live readings supply mmol/L, Nightscout direction and reading age. Supported direction mapping: DoubleUp, SingleUp, FortyFiveUp, Flat, FortyFiveDown, SingleDown, DoubleDown.
- A reading older than 10 minutes is stale and must not be auto-filled into a meal.
- Manual glucose/trend entry remains available and takes precedence when the user edits it.
- Do not place Nightscout `API_SECRET` or readable tokens in public GitHub source or Supabase meal records.
- This feature is data capture/supportive only. Dexcom remains the treatment-decision source.

## v2.6.0 Live CGM Intelligence
- Nightscout history now powers rolling trend visualisation and retrospective meal-response analysis.
- Recent meals can be matched to CGM history for start, peak, peak rise/time, 2h/4h/6h, approximate time >10, low observations and delayed rises.
- Repeated meals build personal meal-memory summaries.
- Pattern, ICR and low/high panels are evidence summaries only, not dosing recommendations.
- Sensor faults, overlapping meals, alcohol, exercise and other confounders remain review exclusions.
- Browser closure does not prevent later outcome reconstruction because Nightscout retains history.

### v2.6.1 usability update
- Nightscout connection settings are collapsed during normal use once configured.
- Favourite foods have a compact mobile workflow: recently used first, quick search, top-six default, optional full expansion, and a persistent hide/show control.
- v2.6.1 is UI-only. Live CGM intelligence and clinical analysis logic are unchanged.


## v2.6.2 UI note
The full food library is collapsed by default and can be expanded on demand. Its open/closed state is remembered locally on the device.


## v2.7.0 Restaurant Foods
- Smart Food has a separate restaurant browser designed for an expanding UK chain database.
- Initial chains: Greggs, PizzaExpress and McDonald's.
- Restaurant data lives in `restaurant_foods_v2.7.0.js`, separate from the user's personal Supabase food library.
- Every restaurant item records portion nutrition plus provenance/source date.
- New chains should be added to the versioned restaurant dataset and surfaced automatically by the existing browser.
- Using an item fills meal name, carbs, fat and meal type, while the user still confirms the actual meal and insulin details.


## v2.8.0 - Restaurant database and public demo
- Restaurant dataset: `restaurant_foods_v2.8.0.js`, 436 entries.
- Greggs official nutrition guide source date: August 2026.
- PizzaExpress official nutritional menu source date: July 2026.
- McDonald's current UK menu is cross-checked against published nutrition references; these entries use CHECKED provenance where direct official macro rendering was unavailable.
- Limited items carry `status: limited`.
- `/testinsulinapp/` is the permanent shareable playground wrapper and invokes `?demo=1`.
- Demo mode uses prefixed local-storage keys, never reads Nightscout credentials, skips Supabase auth/session reads, hides Darren-specific CGM intelligence/progress, and starts ICR/target blank.
- Production remains the source of truth and demo changes never sync into Darren's data.

## v2.8.5 - Favourite rename + quick context notes (8 Sep 2026)
- Favourite foods can be renamed from quick favourites or My food library without changing nutrition, portion or usage history.
- Quick context notes capture untracked food, missed insulin, both, or other confounders without pretending they are normal meal/ICR tests.
- Context rows are stored in the existing meal_entries sync path with `meal_type=Context event` and `[CONTEXT_EVENT]` in notes.
- CSV export now has an `event_type` column (`meal` or `context`).
- Context rows are excluded from Live Intelligence meal outcomes, meal memory and ICR evidence.
- Future 3-file CGM reviews should use context rows to explain otherwise-unmatched glucose rises and should never treat them as clean ICR evidence.
- No dosing logic changed.

## v2.8.6 - Subway UK restaurant foods (9 Sep 2026)
- Subway added to the restaurant browser with a verified starter set.
- Includes 6-inch Subs, derived Footlong versions, a Jacket Potato, sides and Chocolate Chunk Cookie.
- Current product pages are preferred; other entries retain explicit official-source dates.
- Footlong values use Subway UK's published 2 x 6-inch serving rule.
- No dosing or clinical logic changed.

