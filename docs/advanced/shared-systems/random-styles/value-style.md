<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ValueStyle

**Inherits:** [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [BellCurveValue](/advanced/shared-systems/random-styles/bell-curve-value), [DiceValue](/advanced/shared-systems/random-styles/dice-value), [FlatRangeValue](/advanced/shared-systems/random-styles/flat-range-value)

The family of the value styles: a random number. The caller gives the range (a loot line's least and most), the style says how the numbers spread over it: the base is even over the range (Flat range). A style with a range of its own (Dice) says so with `uses_own_range`. Ends given the wrong way round are swapped. A null style is Flat range: `ValueStyle.roll_int_with(null, ...)` is `rng.int_range(low, high)`, so data without a style rolls as before.

## Methods

| | |
|---|---|
| `StringName` | [get_family](#method-get-family)() |
| `float` | [roll](#method-roll)( `rng: RandomStream, low: float, high: float, _state: Dictionary` ) |
| `int` | [roll_int](#method-roll-int)( `rng: RandomStream, low: int, high: int, _state: Dictionary` ) |
| `bool` | [uses_own_range](#method-uses-own-range)() |
| `Vector2` | [get_range](#method-get-range)( `low: float, high: float` ) |
| `float` | [roll_with](#method-roll-with)( `style: ValueStyle, rng: RandomStream, low: float, high: float, state: Dictionary` ) *static* |
| `int` | [roll_int_with](#method-roll-int-with)( `style: ValueStyle, rng: RandomStream, low: int, high: int, state: Dictionary` ) *static* |

## Method descriptions

### StringName get_family() {#method-get-family}

The family of the style: RandomStyles.CHANCE, PICK, VALUE or PLACEMENT (the family bases set it) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### float roll( rng: RandomStream, low: float, high: float, _state: Dictionary ) {#method-roll}

A number from `low` to `high`

### int roll_int( rng: RandomStream, low: int, high: int, _state: Dictionary ) {#method-roll-int}

A whole number from `low` to `high`, both in

### bool uses_own_range() {#method-uses-own-range}

True when the style makes its own range and leaves the caller's alone (the editor says the caller's least and most are not used)

### Vector2 get_range( low: float, high: float ) {#method-get-range}

The lowest and the highest result for a caller's range (x = lowest, y = highest; INF for no top), for the editor

### float roll_with( style: ValueStyle, rng: RandomStream, low: float, high: float, state: Dictionary ) {#method-roll-with}

A number with a style, or Flat range when there is none

### int roll_int_with( style: ValueStyle, rng: RandomStream, low: int, high: int, state: Dictionary ) {#method-roll-int-with}

A whole number with a style, or Flat range when there is none

