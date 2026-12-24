<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitBasicAttackCastTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntityBasicAttackCastTrigger](/advanced/events-and-quests/triggers-entity/entity-basic-attack-cast-trigger), [PlayerBasicAttackCastTrigger](/advanced/events-and-quests/triggers-player/player-basic-attack-cast-trigger)

Triggers when a unit has made a number of basic attacks. Whom it is about: `who` (UnitEventTrigger)

## Properties

| | | |
|---|---|---|
| `int` | [required_basic_attack_count](#prop-required-basic-attack-count) | `1` |

## Variables

| | | |
|---|---|---|
| `int` | [current_count](#var-current-count) | `0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `Dictionary[StringName, Callable]` | [listens_to](#method-listens-to)() |
| `String` | [generate_objective_description](#method-generate-objective-description)() |
| `void` | [reset](#method-reset)() |
| `Variant` | [save_progress](#method-save-progress)() |
| `void` | [load_progress](#method-load-progress)( `saved: Variant` ) |

## Property descriptions

### int required_basic_attack_count = 1 {#prop-required-basic-attack-count}

How many basic attacks it takes, of all of them together

## Variable descriptions

### int current_count = 0 {#var-current-count}

How many basic attacks were made so far

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name of the trigger in the editor

### String get_function_description() {#method-get-function-description}

The sentence the editor shows, with &#123;placeholders&#125; for the values

### Dictionary[StringName, Callable] listens_to() {#method-listens-to}

The signal of the unit it listens to

### String generate_objective_description() {#method-generate-objective-description}

The line of a quest objective

### void reset() {#method-reset}

The count starts again (the event that owns this trigger starts over)

### Variant save_progress() {#method-save-progress}

The count for a save

### void load_progress( saved: Variant ) {#method-load-progress}

The count from a save

