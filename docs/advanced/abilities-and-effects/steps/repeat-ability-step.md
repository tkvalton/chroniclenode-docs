<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RepeatAbilityStep

**Inherits:** [AbilityStep](/advanced/abilities-and-effects/steps/ability-step) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Runs the steps inside it several times, one level only (a Repeat inside a Repeat does not run). Only if is asked once, before the first pass. What the steps inside gave (hits, places) is that of the present pass; a step after the Repeat sees the last one.

## Properties

| | | |
|---|---|---|
| `int` | [count](#prop-count) | `3` |

## Methods

| | |
|---|---|
| `Array[AbilityStep]` | [get_child_steps](#method-get-child-steps)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |
| `String` | [get_summary](#method-get-summary)( `_ability: AbilityDefinition` ) |
| `Array[String]` | [get_warnings](#method-get-warnings)( `_ability: AbilityDefinition` ) |

## Constants

- `int` **MAX_COUNT** = `20` - The most passes

## Property descriptions

### int count = 3 {#prop-count}

*No description yet.*

## Method descriptions

### Array[AbilityStep] get_child_steps() {#method-get-child-steps}

The steps inside this one (a Repeat), the array itself *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

*No description yet.*

### String get_summary( _ability: AbilityDefinition ) {#method-get-summary}

What the step does, in a few words for the outline *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### Array[String] get_warnings( _ability: AbilityDefinition ) {#method-get-warnings}

What is wrong with the step itself *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

