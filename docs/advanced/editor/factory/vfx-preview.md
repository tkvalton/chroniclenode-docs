<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXPreview

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The preview of a visual effect (VFX tab): the effect plays in a 3D view you can turn around (AssetViewport3D). A **loop** effect plays by itself; a **one shot** plays again and again (Repeat, on to begin with) or once each time you press Play; a **weather** has a slider for its intensity; a **beam** stretches between two points (a length slider, and a sweep that moves the far end); a **path** puts its section along a line; a **telegraph** fills up on the ground (a circle or a square, a size); a **material** is on a capsule the size of a character. A speed slider slows the effect down to look at it. The effect is shown as the scene is: the preview does not run the game's effect code (pools, timers, targets), it starts the particles and the animation of the scene and places the parts of a beam and a path the way the effect does. See docs: Assets &gt; VFX.

## Variables

| | | |
|---|---|---|
| `String` | [vfx_type](#var-vfx-type) | `""` |
| `Node` | [instance](#var-instance) | `null` |
| `ShaderMaterial` | [telegraph_material](#var-telegraph-material) | `null` |
| `ColorPickerButton` | [color_button](#var-color-button) | `null` |
| `CheckBox` | [chain_check](#var-chain-check) | `null` |
| `HBoxContainer` | [tint_row](#var-tint-row) | `null` |
| `CheckBox` | [tint_check](#var-tint-check) | `null` |
| `ColorPickerButton` | [tint_color_button](#var-tint-color-button) | `null` |
| `OptionButton` | [tint_mode_option](#var-tint-mode-option) | `null` |
| `HSlider` | [tint_strength_slider](#var-tint-strength-slider) | `null` |
| `HBoxContainer` | [scale_row](#var-scale-row) | `null` |
| `HSlider` | [scale_slider](#var-scale-slider) | `null` |
| `Label` | [scale_label](#var-scale-label) | `null` |
| `Array[SpinBox]` | [offset_spins](#var-offset-spins) | `[]` |
| `HBoxContainer` | [weapon_row](#var-weapon-row) | `null` |
| `OptionButton` | [weapon_option](#var-weapon-option) | `null` |
| `MeshInstance3D` | [weapon_node](#var-weapon-node) | `null` |
| `HBoxContainer` | [fade_row](#var-fade-row) | `null` |
| `HSlider` | [fade_slider](#var-fade-slider) | `null` |
| `Label` | [fade_label](#var-fade-label) | `null` |
| `SpinBox` | [fade_time_spin](#var-fade-time-spin) | `null` |
| `OptionButton` | [fade_style_option](#var-fade-style-option) | `null` |
| `CheckBox` | [fade_loop_check](#var-fade-loop-check) | `null` |
| `HBoxContainer` | [move_row](#var-move-row) | `null` |
| `CheckBox` | [move_check](#var-move-check) | `null` |
| `OptionButton` | [move_way_option](#var-move-way-option) | `null` |
| `HSlider` | [move_speed_slider](#var-move-speed-slider) | `null` |
| `Label` | [move_speed_label](#var-move-speed-label) | `null` |
| `HBoxContainer` | [eye_row](#var-eye-row) | `null` |
| `ColorPickerButton` | [eye_color_button](#var-eye-color-button) | `null` |
| `HSlider` | [eye_glow_slider](#var-eye-glow-slider) | `null` |

## Methods

| | |
|---|---|
| `bool` | [show_vfx](#method-show-vfx)( `path: String, type: String` ) |
| `void` | [clear](#method-clear)() |
| `void` | [play](#method-play)() |
| `Vector2` | [fade_times](#method-fade-times)() |
| `void` | [use_selection](#method-use-selection)( `selection: VFXSelection` ) |

## Constants

- `Array[String]` **PREVIEWED** = `["oneshot", "loop", "enchant", "weather", "beam", "path", "telegraph", "mater...` - The kinds of effect the preview plays
- `float` **REPEAT_GAP** = `0.6` - The seconds between the end of a one shot and the next play when it repeats
- `Vector3` **BEAM_START** = `Vector3(0.0, 1.0, 0.0)` - Where a beam starts and a path begins (metres above the ground)
- `Array[String]` **MOVING** = `["oneshot", "loop", "enchant"]` - THE MOVE: the figure and the effect travel over the ground, to see what an effect leaves behind it, how it turns the way it goes, and how much it gives at a speed

## Variable descriptions

### String vfx_type = "" {#var-vfx-type}

The kind of the effect in the view ("oneshot", "loop" ...)

### Node instance = null {#var-instance}

The effect in the view

### ShaderMaterial telegraph_material = null {#var-telegraph-material}

The material of the warning of a telegraph, and the clock of its fill

### ColorPickerButton color_button = null {#var-color-button}

The colour of the warning of a telegraph, and the switch that shows a beam that chains as a chain of beams (made in _ready)

### CheckBox chain_check = null {#var-chain-check}

*No description yet.*

### HBoxContainer tint_row = null {#var-tint-row}

The row with the tint of the preview (a colour put on the effect to see it in another colour: made in _ready), and its controls

### CheckBox tint_check = null {#var-tint-check}

*No description yet.*

### ColorPickerButton tint_color_button = null {#var-tint-color-button}

*No description yet.*

### OptionButton tint_mode_option = null {#var-tint-mode-option}

*No description yet.*

### HSlider tint_strength_slider = null {#var-tint-strength-slider}

*No description yet.*

### HBoxContainer scale_row = null {#var-scale-row}

SCALE (2026-11-19, the user: every effect can be scaled, in the VFX tab too): how big the effect is shown (1: as made)

### HSlider scale_slider = null {#var-scale-slider}

*No description yet.*

### Label scale_label = null {#var-scale-label}

*No description yet.*

### Array[SpinBox] offset_spins = [] {#var-offset-spins}

The Offset row (2026-11-20): side, up, forward (forward is -Z of the effect)

### HBoxContainer weapon_row = null {#var-weapon-row}

*No description yet.*

### OptionButton weapon_option = null {#var-weapon-option}

*No description yet.*

### MeshInstance3D weapon_node = null {#var-weapon-node}

*No description yet.*

### HBoxContainer fade_row = null {#var-fade-row}

THE FADE (2026-11-16, the user: see an effect or a material fade on and off): how much of it is on (a slider in %), fade in / out over a time, again and again (Loop), and how (fade or dissolve)

### HSlider fade_slider = null {#var-fade-slider}

*No description yet.*

### Label fade_label = null {#var-fade-label}

*No description yet.*

### SpinBox fade_time_spin = null {#var-fade-time-spin}

*No description yet.*

### OptionButton fade_style_option = null {#var-fade-style-option}

*No description yet.*

### CheckBox fade_loop_check = null {#var-fade-loop-check}

*No description yet.*

### HBoxContainer move_row = null {#var-move-row}

*No description yet.*

### CheckBox move_check = null {#var-move-check}

*No description yet.*

### OptionButton move_way_option = null {#var-move-way-option}

*No description yet.*

### HSlider move_speed_slider = null {#var-move-speed-slider}

*No description yet.*

### Label move_speed_label = null {#var-move-speed-label}

*No description yet.*

### HBoxContainer eye_row = null {#var-eye-row}

THE EYES of an eye glow material: its colour and how bright, set on the preview's copy

### ColorPickerButton eye_color_button = null {#var-eye-color-button}

*No description yet.*

### HSlider eye_glow_slider = null {#var-eye-glow-slider}

*No description yet.*

## Method descriptions

### bool show_vfx( path: String, type: String ) {#method-show-vfx}

Shows an effect: the scene of the file, and the controls of its kind. Plays at once. False when the kind has no preview or the file does not load

### void clear() {#method-clear}

Empties the preview

### void play() {#method-play}

Plays the effect from its start: a one shot once (and again after its length when Repeat is on), a loop from the beginning, a beam and a path placed again

### Vector2 fade_times() {#method-fade-times}

How long the effect shown fades in (x) and out (y): its own fade_in and fade_out, or the defaults of its kind (VFXFade.DEFAULTS; a loop or a beam with an end animation fades out over it), as VFX does in the game (read as properties: in the editor a one shot is a placeholder, with no methods to call)

### void use_selection( selection: VFXSelection ) {#method-use-selection}

Plays as a selection (the VFX selection window): its tint and scale shown now, its start and end and its fades on the next Play. Null: as made

