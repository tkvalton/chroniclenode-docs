<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TextureStreamingScan

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Godot 4.8 texture streaming for the textures of the in-game 3D objects: which textures the characters, equipment, world assets, terrain and VFX use, whether each is imported normally or as *Texture2D Streamed*, how big it is, and the switch between the two (it rewrites the `.import` file; the editor then reimports it).

## Description

Only 3D objects are looked at: the scan starts in the folders of the asset libraries (see default_groups) and follows the references of their scenes, resources, materials and imported models (ResourceLoader.get_dependencies). Scripts and shaders are not followed, and textures of the interface, of icons and of the editor (anything under res://addons/, a /ui/ or /icons/ folder, thumbnails, SVG files) are never listed. Streaming saves video memory, not download size: a streamed texture keeps only the mip levels the camera needs on the graphics card.

The terrain cannot stream: TerrainTextureLibrary copies its textures into Texture2DArrays when the world loads, and Godot has no streamed texture array. A texture only the terrain uses is listed as such and cannot be switched; one that a world asset uses too can be (the terrain still reads the full picture: StreamedTexture2D.get_image gives every mip level from the file). Tested in docs/systems/texture-streaming-tests.md.

## Methods

| | |
|---|---|
| `Array[Dictionary]` | [default_groups](#method-default-groups)() *static* |
| `Dictionary` | [scan](#method-scan)( `groups: Array = []` ) *static* |
| `Array[String]` | [dependencies_of](#method-dependencies-of)( `path: String` ) *static* |
| `bool` | [is_streamable_candidate](#method-is-streamable-candidate)( `path: String` ) *static* |
| `Dictionary` | [describe](#method-describe)( `path: String, group: String, used_by: String` ) *static* |
| `String` | [importer_of](#method-importer-of)( `import_text: String` ) *static* |
| `Vector2i` | [imported_size](#method-imported-size)( `import_text: String` ) *static* |
| `Dictionary` | [params_of](#method-params-of)( `import_text: String` ) *static* |
| `String` | [streamed_import_text](#method-streamed-import-text)( `import_text: String, path: String = "", streaming: Dictionary = {}` ) *static* |
| `String` | [normal_import_text](#method-normal-import-text)( `import_text: String, saved: Dictionary = {}` ) *static* |
| `bool` | [looks_like_normal_map](#method-looks-like-normal-map)( `path: String` ) *static* |
| `Dictionary` | [switch](#method-switch)( `paths: Array, to_streamed: bool, saved: Dictionary` ) *static* |
| `bool` | [is_enabled](#method-is-enabled)() *static* |
| `bool` | [renderer_supports_streaming](#method-renderer-supports-streaming)() *static* |

## Constants

- `String` **IMPORTER_NORMAL** = `"texture"` - The importer of a normal texture and of a streamed one (the `importer=` line of the `.import` file)
- `String` **IMPORTER_STREAMED** = `"streamed_texture_2d"`
- `String` **SETTING_ENABLED** = `"rendering/textures/streaming/enabled"` - The project settings of the feature
- `String` **SETTING_BUDGET_ENABLED** = `"rendering/textures/streaming/memory_budget_enabled"`
- `String` **SETTING_BUDGET_MB** = `"rendering/textures/streaming/memory_budget_mb"`
- `String` **GROUP_TERRAIN** = `"Terrain"` - The group of a texture only the terrain uses
- `String` **TERRAIN_NOTE** = `"The terrain copies it into its texture arrays when the world loads, and text...`
- `String` **ALSO_TERRAIN_NOTE** = `"Also a terrain texture (the terrain keeps its own full copy)"`
- `Array[String]` **TEXTURE_EXTENSIONS** = `["png", "jpg", "jpeg", "webp", "tga", "bmp", "exr", "hdr", "dds", "ktx"]`
- `Array[String]` **WALK_EXTENSIONS** = `["tres", "res", "tscn", "scn", "material", "fbx", "glb", "gltf", "obj", "blen...` - Files whose references are followed (not scripts, not shaders)
- `Array[String]` **SKIP_PARTS** = `["/ui/", "/ui_", "/icons/", "/.thumbnails/", "/editor/", "/editor_components/...` - Paths that never hold a texture of an in-game 3D object
- `Array[String]` **SHARED_PARAMS** = `["compress/high_quality", "compress/hdr_compression", "compress/normal_map", ...` - The import settings the streamed importer shares with the normal one (carried over by the switch)
- `Array[String]` **NORMAL_NAME_HINTS** = `["_normal", "_nrm", "_norm.", "_n.", "normalmap", "normal_map", "_normalgl", ...` - A file name that says "normal map" (used when the normal map setting is "Detect": the streamed importer is told so, to keep the normal map compression)

## Method descriptions

### Array[Dictionary] default_groups() {#method-default-groups}

The groups the scan looks in, in the order they are walked: a texture reached from two groups belongs to the first (the equipment materials come before the character folders, which hold some equipment textures too). A group has a name, the folders it starts from and `order`, where it is listed; `terrain` marks the terrain textures (first level only, cannot stream).

### Dictionary scan( groups: Array = [] ) {#method-scan}

Scans the groups. Gives &#123;"rows": [...], "walked": int, "groups": [names, in the order they are listed]&#125;. A row: path, group, used_by (the file that led to it), importer, streamed (bool), can_stream (bool), note, width, height (of the imported texture, or of the picture), bytes (the file), imported (the imported copies), mode (how it is imported, in words).

### Array[String] dependencies_of( path: String ) {#method-dependencies-of}

The files a scene, resource or imported model refers to (res:// paths)

### bool is_streamable_candidate( path: String ) {#method-is-streamable-candidate}

Can this path be the texture of an in-game 3D object? (not the interface, icons, the editor or the addon's own files)

### Dictionary describe( path: String, group: String, used_by: String ) {#method-describe}

One texture as a row (&#123;&#125; when it is not imported as a texture: an image, a texture array, a cubemap ...)

### String importer_of( import_text: String ) {#method-importer-of}

The importer named in the text of an `.import` file ("" when there is none)

### Vector2i imported_size( import_text: String ) {#method-imported-size}

The width and height of the imported texture, read from the header of its first imported file (GST2 for a normal texture, GSTF for a streamed one; ZERO when not imported yet)

### Dictionary params_of( import_text: String ) {#method-params-of}

The settings of an `.import` file (the [params] section) as key -&gt; value, the values as written in the file

### String streamed_import_text( import_text: String, path: String = "", streaming: Dictionary = &#123;&#125; ) {#method-streamed-import-text}

The text of an `.import` file that imports the texture as Texture2D Streamed: the uid is kept (so every reference stays), the settings both importers share are carried over, a normal map stays a normal map. `streaming` = the min and max LOD overrides to keep (from a texture that was streamed before), else the project's defaults (0).

### String normal_import_text( import_text: String, saved: Dictionary = &#123;&#125; ) {#method-normal-import-text}

The text of an `.import` file that imports the texture normally again: the settings it had before it was switched (`saved`, the [params] the switch kept) or, when they are not known, what Godot gives a texture of a 3D object (VRAM compressed, with mipmaps), with the shared settings carried back

### bool looks_like_normal_map( path: String ) {#method-looks-like-normal-map}

*No description yet.*

### Dictionary switch( paths: Array, to_streamed: bool, saved: Dictionary ) {#method-switch}

Rewrites the `.import` files of these textures to streamed (`to_streamed`) or back to normal. `saved` holds the [params] of textures from before they were streamed (path -&gt; Dictionary): it is filled when a texture is switched to streamed and read when it is switched back. Gives the paths whose file changed (to reimport) and the paths left alone with why. Only writes files: the editor reimports them (EditorFileSystem.reimport_files) afterwards.

### bool is_enabled() {#method-is-enabled}

Is texture streaming on for this project (it is read when the game or the editor starts)?

### bool renderer_supports_streaming() {#method-renderer-supports-streaming}

Streaming works with Forward+ and Mobile, not with Compatibility

