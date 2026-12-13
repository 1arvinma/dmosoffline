# World & Language verification

Version 2.0.0, save schema 3, Android version code 17.

## Automated coverage

185 tests pass. The suite includes existing Library, Journal, exports, character calculations, invites, Companion imports, Session Board, combat tools, autosave/conflicts, recovery and upgrade identities.

New coverage includes English/Persian Library cards, LF/CRLF, Unicode categories, field limits, malformed versions/headers/rules, literal markup, preview cancellation, edit/save/reopen, campaign changes and unchanged party/combat. World tests cover stable reference remapping, asset sharing, fog subtraction, player payload filtering, language normalization, independent content generation and startup-help states. Portable-package tests cover full/reduced binary round trips, checksums, unexpected files, missing assets and nondestructive ID collisions. Documented interchange examples are parsed and imported by a regression test.

## Browser checks

- First-run English guide switches to Persian; the visual tour opens actual Table and Party controls without creating example data. Restart after completion stays quiet.
- Updating from 1.9.0 to 2.0.0 shows only the update explanation in the selected language.
- The exact Persian fixture previews and saves through the existing editor. Paragraphs, Persian numerals, modifiers and rules values remain intact.
- Desktop and 390-pixel phone layouts were inspected. Phone maps have no pop-out control or horizontal page overflow, and Player View returns to the DM desk.
- Uploaded a fictional PNG. Thumbnail and original survive restart. Saved a rotated circular-token variant while keeping the original.
- Created a map and hidden token. The separate player window contains the approved raster, title/caption and fullscreen control. The hidden token is excluded. Covering the map stays private until explicitly pushing the update; the player window then displays opaque fog.
- Full campaign ZIP imported into a separate clean origin, then restarted: artwork, Persian card, map, hidden token and fog remain. Reduced package exported, validated, imported and reopened with both original-record and token thumbnails available.
- No browser console errors were observed in these flows.

## Packaging and practical limits

Windows installer and signed Android APK/AAB are built from shared app files. Release verification compares every bundled app asset against source, checks ZIP integrity, approved PDF hashes, signing identity, update identity and private-data markers.

Physical Android share choosers, device music players, low-memory devices and an actual second monitor still require hardware testing. Browser responsive checks are not physical-device testing. Windows Setup is not publisher-code-signed. Treat this release as a prerelease.

Original PDF/source rules and user-authored content keep their original language. Interface translation does not rewrite them. Persian procedural inspiration has a smaller local seed collection than English. No image-generation provider is configured: prompt/copy/upload is the supported workflow. JSON-only backups do not contain artwork binaries or book PDFs; use portable packages for artwork and retain original books separately.
