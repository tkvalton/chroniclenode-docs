<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitCombatStateTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntityCombatStateChangeTrigger](/advanced/events-and-quests/triggers-entity/entity-combat-state-change-trigger), [PlayerCombatStateChangedTrigger](/advanced/events-and-quests/triggers-player/player-combat-state-changed-trigger)

Triggers when a unit enters or leaves combat. Whom it is about: `who` (UnitEventTrigger)

## Properties

| | | |
|---|---|---|
| `CombatStateTriggerType` | [combat_state](#prop-combat-state) | `CombatStateTriggerType.ENTER_COMBAT` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `Dictionary[StringName, Callable]` | [listens_to](#method-listens-to)() |
| `bool` | [holds](#method-holds)( `event_data: Dictionary` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Enumerations

### enum CombatStateTriggerType {#enum-combatstatetriggertype}

Entering combat, or leaving it

- **ENTER_COMBAT** = `0`
- **EXIT_COMBAT** = `1`

## Property descriptions

### CombatStateTriggerType combat_state = CombatStateTriggerType.ENTER_COMBAT {#prop-combat-state}

Does it wait for the unit to enter combat, or to leave it?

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

