<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SoundVariationOverrides

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The sound variation of each list of the audio library that has one of its own (the drop-down of Audio &gt; Sound Library and Audio &gt; Entity Voices): &#123;list key: SoundVariation&#125;. The keys: "sfx/&lt;category&gt;/&lt;type&gt;" (a folder of sounds; the file's name for the flat categories), "footsteps/&lt;entity type&gt;/&lt;surface&gt;" (every movement), "voices/&lt;entity type&gt;/&lt;voice&gt;" (every call). A list that is not here uses the row of its kind in Gameplay Config &gt; General &gt; Sound variation; a sound's own setting comes first (see SoundVariations.resolve). Saved in src/data/config_data/sound_variations.tres (made on the first change). Renaming or copying a voice moves or copies its key (DatabaseAudio.rename_voice_variant, copy_voice_variant); the Sound Library tab warns about keys whose folder is gone.

## Properties

| | | |
|---|---|---|
| `Dictionary` | [lists](#prop-lists) | `{}` |

## Methods

| | |
|---|---|
| `SoundVariationOverrides` | [get_config](#method-get-config)() *static* |
| `void` | [use](#method-use)( `overrides: SoundVariationOverrides` ) *static* |
| `SoundVariation` | [get_variation](#method-get-variation)( `list_key: String` ) |
| `void` | [set_variation](#method-set-variation)( `list_key: String, variation: SoundVariation` ) |
| `bool` | [move_list](#method-move-list)( `old_key: String, new_key: String` ) |
| `bool` | [copy_list](#method-copy-list)( `source_key: String, new_key: String` ) |
| `Error` | [save_config](#method-save-config)() |
| `Array[String]` | [stale_keys](#method-stale-keys)() |
| `int` | [forget](#method-forget)( `keys: Array[String]` ) |
| `bool` | [list_exists](#method-list-exists)( `list_key: String` ) *static* |

## Constants

- `String` **CONFIG_PATH** = `"res://src/data/config_data/sound_variations.tres"`

## Property descriptions

### Dictionary lists =  {#prop-lists}

list key -&gt; SoundVariation (a preset of Types &amp; Groups &gt; Random Styles, referred to, or a style of its own)

## Method descriptions

### SoundVariationOverrides get_config() {#method-get-config}

The settings of the project (an empty set until the first change is saved)

### void use( overrides: SoundVariationOverrides ) {#method-use}

Uses this set from now on (a test); null reads the file again on the next call

### SoundVariation get_variation( list_key: String ) {#method-get-variation}

The setting of a list (null = none: the list uses its row)

### void set_variation( list_key: String, variation: SoundVariation ) {#method-set-variation}

Sets the setting of a list (null takes it away)

### bool move_list( old_key: String, new_key: String ) {#method-move-list}

Moves the setting of a list to another key (a voice that was renamed). True when there was one to move

### bool copy_list( source_key: String, new_key: String ) {#method-copy-list}

Copies the setting of a list to another key (a voice that was copied): a preset is referred to, a style of its own is copied. True when there was one

### Error save_config() {#method-save-config}

Saves the settings (src/data/config_data/sound_variations.tres)

### Array[String] stale_keys() {#method-stale-keys}

The keys whose folder of the library is gone (a folder renamed or deleted outside the editor), sorted

### int forget( keys: Array[String] ) {#method-forget}

Takes the settings of these keys away. How many were taken away

### bool list_exists( list_key: String ) {#method-list-exists}

Does the library have the folder of a list key?

