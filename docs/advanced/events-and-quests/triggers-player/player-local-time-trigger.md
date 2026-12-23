<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlayerLocalTimeTrigger

**Inherits:** [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Triggers when the own time (LocalTime) of a player's character changes: it is slowed, sped up, stopped, or runs normally again (a Time Dilation, a time zone, a source of your own code). The same settings as Entity Local Time Changed (see there); the global time scale is Time Scale Changed.

## Description

The event data: "player", "entity", "change" (LocalTimeTriggers.Change) and "factor". Nothing fires while a save is loading.

## Properties

| | | |
|---|---|---|
| `LocalTimeTriggers.Change` | [change](#prop-change) | `LocalTimeTriggers.Change.SLOWED` |
| `LocalTimeTriggers.ChannelFilter` | [channel](#prop-channel) | `LocalTimeTriggers.ChannelFilter.ANY` |
| `bool` | [count_hit_stops](#prop-count-hit-stops) | `false` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `void` | [setup_player_connection](#method-setup-player-connection)( `player: Player` ) |
| `void` | [cleanup_player_connection](#method-cleanup-player-connection)( `player: Player` ) |
| `bool` | [is_triggered](#method-is-triggered)( `event_data: Dictionary` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Property descriptions

### LocalTimeTriggers.Change change = LocalTimeTriggers.Change.SLOWED {#prop-change}

Which change counts

### LocalTimeTriggers.ChannelFilter channel = LocalTimeTriggers.ChannelFilter.ANY {#prop-channel}

The part of the character's time that is looked at

### bool count_hit_stops = false {#prop-count-hit-stops}

Do hit-stops count? Off: the short freeze of a hit is left out

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Trigger *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### String get_function_description() {#method-get-function-description}

Return a description of this trigger with parameter placeholders *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### void setup_player_connection( player: Player ) {#method-setup-player-connection}

Override this in child classes to set up signal connections for a player *(from [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger))*

### void cleanup_player_connection( player: Player ) {#method-cleanup-player-connection}

Override this in child classes to clean up signal connections for a player *(from [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger))*

### bool is_triggered( event_data: Dictionary ) {#method-is-triggered}

Check if this trigger is currently active *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### String generate_objective_description() {#method-generate-objective-description}

Generate quest objective description *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

