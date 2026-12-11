<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# BuildSizeEditor

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The Build Size tab of the Assets: scans the project and shows what it weighs and where it could weigh less (BuildSizeReport): by kind and folder, the largest files, duplicates, oversize textures, sounds with a smaller import setting, and the files nothing uses. Changes nothing in the project except the *always include* list (a project setting). The report can be saved as Markdown. Its last page, Texture streaming (TextureStreamingPanel), lists the textures of the in-game 3D objects and switches them to Godot 4.8's streamed import and back.

## Variables

| | | |
|---|---|---|
| `StreamingPanel` | [streaming_panel](#var-streaming-panel) |  |

## Constants

- `String` **REPORT_PATH** = `"res://build_size_report.md"`
- `const` **StreamingPanel** = `preload("res://addons/chroniclenode/editor_components/editors/assets/texture_...`

## Variable descriptions

### StreamingPanel streaming_panel {#var-streaming-panel}

The Texture streaming page

