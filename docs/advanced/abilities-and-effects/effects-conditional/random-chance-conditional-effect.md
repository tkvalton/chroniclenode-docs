<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomChanceConditionalEffect

**Inherits:** [ConditionalEffect](/advanced/abilities-and-effects/effects-base/conditional-effect) < [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Applies child effects based on a chance from 0 to 1 (0.25 = 25 %). Its chance style smooths out bad luck streaks (True PRD, Pity timer, Streak breaker ...; none = each roll on its own). The style's state (failures in a row) is kept per effect instance.

## Properties

| | | |
|---|---|---|
| `float` | [chance](#prop-chance) | `0.25` |
| `ChanceStyle` | [chance_style](#prop-chance-style) |  |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `float` | [get_current_chance](#method-get-current-chance)( `effect_instance: EffectInstance` ) |
| `void` | [reset_rng_state](#method-reset-rng-state)( `effect_instance: EffectInstance` ) |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Constants

- `String` **STATE_KEY** = `"chance_style_state"` - The key of the style's state in the effect instance's custom data

## Property descriptions

*Condition Settings*

### float chance = 0.25 {#prop-chance}

Base chance (25 % is stored as 0.25) for the effect to trigger

### ChanceStyle chance_style {#prop-chance-style}

How the chance is rolled: none = each roll on its own (Independent); a style or a preset smooths out luck (True PRD, Pity timer, Streak breaker ...)

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

What the effect does to its target when it is applied.

### float get_current_chance( effect_instance: EffectInstance ) {#method-get-current-chance}

Returns the effective chance for this instance, 0 to 1 (accounts for the style's state). Useful for debugging and UI display.

### void reset_rng_state( effect_instance: EffectInstance ) {#method-reset-rng-state}

Resets the RNG state for this effect instance (e.g. on combat state transitions).

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

