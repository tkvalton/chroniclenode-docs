<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ImportProfile

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

An Import profile: how the sounds and textures of a project should be imported to make the game smaller, as one rule per kind of sound (ImportAudioRule: music, ambience, voice, sound effects, interface sounds) and per kind of texture (ImportTextureRule: characters, equipment, world assets, VFX, terrain, interface, other). The Import profiles page of the Build Size tab previews what a profile would change in a folder, an album or the whole project, with the size now and the estimated size, and applies the ticked rows (ImportProfilePlan).

## Description

Three strengths ship with the toolkit (files in FOLDER, made again when missing): **Safe** (QOA on short sounds only, textures at most 4096), **Balanced** (QOA and mono for effects and interface sounds, Ogg Vorbis recommended for music, voice and long ambience, props at 1024, characters and equipment at 2048, 3D textures VRAM compressed with mip levels, the interface lossless) and **Small** (Balanced with every 3D texture at 1024 and voice at 24 kHz). A project can edit them or add its own. See docs: Assets &gt; Build Size &gt; Import profiles.

A profile is a tool you choose, never a default: none is chosen for you and nothing applies one on its own. An asset's import changes only when the developer chooses a profile on the page, previews it and presses Apply ticked (the page starts with no profile chosen).

## Properties

| | | |
|---|---|---|
| `String` | [profile_name](#prop-profile-name) | `""` |
| `String` | [description](#prop-description) | `""` |
| `Array[ImportAudioRule]` | [audio_rules](#prop-audio-rules) | `[]` |
| `Array[ImportTextureRule]` | [texture_rules](#prop-texture-rules) | `[]` |

## Methods

| | |
|---|---|
| `ImportAudioRule` | [audio_rule](#method-audio-rule)( `kind: String` ) |
| `ImportTextureRule` | [texture_rule](#method-texture-rule)( `kind: String` ) |
| `ImportProfile` | [make_safe](#method-make-safe)() *static* |
| `ImportProfile` | [make_balanced](#method-make-balanced)() *static* |
| `ImportProfile` | [make_small](#method-make-small)() *static* |
| `ImportProfile` | [make_shipped](#method-make-shipped)( `file: String` ) *static* |
| `Array[String]` | [ensure_shipped](#method-ensure-shipped)( `folder: String = FOLDER` ) *static* |
| `Array[ImportProfile]` | [load_all](#method-load-all)( `folder: String = FOLDER` ) *static* |
| `String` | [summary](#method-summary)() |

## Constants

- `String` **FOLDER** = `"res://src/data/config_data/import_profiles/"` - Where the profiles are saved
- `Dictionary` **SHIPPED** = `{"safe": "Safe", "balanced": "Balanced", "small": "Small"}` - The shipped strengths: file name (without .tres) -&gt; name
- `Dictionary` **AUDIO_KINDS** = `{"music": "Music", "ambience": "Ambience", "voice": "Voice", "sfx": "Sound ef...` - The kinds of sound a rule can be for (key -&gt; name)
- `Dictionary` **TEXTURE_KINDS** = `{"characters": "Characters", "equipment": "Equipment", "world_assets": "World...` - The kinds of texture a rule can be for (key -&gt; name). They follow the groups of the Texture streaming scan (TextureStreamingScan), plus the interface and the rest
- `Dictionary` **SCAN_GROUP_KINDS** = `{"Characters": "characters", "Equipment": "equipment", "World assets": "world...` - The group of the Texture streaming scan -&gt; the kind of texture

## Property descriptions

### String profile_name = "" {#prop-profile-name}

The name shown in the profile list

### String description = "" {#prop-description}

What the profile is for, in a sentence

### Array[ImportAudioRule] audio_rules = [] {#prop-audio-rules}

One rule per kind of sound

### Array[ImportTextureRule] texture_rules = [] {#prop-texture-rules}

One rule per kind of texture

## Method descriptions

### ImportAudioRule audio_rule( kind: String ) {#method-audio-rule}

The rule for this kind of sound (null when the profile has none: the sounds of that kind are left alone)

### ImportTextureRule texture_rule( kind: String ) {#method-texture-rule}

The rule for this kind of texture (null when the profile has none: left alone)

### ImportProfile make_safe() {#method-make-safe}

Safe: QOA on short sounds only (under 8 s, any kind), textures at most 4096, nothing else changed

### ImportProfile make_balanced() {#method-make-balanced}

Balanced: the table of docs/systems/build-size-plan.md, section 7

### ImportProfile make_small() {#method-make-small}

Small: Balanced with every 3D texture at most 1024 and voice at 24 kHz

### ImportProfile make_shipped( file: String ) {#method-make-shipped}

A fresh copy of a shipped strength by its file name ("safe", "balanced", "small"; null for another name)

### Array[String] ensure_shipped( folder: String = FOLDER ) {#method-ensure-shipped}

Writes the shipped strengths that are missing from FOLDER (an edited one is kept). Gives the paths written.

### Array[ImportProfile] load_all( folder: String = FOLDER ) {#method-load-all}

Every profile of the folder (the shipped ones first, in their order), loaded fresh from disk

### String summary() {#method-summary}

The rules in a few lines (the profile list's tooltip)

