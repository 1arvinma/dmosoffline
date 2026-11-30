# Character calculations

Edit sheet → Automatic stats controls each character's calculation choices. New characters start with average class HP and unarmored AC. Existing/imported characters keep their recorded HP and AC until an automatic method is selected. Passive Perception defaults to Wisdom with the selected Perception training; explicit Companion Perception training is retained on new imports.

## Maximum HP

Class average uses the full hit die at the first character level and the fixed average for later levels of each class, plus Constitution at every level. Each class level gives at least 1 HP before the extra per-level bonus. Select the original starting class for a multiclass build. Add HP from ancestry, feats or other features through Extra HP per level or Other maximum HP adjustment. These bonuses are explicit choices; reading a feature note does not apply it twice.

Use Keep recorded / rolled maximum for rolled HP and custom rules. Current HP is kept and capped at the maximum; increasing maximum HP does not heal an existing character. Level-up and ability changes recalculate when an automatic method is enabled.

## Armor class

Choose armor or defense. Light armor and unarmored AC use Dexterity; medium armor caps its positive contribution at +2 but still applies negative Dexterity; heavy armor adds no Dexterity. A shield adds +2 where the selected defense permits it. Barbarian and Monk Unarmored Defense are separate formulas. Monk defense requires no shield. Natural armor allows a chosen fixed base and optional Dexterity. Mage Armor is selected only while active. Add magic and temporary adjustments through Other AC bonus. Custom defenses can keep recorded AC.

Choosing a formula does not equip an item, grant proficiency, cast a spell, or grant a class feature. Verify that the character can use it.

## Passive Perception

Automatic passive Perception is 10 + Wisdom modifier + the applicable Perception proficiency bonus + other bonuses. Training supports none, half proficiency, proficiency and expertise. Proficiency scales with total character level. Situational advantage adds 5 and disadvantage subtracts 5; use Normal when they cancel or do not apply. A custom passive score is available.

## Notes and transfers

Character cards and shared sheets show passive Perception. DM note exports include readable stat explanations, feature reminders, choices to check, and DM annotations. Structured annotations and older imported records display labeled text; original stored data is preserved. Internal record IDs and unused source catalogs are omitted from this readable view.

Calculation settings survive normal saves, party/campaign exports and full-workspace backups. Class feature, equipment and spell effects outside the supported formulas remain explicit table choices.

## Player invites

New standalone player forms use the same offline calculator as the DM editor. Players choose average or recorded HP, armor or defense, a shield, Perception training, and explicit bonuses. The form previews derived values as scores are assigned and includes its calculation settings in the downloaded character file. Import recalculates these values before the DM reviews the character. New submissions start at full HP. Older player forms without calculation settings default to class-average HP and unarmored AC for recognized classes; custom classes keep recorded HP. The DM should check all defense and training choices. Forms generated before this release need to be regenerated to show the new controls.
