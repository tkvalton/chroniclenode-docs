<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WaitAbilityStep

**Inherits:** [AbilityStep](/advanced/abilities-and-effects/steps/ability-step) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Holds the list for a time, in the caster's own time

## Properties

| | | |
|---|---|---|
| `Until` | [until](#prop-until) | `Until.SECONDS` |
| `float` | [seconds](#prop-seconds) | `1.0` |
| `float` | [longest](#prop-longest) | `10.0` |
| `Caster` | [caster](#prop-caster) | `Caster.FREE` |

## Methods

| | |
|---|---|
| `void` | [perform](#method-perform)( `run: AbilityRun` ) |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |
| `String` | [get_summary](#method-get-summary)( `ability: AbilityDefinition` ) |

## Enumerations

### enum Caster {#enum-caster}

What the caster does meanwhile: anything; stands still and uses nothing else; or uses nothing else and the list stops when it moves. A standing caster also stops the list when it is stunned, silenced or interrupted

- **FREE** = `0`
- **STANDS** = `1`
- **MOVING_ENDS** = `2`

### enum Until {#enum-until}

How long: a time, or until the step before is done (its projectile hit or ended, its jump arrived, its timed effects ended)

- **SECONDS** = `0`
- **STEP_BEFORE_DONE** = `1`

## Property descriptions

### Until until = Until.SECONDS {#prop-until}

*No description yet.*

### float seconds = 1.0 {#prop-seconds}

*No description yet.*

### float longest = 10.0 {#prop-longest}

Waiting for the step before: the list goes on after this long whatever happens

### Caster caster = Caster.FREE {#prop-caster}

*No description yet.*

## Method descriptions

### void perform( run: AbilityRun ) {#method-perform}

Does what the step does. `run.wait()` holds the list here for a while *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

*No description yet.*

### String get_summary( ability: AbilityDefinition ) {#method-get-summary}

What the step does, in a few words for the outline *(from [AbilityStep](/advanced/abilities-and-effects/steps/ability-step))*

