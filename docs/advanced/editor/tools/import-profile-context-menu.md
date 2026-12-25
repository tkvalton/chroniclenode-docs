<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ImportProfileContextMenu

**Inherits:** `EditorContextMenuPlugin`

The Optimize entry of the FileSystem dock's right-click menu on a folder: it opens Assets &gt; Build Size &gt; Import profiles on that folder, where the developer chooses a profile and previews what it would change and save there (no profile is chosen for you, and nothing changes until it is applied on the page). Added by the toolkit's plugin.

## Variables

| | | |
|---|---|---|
| `Node` | [main_view](#var-main-view) |  |

## Methods

| | |
|---|---|
| `String` | [folder_of](#method-folder-of)( `paths: PackedStringArray` ) *static* |

## Constants

- `String` **LABEL** = `"Optimize imports (Build Size)..."`

## Variable descriptions

### Node main_view {#var-main-view}

The plugin's main view (GameEditorMainView), which goes to the page

## Method descriptions

### String folder_of( paths: PackedStringArray ) {#method-folder-of}

The folder of a right-click: one folder (a path ending in "/"), never the addons

