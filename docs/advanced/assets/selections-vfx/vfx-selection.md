<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXSelection

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [VFXSelectionBeam](/advanced/assets/selections-vfx/vfx-selection-beam), [VFXSelectionEnchant](/advanced/assets/selections-vfx/vfx-selection-enchant), [VFXSelectionLoop](/advanced/assets/selections-vfx/vfx-selection-loop), [VFXSelectionMaterial](/advanced/assets/selections-vfx/vfx-selection-material), [VFXSelectionOneShot](/advanced/assets/selections-vfx/vfx-selection-one-shot), [VFXSelectionPath](/advanced/assets/selections-vfx/vfx-selection-path), [VFXSelectionTelegraph](/advanced/assets/selections-vfx/vfx-selection-telegraph), [VFXSelectionTransformation](/advanced/assets/selections-vfx/vfx-selection-transformation), [VFXSelectionWeather](/advanced/assets/selections-vfx/vfx-selection-weather)

Base VFX selection class - stores VFX configuration and references All VFX selections inherit from this base class

## Properties

| | | |
|---|---|---|
| `String` | [vfx_type](#prop-vfx-type) | `""` |
| `float` | [duration_override](#prop-duration-override) | `0.0` |
| `bool` | [on_top_level](#prop-on-top-level) | `false` |
| `bool` | [tint_enabled](#prop-tint-enabled) | `false` |
| `Color` | [tint_color](#prop-tint-color) | `Color.WHITE` |
| `float` | [tint_strength](#prop-tint-strength) | `1.0` |
| `VFXTint.Mode` | [tint_mode](#prop-tint-mode) | `VFXTint.Mode.MULTIPLY` |
| `StartEnd` | [on_start](#prop-on-start) | `StartEnd.AS_MADE` |
| `StartEnd` | [on_end](#prop-on-end) | `StartEnd.AS_MADE` |
| `float` | [fade_in_time](#prop-fade-in-time) | `-1.0` |
| `float` | [fade_out_time](#prop-fade-out-time) | `-1.0` |
| `int` | [fade_style_override](#prop-fade-style-override) | `-1` |
| `float` | [effect_scale](#prop-effect-scale) | `1.0` |
| `Vector3` | [effect_offset](#prop-effect-offset) | `Vector3.ZERO` |
| `Array[String]` | [variety](#prop-variety) | `[]` |

## Methods

| | |
|---|---|
| `void` | [begin_play](#method-begin-play)() |
| `void` | [end_play](#method-end-play)() |
| `String` | [pick_vfx_name](#method-pick-vfx-name)() |
| `Array[String]` | [play_names](#method-play-names)() |
| `String` | [vfx_name_to_play](#method-vfx-name-to-play)() |
| `Array[VFX]` | [spawn_vfx](#method-spawn-vfx)( `vfx_manager: VFXManager, target: Variant = null, originator: Variant = null, timer: Timer = null` ) |
| `Variant` | [prepare_target_for_vfx_type](#method-prepare-target-for-vfx-type)( `target: Variant, originator: Variant = null` ) |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_vfx_type](#method-get-vfx-type)() |
| `String` | [get_vfx_name](#method-get-vfx-name)() |
| `String` | [get_vfx_selection_class_name](#method-get-vfx-selection-class-name)( `vfx_selection: VFXSelection` ) *static* |

## Enumerations

### enum VfxLocation {#enum-vfxlocation}

The options of vfx location: base, hands, left hand, right hand, head, chest, weapon, feet, overhead.

- **BASE** = `0`
- **HANDS** = `1`
- **LEFT_HAND** = `2`
- **RIGHT_HAND** = `3`
- **HEAD** = `4`
- **CHEST** = `5`
- **WEAPON** = `6`
- **FEET** = `7`
- **OVERHEAD** = `8`
- **FRONT** = `9`
- **BEHIND** = `10      # Behind the model at its chest height (2026-11-19)`

### enum VfxOrientation {#enum-vfxorientation}

Which way an effect placed on a point faces (2026-11-19, the user: shoots on the hands turned with the hand bone). The effect follows the point's POSITION either way; the orientation is where its turn comes from. Facing, Aim and Upright point the effect's front (-Z, as shots and projectiles are made) the way they name.

- **POINT** = `0` - Turns with the point (a hand turns with its bone): what is held in a hand, an enchant
- **FACING** = `1` - The way the model faces (the turn of the entity, not of its animations)
- **AIM** = `2` - The way the entity aims when the effect starts (its target, or the crosshair): shoots and muzzles
- **UPRIGHT** = `3` - Level, turned the way the model faced when the effect started
- **TRAVEL** = `4` - The way it moves: the front (-Z) along its horizontal velocity; below 0.5 m/s the last way is kept (wakes, trails)

### enum StartEnd {#enum-startend}

How the effect starts or ends (2026-11-19, the user: set whether an effect uses its start/end animation, its fade, both or neither). As made: what the effect was made with.

- **AS_MADE** = `0` - What the effect was made with
- **ANIMATION_AND_FADE** = `1` - Its start (end) animation, and the fade
- **ANIMATION** = `2` - Its start (end) animation only, no fade
- **FADE** = `3` - The fade only, no start (end) animation
- **NONE** = `4` - Neither: it is there at once (gone at once)

## Property descriptions

### String vfx_type = "" {#prop-vfx-type}

Notify editor of change The visual effect that is picked, by name.

### float duration_override = 0.0 {#prop-duration-override}

0 = use VFX default duration

### bool on_top_level = false {#prop-on-top-level}

Set top_level = true when activated (for world-space positioning)

*Tint*

### bool tint_enabled = false {#prop-tint-enabled}

Puts a colour on the whole effect when it plays. Off: the effect keeps the colours it was made with (or the tint saved in its scene).

### Color tint_color = Color.WHITE {#prop-tint-color}

The colour put on the effect.

### float tint_strength = 1.0 {#prop-tint-strength}

How much of the tint is put on: 1 is all of it, less mixes it with the colours the effect was made with.

### VFXTint.Mode tint_mode = VFXTint.Mode.MULTIPLY {#prop-tint-mode}

Multiply: the colours of the effect are multiplied by the tint (for neutral white and grey effects). Colorize: the brightness is kept and the colour is replaced (for effects that have their own colours).

*Start and end*

### StartEnd on_start = StartEnd.AS_MADE {#prop-on-start}

How the effect starts: its start animation (a loop's opening, a book opening), its fade in, both, or neither. A one shot's animation is the effect itself: only the fade applies.

### StartEnd on_end = StartEnd.AS_MADE {#prop-on-end}

How the effect ends: its end animation (a book closing), its fade out, both, or neither.

### float fade_in_time = -1.0 {#prop-fade-in-time}

Seconds the fade in takes (-1: the effect's own, or the default of its kind)

### float fade_out_time = -1.0 {#prop-fade-out-time}

Seconds the fade out takes (-1: the effect's own; a loop with an end animation fades over it)

### int fade_style_override = -1 {#prop-fade-style-override}

How it fades: -1 the effect's own, or a VFXFade.Style (0 fainter, 1 dissolves in patches)

*Scale*

### float effect_scale = 1.0 {#prop-effect-scale}

How big the effect plays (1: as made). It multiplies the size of its point (a bigger model's point) and the effect's own variance.

### Vector3 effect_offset = Vector3.ZERO {#prop-effect-offset}

Where the effect plays from its point (2026-11-20): metres in the effect's own frame, after its turn (its Orientation), so with Facing -Z is in front of the entity and +Y up; it grows with the Scale. A ground mark made centred can be put in front of its caster this way. Zero: where it was made.

*Variety*

### Array[String] variety = [] {#prop-variety}

More effects of the same kind played in its place: each time it plays, one of the main effect and these is picked at random (2026-11-14: a hit that looks different every time: the seven hits of a theme, its signature hits). Empty: always the main effect.

## Method descriptions

### void begin_play() {#method-begin-play}

Picks the effect of this play: the main one or one of the variety, at random (VFXManager calls it when it spawns, end_play after)

### void end_play() {#method-end-play}

*No description yet.*

### String pick_vfx_name() {#method-pick-vfx-name}

One of the main effect and its variety, at random (the variety names that are not in the library are left out)

### Array[String] play_names() {#method-play-names}

Every effect this selection can play: the main one, then the variety (those in the library, once each)

### String vfx_name_to_play() {#method-vfx-name-to-play}

The name of the effect to play now: the one picked for this play, or the main one

### Array[VFX] spawn_vfx( vfx_manager: VFXManager, target: Variant = null, originator: Variant = null, timer: Timer = null ) {#method-spawn-vfx}

Makes the visual effect for a target and an originator. Gives the effects made.

### Variant prepare_target_for_vfx_type( target: Variant, originator: Variant = null ) {#method-prepare-target-for-vfx-type}

Prepare target based on VFX type - override in subclasses for special handling

### String get_description() {#method-get-description}

Get a description of this VFX selection for UI

### String get_vfx_type() {#method-get-vfx-type}

Get the VFX type for database queries

### String get_vfx_name() {#method-get-vfx-name}

Get the VFX name for database queries

### String get_vfx_selection_class_name( vfx_selection: VFXSelection ) {#method-get-vfx-selection-class-name}

Helper to get VFX selection class name from existing VFX selection

