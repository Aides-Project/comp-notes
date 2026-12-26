# Changelog

## 1.3.0

### Added

- Choose a OneNote notebook and section, find pages by title and read plain text.
- Preview a new page, append meeting notes or replace one plain paragraph with a verified receipt.
- Navigate between sources and find English and Simplified Chinese guidance in Chat.

### Security

- Keep Microsoft sign-in separate. Live access requires reviewed registration.
- Block active markup, external links, attachment retrieval and model access to OneNote.
- Check the selected account, original page, paragraph and draft again before submission.

### Upgrade

- Use Aides 0.8.3 or later with ecosystem services v2 and Chat summary v1. Keep your existing local dataset, Apple folder, references and disabled actions.
- Add OneNote only when needed. Removing it leaves the original notebooks unchanged.

## 1.2.0

### Added

- Preview Aides notes and Apple Notes in separate, temporary Chat cards.
- Search Apple Notes by title or text. See unlocked titles and modification dates, then choose a note separately to read its text.
- Bind a separate Apple Notes folder on one Mac.
- Browse, open and create notes. Save selected text as a copy.
- Edit or append to plain notes with a revision check.
- Add English and Simplified Chinese labels for review and conflict recovery.

### Security

- Keep cards read-only on the requesting device. Opening a card never copies a note into another dataset.
- Hide locked notes and protect shared, formatted, attached and incomplete originals.

### Upgrade

- This development build requires Aides 0.8.3 or later with Chat card support. Keep Notes 1.0.0 on earlier compatible hosts.
- Keep the Aides Notes dataset, local record operations and document pointers unchanged. Review grants and reuse your existing dataset.

## 1.0.0

### Added

- Create workspace notes with tags and filter them by title or text in English or Simplified Chinese. Select individual notes for a task. Each save checks the record version to prevent replacing a newer edit.
