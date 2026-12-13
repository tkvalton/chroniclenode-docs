<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# BuildSizeEditor

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The Build Size tab of the Assets: scans the project and shows what it weighs and where it could weigh less (BuildSizeReport): by kind and folder, the largest files, duplicates, oversize textures, sounds with a smaller import setting, and the files nothing uses. Changes nothing in the project except the *always include* list (a project setting). The report can be saved as Markdown. Its last pages: Import profiles (ImportProfilesPanel) previews and applies smaller import settings per kind of sound and texture, only with a profile the developer chooses (Safe, Balanced, Small or the project's own; none is chosen for you) and only for the rows they apply, and Texture streaming (TextureStreamingPanel) lists the textures of the in-game 3D objects and switches them to Godot 4.8's streamed import and back.

## Variables

| | | |
|---|---|---|
| `ProfilesPanel` | [profiles_panel](#var-profiles-panel) |  |
| `StreamingPanel` | [streaming_panel](#var-streaming-panel) |  |

## Methods

| | |
|---|---|
| `void` | [open_import_profiles](#method-open-import-profiles)( `scope: Dictionary` ) |

## Constants

- `String` **REPORT_PATH** = `"res://build_size_report.md"`
- `const` **StreamingPanel** = `preload("res://addons/chroniclenode/editor_components/editors/assets/texture_...`
- `const` **ProfilesPanel** = `preload("res://addons/chroniclenode/editor_components/editors/assets/import_p...`

## Variable descriptions

### ProfilesPanel profiles_panel {#var-profiles-panel}

The Import profiles page

### StreamingPanel streaming_panel {#var-streaming-panel}

The Texture streaming page

## Method descriptions

### void open_import_profiles( scope: Dictionary ) {#method-open-import-profiles}

Shows the Import profiles page on a folder (&#123;"folder": "res://..."&#125;), an album (&#123;"album": ...&#125;) or the whole project (&#123;&#125;) and previews it if a profile is chosen, else asks for one (the Optimise buttons)

