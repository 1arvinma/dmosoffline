# World & Language implementation checklist

## Existing workflows to preserve
- Table dashboard, HP/conditions, resources/rests/concentration/death saves, party forms and Companion imports.
- Manual scene board with stable links, note/scene imports, books/content packs, offline media controls.
- Upgrade recovery copy, conflict-protected saves, Undo and existing JSON exports.

## A. Language and data foundations
- [x] English/Persian interface, independent content language/digits, RTL/mixed text, bundled licensed font.
- [x] Persian-normalized search and bilingual glossary.
- [x] Validated world schema and stable reference remapping; non-destructive migration/recovery.
- [x] Durable original/derived asset storage and actionable quota errors.

## B. Visual library and portability
- [x] Upload/drop/paste images and documents; metadata, links/reuse/active alternatives, safe deletion.
- [x] Crop/rotate/focal point, thumbnails, square/circle tokens; retain originals.
- [x] Portable full/reduced campaign packages with validation and assets; snapshot retention.

## C. Running a visual session
- [x] Player-safe reveal preview/fullscreen/separate local display and saved reveal state.
- [x] Map pan/zoom, calibrated square grid, tokens/measurements/manual fog, encounter persistence.
- [x] Table artwork, prepared encounters, pinned records and recent reveals.

## D. Connected content and optional generation
- [x] Relationships graph/list, stable entity links, bilingual templates/provenance.
- [x] GPT-plugin Library Inbox: DMOS-LIBRARY 1 and versioned JSON, preview/dedup/update diffs.
- [x] Explicit art prompts/styles/reference selection/copy/upload fallback, no fake generation.
- [x] Editable manual recap from selected notes/events, no invented facts.

## Acceptance
- [x] Regression and new tests; English/Persian/mobile/keyboard manual checks.
- [x] Asset restart + full/reduced package roundtrip in a clean profile.
- [x] Player view excludes secrets; saved maps/references survive reload and imports.
- [x] Native Windows/Android builds, signatures/upgrade identities/privacy audit.
- [x] Interoperability examples and user instructions; release only after checks.

Verification evidence and remaining hardware checks: [WORLD-LANGUAGE-VERIFICATION.md](WORLD-LANGUAGE-VERIFICATION.md). Checked items record implemented software coverage; physical Android and second-monitor checks remain pending.
