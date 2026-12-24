<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TerrainConfigEditor

**Inherits:** [ConfigEditor](/advanced/editor/settings/config-editor) < [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The Terrain Settings tab (Game Settings): the TerrainConfig of the project. What is stored with the painting (slots per chunk, painting resolution, library texture size), the limits (the farthest the terrain is drawn, 16-bit painting) and what Low, Medium, High and Ultra terrain detail mean. The player's own choices (view distance, terrain detail) are in the Game Settings tab. See docs: Game Settings &gt; Terrain Settings.

## Variables

| | | |
|---|---|---|
| `String` | [config_path](#var-config-path) | `CONFIG_PATH` |

## Constants

- `String` **CONFIG_PATH** = `TerrainConfig.CONFIG_PATH`
- `const` **SourceImports** = `preload("res://addons/chroniclenode/editor_components/utility/terrain_source_...`

## Variable descriptions

### String config_path = CONFIG_PATH {#var-config-path}

The file the tab reads and saves (a test gives it one of its own, before the tab enters the tree: other suites read the project's)

