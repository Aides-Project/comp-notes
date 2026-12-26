# Notes

## Overview

Keep meeting notes, study notes and other writing in an Aides workspace.
Tag a note to find it later, link it to a source document or share selected
fields in one Chat.

The signed catalog version, Notes 1.0.0, stores notes in Aides. The unreleased
1.2.0 build calls this page **Aides Notes** and adds a separate **Apple Notes**
page. Each page has its own binding. Adding a source does not copy, merge or
synchronize existing notes.

## Features

- Write and preview multiline notes. Filter by title, body or tags.
- Link a note to a specific version of an authorized document. Editing the
  note preserves that reference.
- Review a note before including its title, body and tags in one Chat.
  The source pointer stays out of the reference. Nothing goes into memory
  automatically.
- Use the native interface in English or Simplified Chinese.

### Chat previews in the unreleased build

- Aides Notes and Apple Notes use separate, read-only cards on the device
  where you asked. Each card expires. Viewing a card does not start a search,
  open Notes, attach a reference or save a copy.
- For example, ask “Which Aides notes mention optics?” The preview can show
  titles and permitted note text. Long text may be omitted. Check the
  original before relying on a partial result.
- Search Apple Notes to see matching unlocked titles and modification dates.
  Ask to read a specific result separately to see its permitted text.
  A search can have more pages even when the current page is empty.
- To make a separate copy, select the text yourself and review its
  destination. Apple Notes results never automatically populate the Aides
  dataset. Open the corresponding page for edits.

### Apple Notes in the unreleased build

- Choose **Browse folder** or search titles and text. Continue to the next page
  even if this page has no matches. Locked notes stay hidden. Shared folders are
  read-only. Choose an entry to read its plain text. **Open on Mac** needs
  separate confirmation and brings Notes to the front on the selected device.
- To start a note, enter plain text with the title on the first line. To save a
  copy, select only the desired text and review the new note and destination.
  The original remains in place.
- Editing replaces the complete plain text. Appending takes only a new
  paragraph. Both require a fresh read of the same note, the current title and
  the revision. When a note changes, compare the latest text with your draft and
  review again. The combined text must fit within 65,536 UTF-8 bytes.
- Shared notes, rich formatting, handwriting, attachments, scans, tables,
  checklists and truncated previews are read-only. You can save a selected
  excerpt as a new plain note in a writable folder. Never replace the original
  to simplify its formatting.
- Approve changes individually. A verified result confirms readback on the
  selected Mac. Its account may sync changes to other devices separately. If a
  result is unknown, check Notes on that Mac before submitting again.

## Getting started

1. Install **Notes** from the signed official catalog in Aides. Add it to an Area.
2. Select a dedicated workspace dataset and grant the page permission to list
   and save notes. You can leave Apple Notes unbound in the development build.
3. Open **Notes**, choose **New note** and enter a title and body. Add
   comma-separated tags or select a **Source document** if needed.
4. Check the preview, choose **Save** and review the change. Find the saved
   note by filtering for its title or a tag.

## Examples

- For a study note, enter `Light` as the title and `physics, optics` as the
  tags. Write a paragraph about refraction, select an authorized lab report
  and save. Filter by `optics` to find the note again.
- To discuss it in Chat, select the note, review the fields and ask
  “Turn this paragraph into two review questions.” The reference includes
  the paragraph without attaching the lab report.

## Requirements

- Notes 1.0.0 requires Aides 0.8.0 or later. Workspace notes need no separate
  account. On Aides 0.8.0, keep Notes 1.0.0.
- The 1.2.0 development build requires Aides 0.8.3 or later with
  `chatSummary:1`. Apple Notes also needs Apple host capability v1. Both
  versions use schema 1 and presentation 4.
- To try Apple Notes in that build, select the Notes account and folder on
  one authorized Mac. Give folders distinct labels if their names are
  ambiguous. If the Mac is locked, offline or no longer authorized, restore
  access there and refresh.

## Permissions

- Grant `list` to read workspace notes, `save` to create or edit them and
  `delete` only to remove a note. Grant agent operations separately. Select
  an authorized source collection to link documents.
- Use the current list revision and record version when editing or deleting
  a record. On conflict, reload and compare the changes. Check the receipt
  after an uncertain submission before trying again.
- In the development build, Apple Notes needs a separate folder binding.
  Grant only the actions you need and allow Automation on the selected Mac
  if prompted. Opening a note there requires confirmation from the page.
  Review each write and its destination because the account may sync changes.
- Unbinding or uninstalling Notes leaves the workspace dataset and Apple
  originals in place. The notes collection remains at version 1. Reuse the
  original dataset and review grants when upgrading.

## Development

Use Node.js 24.12 or later. The published workflow pins predate Chat cards.
For local testing, use a reviewed components checkout with `chatSummary:1`
support in `.aides-tools`. Update all workflow pins together once those
tools are published and reviewed. Run the following from the repository root.

~~~sh
export AIDES_COMPONENT_CLI="$PWD/.aides-tools/cli/index.mts"
node .aides-tools/cli/index.mts inspect
node .aides-tools/cli/index.mts validate
node .aides-tools/cli/index.mts locales
node .aides-tools/cli/index.mts test component test/fixtures/contracts.json
node .aides-tools/cli/index.mts test component test/fixtures/contracts-chat.json
node --test test/*.test.mjs
node .aides-tools/cli/index.mts package
node .aides-tools/cli/index.mts verify dist/notes-1.2.0.zip dist/notes-1.2.0.zip.sha256
~~~

For the following checks, set `AIDES_DESKTOP` and `AIDES_DEBUG_SERVER` to
absolute paths of isolated debug builds. Use only synthetic records in a
disposable workspace.

~~~sh
node .aides-tools/cli/index.mts preview component views/notes.json normal test/preview.json en
node .aides-tools/cli/index.mts preview component views/apple-notes.json normal test/apple-preview.json en
node .aides-tools/cli/isolated.mts dist/notes-1.2.0.zip test/isolated.json
~~~

Repeat both previews with `zh-Hans` and the empty, denied and error states.
The Apple preview starts empty and performs no reads. The local host case
checks the original notes page and dataset retention. To check an upgrade,
pass the path to a verified 1.0.0 archive as the final argument to the
isolated command.

See the [public specification](https://github.com/Aides-Project/components/tree/828107a216a45b46ed651277db66817246dd186d/specifications/v1)
and the [isolated developer flow](https://github.com/Aides-Project/components/blob/828107a216a45b46ed651277db66817246dd186d/docs/development.md#reproduce-an-isolated-installation).
Use ZIPs only for isolated checks. Official GitHub Releases describe versions.
Install production builds through the signed catalog in Aides.

## Contributing

Follow the [contribution guide](CONTRIBUTING.md) and [development checklist](AGENTS.md).
Include a synthetic regression case, permission and compatibility changes
and the verified package digest in your pull request. Keep generated archives
out of Git and record user-facing changes in the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE). Retain the copyright and permission notice in copies.
