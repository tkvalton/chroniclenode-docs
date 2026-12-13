<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomStyles

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Finds the random styles and their presets. A style is found by its class: every script class of the project (in addons or not) whose base chain reaches one of the family bases, and that is not abstract, is a style of that family (the base of the Sound family, SoundVariation, is also its plain style, Varied). ClassDB does not know script class names in Godot 4.8, so the list comes from `ProjectSettings.get_global_class_list()`. The result is cached; in the editor the cache is cleared when the script classes change (a new or renamed script). Presets are the styles saved in the database (type "random_style", `src/data/random_styles/`). See docs/systems/random-styles.md.

## Methods

| | |
|---|---|
| `Array[Script]` | [find_styles](#method-find-styles)( `family: StringName, include_hidden: bool = false` ) *static* |
| `Array[StringName]` | [find_class_names](#method-find-class-names)( `family: StringName` ) *static* |
| `void` | [clear_cache](#method-clear-cache)() *static* |
| `StringName` | [family_of](#method-family-of)( `value: Variant` ) *static* |
| `StringName` | [family_of_property](#method-family-of-property)( `property: Dictionary` ) *static* |
| `String` | [family_label](#method-family-label)( `family: StringName` ) *static* |
| `String` | [default_name](#method-default-name)( `family: StringName` ) *static* |
| `String` | [default_description](#method-default-description)( `family: StringName` ) *static* |
| `bool` | [is_preset](#method-is-preset)( `style: Resource` ) *static* |
| `Array[RandomStyle]` | [presets](#method-presets)( `family: StringName` ) *static* |
| `RandomStyle` | [get_preset](#method-get-preset)( `id: int` ) *static* |
| `RandomStyle` | [create_preset](#method-create-preset)( `script: Script, preset_name: String` ) *static* |
| `RandomStyle` | [inline_copy](#method-inline-copy)( `style: RandomStyle` ) *static* |
| `Array[String]` | [users_of](#method-users-of)( `preset: RandomStyle` ) *static* |
| `ChanceStyle` | [chance_style_from_legacy](#method-chance-style-from-legacy)( `values: Dictionary` ) *static* |

## Constants

- `StringName` **CHANCE** = `&"ChanceStyle"`
- `StringName` **PICK** = `&"PickStyle"`
- `StringName` **VALUE** = `&"ValueStyle"`
- `StringName` **PLACEMENT** = `&"PlacementStyle"`
- `StringName` **SOUND** = `&"SoundVariation"` - How a sound varies each play (pitch, volume, which file, copies at once): see SoundVariation and docs/systems/sound-variation.md
- `Array[StringName]` **FAMILIES** = `[CHANCE, PICK, VALUE, PLACEMENT, SOUND]` - The families, in the order the editor shows them
- `Array[StringName]` **BASES** = `[&"RandomStyle", CHANCE, PICK, VALUE, PLACEMENT]` - The base classes (never a style themselves). SoundVariation is not one: the base of the Sound family is also its plain style (Varied)
- `String` **DATABASE_TYPE** = `"random_style"` - The database type of the presets
- `Array[StringName]` **ORDER** = `[` - The toolkit's own styles first, in this order; the others follow by name
- `Array[StringName]` **LEGACY_LUCK_KEYS** = `[&"rng_mode", &"pity_increase", &"max_pity_chance", &"pity_max_chance", &"max...` - The names of the luck settings that the chance users had before the styles (rng_mode and its settings). Loading a file that still has them turns them into an inline style (see chance_style_from_legacy)

## Method descriptions

### Array[Script] find_styles( family: StringName, include_hidden: bool = false ) {#method-find-styles}

The style classes of a family (scripts), the toolkit's first. `include_hidden` also gives the styles that ask to stay out of the editor's lists (is_listed false)

### Array[StringName] find_class_names( family: StringName ) {#method-find-class-names}

The class names of the styles of a family (with the hidden ones), for checks and tests

### void clear_cache() {#method-clear-cache}

Forgets what was found (the next call looks again)

### StringName family_of( value: Variant ) {#method-family-of}

The family of a style, a style script, or a property's class name ("" when it is none)

### StringName family_of_property( property: Dictionary ) {#method-family-of-property}

The family a property holds, from its property info: an exported ChanceStyle, PickStyle, ValueStyle, PlacementStyle or SoundVariation ("" for anything else)

### String family_label( family: StringName ) {#method-family-label}

The name of a family for people ("Chance", "Pick", "Value", "Placement", "Sound")

### String default_name( family: StringName ) {#method-default-name}

What a field with no style does in a family

### String default_description( family: StringName ) {#method-default-description}

What the family's default does (the text of the field when it has no style)

### bool is_preset( style: Resource ) {#method-is-preset}

Is this style a preset of the database (its own file), not an inline style?

### Array[RandomStyle] presets( family: StringName ) {#method-presets}

The presets of a family, by name

### RandomStyle get_preset( id: int ) {#method-get-preset}

A preset by id (null when there is none)

### RandomStyle create_preset( script: Script, preset_name: String ) {#method-create-preset}

Makes and saves a preset of a style class (null when it cannot be made)

### RandomStyle inline_copy( style: RandomStyle ) {#method-inline-copy}

A copy of a style to hold inline (a preset's copy loses its id, so it is not a preset)

### Array[String] users_of( preset: RandomStyle ) {#method-users-of}

Where a preset is used: one line per data file that refers to it ("Effect 1128977: Bloodfury"). Reads the files of src/data as text (a reference to the preset's file or uid)

### ChanceStyle chance_style_from_legacy( values: Dictionary ) {#method-chance-style-from-legacy}

The inline chance style with the same maths as the old luck settings: &#123;"rng_mode": 0 pure random, 1 pity timer, 2 streak breaker, 3 weighted streak, "pity_increase", "max_pity_chance" / "pity_max_chance", "max_failures" / "streak_max_failures"&#125;. Pure random gives null (the default, Independent)

