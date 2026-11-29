# Import 5e Companion characters

Players can send their existing 5e Companion character export (`.cah`) instead of filling in a DMOS player form. This is a local file import, not a connection to their Companion account.

1. Export/share the character from 5e Companion and send its `.cah` file to the DM.
2. In DMOS, open the intended campaign, then Party → Import character files. Select one or more `.cah` / DMOS JSON files. On desktop, `.cah` files may also be dropped onto Party.
3. Review the ancestry, class/subclass, level, six scores, health and armor. The export's base values and selected ancestry AC are shown. Confirm the final values against the original character sheet; the adapter does not infer armor formulas, automatically apply ancestry bonuses, or assume whether a base HP field includes Constitution.
4. Select the characters, check the review confirmation, and choose Add selected to party. Existing party members remain intact. Duplicate names start unchecked.

Mapped fields: name, ancestry name, class and subclass (including multiclass assignments), level, scores, HP, temporary HP, XP, base walking speed, simple named conditions, remaining spell slots and named resource counters. Player/backstory notes, alignment/background, equipment names and quantities, coins, spell names and annotations, selected feature names and proficiencies are kept in character notes. These are references rather than automated equipment/spell rules. Spell descriptions, unused class/race catalogs, portraits and image links are not imported or fetched. Note/resource length limits are reported in the preview; keep the original export.

Supported input is the JSON-based character `.cah` shape with `jsonType: character` and class `jobs`, including JSON-encoded class/race definitions. Other Companion export types and invalid/out-of-range values are rejected. Characters above DMOS's level 20 limit are unsupported. Files are treated as data; imports never execute code or fetch remote links.

Imported characters use ordinary campaign storage and existing backups/exports. No additional permissions, services or dependencies were added. The public release contains only synthetic test fixtures, never a player's supplied file or character data.

Validation: 119 automated tests passed, covering encoded definitions, multiclass save/export round trips, zero HP, player notes/resources, range limits, explicit review and file-drop routing. A supplied export was checked through the actual preview and cancelled without adding it. At 360×640, the review body scrolled to its end and the action buttons remained inside the viewport. No physical-device import or installer upgrade is claimed.
