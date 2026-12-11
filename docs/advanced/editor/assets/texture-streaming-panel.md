<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TextureStreamingPanel

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The Texture streaming page of the Build Size tab (Godot 4.8): lists the textures of the in-game 3D objects (characters, world assets, equipment, terrain, VFX; TextureStreamingScan) with their group, how they are imported (normal or streamed) and their size, and switches the ticked ones to *Texture2D Streamed* or back (it rewrites their `.import` files and reimports them). Terrain textures are shown but cannot be switched (the terrain copies them into texture arrays). It also shows the project settings of the feature, which need an editor restart.

## Methods

| | |
|---|---|
| `void` | [show_result](#method-show-result)( `result: Dictionary` ) |
| `String` | [summary_text](#method-summary-text)( `rows: Array` ) *static* |
| `Array[String]` | [ticked_paths](#method-ticked-paths)() |
| `Dictionary` | [switch_paths](#method-switch-paths)( `paths: Array, to_streamed: bool` ) |

## Constants

- `const` **Scan** = `preload("res://addons/chroniclenode/editor_components/utility/texture_streami...`
- `String` **METADATA_SECTION** = `"chronicle_node_texture_streaming"` - Where the import settings a texture had before it was streamed are kept (per machine, in the project metadata of the editor), so "back to normal" restores them
- `String` **METADATA_KEY** = `"saved_params"`
- `String` **ALL** = `"All"`

## Method descriptions

### void show_result( result: Dictionary ) {#method-show-result}

Shows the result of a scan (TextureStreamingScan.scan)

### String summary_text( rows: Array ) {#method-summary-text}

A line that counts the textures: how many, how many are streamed, how many cannot be, and what the streamed ones weigh

### Array[String] ticked_paths() {#method-ticked-paths}

The paths of the rows that are ticked (and shown)

### Dictionary switch_paths( paths: Array, to_streamed: bool ) {#method-switch-paths}

Rewrites the import of these textures and reimports them (in the editor)

