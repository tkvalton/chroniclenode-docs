<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ChanceField

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The one way the editors show a chance: a percentage ("25 %"), which is stored 0 to 1 (0.25) and is the `value` of the box, on the one chance step, 0.001 (0.1 %). Every box that edits a chance goes through `setup` (or `make_spin`); a generic field (a condition's settings, an event's float, a task's export) asks `is_chance` for the property. The range hints of the other numbers are read with `RangeHint`. The other shares of the game that are stored 0 to 1 (SHARES) are shown as a percentage in the same way (`is_percent`).

## Methods

| | |
|---|---|
| `Range` | [setup](#method-setup)( `range_control: Range, tip: String = ""` ) *static* |
| `SpinBox` | [make_spin](#method-make-spin)( `value: float, on_changed: Callable = Callable(), tip: String = ""` ) *static* |
| `bool` | [is_percent](#method-is-percent)( `property: Dictionary` ) *static* |
| `bool` | [is_chance](#method-is-chance)( `property: Dictionary` ) *static* |
| `String` | [text](#method-text)( `value: float` ) *static* |

## Constants

- `float` **STEP** = `0.001` - The step of every chance field (0.1 %)
- `String` **TIP** = `"A chance in percent, from 0 to 100: 100 is always"` - The tooltip of a chance field that has none of its own
- `PackedStringArray` **SHARES** = `["leech_percentage", "min_charge_multiplier", "health_percentage", "movement_...` - The settings that are a share stored 0 to 1 and no chance. Their boxes show a percentage
- `PackedStringArray` **SHARES_OF_A_CHANCE** = `["step", "cap"]` - Those of a chance style that count in its chance (the pity styles). Other settings have these names too, so only with a range from 0 to 1

## Method descriptions

### Range setup( range_control: Range, tip: String = "" ) {#method-setup}

Makes a Range (a SpinBox, a slider, an EditorSpinSlider) a chance field: 0 to 1 on the chance step. The value is kept (clamped)

### SpinBox make_spin( value: float, on_changed: Callable = Callable(), tip: String = "" ) {#method-make-spin}

A SpinBox for a chance (0 to 1, the chance step) with a value; `on_changed` gets the new value

### bool is_percent( property: Dictionary ) {#method-is-percent}

Is a property (from get_property_list) stored 0 to 1 and shown as a percentage: a chance, or one of the SHARES?

### bool is_chance( property: Dictionary ) {#method-is-chance}

Is a property (from get_property_list) a chance? A float with a range hint from 0 to 1 whose name says chance or probability

### String text( value: float ) {#method-text}

A chance for people ("25%", "0.5%")

