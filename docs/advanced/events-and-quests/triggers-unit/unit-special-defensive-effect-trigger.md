<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitSpecialDefensiveEffectTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntitySpecialDefensiveEffectTrigger](/advanced/events-and-quests/triggers-entity/entity-special-defensive-effect-trigger), [PlayerSpecialDefensiveEffectTrigger](/advanced/events-and-quests/triggers-player/player-special-defensive-effect-trigger)

Triggers when a defensive trigger of a stat fires for a unit (a block, a parry). Whom it is about: `who` (UnitEventTrigger)

## Properties

| | | |
|---|---|---|
| `int` | [stat_id](#prop-stat-id) | `0` |
| `String` | [trigger_tag](#prop-trigger-tag) | `""` |
| `float` | [minimum_damage_prevented](#prop-minimum-damage-prevented) | `0.0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `Dictionary[StringName, Callable]` | [listens_to](#method-listens-to)() |
| `bool` | [holds](#method-holds)( `event_data: Dictionary` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Property descriptions

### int stat_id = 0 {#prop-stat-id}

Only this stat's triggers count (0 = any)

### String trigger_tag = "" {#prop-trigger-tag}

Only triggers with this tag count (empty = any)

### float minimum_damage_prevented = 0.0 {#prop-minimum-damage-prevented}

The least damage it must have prevented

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

