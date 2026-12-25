<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectSentenceLabel

**Inherits:** [Label](https://docs.godotengine.org/en/stable/classes/class_label.html)

The sentence of an effect (EffectSentence) under its value. It follows the value while it is typed, before the box takes it over

## Variables

| | | |
|---|---|---|
| `Effect` | [effect](#var-effect) |  |

## Methods

| | |
|---|---|
| `void` | [refresh](#method-refresh)() |
| `void` | [follow](#method-follow)( `box: SpinBox, put: Callable` ) |

## Variable descriptions

### Effect effect {#var-effect}

*No description yet.*

## Method descriptions

### void refresh() {#method-refresh}

*No description yet.*

### void follow( box: SpinBox, put: Callable ) {#method-follow}

`box` holds the value of the effect: `put.call(copy, number)` puts a number in a copy of the effect

