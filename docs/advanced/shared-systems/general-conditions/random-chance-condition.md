<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomChanceCondition

**Inherits:** [EntityCondition](/advanced/shared-systems/condition-bases/entity-condition) < [Condition](/advanced/shared-systems/condition-bases/condition) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Checks if a random roll succeeds, with a chance from 0 to 1 (0.25 = 25 %). How the roll smooths out luck is its chance style (Independent when none is set: True PRD, Pity timer, Streak breaker ... see RandomStyles).

## Properties

| | | |
|---|---|---|
| `float` | [chance](#prop-chance) | `0.5` |
| `ChanceStyle` | [chance_style](#prop-chance-style) |  |

## Methods

| | |
|---|---|
| `bool` | [evaluate](#method-evaluate)( `argument: Variant = null` ) |
| `int` | [get_failures](#method-get-failures)( `user: Variant = null` ) |
| `float` | [get_current_chance](#method-get-current-chance)( `user: Variant = null` ) |
| `void` | [reset_pity_timer](#method-reset-pity-timer)( `user: Variant = null` ) |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Property descriptions

### float chance = 0.5 {#prop-chance}

The chance of success, 0 to 1 (0.5 = a 50 % chance)

### ChanceStyle chance_style {#prop-chance-style}

How the chance is rolled: none = each roll on its own (Independent); a style or a preset smooths out luck (True PRD, Pity timer, Streak breaker ...)

## Method descriptions

### bool evaluate( argument: Variant = null ) {#method-evaluate}

Is the condition met?

### int get_failures( user: Variant = null ) {#method-get-failures}

The failures in a row of this user (the argument given to evaluate)

### float get_current_chance( user: Variant = null ) {#method-get-current-chance}

Get current effective chance of a user, 0 to 1 (for debugging/UI)

### void reset_pity_timer( user: Variant = null ) {#method-reset-pity-timer}

Reset the state of one user, or of every user when none is given (useful for combat state transitions)

### String get_description() {#method-get-description}

A short text about what the condition checks.

### String get_function_description() {#method-get-function-description}

The sentence the editor shows for the condition, with &#123;placeholders&#125; for its values.

