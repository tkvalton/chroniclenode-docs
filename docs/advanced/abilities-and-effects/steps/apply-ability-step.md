<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ApplyAbilityStep

**Inherits:** [AbilityStep](/advanced/abilities-and-effects/steps/ability-step) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Applies effects, as the effects on use do

## Properties

| | | |
|---|---|---|
| `Array[int]` | [effect_ids](#prop-effect-ids) | `[]` |

## Methods

| | |
|---|---|
| `Array` | [get_effect_ids](#method-get-effect-ids)() |
| `bool` | [holds_effects](#method-holds-effects)() |
| `bool` | [uses_aim](#method-uses-aim)() |
| `void` | [perform](#method-perform)( `run: AbilityRun` ) |
| `String` | [get_summary](#method-get-summary)( `ability: AbilityDefinition` ) |
| `Array[String]` | [get_warnings](#method-get-warnings)( `_ability: AbilityDefinition` ) |

## Property descriptions

### Array[int] effect_ids = [] {#prop-effect-ids}

The effects, by id as everywhere (a negative id: an effect that lives in the ability)

## Method descriptions

### Array get_effect_ids() {#method-get-effect-ids}

The ids of the effects the step holds, the array itself (empty and unused for a kind without effects) *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### bool holds_effects() {#method-holds-effects}

Does the kind hold effects? *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### bool uses_aim() {#method-uses-aim}

Does the kind use `to` (something is applied or shown somewhere)? *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### void perform( run: AbilityRun ) {#method-perform}

Does what the step does. `run.wait()` holds the list here for a while *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### String get_summary( ability: AbilityDefinition ) {#method-get-summary}

What the step does, in a few words for the outline *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### Array[String] get_warnings( _ability: AbilityDefinition ) {#method-get-warnings}

What is wrong with the step itself *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

