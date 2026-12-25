<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXSelectionTelegraph

**Inherits:** [VFXSelection](/advanced/assets/selections-vfx/vfx-selection) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Telegraph VFX selection - warning/indicator effects for abilities

## Properties

| | | |
|---|---|---|
| `SizeFrom` | [size_from](#prop-size-from) | `SizeFrom.BY_HAND` |
| `VFXTelegraph.TelegraphShape` | [telegraph_shape](#prop-telegraph-shape) | `VFXTelegraph.TelegraphShape.CIRCLE` |
| `Vector2` | [telegraph_size](#prop-telegraph-size) | `Vector2(5.0, 5.0)` |
| `bool` | [use_own_color](#prop-use-own-color) | `true` |
| `Color` | [telegraph_color](#prop-telegraph-color) | `Color.RED` |
| `float` | [own_brightness](#prop-own-brightness) | `-1.0` |
| `VFXTelegraph.TelegraphAttachment` | [attachment_type](#prop-attachment-type) | `VFXTelegraph.TelegraphAttachment.POINT` |
| `float` | [orientation_offset](#prop-orientation-offset) | `0.0` |

## Variables

| | | |
|---|---|---|
| `Variant` | [caster](#var-caster) | `null` |
| `TelegraphArea` | [area](#var-area) | `null` |

## Methods

| | |
|---|---|
| `VFXSelectionTelegraph` | [create_new](#method-create-new)() *static* |
| `Array[VFX]` | [spawn_vfx](#method-spawn-vfx)( `vfx_manager: VFXManager, target: Variant = null, originator: Variant = null, timer: Timer = null` ) |
| `Array[VFX]` | [spawn_for](#method-spawn-for)( `ahead: TelegraphArea, vfx_manager: VFXManager, target: Variant, originator: Variant, timer: Timer = null` ) |
| `Variant` | [prepare_target_for_vfx_type](#method-prepare-target-for-vfx-type)( `target: Variant, originator: Variant = null` ) |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_vfx_type](#method-get-vfx-type)() |
| `String` | [get_vfx_name](#method-get-vfx-name)() |
| `Dictionary` | [get_telegraph_config](#method-get-telegraph-config)() |

## Enumerations

### enum SizeFrom {#enum-sizefrom}

Where the size of a telegraph comes from

- **BY_HAND** = `0` - the shape and size below
- **MATCH_ABILITY** = `1` - what the ability, the delayed effect or the step really hits: its shape, size, place and direction (TelegraphArea)

## Property descriptions

### SizeFrom size_from = SizeFrom.BY_HAND {#prop-size-from}

By Hand is the default because the default is what a file leaves out: a telegraph saved before this setting keeps its size. The editor makes a new one with Match Ability. When the ability hits several areas, or none that can be known before, the size below is used

### VFXTelegraph.TelegraphShape telegraph_shape = VFXTelegraph.TelegraphShape.CIRCLE {#prop-telegraph-shape}

The shape of the warning (a circle, a cone, a line ...).

### Vector2 telegraph_size = Vector2(5.0, 5.0) {#prop-telegraph-size}

X,Z for decal

### bool use_own_color = true {#prop-use-own-color}

Does this telegraph have a color of its own? Off: the colors of Game Settings, Gameplay, Telegraphs (enemy, friendly, own, seen from the player who looks). (On by default, because the default is what a file leaves out: a telegraph saved before this setting keeps its color. The editor makes a new one with Off.)

### Color telegraph_color = Color.RED {#prop-telegraph-color}

The color of the telegraph, when it has its own.

### float own_brightness = -1.0 {#prop-own-brightness}

How strongly it glows. Below 0: the brightness of Game Settings, Gameplay, Telegraphs.

### VFXTelegraph.TelegraphAttachment attachment_type = VFXTelegraph.TelegraphAttachment.POINT {#prop-attachment-type}

What the warning is attached to (a point, the user ...).

### float orientation_offset = 0.0 {#prop-orientation-offset}

Y rotation in degrees

## Variable descriptions

### Variant caster = null {#var-caster}

Who shows the telegraph, while it is being made (its color can depend on it)

### TelegraphArea area = null {#var-area}

What it warns of, while it is being made (null: its own size)

## Method descriptions

### VFXSelectionTelegraph create_new() {#method-create-new}

A new telegraph, as the editor makes it: it takes the colors of the game

### Array[VFX] spawn_vfx( vfx_manager: VFXManager, target: Variant = null, originator: Variant = null, timer: Timer = null ) {#method-spawn-vfx}

Makes the visual effect for a target and an originator. Gives the effects made. *(from [VFXSelection](/advanced/assets/selections-vfx/vfx-selection))*

### Array[VFX] spawn_for( ahead: TelegraphArea, vfx_manager: VFXManager, target: Variant, originator: Variant, timer: Timer = null ) {#method-spawn-for}

Plays the telegraph for what `ahead` (or null) will hit, at each of several points when the target is several

### Variant prepare_target_for_vfx_type( target: Variant, originator: Variant = null ) {#method-prepare-target-for-vfx-type}

Telegraph VFX uses target as-is (no special preparation needed)

### String get_description() {#method-get-description}

A short text about the visual effect, for the editor.

### String get_vfx_type() {#method-get-vfx-type}

The kind of visual effect (beam, loop, one shot ...).

### String get_vfx_name() {#method-get-vfx-name}

The name of the visual effect that is picked.

### Dictionary get_telegraph_config() {#method-get-telegraph-config}

Get telegraph configuration for VFXTelegraph

