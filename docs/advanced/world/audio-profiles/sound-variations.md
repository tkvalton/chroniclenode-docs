<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SoundVariations

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Where a sound gets its **sound variation** (SoundVariation), and the helpers around it. A sound plays with:

## Description

1. its own setting (SFXSelection.variation, the SFX window),

2. else the setting of its list in the audio library (SoundVariationOverrides, src/data/config_data/sound_variations.tres; Audio &gt; Sound Library and Audio &gt;

Entity Voices). The lists: "sfx/&lt;category&gt;/&lt;type&gt;", "footsteps/&lt;entity type&gt;/&lt;surface&gt;" (every movement), "voices/&lt;entity type&gt;/&lt;voice&gt;" (every call),

3. else the row of its kind in Gameplay Config &gt; General &gt; Sound variation (Footsteps and motion, Entity voices, Impacts, Effects and abilities, World,

Interface). A row with no style uses its shipped preset (by its id, else by its name; when it is gone, the same numbers built in here). The kind is a category of the audio library (motion, entity_voices, impact, cast ...: the category of the SFXSelection class or of the library path) or the name of a row. Dialogue (voicelines), music and ambience are never varied, and a sound with neither a kind nor a list (a raw stream played from a script) plays exactly as it is given. See docs/systems/sound-variation.md.

## Methods

| | |
|---|---|
| `bool` | [is_never_varied](#method-is-never-varied)( `kind: String` ) *static* |
| `String` | [row_of_kind](#method-row-of-kind)( `kind: String` ) *static* |
| `String` | [kind_of_list_key](#method-kind-of-list-key)( `list_key: String` ) *static* |
| `String` | [sfx_list_key](#method-sfx-list-key)( `category: String, type_name: String` ) *static* |
| `String` | [footstep_list_key](#method-footstep-list-key)( `entity_type: String, surface: String` ) *static* |
| `String` | [voice_list_key](#method-voice-list-key)( `entity_type: String, voice: String` ) *static* |
| `String` | [voice_list_key_of](#method-voice-list-key-of)( `voice_type: String` ) *static* |
| `String` | [category_of_path](#method-category-of-path)( `path: String` ) *static* |
| `String` | [describe_list_key](#method-describe-list-key)( `list_key: String` ) *static* |
| `SoundVariation` | [resolve](#method-resolve)( `variation: SoundVariation, list_key: String = "", kind: String = ""` ) *static* |
| `SoundVariation` | [row_variation](#method-row-variation)( `row: String, config: GameplayConfig = null` ) *static* |
| `SoundVariation` | [row_default](#method-row-default)( `row: String` ) *static* |
| `SoundVariation` | [shipped_preset](#method-shipped-preset)( `row: String` ) *static* |
| `SoundVariation` | [built_in](#method-built-in)( `row: String` ) *static* |
| `OffSoundVariation` | [off](#method-off)() *static* |
| `void` | [clear_cache](#method-clear-cache)() *static* |
| `Dictionary` | [row_entry](#method-row-entry)( `row: String` ) *static* |
| `String` | [row_of_property](#method-row-of-property)( `property: StringName` ) *static* |
| `String` | [row_label](#method-row-label)( `row: String` ) *static* |
| `Variant` | [pick_file](#method-pick-file)( `list: Array, pick_key: String, variation: SoundVariation = null, list_key: String = "", kind: String = "", fallback: Variant = null, rng: RandomStream = null` ) *static* |
| `Dictionary` | [pick_state](#method-pick-state)( `pick_key: String, variation: SoundVariation` ) *static* |
| `void` | [reset_pick_states](#method-reset-pick-states)() *static* |
| `String` | [readout](#method-readout)( `variation: SoundVariation` ) *static* |
| `Dictionary` | [row_default_info](#method-row-default-info)( `property: StringName` ) *static* |
| `Dictionary` | [list_default_info](#method-list-default-info)( `list_key: String, kind: String = ""` ) *static* |
| `Dictionary` | [selection_default_info](#method-selection-default-info)( `selection: SFXSelection` ) *static* |
| `Array[String]` | [default_users_of](#method-default-users-of)( `preset: SoundVariation` ) *static* |

## Constants

- `String` **ROW_FOOTSTEPS** = `"footsteps"`
- `String` **ROW_VOICES** = `"voices"`
- `String` **ROW_IMPACTS** = `"impacts"`
- `String` **ROW_EFFECTS** = `"effects"`
- `String` **ROW_WORLD** = `"world"`
- `String` **ROW_INTERFACE** = `"interface"`
- `Array[Dictionary]` **ROWS** = `[` - The rows of Gameplay Config &gt; General &gt; Sound variation, in order: the property, the label, the shipped preset a row with no style uses (its id and name; 0 = Off) and that preset's numbers (the built-in copy when the preset is gone)
- `Array[String]` **NEVER** = `["voicelines", "music", "atmospheric_ambience", "dialogue"]` - The categories of the audio library that are never varied (dialogue, music, ambience); "dialogue" is a kind too
- `Dictionary` **CATEGORY_ROWS** = `{` - The row of each category of the audio library; any other category (environmental, interactables, spawns, loop and the ones a developer adds) is World

## Method descriptions

### bool is_never_varied( kind: String ) {#method-is-never-varied}

Is a kind never varied (dialogue, music, ambience)?

### String row_of_kind( kind: String ) {#method-row-of-kind}

The row of a kind: the row itself, the row of a category of the library (World for a category it does not know), "" for no kind or one that is never varied

### String kind_of_list_key( list_key: String ) {#method-kind-of-list-key}

The kind of a list key: its category ("sfx/impact/sword" -&gt; impact), motion for a footstep list, entity_voices for a voice; "" for none

### String sfx_list_key( category: String, type_name: String ) {#method-sfx-list-key}

The list of a sound of a category and a type (a folder of the library; the file's name for the flat categories): "sfx/&lt;category&gt;/&lt;type&gt;", "" when either is empty

### String footstep_list_key( entity_type: String, surface: String ) {#method-footstep-list-key}

The list of the footsteps of a kind of entity on a surface, for every movement: "footsteps/&lt;entity type&gt;/&lt;surface&gt;"

### String voice_list_key( entity_type: String, voice: String ) {#method-voice-list-key}

The list of a voice, for all its calls: "voices/&lt;entity type&gt;/&lt;voice&gt;"

### String voice_list_key_of( voice_type: String ) {#method-voice-list-key-of}

The list of a voice given as "&lt;entity type&gt;/&lt;voice&gt;" (the selected_voice_type of a definition)

### String category_of_path( path: String ) {#method-category-of-path}

The category of a file of the audio library from its path (res://src/data/audio/&lt;folder&gt;/...), "" when it is not in the library

### String describe_list_key( list_key: String ) {#method-describe-list-key}

A list key for people: "sfx/impact/sword" -&gt; "Impact &gt; sword", "footsteps/humanoid/stone" -&gt; "Footsteps &gt; humanoid &gt; stone"

### SoundVariation resolve( variation: SoundVariation, list_key: String = "", kind: String = "" ) {#method-resolve}

The variation a sound plays with: its own (`variation`), else its list's (`list_key`), else the row of its kind (`kind`, else the kind of the list). Null: the sound plays exactly as given (dialogue, music and ambience, or a sound with neither a kind nor a list)

### SoundVariation row_variation( row: String, config: GameplayConfig = null ) {#method-row-variation}

The variation of a row: the style the Gameplay Config gives it, else the row's default (its shipped preset)

### SoundVariation row_default( row: String ) {#method-row-default}

What a row with no style uses: Off for the interface, else its shipped preset (by id, then by name), else the same numbers built in

### SoundVariation shipped_preset( row: String ) {#method-shipped-preset}

The shipped preset of a row (Types &amp; Groups &gt; Random Styles), by its id, else by its name; null when it is gone

### SoundVariation built_in( row: String ) {#method-built-in}

The built-in copy of a row's preset: the same numbers as the shipped preset (No repeats for the pick), for a project that deleted it

### OffSoundVariation off() {#method-off}

The one Off of the toolkit (exact: as before the variations)

### void clear_cache() {#method-clear-cache}

Forgets the rows found in a running game (a test that changes the presets)

### Dictionary row_entry( row: String ) {#method-row-entry}

The entry of a row of ROWS (&#123;&#125; when there is none)

### String row_of_property( property: StringName ) {#method-row-of-property}

The row of a property of the Gameplay Config ("" when it is not a sound variation row)

### String row_label( row: String ) {#method-row-label}

The label of a row ("Footsteps and motion")

### Variant pick_file( list: Array, pick_key: String, variation: SoundVariation = null, list_key: String = "", kind: String = "", fallback: Variant = null, rng: RandomStream = null ) {#method-pick-file}

A file of a list of sounds (paths or streams): the pick of the variation the sound plays with (resolve), with one state per `pick_key` (the list of files); a sound that is not varied, or a variation without a pick style, takes any file on its own (exactly `rng.pick(list)`, the draw of before). On `rng`, the audio stream when null

### Dictionary pick_state( pick_key: String, variation: SoundVariation ) {#method-pick-state}

The state of the pick of one list of files (made by the variation the first time)

### void reset_pick_states() {#method-reset-pick-states}

Forgets the states of the picks (every list starts again)

### String readout( variation: SoundVariation ) {#method-readout}

A variation in a few words: "Footstep preset: ±6% pitch, ±2 dB, No repeats", "Off", "±4% pitch" (an own style), "never varied" for none

### Dictionary row_default_info( property: StringName ) {#method-row-default-info}

The Default item of a row's field in the Gameplay Config: &#123;"name", "text"&#125; (&#123;&#125; for a property that is not a row)

### Dictionary list_default_info( list_key: String, kind: String = "" ) {#method-list-default-info}

The Default item of a list's field in the audio library: the row the list falls back to, with what that row plays (&#123;"name", "text"&#125;)

### Dictionary selection_default_info( selection: SFXSelection ) {#method-selection-default-info}

The Default item of a sound's own field (the SFX window): the list's setting when it has one, else the row of its kind (&#123;"name", "text"&#125;)

### Array[String] default_users_of( preset: SoundVariation ) {#method-default-users-of}

The rows of the Gameplay Config that use a preset because they have no style of their own ("Gameplay Config: Footsteps and motion (Default)")

