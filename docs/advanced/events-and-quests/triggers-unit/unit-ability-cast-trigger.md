<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitAbilityCastTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntityAbilityCastTrigger](/advanced/events-and-quests/triggers-entity/entity-ability-cast-trigger), [EntitySpecificAbilityCastTrigger](/advanced/events-and-quests/triggers-entity/entity-specific-ability-cast-trigger), [PlayerAbilityCastTrigger](/advanced/events-and-quests/triggers-player/player-ability-cast-trigger), [PlayerSpecificAbilityCastTrigger](/advanced/events-and-quests/triggers-player/player-specific-ability-cast-trigger)

Triggers when a unit casts an ability. Whom it is about: `who` (UnitEventTrigger)

## Properties

| | | |
|---|---|---|
| `int` | [ability_id](#prop-ability-id) | `0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `Dictionary[StringName, Callable]` | [listens_to](#method-listens-to)() |
| `bool` | [holds](#method-holds)( `event_data: Dictionary` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Property descriptions

### int ability_id = 0 {#prop-ability-id}

Only this ability counts (0 = any)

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

