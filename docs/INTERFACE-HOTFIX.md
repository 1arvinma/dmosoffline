# Interface hotfix — 2.0.1

## Changes

- Translation no longer replaces authored paragraphs with nested markup. The language observer batches work into a frame and disconnects while writing, avoiding feedback work from its own changes.
- Android records interrupted Persian startups and recovers in English without clearing campaign or book storage. A WebView renderer failure disposes the failed view and recreates the activity with the recovery flag. After recovery, the English preference is saved so the next launch remains usable.
- Desktop navigation supports drag ordering, Alt+Up/Down and an Arrange tools dialog with arrow controls. New tools append to existing preferences. Campaign records are unaffected.
- RTL content widths, compact navigation and phone campaign-header sizing prevent the reported clipping. Secondary Table controls are grouped in Maps & player screen; player-display actions are disabled when there is no active reveal.
- Removed the separate glossary. Books & rules remains the single rules lookup. Mouse side buttons and Alt+Left/Right now navigate app pages.
- Persian interface text is more conversational. Class, race and workspace names remain English; saved user text is preserved.

## Verification

194 automated tests pass, including navigation preference persistence, page history, unchanged party/combat, retained English proper names, and interrupted native-language recovery that preserves campaign IDs and notes across restart.

Browser checks confirmed Persian restart and English/Persian switching, saved navigation ordering, correct update-only help,  and no horizontal overflow at 390-pixel phone and 1440-pixel desktop widths. The inspected flows produced no browser console errors. Windows and Android packages compile from the shared source. Android uses system Persian fonts; desktop retains the bundled font.

The reported Redmi hard-close has not been reproduced on physical hardware here. The updated APK needs an on-device retry; recovery and reduced rendering work are mitigations, not proof of the original native crash cause. Install over the existing APK with app storage intact to preserve local data.
