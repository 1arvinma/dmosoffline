# DMOS Offline 1.9.0

[![Downloads](https://img.shields.io/github/downloads/1arvinma/dmosoffline/total)](https://github.com/1arvinma/dmosoffline/releases)
[![Give feedback](https://img.shields.io/badge/Give_feedback-GitHub_Issues-aaca79)](https://github.com/1arvinma/dmosoffline/issues/new/choose)

An offline campaign manager for Windows and Android, with a browser version for development.

- Table opens your campaign with party HP, quick character tools, initiative, active scene notes and one-tap navigation.
- Immediate local saves for actions and fast autosave for Table notes.
- Journal note uploads and drops (text, Markdown, Journal JSON), pasted text, scene creation and Android Share to DMOS.
- Campaigns, party sheets, combat, journals, dice and generators.
- Phone navigation tabs and a balanced dice/music dock with expandable dice tools.
- Automatic HP, armor class and passive Perception, with recorded/custom overrides.
- Quick character rolls, tracked spell slots and resources, death saves, concentration checks, and short/long rests.
- Undo recent saved actions and send feedback with optional screenshots.
- Readable DM reminders and imported character details.
- Session Board with Prepare, Ready and Played columns.
- Player forms and 5e Companion character imports.
- Local books, PDF search and optional content packs.
- Character-sheet download, sharing and printing.
- Device music controls and local backups.

## Install or update

Download **Windows Setup** or the **Android APK** from [Releases](https://github.com/1arvinma/dmosoffline/releases). Export a full workspace backup, close DMOS, then install the update over the existing app. Keep Android app storage intact. [Upgrade guide](docs/UPGRADING.md).

## Help shape DMOS

Testing DMOS at your table? [Share feedback, report a bug, or suggest a feature](https://github.com/1arvinma/dmosoffline/issues/new/choose). Tell us your app version, Windows or Android, what worked, and what got in the way. Feedback on phone usability, player invites, imports, character calculations and running real sessions is especially useful.

Use a made-up example when a report needs a character or campaign. Check [existing reports](https://github.com/1arvinma/dmosoffline/issues) before opening a new one. Contributions are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md) and the [community guidelines](CODE_OF_CONDUCT.md).

The download counter counts GitHub release asset downloads, including repeat downloads; it is not a count of players or active installations.

## Party files

Use **Export party** on Overview or Party to save the active party. **Import party** on Overview creates a campaign copy; **Party â†’ Import character files** adds selected characters to the current party. Party files include character notes and DM annotations; review them before sharing.

Players can send a 5e Companion `.cah` export instead of completing a new form. Review final ability scores, HP and AC before adding the character. [Import guide](docs/COMPANION-IMPORT.md).

## Books and content packs

Use **Books & rules â†’ Add PDF books** for PDFs, or **Content packs â†’ Import content ZIP** for prepared packs. Content is indexed locally. Keep original PDF/ZIP files for moving your library to another device. [Content-pack guide](docs/CONTENT-PACKS.md).

## Credits and licenses

**EF Alpha Races / The EverChanging EverFlame** is original work in progress by **Quest LLC / quest.rasht**. **Artwork by Mopodraws.** EF content and artwork: CC BY 4.0.

Application code: Unlicense. SRD 5.1 and SRD 5.2.1: CC BY 4.0. Dependencies retain their separate licenses. See [ATTRIBUTION.md](ATTRIBUTION.md) and [EF-LICENSE.md](content/EF-LICENSE.md).

## Development

Source checkouts require Node 22+, Python 3.11+ and PowerShell. Prepare generated content and the PDF viewer before starting:

```powershell
python -m pip install -r requirements.txt
python scripts/prepare_content.py --download
node scripts/prepare-viewer.cjs
node scripts/assemble.cjs
node scripts/serve.cjs
```

The preparation step downloads dependencies and references. Prepared application files operate offline. An existing EF PDF can be supplied with `--ef-pdf PATH`.

Windows packaging: `node scripts/package-windows.cjs`, then compile `native/windows/installer.iss` with Inno Setup. Android packaging requires JDK 17+, SDK platform 36 and build-tools 35.0.0; see `scripts/build-android.ps1`. Release metadata is maintained in `release.json`.

Run `node --test tests/*.test.cjs` and `python scripts/audit_release.py` before packaging.

## Data and support

Campaigns are stored locally. Use full workspace backups for recovery and device transfers. Exports are not encrypted. Sheet sharing uses the operating system's clipboard or share chooser. Media controls operate the device's active player; support varies by player.

Report reproducible bugs through [GitHub Issues](https://github.com/1arvinma/dmosoffline/issues). Use fictional examples in reports.
