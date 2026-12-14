<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeScaleCondition

**Inherits:** [Condition](/advanced/shared-systems/condition-bases/condition) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Checks how fast time runs now (the time scale of the ChronoManager): "while bullet time is on, the trap does not fire", "only when time runs normally", "when time is stopped". Slowed is any scale between 0 and 1 (slow motion, an ease, a hit-stop); stopped is a scale of 0 for any reason; paused is a Pause request (the in-game menu, a popup that pauses). See docs/systems/time-scale-plan.md (5.3).

## Properties

| | | |
|---|---|---|
| `Check` | [check](#prop-check) | `Check.SLOWED` |
| `float` | [scale](#prop-scale) | `0.5` |

## Methods

| | |
|---|---|
| `bool` | [evaluate](#method-evaluate)( `_argument: Variant = null` ) |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `String` | [get_expected_argument_type](#method-get-expected-argument-type)() |
| `bool` | [is_valid](#method-is-valid)() |

## Enumerations

### enum Check {#enum-check}

What the condition checks

- **NORMAL** = `0` - Time runs at normal speed (a scale of 1)
- **SLOWED** = `1` - Time is slowed (a scale above 0 and below 1)
- **STOPPED** = `2` - Time is stopped (a scale of 0, for any reason: the pause too)
- **PAUSED** = `3` - The game is paused (the in-game menu, a popup that pauses)
- **SCALE_BELOW** = `4` - The scale is below the number
- **SCALE_ABOVE** = `5` - The scale is above the number

## Property descriptions

### Check check = Check.SLOWED {#prop-check}

Normal, slowed, stopped, paused, or the scale below or above a number

### float scale = 0.5 {#prop-scale}

The number for Scale below and Scale above (0 to 1)

## Method descriptions

### bool evaluate( _argument: Variant = null ) {#method-evaluate}

Is the condition met?

### String get_description() {#method-get-description}

A short text about what the condition checks.

### String get_function_description() {#method-get-function-description}

The sentence the editor shows for the condition, with &#123;placeholders&#125; for its values.

### String get_expected_argument_type() {#method-get-expected-argument-type}

The kind of thing the condition is checked against (an entity, an encounter ...).

### bool is_valid() {#method-is-valid}

Are the settings of the condition complete?

