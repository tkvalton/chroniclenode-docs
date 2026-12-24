<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitStatChangedTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntityStatChangedTrigger](/advanced/events-and-quests/triggers-entity/entity-stat-changed-trigger), [PlayerStatChangedTrigger](/advanced/events-and-quests/triggers-player/player-stat-changed-trigger)

Triggers when a stat of a unit changes to a value. Whom it is about: `who` (UnitEventTrigger)

## Properties

| | | |
|---|---|---|
| `int` | [stat_id](#prop-stat-id) | `0` |
| `Condition.CheckLogic` | [stat_check_logic](#prop-stat-check-logic) | `Condition.CheckLogic.EQUAL` |
| `float` | [target_stat_value](#prop-target-stat-value) | `0.0` |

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

Only this stat counts (0 = any)

### Condition.CheckLogic stat_check_logic = Condition.CheckLogic.EQUAL {#prop-stat-check-logic}

How the stat is compared

### float target_stat_value = 0.0 {#prop-target-stat-value}

The value it is compared with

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

