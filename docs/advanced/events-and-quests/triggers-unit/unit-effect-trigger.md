<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitEffectTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntityEffectTrigger](/advanced/events-and-quests/triggers-entity/entity-effect-trigger), [PlayerEffectTrigger](/advanced/events-and-quests/triggers-player/player-effect-trigger)

Triggers when a unit gains or loses an effect. Whom it is about: `who` (UnitEventTrigger)

## Properties

| | | |
|---|---|---|
| `int` | [effect_id](#prop-effect-id) | `0` |
| `EffectTriggerType` | [trigger_on](#prop-trigger-on) | `EffectTriggerType.GAINED` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `Dictionary[StringName, Callable]` | [listens_to](#method-listens-to)() |
| `bool` | [holds](#method-holds)( `event_data: Dictionary` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Enumerations

### enum EffectTriggerType {#enum-effecttriggertype}

Gaining the effect, or losing it

- **GAINED** = `0`
- **LOST** = `1`

## Property descriptions

### int effect_id = 0 {#prop-effect-id}

Only this effect counts (0 = any)

### EffectTriggerType trigger_on = EffectTriggerType.GAINED {#prop-trigger-on}

Does it wait for the effect to come, or to go?

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name of the trigger in the editor

### String get_function_description() {#method-get-function-description}

The sentence the editor shows, with &#123;placeholders&#125; for the values

### Dictionary[StringName, Callable] listens_to() {#method-listens-to}

The signal of the unit it listens to

### bool holds( event_data: Dictionary ) {#method-holds}

Does the data hold what this trigger waits for?

### String generate_objective_description() {#method-generate-objective-description}

The line of a quest objective

