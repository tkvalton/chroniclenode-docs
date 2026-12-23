<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EntityLocalTimeTrigger

**Inherits:** [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Triggers when the own time (LocalTime) of one unique entity changes: it is slowed, sped up, stopped, or runs normally again (a Time Dilation, a time zone, a source of your own code). See docs/systems/time-scale-plan.md, Local time. The global time scale is another trigger: Time Scale Changed.

## Description

Change: which change counts. It fires when the entity goes into that state, not again while the amount changes inside it (an ease to half speed fires once). Stopped is a factor of 0; Slowed below 1; Sped up above 1; Back to normal all at 1. "Any" fires on every change of state.

Channel: which part of the entity's time is looked at (movement, animations, actions, effects, timers). Any: all five; then a stopped one counts as stopped, else a slowed one as slowed, else a sped up one as sped up.

Count hit-stops: the short freeze of a hit (Gameplay Config &gt; General &gt; Time) is left out unless this is on: it happens all through a fight.

The event data: "entity", "entity_id", "display_name", "change" (LocalTimeTriggers.Change: the state it went into) and "factor" (1 normal, 0 stopped). Nothing fires while a save is loading.

## Properties

| | | |
|---|---|---|
| `LocalTimeTriggers.Change` | [change](#prop-change) | `LocalTimeTriggers.Change.SLOWED` |
| `LocalTimeTriggers.ChannelFilter` | [channel](#prop-channel) | `LocalTimeTriggers.ChannelFilter.ANY` |
| `int` | [entity_unique_id](#prop-entity-unique-id) | `0` |
| `bool` | [count_hit_stops](#prop-count-hit-stops) | `false` |

## Variables

| | | |
|---|---|---|
| `Entity` | [target_entity](#var-target-entity) | `null` |
| `String` | [display_name](#var-display-name) | `""` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `void` | [setup](#method-setup)() |
| `void` | [cleanup](#method-cleanup)() |
| `bool` | [concerns_target](#method-concerns-target)( `target: Variant` ) |
| `bool` | [is_triggered](#method-is-triggered)( `event_data: Dictionary` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Property descriptions

### LocalTimeTriggers.Change change = LocalTimeTriggers.Change.SLOWED {#prop-change}

Which change counts

### LocalTimeTriggers.ChannelFilter channel = LocalTimeTriggers.ChannelFilter.ANY {#prop-channel}

The part of the entity's time that is looked at

### int entity_unique_id = 0 {#prop-entity-unique-id}

Unique identifier of the specific entity to track

### bool count_hit_stops = false {#prop-count-hit-stops}

Do hit-stops count? Off: the short freeze of a hit is left out

## Variable descriptions

### Entity target_entity = null {#var-target-entity}

The entity it listens to

### String display_name = "" {#var-display-name}

Its name (for the objective text)

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Trigger *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### String get_function_description() {#method-get-function-description}

Return a description of this trigger with parameter placeholders *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### void setup() {#method-setup}

Set up any listeners or connections needed by this trigger *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### void cleanup() {#method-cleanup}

Clean up any listeners or connections *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### bool concerns_target( target: Variant ) {#method-concerns-target}

Is this trigger about this entity or object (the one to kill, to talk to, to open ...)? An objective with such a trigger is listed on the tooltip of the target (EntityTooltip). A trigger about something else than one entity or object (items held, a trigger area entered) returns false *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### bool is_triggered( event_data: Dictionary ) {#method-is-triggered}

Check if this trigger is currently active *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### String generate_objective_description() {#method-generate-objective-description}

Generate quest objective description *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

