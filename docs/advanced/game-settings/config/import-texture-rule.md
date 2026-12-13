<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ImportTextureRule

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

How an Import profile (ImportProfile) imports one kind of texture: characters, equipment, world assets, VFX, interface, other (the kinds the Texture streaming scan finds, plus the interface). It sets Godot's texture import options: the size limit (process/size_limit), the compression (compress/mode) and the mip levels. A normal map imported VRAM compressed always keeps (or gets) its normal map flag. Terrain sources are never changed here: TerrainSourceImports fits them to the terrain (Terrain Settings). See docs: Assets &gt; Build Size &gt; Import profiles.

## Properties

| | | |
|---|---|---|
| `String` | [kind](#prop-kind) | `""` |
| `bool` | [skip](#prop-skip) | `false` |
| `int` | [size_limit](#prop-size-limit) | `0` |
| `Compression` | [compression](#prop-compression) | `Compression.KEEP` |
| `Mipmaps` | [mipmaps](#prop-mipmaps) | `Mipmaps.KEEP` |

## Methods

| | |
|---|---|
| `ImportTextureRule` | [make](#method-make)( `p_kind: String, p_size_limit: int, p_compression: Compression = Compression.KEEP, p_mipmaps: Mipmaps = Mipmaps.KEEP, p_skip: bool = false` ) *static* |
| `String` | [describe](#method-describe)() |

## Enumerations

### enum Compression {#enum-compression}

The compression of Godot's texture importer (compress/mode): Keep = leave it as it is

- **KEEP** = `-1`
- **LOSSLESS** = `0`
- **LOSSY** = `1`
- **VRAM_COMPRESSED** = `2`

### enum Mipmaps {#enum-mipmaps}

Mip levels (mipmaps/generate): a 3D texture needs them (no shimmer at a distance), an interface picture usually not

- **KEEP** = `0`
- **ON** = `1`
- **OFF** = `2`

## Property descriptions

### String kind = "" {#prop-kind}

The kind of texture (ImportProfile.TEXTURE_KINDS)

### bool skip = false {#prop-skip}

Leave the textures of this kind alone (the terrain always is)

### int size_limit = 0 {#prop-size-limit}

The longest side a texture is imported at (0 = no limit). The file is not changed: a bigger picture is shrunk when it is imported. Halving a side is a quarter of the size

### Compression compression = Compression.KEEP {#prop-compression}

How the texture is compressed. VRAM compressed is what a 3D texture should be (small on the graphics card); an interface picture should be lossless (VRAM compression blurs and blocks it)

### Mipmaps mipmaps = Mipmaps.KEEP {#prop-mipmaps}

Whether it has mip levels

## Method descriptions

### ImportTextureRule make( p_kind: String, p_size_limit: int, p_compression: Compression = Compression.KEEP, p_mipmaps: Mipmaps = Mipmaps.KEEP, p_skip: bool = false ) {#method-make}

*No description yet.*

### String describe() {#method-describe}

The rule in a few words (the profile editor and the docs)

