# Joplin Plugin - Spoilers blocks

Collapsible spoiler blocks for Joplin notes: a title that expands to show the body, in eight Bootstrap-style colors. The blocks follow the Joplin light and dark themes.

> **This is a fork.** Based on *Spoilers* by Martin Korelič ([martinkorelic/joplin-plugin-spoilers](https://github.com/martinkorelic/joplin-plugin-spoilers)), which declares the MIT license. This fork keeps only the spoiler block, restyles it and changes how it is inserted. See [Changes from the original plugin](#changes-from-the-original-plugin).

**Note**: Requires Joplin 2.9 or newer. Tested with Joplin 3.7.

![Spoiler blocks](https://raw.githubusercontent.com/agteamdev/joplin-plugin-spoiler-blocks/main/docs/screenshot-overview.png)

## Features

- **Spoiler blocks:** a title that expands to show a body with full Markdown: lists, code, links, images and nested blocks.
- **Colors:** `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light` and `dark`. Pick one in the dialog or write the name after `:[`.
- **Insert dialog:** title, color and content in one window. Selected text goes into the content field.
- **Themes:** the blocks follow the Joplin light and dark themes.
- **Rich Text editor:** the `:[ ]:` markup is kept when you switch editors. Blocks are always shown expanded there.
- **Desktop and mobile.** On mobile a block is inserted without the dialog.
- Dialog texts in English and Russian, following the Joplin language.

## Screenshots

![Insert dialog](https://raw.githubusercontent.com/agteamdev/joplin-plugin-spoiler-blocks/main/docs/screenshot-dialog.png)

![All colors, expanded](https://raw.githubusercontent.com/agteamdev/joplin-plugin-spoiler-blocks/main/docs/screenshot-colors.png)

![A block with a list, code and a nested block](https://raw.githubusercontent.com/agteamdev/joplin-plugin-spoiler-blocks/main/docs/screenshot-example.png)

## Installation

### Via Joplin Plugin Directory

1. Open Joplin, then `Tools > Options > Plugins`
2. Search for `"spoiler blocks"`
3. Click Install
4. Restart Joplin

### Manual Installation

- Download `joplin.plugin.spoiler.blocks.jpl` from the [releases page](https://github.com/agteamdev/joplin-plugin-spoiler-blocks/releases)
- In Joplin open `Tools > Options > Plugins > Install from file` and select the file
- Restart Joplin

### Uninstall

- Open Joplin and navigate to `Tools > Options > Plugins`
- Find `Spoilers blocks`, press `Delete` to remove it or `Disable` to turn it off
- Restart Joplin

## Usage

### Insert a block

Press the `Spoiler block` button in the editor toolbar, or use the shortcut `Ctrl + Alt + P`.

A dialog opens with three fields: **Title**, **Color** and **Content**. If you selected text before opening it, the selection is placed into the Content field and replaced when you insert. After insertion you can edit the block directly in the note.

You can also write a block by hand:

```
:[
Spoiler title here...

Spoiler body text here...

]:
```

The empty line above and below the body is **required**. The title and body support Markdown formatting.

**Example**:
````
:[
3 ways to check if an Object has a property in JS

Using:
1. `hasOwnProperty()` method
2. `in` operator
3. Comparing with `undefined`
* * *
1) `hasOwnProperty()`
~~~js
const hero = {
  name: 'Batman'
};

hero.hasOwnProperty('toString'); // => false
~~~

]:
````

### Colors

Write the color name after `:[` on the first line:

```
:[ danger
Spoiler title here...

Spoiler body text here...

]:
```

Available colors: `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light`, `dark`.

- Without a color (or with `secondary`) the block keeps the default neutral look.
- Color names are not case sensitive. An unknown name is ignored and the default look is used.
- `light` and `dark` are solid colors; the others are tints that follow the Joplin theme.
- Nested blocks can have their own colors.
- On Joplin Mobile there is no dialog, so blocks are inserted with the default look. Add the color name by hand if you need one.

### Editing and the Rich Text editor

- **Markdown view and preview:** click the title to expand or collapse the block.
- **Rich Text editor:** blocks are always shown expanded.
- To change a block, edit its text in the Markdown editor (the lines between `:[` and `]:`).

## Custom styles

To change the look of the blocks, add the following to your `userstyle.css`:

```css
/* The whole block */
.spoiler-block {}

/* The clickable title row */
.summary-title {}

/* The expandable body */
.summary-content {}

/* A color variant of the block */
.spoiler-block.spoiler-danger {}
```

Variant classes are `.spoiler-primary`, `.spoiler-secondary`, `.spoiler-success`, `.spoiler-danger`, `.spoiler-warning`, `.spoiler-info`, `.spoiler-light` and `.spoiler-dark`. The tint colors are set with the CSS variable `--sp-rgb`, for example `.spoiler-block.spoiler-danger { --sp-rgb: 200, 30, 60; }`.

### Exporting and printing

When printing or exporting, blocks are shown expanded and the arrow is hidden. To change this, use the following in your `userstyle.css`:

```css
@media print {

  /* Hides the arrow in the title */
  .summary-title::before {
    content: "";
  }

  /* Shows the body contents */
  .summary-content {
    display: block;
    animation: none;
  }

}
```

## Changes from the original plugin

- Inline spoilers (`%%spoiler%%`) are removed.
- The block is restyled: smaller, with colors that follow the Joplin theme.
- Blocks can use Bootstrap-style colors.
- A dialog for the title, color and content opens on insertion.
- The plugin is renamed to `Spoilers blocks` with the id `joplin.plugin.spoiler.blocks`.

Existing blocks in the `:[ ]:` format keep working. The full history is in the [changelog](CHANGELOG.md).

## Notes

- **There might be bugs.** Report them in the [issues of this repository](https://github.com/agteamdev/joplin-plugin-spoiler-blocks/issues).

## Credits

- Original plugin: Martin Korelič.
- Fork and changes: agteamdev.
