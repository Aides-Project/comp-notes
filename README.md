# Notes

[简体中文](README.zh-Hans.md)

## Overview

Keep meeting notes, study notes and other writing in an Aides workspace.
Tag a note to find it later, link it to a source document or share selected
fields in one Chat.

The signed catalog version, Notes 1.0.0, stores notes in Aides. The unreleased
1.3.0 build adds **Apple Notes** and **OneNote** alongside **Aides Notes**. Each page has its own binding. Adding a source does not copy, merge or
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

### OneNote in the local build

Use the OneNote page to find a title in a selected section, read text, create a page, append meeting notes or replace one plain paragraph. The preview shows the original location, proposed text and whether the notebook is shared. Chat can guide you to the page. No OneNote text is sent to Chat or displayed on the dashboard.

A reviewed OneNote sign-in is still pending. Until then, the Aides and Apple sources remain separate and available under their own permissions.

## Getting started

1. Install **Notes** from the signed official catalog in Aides. Add it to an Area.
2. Select a dedicated workspace dataset and grant the page permission to list
   and save notes. You can leave Apple Notes unbound in the development build.
3. Open **Notes**, choose **New note** and enter a title and body. Add
   comma-separated tags or select a **Source document** if needed.
4. Check the preview, choose **Save** and review the change. Find the saved
   note by filtering for its title or a tag.

### Connect another source

1. In Area settings choose Notes and add a separate OneNote connection under Accounts when available. Start with read access. Verify the account and tenant before continuing.
2. Set the single resource to \`directory\` for a list of notebook names and IDs. In the OneNote page, copy one exact notebook ID. Replace \`directory\` in the resource setting with that ID. Use a separate binding for another notebook.
3. Choose a top-level section and optionally filter page titles. Select a page by ID, especially when titles match. Expand **More results** and enter the next offset in the corresponding field. Reset offsets and selections before changing sources or filters. Refresh to return to the original text. The location shows the notebook, section, title and page ID for finding the original in OneNote.
4. For a change, request write permission and enable preview and the desired action. In **Write in OneNote**, review a new page or an append. To replace one paragraph, select an editable row and compare the old and new text. Check who can see the change. Approve one operation and check the verified receipt.

## Examples

- For a study note, enter `Light` as the title and `physics, optics` as the
  tags. Write a paragraph about refraction, select an authorized lab report
  and save. Filter by `optics` to find the note again.
- To discuss it in Chat, select the note, review the fields and ask
  “Turn this paragraph into two review questions.” The reference includes
  the paragraph without attaching the lab report.

- Choose a OneNote team section and search for “Weekly review”. Check the ID of the intended meeting page, then preview the addition “Review the budget on Friday”. If another person edited the page, refresh and compare again.
- “怎样把会议纪要追加到指定的 OneNote 页面？” Chat explains how to open the native page and review the change yourself.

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

- OneNote needs a separate approved Microsoft account in the global cloud, network access and a notebook available through [Microsoft Graph](https://learn.microsoft.com/en-us/graph/api/onenote-list-pages?view=graph-rest-1.0). Organization policies, subscription costs and service throttling can apply. There is no component fee. After a rate limit, wait before refreshing.
- Lists return up to 16 choices. A reading window contains up to 40 blocks. Pages over 1 MiB, unsupported markup and very long paragraphs may require opening the original. Plain changes are limited to 8,192 UTF-8 bytes. Use OneNote for nested sections, rich editing, files and images.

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

- OneNote uses delegated Microsoft OAuth with PKCE and identity and renewal scopes \`openid\`, \`offline_access\` and \`User.Read\`. Start with \`Notes.Read\`, then add \`Notes.ReadWrite\` for preview and edits. No Outlook or OneDrive credentials are reused. The host blocks attachment access, background sync, indexing, model use, storage and automated OneNote actions.
- Graph [creates pages](https://learn.microsoft.com/en-us/graph/onenote-create-page) and [updates individual elements](https://learn.microsoft.com/en-us/graph/onenote-update-page). Collaborators may see changes. Another change can occur between the final check and submission. On conflict reload and compare. If a receipt is missing, inspect the original before deciding whether to try again.
- Disconnect in Accounts and revoke app consent at Microsoft. Contact your administrator for blocked organizational consent. Keep disabled actions off during upgrades. To roll back, remove the new binding, restore a compatible prior package and select your original dataset again. Existing remote edits remain.

## Development

Use Node.js 24.12 or later and the [pinned component tools](.github/workflows/check.yml) with `chatSummary` v1 and `ecosystemServices` v2 support. Run these commands from the repository root.

~~~sh
git clone https://github.com/Aides-Project/components.git .aides-tools
git -C .aides-tools checkout --detach "$(awk -F@ '/uses: Aides-Project/{print $2}' .github/workflows/check.yml)"
export AIDES_COMPONENT_CLI="$PWD/.aides-tools/cli/index.mts"
node .aides-tools/cli/index.mts inspect
node .aides-tools/cli/index.mts validate
node .aides-tools/cli/index.mts locales
node .aides-tools/cli/index.mts test component test/fixtures/contracts.json
node .aides-tools/cli/index.mts test component test/fixtures/contracts-chat.json
node .aides-tools/cli/index.mts test component test/fixtures/contracts-onenote.json
node --test test/*.test.mjs
node .aides-tools/cli/index.mts publication check --version 1.3.0
node .aides-tools/cli/index.mts package
node .aides-tools/cli/index.mts verify dist/notes-1.3.0.zip dist/notes-1.3.0.zip.sha256
~~~

For the following checks, set `AIDES_DESKTOP` and `AIDES_DEBUG_SERVER` to
absolute paths of isolated debug builds. Use only synthetic records in a
disposable workspace.

~~~sh
node .aides-tools/cli/index.mts preview component views/notes.json normal test/preview.json en
node .aides-tools/cli/index.mts preview component views/apple-notes.json normal test/apple-preview.json en
node .aides-tools/cli/index.mts preview component views/onenote.json normal test/onenote-preview.json en
node .aides-tools/cli/isolated.mts dist/notes-1.3.0.zip test/isolated.json
~~~

Repeat all three previews with `zh-Hans` and the empty, denied and error states.
The Apple preview starts empty and performs no reads. The local host case
checks the original notes page and dataset retention. To check an upgrade,
pass the path to a verified 1.0.0 archive as the final argument to the
isolated command.

See the [public specification](https://github.com/Aides-Project/components/tree/62a415fbe88026cf3556d43ffaf778fe7aac7020/specifications/v1)
and the [isolated developer flow](https://github.com/Aides-Project/components/blob/62a415fbe88026cf3556d43ffaf778fe7aac7020/docs/development.md#reproduce-an-isolated-installation).
Use ZIPs only for isolated checks. Official GitHub Releases describe versions.
Install production builds through the signed catalog in Aides.

## Contributing

Follow the [contribution guide](CONTRIBUTING.md) and [development checklist](AGENTS.md).
Include a synthetic regression case, permission and compatibility changes
and the verified package digest in your pull request. Keep generated archives
out of Git and record user-facing changes in the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE). Retain the copyright and permission notice in copies.
