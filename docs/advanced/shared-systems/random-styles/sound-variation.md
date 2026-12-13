<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SoundVariation

**Inherits:** [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [OffSoundVariation](/advanced/shared-systems/random-styles/off-sound-variation)

The family of the **sound variations**, and its plain style (Varied): how a sound that plays again and again changes each time, so a footstep, a sword hit or a bark does not sound the same every time. A variation says:

## Description

- pitch_range: each play a little higher or lower, up to this share of the sound's own pitch (0.06 = up to 6 % either way),
- volume_range_db: each play a little louder or quieter, up to this many dB,
- spread: how those changes spread between the ends (a value style; none = evenly),
- pick: which file of the list plays (a pick style; none = any file each time on its own; No repeats = never the same file twice in a row),
- max_at_once: how many copies of one list can play at once (0 = no limit); a new one over the limit stops the oldest copy of that list.

Where a sound gets its variation (SoundVariations.resolve): its own setting (SFXSelection.variation), else the setting of its list in the audio library (Audio &gt; Sound Library, Audio &gt; Entity Voices), else the row of its kind in Gameplay Config &gt; General &gt; Sound variation. Dialogue (voice lines), music and ambience are never varied. The pitch, the volume and the limit are applied in one place, the SfxPlayerPool; the file is picked where the files are picked (SfxCache, DatabaseAudio). Every roll is on the audio stream (RandomStream.audio()).

**Write your own.** `class_name MyVariation extends SoundVariation`, then override vary() (the played volume and pitch), pick_index() (which file) or get_max_at_once(): the style fields list it at once. Off (OffSoundVariation) is one: exact, any file, no limit. See docs/systems/sound-variation.md.

The state of a list (make_state) holds the states of the spread; the pick keeps its own state per list of files where the files are picked (make_pick_state).

## Properties

| | | |
|---|---|---|
| `float` | [pitch_range](#prop-pitch-range) | `0.05` |
| `float` | [volume_range_db](#prop-volume-range-db) | `1.0` |
| `ValueStyle` | [spread](#prop-spread) |  |
| `PickStyle` | [pick](#prop-pick) |  |
| `int` | [max_at_once](#prop-max-at-once) | `0` |

## Methods

| | |
|---|---|
| `StringName` | [get_family](#method-get-family)() |
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `Dictionary` | [make_state](#method-make-state)() |
| `Dictionary` | [make_pick_state](#method-make-pick-state)() |
| `Dictionary` | [vary](#method-vary)( `rng: RandomStream, volume_db: float, pitch_scale: float, state: Dictionary` ) |
| `float` | [roll_change](#method-roll-change)( `rng: RandomStream, amount: float, state: Dictionary` ) |
| `int` | [pick_index](#method-pick-index)( `rng: RandomStream, count: int, state: Dictionary` ) |
| `Variant` | [pick_from](#method-pick-from)( `rng: RandomStream, list: Array, state: Dictionary, fallback: Variant = null` ) |
| `int` | [get_max_at_once](#method-get-max-at-once)() |
| `bool` | [is_exact](#method-is-exact)() |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |
| `Dictionary` | [get_field_display](#method-get-field-display)() |
| `Dictionary` | [get_style_default](#method-get-style-default)( `property: StringName` ) |
| `String` | [number_text](#method-number-text)( `value: float` ) *static* |

## Property descriptions

### float pitch_range = 0.05 {#prop-pitch-range}

Each play up to this share of the sound's own pitch higher or lower, 0 to 0.5 (0.06 = up to 6 % either way; 0 = always its own pitch)

### float volume_range_db = 1.0 {#prop-volume-range-db}

Each play up to this many dB louder or quieter, 0 to 12 (0 = always its own volume)

### ValueStyle spread {#prop-spread}

How the changes of pitch and volume spread between the ends: none = evenly; Bell curve = mostly near the sound's own

### PickStyle pick {#prop-pick}

Which file of the list plays: none = any file, each time on its own; No repeats = never the last one; Shuffle bag = every file before any comes again

### int max_at_once = 0 {#prop-max-at-once}

How many copies of one list can play at once (0 = no limit): a new one over the limit stops the oldest copy of the same list

## Method descriptions

### StringName get_family() {#method-get-family}

The family of the style: RandomStyles.CHANCE, PICK, VALUE or PLACEMENT (the family bases set it) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary make_state() {#method-make-state}

The state of one list for the changes of pitch and volume (the states of the spread)

### Dictionary make_pick_state() {#method-make-pick-state}

A new state for the pick of one list of files (the pick style's; &#123;&#125; with none)

### Dictionary vary( rng: RandomStream, volume_db: float, pitch_scale: float, state: Dictionary ) {#method-vary}

The volume and the pitch of one play, from the sound's own: &#123;"volume_db": float, "pitch_scale": float&#125;. The base changes the pitch by a share (pitch_scale x (1 + change)) and the volume by dB (volume_db + change), each change from -range to +range with the spread, and takes no draw for a range of 0. Override it for a rule of your own. `state` is the list's (make_state)

### float roll_change( rng: RandomStream, amount: float, state: Dictionary ) {#method-roll-change}

A change from -amount to +amount, spread by the spread style (none: evenly); 0 without a draw when the amount is 0

### int pick_index( rng: RandomStream, count: int, state: Dictionary ) {#method-pick-index}

Which of `count` files plays (-1 when there are none). The base: the pick style with the state of the list of files; none = any file on its own (exactly rng.pick_index, so it draws as the toolkit did before the variations). Override it for a rule of your own

### Variant pick_from( rng: RandomStream, list: Array, state: Dictionary, fallback: Variant = null ) {#method-pick-from}

A file of a list (`fallback` when the list is empty or nothing comes up)

### int get_max_at_once() {#method-get-max-at-once}

How many copies of one list can play at once (0 = no limit)

### bool is_exact() {#method-is-exact}

Does the style change nothing (the sound's own pitch and volume, any file, no limit)?

### String describe() {#method-describe}

"±6% pitch, ±2 dB, No repeats, 3 at once"

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings: &#123;variable name: sentence&#125; *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary get_field_display() {#method-get-field-display}

How the editor shows the settings (ResourcePropertyForm): the pitch as ± percent, the volume as ± dB

### Dictionary get_style_default( property: StringName ) {#method-get-style-default}

What the style fields of a variation (its spread and its pick) do with no style, for the editor's Default item

### String number_text( value: float ) {#method-number-text}

A number for people: 2 -&gt; "2", 1.5 -&gt; "1.5"

