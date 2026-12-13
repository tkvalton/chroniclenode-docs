<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RangeHint

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The range hint of an exported number (`@export_range(least, most, step, "or_greater", "or_less")`): every generic field that edits a number (the condition and action windows, the event parameter windows, the unified resource window) reads its least, most and step here, so a 0-1 chance is not edited on 0.1 steps from -999999 to 999999. A chance (ChanceField.is_chance) gets the one chance step.

## Methods

| | |
|---|---|
| `Dictionary` | [parse](#method-parse)( `property: Dictionary` ) *static* |
| `Range` | [apply](#method-apply)( `range_control: Range, property: Dictionary, fallback_step: float = 0.01, fallback_min: float = -999999.0, fallback_max: float = 999999.0` ) *static* |

## Method descriptions

### Dictionary parse( property: Dictionary ) {#method-parse}

The parts of a property's range hint: &#123;"min", "max", "step" (0 when the hint has none), "or_greater", "or_less"&#125;; &#123;&#125; when the property has no range hint

### Range apply( range_control: Range, property: Dictionary, fallback_step: float = 0.01, fallback_min: float = -999999.0, fallback_max: float = 999999.0 ) {#method-apply}

Sets a Range from a property: its range hint, or `fallback_min` to `fallback_max` on `fallback_step` when it has none. A chance gets the chance field. An int without a step in its hint keeps steps of 1

