<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WaitForAbilityStep

**Inherits:** [AbilityStep](/advanced/abilities-and-effects/steps/ability-step) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Holds the list until something happens. When it does not happen in time (or cannot: the target is gone), the step does what Otherwise says.

## Properties

| | | |
|---|---|---|
| `What` | [event](#prop-event) | `What.I_HIT` |
| `float` | [longest](#prop-longest) | `10.0` |
| `WaitAbilityStep.Caster` | [caster](#prop-caster) | `WaitAbilityStep.Caster.FREE` |

## Methods

| | |
|---|---|
| `void` | [perform](#method-perform)( `run: AbilityRun` ) |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |
| `String` | [get_summary](#method-get-summary)( `_ability: AbilityDefinition` ) |

## Enumerations

### enum What {#enum-what}

- **I_HIT** = `0`
- **I_AM_HIT** = `1`
- **TARGET_DIES** = `2`

## Property descriptions

### What event = What.I_HIT {#prop-event}

*No description yet.*

### float longest = 10.0 {#prop-longest}

The list stops waiting after this long

### WaitAbilityStep.Caster caster = WaitAbilityStep.Caster.FREE {#prop-caster}

*No description yet.*

## Method descriptions

### void perform( run: AbilityRun ) {#method-perform}

Does what the step does. `run.wait()` holds the list here for a while *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

*No description yet.*

### String get_summary( _ability: AbilityDefinition ) {#method-get-summary}

What the step does, in a few words for the outline *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

