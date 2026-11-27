# Scrolling audit — 1.4.2

The shared dialog rule previously hid overflowing content even when a dialog had no scrolling body. All three dialog builders were reviewed: the campaign/character helper, content-pack helper, and Session Board helper. All app dropdowns use native select controls; no custom dropdown or wheel/touch cancellation handler was found.

Changes:
- Unknown dialogs default to whole-dialog scrolling, so a newly added dialog cannot silently clip its contents.
- Main forms and scene editors have a shrinking, keyboard-focusable scrolling region and separate action buttons. Scene details scroll without leaving the board.
- Existing content-pack scrolling is retained. Export fields and submit buttons remain inside the same form.
- Short windows and reduced visual viewports use whole-dialog scrolling. Dialog bounds follow the visible viewport, including Android's resized keyboard area.
- Nested notes, book pages, character/encounter lists and native multi-select lists remain scrollable. Native selects retain normal touch, wheel and keyboard handling.
- Android's native music dialog wraps its custom controls in a ScrollView. Windows shares the web layout fixes.

Validation:
- 112 existing automated tests passed.
- Browser fixtures using the production dialog helpers passed 28 combinations: seven dialog/list families at 360×640, 1280×800, 640×320 and 320×240. Fixtures included 160 form rows, 160 books, 200 characters, 150 encounters and long scene/encounter notes. Every case had a bounded dialog and a usable scroll area; short-screen actions could be reached through whole-dialog scrolling.
- Selected option 250 in a native dropdown. Selected and submitted book 160 from the ZIP export form; the submitted value was correct.
- Real app character and scene forms were checked at phone sizes; the last character annotations were reachable, a scene with long GM notes saved, and scene details reopened. Scene inline validation remained visible.
- Synthetic QA content was isolated from user saves. Fixture pages are excluded from shipped files.

Physical Android device testing and an installed Windows upgrade were not performed during this audit. The stable package ID, signing identity, Windows installer ID and save schema are retained.
