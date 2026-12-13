<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# OffSoundVariation

**Inherits:** [SoundVariation](/advanced/shared-systems/random-styles/sound-variation) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Off: the sound plays exactly as it is, as the toolkit played it before the sound variations: its own pitch and volume, any file of the list each time on its own (the same draw as before), no limit of copies. Choose it to turn the variation off for a row of the Gameplay Config, a list of the library or one sound (the Interface row is Off by default). The settings of a variation are hidden: it has none.

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `Dictionary` | [make_state](#method-make-state)() |
| `Dictionary` | [make_pick_state](#method-make-pick-state)() |
| `Dictionary` | [vary](#method-vary)( `_rng: RandomStream, volume_db: float, pitch_scale: float, _state: Dictionary` ) |
| `int` | [pick_index](#method-pick-index)( `rng: RandomStream, count: int, _state: Dictionary` ) |
| `int` | [get_max_at_once](#method-get-max-at-once)() |
| `bool` | [is_exact](#method-is-exact)() |
| `String` | [describe](#method-describe)() |

## Constants

- `Array[String]` **UNUSED** = `["pitch_range", "volume_range_db", "spread", "pick", "max_at_once"]` - The settings of SoundVariation that Off does not use (hidden from the editor)

## Method descriptions

### String get_style_name() {#method-get-style-name}

*Overrides this function of [SoundVariation](/advanced/shared-systems/random-styles/sound-variation).*

### String get_style_description() {#method-get-style-description}

*Overrides this function of [SoundVariation](/advanced/shared-systems/random-styles/sound-variation).*

### Dictionary make_state() {#method-make-state}

The state of one list for the changes of pitch and volume (the states of the spread) *(from [SoundVariation](/advanced/shared-systems/random-styles/sound-variation))*

### Dictionary make_pick_state() {#method-make-pick-state}

A new state for the pick of one list of files (the pick style's; &#123;&#125; with none) *(from [SoundVariation](/advanced/shared-systems/random-styles/sound-variation))*

### Dictionary vary( _rng: RandomStream, volume_db: float, pitch_scale: float, _state: Dictionary ) {#method-vary}

The volume and the pitch of one play, from the sound's own: &#123;"volume_db": float, "pitch_scale": float&#125;. The base changes the pitch by a share (pitch_scale x (1 + change)) and the volume by dB (volume_db + change), each change from -range to +range with the spread, and takes no draw for a range of 0. Override it for a rule of your own. `state` is the list's (make_state) *(from [SoundVariation](/advanced/shared-systems/random-styles/sound-variation))*

### int pick_index( rng: RandomStream, count: int, _state: Dictionary ) {#method-pick-index}

Which of `count` files plays (-1 when there are none). The base: the pick style with the state of the list of files; none = any file on its own (exactly rng.pick_index, so it draws as the toolkit did before the variations). Override it for a rule of your own *(from [SoundVariation](/advanced/shared-systems/random-styles/sound-variation))*

### int get_max_at_once() {#method-get-max-at-once}

How many copies of one list can play at once (0 = no limit) *(from [SoundVariation](/advanced/shared-systems/random-styles/sound-variation))*

### bool is_exact() {#method-is-exact}

Does the style change nothing (the sound's own pitch and volume, any file, no limit)? *(from [SoundVariation](/advanced/shared-systems/random-styles/sound-variation))*

### String describe() {#method-describe}

"±6% pitch, ±2 dB, No repeats, 3 at once" *(from [SoundVariation](/advanced/shared-systems/random-styles/sound-variation))*

