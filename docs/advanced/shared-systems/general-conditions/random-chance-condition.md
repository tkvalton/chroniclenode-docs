<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomChanceCondition

**Inherits:** [EntityCondition](/advanced/shared-systems/condition-bases/entity-condition) < [Condition](/advanced/shared-systems/condition-bases/condition) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Checks if a random roll succeeds, with a chance from 0 to 1 (0.25 = 25 %). Supports multiple RNG modes including pity timers for bad luck protection.

## Properties

| | | |
|---|---|---|
| `float` | [chance](#prop-chance) | `0.5` |
| `RngMode` | [rng_mode](#prop-rng-mode) | `RngMode.PURE_RANDOM` |
| `float` | [pity_increase](#prop-pity-increase) | `0.05` |
| `float` | [max_pity_chance](#prop-max-pity-chance) | `1.0` |
| `int` | [max_failures](#prop-max-failures) | `5` |

## Methods

| | |
|---|---|
| `bool` | [evaluate](#method-evaluate)( `argument: Variant = null` ) |
| `int` | [get_failures](#method-get-failures)( `user: Variant = null` ) |
| `float` | [get_current_chance](#method-get-current-chance)( `user: Variant = null` ) |
| `void` | [reset_pity_timer](#method-reset-pity-timer)( `user: Variant = null` ) |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Enumerations

### enum RngMode {#enum-rngmode}

The options of rng mode: pure random, pity timer, streak breaker, weighted streak.

- **PURE_RANDOM** = `0` - Each roll is independent (original behavior)
- **PITY_TIMER** = `1` - Chance increases after each failure
- **STREAK_BREAKER** = `2` - Guarantees success after X failures
- **WEIGHTED_STREAK** = `3` - Combines pity timer with guaranteed success

## Property descriptions

### float chance = 0.5 {#prop-chance}

The chance of success, 0 to 1 (0.5 = a 50 % chance)

### RngMode rng_mode = RngMode.PURE_RANDOM {#prop-rng-mode}

How luck is smoothed out: pure random, a growing chance after failures, or a guaranteed success after a streak of failures

*Pity Timer Settings*

### float pity_increase = 0.05 {#prop-pity-increase}

How much the chance grows per failure, 0 to 1 (0.05 = 5 percentage points; only for PITY_TIMER and WEIGHTED_STREAK)

### float max_pity_chance = 1.0 {#prop-max-pity-chance}

The most the pity timer can raise the chance to, 0 to 1. It never lowers the chance: a cap below the chance above leaves the chance as it is

*Streak Breaker Settings*

### int max_failures = 5 {#prop-max-failures}

Maximum failures before guaranteed success (only for STREAK_BREAKER and WEIGHTED_STREAK)

## Method descriptions

### bool evaluate( argument: Variant = null ) {#method-evaluate}

Is the condition met?

### int get_failures( user: Variant = null ) {#method-get-failures}

The failures in a row of this user (the argument given to evaluate)

### float get_current_chance( user: Variant = null ) {#method-get-current-chance}

Get current effective chance of a user, 0 to 1 (for debugging/UI)

### void reset_pity_timer( user: Variant = null ) {#method-reset-pity-timer}

Reset the failure counter of one user, or of every user when none is given (useful for combat state transitions)

### String get_description() {#method-get-description}

A short text about what the condition checks.

### String get_function_description() {#method-get-function-description}

The sentence the editor shows for the condition, with &#123;placeholders&#125; for its values.

