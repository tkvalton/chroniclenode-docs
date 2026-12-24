<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitDamageTakenTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntityDamageTakenTrigger](/advanced/events-and-quests/triggers-entity/entity-damage-taken-trigger), [PlayerDamageTakenTrigger](/advanced/events-and-quests/triggers-player/player-damage-taken-trigger)

Triggers when a unit takes damage: an amount of one hit. Whom it is about: `who` (UnitEventTrigger)

## Properties

| | | |
|---|---|---|
| `Condition.CheckLogic` | [damage_check_logic](#prop-damage-check-logic) | `Condition.CheckLogic.GREATER_EQUAL` |
| `int` | [target_damage](#prop-target-damage) | `0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `Dictionary[StringName, Callable]` | [listens_to](#method-listens-to)() |
| `bool` | [holds](#method-holds)( `event_data: Dictionary` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Property descriptions

### Condition.CheckLogic damage_check_logic = Condition.CheckLogic.GREATER_EQUAL {#prop-damage-check-logic}

How the damage is compared

### int target_damage = 0 {#prop-target-damage}

The damage it is compared with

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

