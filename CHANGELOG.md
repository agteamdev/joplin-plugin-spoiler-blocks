# Changelog

## 2.1.0

- **New:** Bootstrap-style colors for spoiler blocks: `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light` and `dark`. Write the name after `:[`, for example `:[ danger`. Blocks without a color look as before.
- **New:** color picker in the insert dialog.
- **New:** a block written as a fenced ` ```spoiler danger ` block (what the Rich Text editor's Edit dialog produces) keeps its color.
- Screenshots for the Joplin plugin website, a promo tile with a description, and an updated README.

## 2.0.2

- **Fixed (mobile):** the plugin did not load on Joplin Mobile ("This plugin doesn't support Joplin Mobile"). The manifest now declares desktop and mobile. The insert dialog is optional: where it is not available (mobile), a block is inserted from the selected text or default texts.
- Icon, category and promo tile for the Joplin plugin website.

## 2.0.1

- Dialog texts follow the Joplin language (English and Russian). The dialog buttons use Joplin's own translated labels.
- The toolbar icon is now an eye with a slash.
- The package is prepared for npm publishing, and the repository URL is updated after the rename.

## 2.0.0

- First release of this fork of Spoilers by Martin Korelič.
- **Removed:** inline spoilers (`%%text%%`).
- Restyled block: smaller, with colors that follow the Joplin light and dark themes.
- A dialog for the title and content opens on insert.
- The Rich Text editor keeps the `:[ ]:` markup. Blocks are always shown expanded there.
- Renamed to `Spoilers blocks`, id `joplin.plugin.spoiler.blocks`.
