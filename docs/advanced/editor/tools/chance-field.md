<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ChanceField

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The one way the editors show a chance: a number from 0 to 1 (0.25 = 25 %) on the one chance step, 0.001 (0.1 %), so 0.5 % and 0.1 % can be typed. Every box that edits a chance goes through `setup` (or `make_spin`); a generic field (a condition's settings, an event's float, a task's export) asks `is_chance` for the property. The range hints of the other numbers are read with `RangeHint`.

## Methods

| | |
|---|---|
| `Range` | [setup](#method-setup)( `range_control: Range, tip: String = ""` ) *static* |
| `SpinBox` | [make_spin](#method-make-spin)( `value: float, on_changed: Callable = Callable(), tip: String = ""` ) *static* |
| `bool` | [is_chance](#method-is-chance)( `property: Dictionary` ) *static* |
| `String` | [text](#method-text)( `value: float` ) *static* |

## Constants

- `float` **STEP** = `0.001` - The step of every chance field (0.1 %)
- `String` **TIP** = `"A chance from 0 to 1: 0.25 is 25 %, 0.005 is 0.5 %, 1 is always"` - The tooltip of a chance field that has none of its own

## Method descriptions

### Range setup( range_control: Range, tip: String = "" ) {#method-setup}

Makes a Range (a SpinBox, a slider, an EditorSpinSlider) a chance field: 0 to 1 on the chance step. The value is kept (clamped)

### SpinBox make_spin( value: float, on_changed: Callable = Callable(), tip: String = "" ) {#method-make-spin}

A SpinBox for a chance (0 to 1, the chance step) with a value; `on_changed` gets the new value

### bool is_chance( property: Dictionary ) {#method-is-chance}

Is a property (from get_property_list) a chance? A float with a range hint from 0 to 1 whose name says chance or probability

### String text( value: float ) {#method-text}

A chance for people ("25%", "0.5%")

