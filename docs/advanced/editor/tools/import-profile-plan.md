<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ImportProfilePlan

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What an Import profile (ImportProfile) would change, and the change itself. `plan` gives one row per sound and texture of a scope (a folder, an album or the whole project): its kind, how it is imported now, how the profile would import it, the size now (the imported copies the editor made) and the estimated size afterwards. `apply` rewrites the `.import` files of the rows it is given (only the keys the profile sets: the uid and every other line stay), keeping each file's old text so that `restore` brings back the exact file; the editor then reimports them.

## Description

What Godot's importers can do (checked against the 4.8 importers, docs/systems/build-size-plan.md section 8): a WAV has compress/mode (0 none, 1 IMA-ADPCM, 2 QOA), force/mono, force/max_rate(_hz) and edit/loop_*; an Ogg Vorbis or MP3 import has only loop, loop_offset, bpm, beat_count and bar_beats (no quality, no mono). So a WAV a rule wants as Ogg Vorbis is never converted: its row is a recommendation (convert it outside Godot) with the estimated Ogg size, and its import is left alone. A texture has process/size_limit, compress/mode (0 lossless, 1 lossy, 2 VRAM compressed), mipmaps/generate and compress/normal_map (0 detect, 1 enable, 2 disable).

Left alone: terrain sources (TerrainSourceImports fits them to the terrain: Terrain Settings, Terrain Textures, the Texture streaming page), a texture the terrain uses too, textures imported as Texture2D Streamed (the Texture streaming page), the world data (world map pictures and heightmaps under res://src/data/worlds/), anything that is not imported as a texture or a sound, and everything under res://addons/. A change that makes a file bigger on disk (a lossless picture made VRAM compressed, which is smaller on the graphics card) says so in its note, with the video memory before and after.

## Methods

| | |
|---|---|
| `Array[String]` | [files_of](#method-files-of)( `scope: Dictionary` ) *static* |
| `bool` | [is_audio](#method-is-audio)( `path: String` ) *static* |
| `bool` | [is_texture](#method-is-texture)( `path: String` ) *static* |
| `String` | [scope_label](#method-scope-label)( `scope: Dictionary` ) *static* |
| `Dictionary` | [make_context](#method-make-context)( `options: Dictionary = {}` ) *static* |
| `int` | [vram_formats](#method-vram-formats)() *static* |
| `String` | [audio_kind](#method-audio-kind)( `path: String, context: Dictionary = {}` ) *static* |
| `String` | [texture_kind](#method-texture-kind)( `path: String, context: Dictionary = {}` ) *static* |
| `bool` | [is_interface](#method-is-interface)( `path: String` ) *static* |
| `Dictionary` | [plan](#method-plan)( `profile: ImportProfile, scope: Dictionary = {}, context: Dictionary = {}` ) *static* |
| `Dictionary` | [plan_file](#method-plan-file)( `profile: ImportProfile, path: String, context: Dictionary = {}` ) *static* |
| `String` | [localised](#method-localised)( `import_text: String, path: String` ) *static* |
| `int` | [imported_bytes](#method-imported-bytes)( `import_text: String, fallback: int` ) *static* |
| `Dictionary` | [wav_settings](#method-wav-settings)( `params: Dictionary` ) *static* |
| `String` | [describe_wav](#method-describe-wav)( `settings: Dictionary, info: Dictionary` ) *static* |
| `int` | [estimate_wav](#method-estimate-wav)( `info: Dictionary, settings: Dictionary` ) *static* |
| `int` | [estimate_vorbis](#method-estimate-vorbis)( `seconds: float, channels: int, rate: int` ) *static* |
| `Dictionary` | [ogg_info](#method-ogg-info)( `path: String` ) *static* |
| `Dictionary` | [texture_settings](#method-texture-settings)( `params: Dictionary` ) *static* |
| `String` | [describe_texture](#method-describe-texture)( `settings: Dictionary, size: Vector2i` ) *static* |
| `Vector2i` | [limited_size](#method-limited-size)( `source: Vector2i, limit: int` ) *static* |
| `int` | [estimate_texture](#method-estimate-texture)( `path: String, source: Vector2i, before: Dictionary, after: Dictionary, imported: Vector2i, bytes_now: int, context: Dictionary = {}` ) *static* |
| `int` | [video_memory](#method-video-memory)( `settings: Dictionary, size: Vector2i, bytes: int` ) *static* |
| `float` | [vram_bytes_per_pixel](#method-vram-bytes-per-pixel)( `path: String, before: Dictionary, after: Dictionary, imported: Vector2i, bytes_now: int, formats: int` ) *static* |
| `bool` | [has_alpha](#method-has-alpha)( `path: String` ) *static* |
| `Dictionary` | [totals](#method-totals)( `rows: Array, only: Array = []` ) *static* |
| `String` | [totals_text](#method-totals-text)( `found: Dictionary` ) *static* |
| `String` | [with_params](#method-with-params)( `import_text: String, wanted: Dictionary` ) *static* |
| `Dictionary` | [apply](#method-apply)( `rows: Array, saved: Dictionary` ) *static* |
| `Array[String]` | [restore](#method-restore)( `paths: Array, saved: Dictionary` ) *static* |
| `void` | [reimport](#method-reimport)( `paths: Array[String]` ) *static* |

## Constants

- `const` **Scan** = `preload("res://addons/chroniclenode/editor_components/utility/texture_streami...`
- `const` **SourceImports** = `preload("res://addons/chroniclenode/editor_components/utility/terrain_source_...`
- `Array[String]` **AUDIO_EXTENSIONS** = `["wav", "ogg", "mp3"]`
- `Array[String]` **PROJECT_FOLDERS** = `["res://assets/", "res://src/"]` - The folders of the whole project (the toolkit's data and the raw assets; never the addons)
- `String` **WORLD_DATA_FOLDER** = `"res://src/data/worlds/"` - The world data of the toolkit (world map pictures, heightmaps): never changed by a profile
- `Array[String]` **INTERFACE_PARTS** = `["/ui/", "/ui_", "/icons/", "/cursors/", "/fonts/", "/hud/", "/interface/", "...` - Paths of interface pictures (and the icon library)
- `String` **CHANGE** = `"change"` - What a row does
- `String` **SAME** = `"same"`
- `String` **RECOMMEND** = `"recommend"`
- `String` **SKIP** = `"skip"`
- `String` **WAV_MODE** = `"compress/mode"` - The import keys
- `String` **WAV_MONO** = `"force/mono"`
- `String` **WAV_MAX_RATE** = `"force/max_rate"`
- `String` **WAV_MAX_RATE_HZ** = `"force/max_rate_hz"`
- `String` **WAV_8_BIT** = `"force/8_bit"`
- `String` **TEX_MODE** = `"compress/mode"`
- `String` **TEX_LIMIT** = `"process/size_limit"`
- `String` **TEX_MIPMAPS** = `"mipmaps/generate"`
- `String` **TEX_NORMAL** = `"compress/normal_map"`
- `String` **TEX_HIGH_QUALITY** = `"compress/high_quality"`
- `String` **TEX_DETECT_3D** = `"detect_3d/compress_to"`
- `Array[String]` **WAV_MODE_NAMES** = `["uncompressed", "IMA-ADPCM", "QOA"]`
- `int` **MODE_LOSSLESS** = `0`
- `int` **MODE_LOSSY** = `1`
- `int` **MODE_VRAM** = `2`
- `float` **QOA_KEEP** = `0.202` - The size of an imported WAV (measured on 4.8: a 16-bit sample is kept as 16 bits, 24-bit and float WAVs become 16 bits): QOA keeps 0.202 of it, IMA-ADPCM 0.25; the header of the .sample file
- `float` **IMA_KEEP** = `0.25`
- `int` **WAV_HEADER** = `428`
- `float` **VORBIS_KBPS_MONO** = `64.0` - Ogg Vorbis at a usual quality (about q4): 64 kbit/s for mono at 44.1 kHz, 1.75 times that for stereo; a lower sample rate needs less (by the square root of the rate)
- `float` **VORBIS_STEREO_FACTOR** = `1.75`
- `float` **LOSSLESS_SOURCE_KEEP** = `0.7` - A lossless texture: the imported copy is about 0.7 of a PNG's bytes and shrinks a little less than its pixels (measured: 2048 -&gt; 1024 keeps 0.29, not 0.25)
- `float` **LOSSLESS_EXPONENT** = `0.9`
- `float` **LOSSY_BYTES_PER_PIXEL** = `0.05` - A lossy (WebP 0.7) texture: about 0.05 bytes a pixel
- `float` **MIPMAP_FACTOR** = `4.0 / 3.0` - Mip levels add a third
- `float` **SHRINK_WARNING** = `2.0` - The importer shrinks with a cubic filter: more than twice smaller can shimmer (texture-streaming-tests.md, Test 4)
- `String` **WARNING_INTERFACE_VRAM** = `"Used on the interface: VRAM compression blurs and blocks interface pictures ...`
- `String` **WARNING_NORMAL_LOSSY** = `"A normal map should not be lossy: the lighting goes wrong"`
- `String` **WARNING_NORMAL_FLAG** = `"A normal map imported VRAM compressed must keep its normal map flag: it is s...`
- `String` **NOTE_TERRAIN** = `"A terrain source: Terrain Settings fits it to the terrain (TerrainSourceImpo...`
- `String` **NOTE_TERRAIN_SHARED** = `"The terrain uses it too: left alone so the terrain keeps its size (Terrain S...`
- `String` **NOTE_STREAMED** = `"Imported as Texture2D Streamed: left to the Texture streaming page (it has n...`
- `String` **NOTE_WORLD_DATA** = `"World data (world map pictures, heightmaps): left alone"`
- `String` **NOTE_GROWS** = `"Bigger on disk after the change"`
- `String` **NOTE_VORBIS** = `"Godot cannot turn a WAV into Ogg Vorbis: convert it outside Godot (Audacity,...`

## Method descriptions

### Array[String] files_of( scope: Dictionary ) {#method-files-of}

The sound and texture files of a scope. `scope`: &#123;"folder": "res://..."&#125;, &#123;"album": a SoundAlbum or DynamicMusic&#125;, &#123;"paths": [...]&#125;, or &#123;&#125; = the whole project (PROJECT_FOLDERS).

### bool is_audio( path: String ) {#method-is-audio}

*No description yet.*

### bool is_texture( path: String ) {#method-is-texture}

*No description yet.*

### String scope_label( scope: Dictionary ) {#method-scope-label}

A few words for the scope (the page's status line)

### Dictionary make_context( options: Dictionary = &#123;&#125; ) {#method-make-context}

What the kinds are decided from, read once (the texture scan takes a few seconds on a big project). Options: `groups` (TextureStreamingScan.scan's groups; default the toolkit's), `music_paths` (the files of the albums; default every Music Album and Dynamic Music of the Database), `vram_formats`, `scan_textures` (false: no texture scan, for a scope of sounds only).

### int vram_formats() {#method-vram-formats}

How many VRAM formats the project imports (S3TC/BPTC for desktop, ETC2/ASTC for mobile): each makes its own imported copy

### String audio_kind( path: String, context: Dictionary = &#123;&#125; ) {#method-audio-kind}

The kind of a sound: the files of an album or dynamic music are music; in the audio library the category decides; elsewhere the words of the path

### String texture_kind( path: String, context: Dictionary = &#123;&#125; ) {#method-texture-kind}

The kind of a texture: the group the Texture streaming scan found it in, else the interface (by its folder) or other

### bool is_interface( path: String ) {#method-is-interface}

*No description yet.*

### Dictionary plan( profile: ImportProfile, scope: Dictionary = &#123;&#125;, context: Dictionary = &#123;&#125; ) {#method-plan}

The rows of a scope for this profile: &#123;"rows": [...], "totals": totals(rows)&#125;. A row: path, type ("audio" / "texture"), kind, action (CHANGE, SAME, RECOMMEND, SKIP), now and new (the settings in words), bytes_now (the imported copies now), bytes_new (estimated; for a recommendation the estimated Ogg file), params (the keys to write), warnings, note.

### Dictionary plan_file( profile: ImportProfile, path: String, context: Dictionary = &#123;&#125; ) {#method-plan-file}

One file

### String localised( import_text: String, path: String ) {#method-localised}

The text of an `.import` file whose res:// paths point at the project the file is in, when the file is not in this project (an absolute path: a scratch copy, the tests' throwaway project), so the imported copies are found and measured. Only read for sizes: apply writes the file as it is.

### int imported_bytes( import_text: String, fallback: int ) {#method-imported-bytes}

The size of the imported copies of a file (the files of `dest_files`, whatever folder they are in), or `fallback` when none is there (not imported yet)

### Dictionary wav_settings( params: Dictionary ) {#method-wav-settings}

The settings of a WAV import: mode, mono, max_rate, max_rate_hz, eight_bit (Godot 4.8's defaults when a key is missing)

### String describe_wav( settings: Dictionary, info: Dictionary ) {#method-describe-wav}

*No description yet.*

### int estimate_wav( info: Dictionary, settings: Dictionary ) {#method-estimate-wav}

The size Godot's WAV importer makes for these settings (16-bit samples, or 8; mono; the max rate; QOA or IMA-ADPCM)

### int estimate_vorbis( seconds: float, channels: int, rate: int ) {#method-estimate-vorbis}

The size of an Ogg Vorbis file of this length (about q4)

### Dictionary ogg_info( path: String ) {#method-ogg-info}

The channels, sample rate and length of an Ogg Vorbis file, from its first and last pages (&#123;&#125; when it is not one)

### Dictionary texture_settings( params: Dictionary ) {#method-texture-settings}

The settings of a texture import: mode, limit, mipmaps, normal, high_quality

### String describe_texture( settings: Dictionary, size: Vector2i ) {#method-describe-texture}

*No description yet.*

### Vector2i limited_size( source: Vector2i, limit: int ) {#method-limited-size}

The size Godot imports a picture of this size at with this size limit (the longest side brought to the limit, the other in proportion)

### int estimate_texture( path: String, source: Vector2i, before: Dictionary, after: Dictionary, imported: Vector2i, bytes_now: int, context: Dictionary = &#123;&#125; ) {#method-estimate-texture}

The imported size of a texture with the settings `after`. `before`, `imported` (the size of the imported picture now) and `bytes_now` (its imported bytes, -1 when unknown) let it scale today's real size when the compression stays; else it is worked out for the compression: VRAM 0.5 or 1 byte a pixel (by alpha, the normal flag, high quality; read from today's copy when it is VRAM already), lossless from the file's bytes, lossy about 0.05 a pixel; mip levels add a third, each VRAM format of the project makes a copy.

### int video_memory( settings: Dictionary, size: Vector2i, bytes: int ) {#method-video-memory}

What a texture takes on the graphics card: a VRAM compressed one what its file holds, a lossless or lossy one is unpacked (4 bytes a pixel, mip levels a third more)

### float vram_bytes_per_pixel( path: String, before: Dictionary, after: Dictionary, imported: Vector2i, bytes_now: int, formats: int ) {#method-vram-bytes-per-pixel}

Bytes a pixel of a VRAM compressed texture: 1 for a normal map (RGTC), high quality (BPTC) or a picture with alpha (DXT5), else 0.5 (DXT1)

### bool has_alpha( path: String ) {#method-has-alpha}

Does the picture use its alpha (Godot then picks DXT5 instead of DXT1)? A PNG without an alpha channel is not loaded.

### Dictionary totals( rows: Array, only: Array = [] ) {#method-totals}

The sums of rows (`only` = the paths to count, empty = all): files and bytes of the changes (now, estimated, saving, of which sounds and textures) and of the recommendations

### String totals_text( found: Dictionary ) {#method-totals-text}

The totals in a line

### String with_params( import_text: String, wanted: Dictionary ) {#method-with-params}

The text of an `.import` file with these [params] keys set (a line is replaced where the key is, added at the end of [params] where it is not); every other line stays as it was (the uid, the remap and deps parts, which Godot rewrites when it imports)

### Dictionary apply( rows: Array, saved: Dictionary ) {#method-apply}

Rewrites the `.import` files of the rows to change (action CHANGE; others are left with why) and keeps each file's text from before the first change in `saved` (path -&gt; text): a second profile applied later still restores the first text. Gives &#123;"changed": paths, "skipped": &#123;path: why&#125;&#125;. Only writes files: the editor reimports them (reimport).

### Array[String] restore( paths: Array, saved: Dictionary ) {#method-restore}

Writes back the kept text of these files (the exact file from before the first profile) and forgets it. Gives the paths written (the editor reimports them).

### void reimport( paths: Array[String] ) {#method-reimport}

Reimports these files in the editor (nothing outside it)

