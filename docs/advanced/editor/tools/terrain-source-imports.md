<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TerrainSourceImports

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The imports of the terrain's source textures, fitted to what the terrain uses. The terrain never draws its source textures: TerrainTextureLibrary reads each one with get_image(), resizes it to the Library texture size of the Terrain Settings, makes its own mip levels and (above 16 textures) compresses the arrays itself. So a source imported bigger than that size, with mip levels, or VRAM compressed (compressed twice: once on import, once again in the array) only makes the project and the export bigger, and the picture a little worse.

## Description

Fitting a source sets its import's size limit (process/size_limit) to the Library texture size (limit_for: a source more than twice as big is only halved by the import, the terrain's own Lanczos filter does the rest: the importer's cubic filter shimmers on fine detail when it shrinks a picture more than twice), turns its mipmaps off and sets the compression its kind of map needs (RECOMMENDED_MODE; a TerrainTextureDefinition can choose another one or keep its files as they are: source_import). The PNG files are not touched, so a larger Library texture size later only needs the fit again. A source that a 3D object other than the terrain uses too (a world asset's material) is left alone by the project-wide fit: it is drawn there and needs its size and mip levels. Used by the Terrain Settings tab, the Terrain Textures tab and the Texture streaming page of Build Size.

## Methods

| | |
|---|---|
| `int` | [limit_for](#method-limit-for)( `source: Vector2i, size: int` ) *static* |
| `Vector2i` | [source_size](#method-source-size)( `path: String` ) *static* |
| `int` | [target_mode](#method-target-mode)( `definition: TerrainTextureDefinition, map: String` ) *static* |
| `Array[Dictionary]` | [check_definition](#method-check-definition)( `definition: TerrainTextureDefinition, size: int` ) *static* |
| `PackedStringArray` | [definition_messages](#method-definition-messages)( `definition: TerrainTextureDefinition, size: int` ) *static* |
| `Array[String]` | [fit_definition](#method-fit-definition)( `definition: TerrainTextureDefinition, size: int` ) *static* |
| `Dictionary` | [plan](#method-plan)( `size: int, groups: Array = [], check_shared: bool = true` ) *static* |
| `Array[String]` | [paths_of](#method-paths-of)( `entries: Array` ) *static* |
| `String` | [describe_plan](#method-describe-plan)( `found: Dictionary, size: int` ) *static* |
| `bool` | [is_fitted](#method-is-fitted)( `import_text: String, size: int, mode: int = -1` ) *static* |
| `String` | [fitted_text](#method-fitted-text)( `import_text: String, size: int, mode: int = -1` ) *static* |
| `Array[String]` | [fit](#method-fit)( `entries: Array, size: int` ) *static* |
| `void` | [reimport](#method-reimport)( `paths: Array[String]` ) *static* |

## Constants

- `const` **Scan** = `preload("res://addons/chroniclenode/editor_components/utility/texture_streami...`
- `String` **SIZE_KEY** = `"process/size_limit"`
- `String` **MIPMAPS_KEY** = `"mipmaps/generate"`
- `String` **MODE_KEY** = `"compress/mode"`
- `String` **QUALITY_KEY** = `"compress/lossy_quality"`
- `String` **NORMAL_KEY** = `"compress/normal_map"` - Godot's normal map import flag: "Enable" also renormalizes the shrunk picture (the terrain makes its own normal maps from the plain picture), and only matters for VRAM compression
- `String` **DETECT_3D_KEY** = `"detect_3d/compress_to"` - Godot switches a texture it sees in a 3D material to VRAM compressed by itself (detect 3D): off for a fitted source, so it keeps the compression it was given
- `int` **MODE_LOSSLESS** = `0` - The compression modes of Godot's texture importer (compress/mode)
- `int` **MODE_LOSSY** = `1`
- `int` **MODE_VRAM** = `2`
- `Dictionary` **MODE_NAMES** = `{0: "Lossless", 1: "Lossy", 2: "VRAM compressed", 3: "VRAM uncompressed", 4: ...`
- `Dictionary` **MAP_KINDS** = `{"albedo": "colour", "emission_map": "colour", "normal": "normal", "roughness...` - The kind of picture each map of a TerrainTextureDefinition is: colour (seen as it is), normal (directions: lighting) or data (numbers: roughness, occlusion, height, subsurface)
- `Dictionary` **MAP_NAMES** = `{"albedo": "albedo", "emission_map": "emission texture", "normal": "normal ma...` - The names of the maps for messages
- `Dictionary` **RECOMMENDED_MODE** = `{"colour": MODE_LOSSLESS, "normal": MODE_LOSSLESS, "data": MODE_LOSSLESS}` - The compression a source should be imported with, by kind (measured on the demo's 73 sources, see docs/systems/texture-streaming-tests.md): lossless keeps the picture exactly and, at the Library texture size without mip levels, is already small. Lossy (WebP) is kept for colour maps a developer chooses it for (source_import = Lossy); normal and data maps stay lossless (lossy blocks show as bumps in the lighting and steps in the height blend)
- `float` **LOSSY_QUALITY** = `0.9` - The quality of a Lossy colour source (WebP, 0 to 1)
- `int` **CHOICE_RECOMMENDED** = `0` - source_import of a TerrainTextureDefinition
- `int` **CHOICE_LOSSLESS** = `1`
- `int` **CHOICE_LOSSY** = `2`
- `int` **CHOICE_KEEP** = `3`

## Method descriptions

### int limit_for( source: Vector2i, size: int ) {#method-limit-for}

The size limit a source of this size gets for this Library texture size: the size itself, or half the source when the source is more than twice as big (see the top).

### Vector2i source_size( path: String ) {#method-source-size}

The size of the picture in the file itself (not the import): read from the header of a PNG, else from the picture (kept per file and time it changed).

### int target_mode( definition: TerrainTextureDefinition, map: String ) {#method-target-mode}

The compression a map of this texture should be imported with (-1 = keep the one it has: Keep as imported).

### Array[Dictionary] check_definition( definition: TerrainTextureDefinition, size: int ) {#method-check-definition}

The map files of this texture and how each is imported: [&#123;map, path, kind, width, height, mode, mipmaps, size_limit, target, oversize (how many times the pixels of the size the terrain uses, 1 = not bigger), fitted&#125;]. Maps that are not files (made in the editor, or not set) are left out. `size` is the Library texture size.

### PackedStringArray definition_messages( definition: TerrainTextureDefinition, size: int ) {#method-definition-messages}

The warnings of the Terrain Textures tab for this texture (empty = its files are imported the way the terrain uses them).

### Array[String] fit_definition( definition: TerrainTextureDefinition, size: int ) {#method-fit-definition}

Fits the map files of this texture (size limit, no mip levels, its compression) and gives the paths that changed (the editor reimports them). Nothing for Keep as imported.

### Dictionary plan( size: int, groups: Array = [], check_shared: bool = true ) {#method-plan}

What fitting every terrain source to this size would do: &#123;"fit": [&#123;path, mode, texture&#125;] not fitted yet, "fine": paths already fitted, "shared": paths a 3D object other than the terrain uses (left alone), "kept": paths of textures set to Keep as imported, "bytes": what the ones to fit weigh as imported now&#125;. `groups` as in TextureStreamingScan.scan (the default: the toolkit's folders); `check_shared` false skips that scan (a few seconds on a big project).

### Array[String] paths_of( entries: Array ) {#method-paths-of}

The paths of plan()["fit"] (for lists and messages)

### String describe_plan( found: Dictionary, size: int ) {#method-describe-plan}

A line for the Terrain Settings: how many sources would change, and what they weigh as imported now.

### bool is_fitted( import_text: String, size: int, mode: int = -1 ) {#method-is-fitted}

Is this import fitted: its size limit is the size, it makes no mip levels and (mode &gt;= 0) it has that compression?

### String fitted_text( import_text: String, size: int, mode: int = -1 ) {#method-fitted-text}

The text of the `.import` file with the size limit, no mip levels and (mode &gt;= 0) that compression; every other line as it was (Godot rewrites the [remap] part when it imports).

### Array[String] fit( entries: Array, size: int ) {#method-fit}

Rewrites the `.import` files of these sources (&#123;path, mode, limit&#125; each; mode -1 keeps the compression, no limit = limit_for the file) and gives the paths that changed (the editor reimports them: see reimport).

### void reimport( paths: Array[String] ) {#method-reimport}

Reimports these files in the editor (nothing outside it)

