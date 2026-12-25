<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXTelegraph

**Inherits:** [VFX](/advanced/assets/vfx/vfx) < [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

Telegraph VFX - Warning/indicator effects for abilities Uses shader-based approach for smooth fill animations without texture regeneration

## Properties

| | | |
|---|---|---|
| `Vector2` | [telegraph_size](#prop-telegraph-size) | `Vector2(5.0, 5.0)` |
| `TelegraphShape` | [telegraph_shape](#prop-telegraph-shape) | `TelegraphShape.CIRCLE` |
| `Color` | [telegraph_color](#prop-telegraph-color) | `Color.RED` |
| `float` | [telegraph_brightness](#prop-telegraph-brightness) | `0.3` |
| `TelegraphAttachment` | [attachment_type](#prop-attachment-type) | `TelegraphAttachment.POINT` |
| `float` | [orientation_offset](#prop-orientation-offset) | `0.0` |

## Variables

| | | |
|---|---|---|
| `float` | [telegraph_duration](#var-telegraph-duration) | `0.0` |
| `float` | [completion_percentage](#var-completion-percentage) | `0.0` |
| `Tween` | [telegraph_tween](#var-telegraph-tween) |  |
| `MeshInstance3D` | [telegraph_mesh](#var-telegraph-mesh) |  |
| `ShaderMaterial` | [telegraph_material](#var-telegraph-material) |  |
| `Shader` | [telegraph_shader](#var-telegraph-shader) |  |
| `bool` | [is_telegraph_active](#var-is-telegraph-active) | `false` |
| `bool` | [is_interrupted](#var-is-interrupted) | `false` |
| `Texture2D` | [outline_texture](#var-outline-texture) | `null` |

## Methods

| | |
|---|---|
| `void` | [setup_from_selection](#method-setup-from-selection)( `selection: VFXSelectionTelegraph` ) |
| `void` | [set_outline_texture](#method-set-outline-texture)( `texture: Texture2D` ) |
| `bool` | [matches_ability](#method-matches-ability)() |
| `void` | [follow_area](#method-follow-area)() |
| `Color` | [color_for](#method-color-for)( `shown_by: Variant, looking: Variant` ) *static* |
| `void` | [look_from](#method-look-from)( `looking: Variant` ) |
| `void` | [start_telegraph](#method-start-telegraph)( `duration: float` ) |
| `void` | [interrupt_telegraph](#method-interrupt-telegraph)() |
| `float` | [default_fade_in](#method-default-fade-in)() |
| `float` | [default_fade_out](#method-default-fade-out)() |
| `void` | [deactivate_vfx](#method-deactivate-vfx)() |
| `bool` | [is_telegraph_valid](#method-is-telegraph-valid)() |
| `float` | [get_remaining_time](#method-get-remaining-time)() |
| `void` | [set_telegraph_shape](#method-set-telegraph-shape)( `shape: TelegraphShape` ) |
| `void` | [set_telegraph_color](#method-set-telegraph-color)( `color: Color` ) |
| `void` | [set_shader_parameter](#method-set-shader-parameter)( `param_name: String, value` ) |
| `void` | [reset_for_pooling](#method-reset-for-pooling)() |

## Enumerations

### enum TelegraphAttachment {#enum-telegraphattachment}

The options of telegraph attachment: point, attached.

- **POINT** = `0`

### enum TelegraphShape {#enum-telegraphshape}

The options of telegraph shape: circle, square.

- **CIRCLE** = `0`
- **SQUARE** = `1`

## Constants

- `const` **TELEGRAPH_FILL_SHADER** = `preload("res://addons/chroniclenode/assets/shaders/telegraph_fill_shader.gdsh...` - The shader that fills the warning.

## Property descriptions

*Telegraph Settings*

### Vector2 telegraph_size = Vector2(5.0, 5.0) {#prop-telegraph-size}

The size of the warning.

### TelegraphShape telegraph_shape = TelegraphShape.CIRCLE {#prop-telegraph-shape}

The shape of the warning.

### Color telegraph_color = Color.RED {#prop-telegraph-color}

The color of the warning.

### float telegraph_brightness = 0.3 {#prop-telegraph-brightness}

How strongly it glows

### TelegraphAttachment attachment_type = TelegraphAttachment.POINT {#prop-attachment-type}

What the warning is attached to.

### float orientation_offset = 0.0 {#prop-orientation-offset}

Y rotation in degrees

## Variable descriptions

### float telegraph_duration = 0.0 {#var-telegraph-duration}

Animation

### float completion_percentage = 0.0 {#var-completion-percentage}

0.0 to 1.0 progression

### Tween telegraph_tween {#var-telegraph-tween}

The tween that fills the warning.

### MeshInstance3D telegraph_mesh {#var-telegraph-mesh}

Telegraph visual components

### ShaderMaterial telegraph_material {#var-telegraph-material}

The material of the warning.

### Shader telegraph_shader {#var-telegraph-shader}

The shader of the warning.

### bool is_telegraph_active = false {#var-is-telegraph-active}

State tracking

### bool is_interrupted = false {#var-is-interrupted}

True when the warning was cut short.

### Texture2D outline_texture = null {#var-outline-texture}

The picture of the shape the warning draws (a telegraph outline of the library, src/data/vfx/telegraph: the red channel is the area, the green how far inside the edge, the blue the order it fills in). With none the circle or the square is drawn

## Method descriptions

### void setup_from_selection( selection: VFXSelectionTelegraph ) {#method-setup-from-selection}

Setup telegraph from selection (called by VFXManager)

### void set_outline_texture( texture: Texture2D ) {#method-set-outline-texture}

Set the picture of the shape (the VFXManager picks it by the name of the telegraph; null goes back to the circle and square)

### bool matches_ability() {#method-matches-ability}

Does it take its size and place from what the ability hits?

### void follow_area() {#method-follow-area}

Lies where the area is now (each frame: the caster turns, the target walks). When the caster or the target is gone it stays where it was

### Color color_for( shown_by: Variant, looking: Variant ) {#method-color-for}

The color of a telegraph that `shown_by` shows, for `looking` (the character the player controls): own, friendly, else enemy. What a pet or a summoned object shows counts as its summoner's

### void look_from( looking: Variant ) {#method-look-from}

The player controls another character now: whose friend the caster is, is asked again

### void start_telegraph( duration: float ) {#method-start-telegraph}

Start the telegraph animation with given duration

### void interrupt_telegraph() {#method-interrupt-telegraph}

Called when telegraph is interrupted (cast cancelled, etc.)

### float default_fade_in() {#method-default-fade-in}

A warning fades in over 0.1 s and, cut short, out over 0.15 s

### float default_fade_out() {#method-default-fade-out}

The fade out of the kind of effect (VFX: 0.2 s); a kind overrides it *(from [VFX](/advanced/assets/vfx/vfx))*

### void deactivate_vfx() {#method-deactivate-vfx}

Override cleanup to handle telegraph-specific cleanup

### bool is_telegraph_valid() {#method-is-telegraph-valid}

Check if telegraph is still valid

### float get_remaining_time() {#method-get-remaining-time}

Get remaining time on telegraph

### void set_telegraph_shape( shape: TelegraphShape ) {#method-set-telegraph-shape}

Set telegraph shape (can be called at runtime)

### void set_telegraph_color( color: Color ) {#method-set-telegraph-color}

Set telegraph color (can be called at runtime)

### void set_shader_parameter( param_name: String, value ) {#method-set-shader-parameter}

Set shader parameter directly (for advanced customization)

### void reset_for_pooling() {#method-reset-for-pooling}

Reset telegraph for pool reuse

