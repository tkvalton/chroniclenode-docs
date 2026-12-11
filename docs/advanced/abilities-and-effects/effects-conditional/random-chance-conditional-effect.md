<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomChanceConditionalEffect

**Inherits:** [ConditionalEffect](/advanced/abilities-and-effects/effects-base/conditional-effect) < [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Applies child effects based on a chance from 0 to 1 (0.25 = 25 %), with optional advanced RNG modes to smooth out bad luck streaks.

## Properties

| | | |
|---|---|---|
| `float` | [chance](#prop-chance) | `0.25` |
| `RngMode` | [rng_mode](#prop-rng-mode) | `RngMode.PURE_RANDOM` |
| `float` | [pity_increase](#prop-pity-increase) | `0.05` |
| `float` | [pity_max_chance](#prop-pity-max-chance) | `1.0` |
| `int` | [streak_max_failures](#prop-streak-max-failures) | `5` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `float` | [get_current_chance](#method-get-current-chance)( `effect_instance: EffectInstance` ) |
| `void` | [reset_rng_state](#method-reset-rng-state)( `effect_instance: EffectInstance` ) |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Enumerations

### enum RngMode {#enum-rngmode}

The options of rng mode: pure random, pity timer, streak breaker, weighted streak.

- **PURE_RANDOM** = `0` - Each roll is fully independent
- **PITY_TIMER** = `1` - Chance increases after each failure
- **STREAK_BREAKER** = `2` - Guarantees success after N consecutive failures
- **WEIGHTED_STREAK** = `3` - Combines pity timer with a guaranteed-success ceiling

## Property descriptions

*Condition Settings*

### float chance = 0.25 {#prop-chance}

Base chance (0 to 1: 0.25 = 25 %) for the effect to trigger

*RNG Mode*

### RngMode rng_mode = RngMode.PURE_RANDOM {#prop-rng-mode}

How the chance is rolled: purely random, or a mode that evens out bad luck streaks.

*Pity Timer Settings*

### float pity_increase = 0.05 {#prop-pity-increase}

Chance increase per consecutive failure, 0 to 1 (0.05 = 5 percentage points; used by PITY_TIMER and WEIGHTED_STREAK)

### float pity_max_chance = 1.0 {#prop-pity-max-chance}

The most the pity timer can raise the chance to, 0 to 1 (used by PITY_TIMER and WEIGHTED_STREAK). It never lowers the base chance

*Streak Breaker Settings*

### int streak_max_failures = 5 {#prop-streak-max-failures}

Consecutive failures before success is guaranteed (used by STREAK_BREAKER and WEIGHTED_STREAK)

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

What the effect does to its target when it is applied.

### float get_current_chance( effect_instance: EffectInstance ) {#method-get-current-chance}

Returns the effective chance for this instance, 0 to 1 (accounts for pity / streak state). Useful for debugging and UI display.

### void reset_rng_state( effect_instance: EffectInstance ) {#method-reset-rng-state}

Resets the RNG state for this effect instance (e.g. on combat state transitions).

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

