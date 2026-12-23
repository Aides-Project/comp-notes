# Notes

Choose **Aides Notes** for workspace records or **Apple Notes** for a folder on a specific Mac. Each page has its own binding. Adding a source does not copy, merge or synchronize existing notes.

## Aides Notes

Compose a multiline note, check its preview and optionally select an authorized document. The note keeps its own text, tags and a versioned pointer to the source. Editing preserves that pointer. Filter by title, body or tags. Only the selected title, body and tags can enter a single Chat after review. No automatic memory write occurs.

Select a dedicated dataset in one Area and grant only the needed operations. The view needs list for queries and save or delete for approved edits. Agent calls require a separate grant. Ask for the current list revision and record version before changing an existing row. On a conflict, reload and review the differences. After an uncertain submission inspect its receipt before another attempt. The workspace retains the dataset on removal. The notes collection remains at version 1. Reuse the original dataset when reviewing an upgrade.

## Apple Notes

On an authorized Mac, select the Notes account and folder during setup. Give the binding only the actions it needs. Allow Automation on that Mac if prompted. A folder with an ambiguous name needs a distinct label before it can be selected. If the Mac is locked, offline or no longer authorized, restore access there and refresh. A shared folder is read-only.

- Choose **Browse folder** or search titles and text. Continue to the next page even if this page has no matches. Locked notes stay hidden. Choose an entry to read its plain text. **Open on Mac** needs separate confirmation and brings Notes to the front on the selected device.
- To start a note, enter plain text with the title on the first line. To save a copy, select only the desired text and review the new note and destination. The original remains in place.
- Editing replaces the complete plain text. Appending takes only a new paragraph. Both require a fresh read of the same note, the current title and the revision. When a note changes, compare the latest text with your draft and review again. The combined text must fit within 65,536 UTF-8 bytes.
- Shared notes, rich formatting, handwriting, attachments, scans, tables, checklists and truncated previews are read-only. You can save a selected excerpt as a new plain note in a writable folder. Never replace the original to simplify its formatting.
- Approve changes individually. A verified result confirms readback on the selected Mac. Its account may sync changes to other devices separately. If a result is unknown, check Notes on that Mac before submitting again.

## Compatibility

Notes 1.1.0 requires Aides 0.8.1 or later, schema 1, presentation 4 and the Apple host capability v1. Production installations use the signed official catalog. On Aides 0.8.0 keep Notes 1.0.0. Review grants after upgrading. Removing a binding or uninstalling Notes leaves both the workspace dataset and Apple originals in place. You can leave Apple Notes unbound while using Aides Notes.

## Test offline

With Node 24.12+ and the reviewed components tools checkout under .aides-tools, run

~~~sh
node .aides-tools/cli/index.mts inspect
node .aides-tools/cli/index.mts validate
node .aides-tools/cli/index.mts test component test/fixtures/contracts.json
node --test test/*.test.mjs
node .aides-tools/cli/index.mts package
node .aides-tools/cli/index.mts verify dist/notes-1.1.0.zip dist/notes-1.1.0.zip.sha256
node .aides-tools/cli/index.mts preview component views/notes.json normal test/preview.json en
node .aides-tools/cli/index.mts preview component views/apple-notes.json normal test/apple-preview.json en
node .aides-tools/cli/isolated.mts dist/notes-1.1.0.zip test/isolated.json
~~~

Set AIDES_DESKTOP and AIDES_DEBUG_SERVER to absolute paths of isolated debug builds. The Apple preview starts empty and performs no reads. The local host case checks the original notes page and dataset retention. Pass an optional path to a verified 1.0.0 archive as the final argument of the isolated command to check upgrade installation. Repeat with zh-Hans and the empty, denied and error states. Test only synthetic records in a disposable workspace. Both reusable workflows must pin the same reviewed upstream commit supporting Apple v1 and presentation 4 before release. See [the public specification](https://github.com/Aides-Project/components/tree/main/specifications/v1).


## Reproduce the development checks

~~~sh
git clone https://github.com/Aides-Project/components.git .aides-tools
git -C .aides-tools checkout --detach "$(awk -F@ '/uses: Aides-Project/{print $2}' .github/workflows/check.yml)"
node .aides-tools/cli/index.mts validate
node .aides-tools/cli/index.mts locales
node .aides-tools/cli/index.mts test component test/fixtures/contracts.json
node --test test/*.test.mjs
node .aides-tools/cli/index.mts package
node .aides-tools/cli/index.mts verify dist/*.zip dist/*.sha256
~~~

Use a disposable debug AidesServer and the [isolated developer flow](https://github.com/Aides-Project/components/blob/45e231ea32c70aa662420b04540234324b89ae4a/docs/development.md#reproduce-an-isolated-installation) for ZIP checks. Production uses only the official signed catalog.
