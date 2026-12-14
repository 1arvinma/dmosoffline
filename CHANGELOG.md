# Changelog

## Unreleased

- Keep Initiative in English throughout the Persian interface and tutorial.

## 2.0.2 — Persian runtime and Journal relationships

- Removed the background translation observer; translate at render and user-interaction boundaries. Native language changes are deferred and run on the Android UI thread.
- Keep recovery active throughout a Persian session and capture native failures locally for review in Android Settings. On-device crash confirmation remains pending.
- Fixed RTL dock placement, workspace scrolling and HP fraction direction.
- Moved Relationships into Journal sections; existing relationship records and links are retained.


## 2.0.1 — Interface and language recovery

- Replaced repeated authored-text wrapping with CSS direction handling and batched translation updates; observers disconnect during their own writes.
- Added Android recovery for interrupted Persian startup and WebView renderer failures. Recovery opens English and preserves campaigns and books. Physical-device confirmation remains required.
- Added saved desktop navigation ordering with drag, arrow controls and Alt+Arrow keyboard controls.
- Fixed RTL content sizing and phone campaign-header overflow. Grouped secondary Table tools and reduced button crowding.
- Removed the separate glossary; Books & rules remains the rules lookup.
- Added page history for mouse back/forward buttons and Alt+Left/Right, including native Windows input handling.
- Reworded Persian controls in a conversational tone and kept game names in English/Finglish.


## 2.0.0 — World & Language — 2026-12-13

- English/Persian first-run guide and visual tour using real controls. Update startup explains changes only; normal launches stay quiet. Help stays available in Settings.
- Persian display preferences, RTL, bundled Vazirmatn font, normalized search, bilingual glossary and independent content/digit settings.
- Visual library: durable local originals, metadata, shared links, active alternatives, crop/rotation and token creation.
- Validated full/reduced portable campaign packages with artwork and remapped references.
- Maps: calibrated grids, linked tokens, pan/zoom, distance measurement and rectangular fog.
- Player-only display: desktop window or phone toggle; explicit approval and map updates keep intermediate edits private.
- Relationships, provenance, bilingual templates, manual recap drafts and artwork prompts with copy/upload fallback.
- Library → Paste DMOS card from the DMOS Online GPT plugin: preview in the existing editor, campaign-bound Save, no party/combat changes. Save schema remains version 3.
- Regression coverage for card parsing, Unicode, CRLF, cancellation, campaign ownership, plain text, world references, packages, fog and public payload filtering.
- Expanded English README and complete Persian section; Quest and Mopodraws credits retained.
