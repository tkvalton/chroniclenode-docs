<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ChainEffect

**Inherits:** [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

ChainEffect applies child effects in a chain between multiple targets

## Properties

| | | |
|---|---|---|
| `float` | [chain_range](#prop-chain-range) | `5.0` |
| `int` | [max_chains](#prop-max-chains) | `3` |
| `bool` | [chain_previous_target](#prop-chain-previous-target) | `true` |
| `ChainTargetType` | [chain_target_type](#prop-chain-target-type) | `ChainTargetType.ENAMY` |

## Methods

| | |
|---|---|
| `Array[VFXSelection]` | [selections_to_play](#method-selections-to-play)( `crit: bool = false` ) |
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `Variant` | [get_event_place](#method-get-event-place)( `effect_instance: EffectInstance` ) |
| `Dictionary` | [get_event_details](#method-get-event-details)( `effect_instance: EffectInstance` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |

## Enumerations

### enum ChainTargetType {#enum-chaintargettype}

The options of chain target type: enamy, ally, all.

- **ENAMY** = `0`
- **ALLY** = `1`
- **ALL** = `2`

## Constants

- `float` **BEAM_SECONDS** = `0.5` - How long the beams of a chain that is over at once are shown

## Property descriptions

### float chain_range = 5.0 {#prop-chain-range}

How far the effect can jump to the next target.

### int max_chains = 3 {#prop-max-chains}

How many times the effect can jump.

### bool chain_previous_target = true {#prop-chain-previous-target}

True when the effect can jump back to a target it already hit.

### ChainTargetType chain_target_type = ChainTargetType.ENAMY {#prop-chain-target-type}

Which targets the effect jumps to (enemies, allies ...).

## Method descriptions

### Array[VFXSelection] selections_to_play( crit: bool = false ) {#method-selections-to-play}

The beam of a chain runs from target to target and is made by the chain itself: everything else (the extra VFX, a crit VFX, a main VFX that is no beam) plays on the first target as for any effect. What the chain makes is kept apart from these (meta "chain_vfx"), so neither stops the other

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Override to implement chaining logic

### Variant get_event_place( effect_instance: EffectInstance ) {#method-get-event-place}

Where the chain is: at the last one it reached

### Dictionary get_event_details( effect_instance: EffectInstance ) {#method-get-event-details}

`chain`: whom it reached, in order (the same one more than once when repeats are allowed)

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Clean up beam VFX when effect ends

### String get_effect_description() {#method-get-effect-description}

Get effect description for tooltips *(from [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect))*

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

### bool is_one_off_application() {#method-is-one-off-application}

What this effect does it does once, when it is applied: a loaded save does not do it again

