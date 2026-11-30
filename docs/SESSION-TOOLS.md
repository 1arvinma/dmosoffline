# Session tools

## 1. Quick character actions

Party cards have Quick actions for saving throws, skills and configured attacks. Set training explicitly; the app uses the current ability modifier and total-level proficiency bonus. Perception uses its setting in Automatic stats. Attack damage is a separate roll and is applied through HP controls. Advantage, disadvantage and situational modifiers are chosen for each roll; condition reminders do not silently change rolls.

## 2. Spell slots, resources and rests

Spells & resources holds named pools with maximum/remaining uses and short-rest, long-rest or manual recovery. Spell slots are pools labeled by spell level. Set the correct maximums and recovery for the character's class, edition and features. Existing resource text stays intact; it is not guessed or converted automatically.

Each pool card shows its remaining count, recharge rule and visual uses. Spend 1 and Restore 1 change the counter. Edit changes its name, maximum, remaining uses and recharge; removal is inside Edit. On party cards, Damage / heal and Rest are the primary controls, sheet tools are grouped below, and character removal is under More options.

Hit Dice pools come from valid class levels, including multiclass characters. Spend a die during a qualifying short rest to roll healing with Constitution, minimum 0 HP, capped at maximum HP. Finish the short rest to refresh short-rest pools. A qualifying long rest restores HP, clears temporary HP, ends concentration and restores short/long-rest pools. Choose spent Hit Dice to recover: up to half the total (rounded down, minimum 1) in Archivist, all in Sage. Oracle uses Archivist recovery unless the DM adjusts the recorded pools. Conditions, exhaustion, reduced ability scores and other special effects need manual review. Rest duration, interruptions, food and safety are adjudicated by the table. Rests and healing do not revive dead characters.

Death saves track successes, failures, stable status and death. Natural 1 counts twice; natural 20 restores 1 HP. Three successes stabilize and three failures mark death. Damage at 0 HP adds failures; select critical damage when appropriate. Massive damage is checked from damage remaining after temporary HP. Table-specific death-save modifiers can be resolved through the recorded-outcome controls. Set HP and death-save status explicitly when recording a revival.

## 3. Conditions and concentration

Conditions opens readable reminders for the selected edition and lets the DM apply/remove conditions. Oracle uses the 2014 reminders. The bundled SRD references remain the full authority, especially for exceptions. Concentration records one effect and a separate pending Constitution save for each damage event. Temporary HP absorption still prompts a concentration save. The DC is at least 10 or half damage rounded down; Sage caps it at 30. Incapacitation or 0 HP ends concentration. Resolve each check by rolling, marking passed, or ending the effect.

Rules references: bundled SRD 5.1 (resting, damage/healing, concentration and conditions) and SRD 5.2.1 rules glossary (including Concentration, PDF page 179, and Long Rest, PDF page 185). See ATTRIBUTION.md for licenses.

## 4. Undo

The top bar's Undo restores the previous successfully saved workspace action, including linked combat state or a scene move. Up to 20 snapshots are kept in memory, within a 12 MB character budget, for the current app session. Reloading closes this history. Undo cannot retract downloaded files, sent reports, clipboard contents or external library/file changes. Full backups remain the recovery method across app sessions. A failed save or a newer save from another window is not overwritten by Undo.

Tracked resources, attack/training settings, death saves, Hit Dice and concentration travel with campaign, party and full-workspace exports. Player sheets show tracked resources and health state without private character/DM notes.

## 5. Feedback with screenshots

Feedback in the top bar opens a report form. Windows and Android offer Capture this app; every platform can choose a PNG/JPEG screenshot. Review the image preview, remove it, or save it locally. Open report in browser fills the title, version/platform context and entered text in the appropriate GitHub form. Attach the saved image using GitHub's file/image control and submit the report there. GitHub sign-in may be required. Screenshots are never attached or published automatically; campaigns and diagnostic logs are not added to the report.

The native capture includes the visible DMOS app view, with the feedback dialog closed before capture. It does not request screen-recording access or capture other applications. Reports use the external browser; Android retains its offline app network restrictions. Screenshot previews and drafts stay in memory until removed or the app closes.
