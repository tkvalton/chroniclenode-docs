<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ShowAbilityStep

**Inherits:** [AbilityStep](/advanced/abilities-and-effects/steps/ability-step) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Shows something on the target or at a place: an animation of the caster, a sound, a visual, a telegraph on the ground. It does not hold the list (a Wait does)

## Properties

| | | |
|---|---|---|
| `AnimationSelectionAbility` | [animation](#prop-animation) |  |
| `SFXSelection` | [sound](#prop-sound) |  |
| `VFXSelection` | [visual](#prop-visual) |  |
| `VFXSelectionTelegraph` | [warning](#prop-warning) |  |
| `float` | [seconds](#prop-seconds) | `1.0` |

## Methods

| | |
|---|---|
| `bool` | [uses_aim](#method-uses-aim)() |
| `bool` | [gives_place](#method-gives-place)() |
| `void` | [perform](#method-perform)( `run: AbilityRun` ) |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |
| `String` | [get_summary](#method-get-summary)( `ability: AbilityDefinition` ) |
| `Array[String]` | [get_warnings](#method-get-warnings)( `_ability: AbilityDefinition` ) |

## Property descriptions

### AnimationSelectionAbility animation {#prop-animation}

*No description yet.*

### SFXSelection sound {#prop-sound}

*No description yet.*

### VFXSelection visual {#prop-visual}

*No description yet.*

### VFXSelectionTelegraph warning {#prop-warning}

The telegraph (a shape on the ground): where something is about to hit

### float seconds = 1.0 {#prop-seconds}

How long the visual and the telegraph stay; 0: as long as they last by themselves

## Method descriptions

### bool uses_aim() {#method-uses-aim}

Does the kind use `to` (something is applied or shown somewhere)? *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### bool gives_place() {#method-gives-place}

May a later step ask where this one ended? *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### void perform( run: AbilityRun ) {#method-perform}

Does what the step does. `run.wait()` holds the list here for a while *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

*No description yet.*

### String get_summary( ability: AbilityDefinition ) {#method-get-summary}

What the step does, in a few words for the outline *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### Array[String] get_warnings( _ability: AbilityDefinition ) {#method-get-warnings}

What is wrong with the step itself *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

