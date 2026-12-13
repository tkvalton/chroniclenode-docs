<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DiceValue

**Inherits:** [ValueStyle](/advanced/shared-systems/random-styles/value-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Dice: the sum of a number of dice plus a modifier ("2d6 + 1"). The dice make their own range, so the caller's least and most are not used, unless "Clamp to range" is on. Advantage rolls the whole set twice and keeps the higher sum (disadvantage the lower). An exploding die that shows its highest face is rolled again and added (at most 20 times). Keep highest keeps the best few dice of the set.

## Properties

| | | |
|---|---|---|
| `int` | [count](#prop-count) | `2` |
| `int` | [sides](#prop-sides) | `6` |
| `int` | [modifier](#prop-modifier) | `0` |
| `RollMode` | [roll_mode](#prop-roll-mode) | `RollMode.NORMAL` |
| `bool` | [exploding](#prop-exploding) | `false` |
| `int` | [keep_highest](#prop-keep-highest) | `0` |
| `bool` | [clamp_to_range](#prop-clamp-to-range) | `false` |

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `bool` | [uses_own_range](#method-uses-own-range)() |
| `float` | [roll](#method-roll)( `rng: RandomStream, low: float, high: float, state: Dictionary` ) |
| `int` | [roll_int](#method-roll-int)( `rng: RandomStream, low: int, high: int, _state: Dictionary` ) |
| `int` | [roll_set](#method-roll-set)( `rng: RandomStream` ) |
| `Vector2` | [get_range](#method-get-range)( `low: float, high: float` ) |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |

## Enumerations

### enum RollMode {#enum-rollmode}

How the set is rolled: once, twice keeping the higher sum, or twice keeping the lower

- **NORMAL** = `0` - Once
- **ADVANTAGE** = `1` - Twice, the higher sum
- **DISADVANTAGE** = `2` - Twice, the lower sum

## Constants

- `int` **MAX_EXPLOSIONS** = `20`

## Property descriptions

### int count = 2 {#prop-count}

How many dice

### int sides = 6 {#prop-sides}

The faces of each die

### int modifier = 0 {#prop-modifier}

Added to the sum (can be below 0)

### RollMode roll_mode = RollMode.NORMAL {#prop-roll-mode}

Once, or twice keeping the higher (advantage) or the lower (disadvantage) sum

### bool exploding = false {#prop-exploding}

A die that shows its highest face is rolled again and added (at most 20 times a die)

### int keep_highest = 0 {#prop-keep-highest}

Keep only the highest dice of the set (0 = all of them)

### bool clamp_to_range = false {#prop-clamp-to-range}

Keep the result between the caller's least and most (a loot line's quantities). Off: the dice give their own range

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### bool uses_own_range() {#method-uses-own-range}

True when the style makes its own range and leaves the caller's alone (the editor says the caller's least and most are not used) *(from [ValueStyle](/advanced/shared-systems/random-styles/value-style))*

### float roll( rng: RandomStream, low: float, high: float, state: Dictionary ) {#method-roll}

A number from `low` to `high` *(from [ValueStyle](/advanced/shared-systems/random-styles/value-style))*

### int roll_int( rng: RandomStream, low: int, high: int, _state: Dictionary ) {#method-roll-int}

A whole number from `low` to `high`, both in *(from [ValueStyle](/advanced/shared-systems/random-styles/value-style))*

### int roll_set( rng: RandomStream ) {#method-roll-set}

One roll of the set: the dice, the kept ones summed, plus the modifier

### Vector2 get_range( low: float, high: float ) {#method-get-range}

The lowest and the highest result for a caller's range (x = lowest, y = highest; INF for no top), for the editor *(from [ValueStyle](/advanced/shared-systems/random-styles/value-style))*

### String describe() {#method-describe}

The dice in the usual words: "2d6 + 1", "4d6 keep 3", "1d20 advantage"

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings: &#123;variable name: sentence&#125; *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

