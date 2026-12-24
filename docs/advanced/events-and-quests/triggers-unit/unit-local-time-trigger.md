<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitLocalTimeTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntityLocalTimeTrigger](/advanced/events-and-quests/triggers-entity/entity-local-time-trigger), [PlayerLocalTimeTrigger](/advanced/events-and-quests/triggers-player/player-local-time-trigger)

Triggers when the own time of a unit changes: it is slowed, sped up, stopped or runs normally again. Whom it is about: `who` (UnitEventTrigger) (the slow motion of the whole game is TimeScaleChangedTrigger)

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
| `void` | [listen_to](#method-listen-to)( `unit: Entity` ) |
| `void` | [stop_listening_to](#method-stop-listening-to)( `unit: Entity` ) |
| `void` | [listen_to_all](#method-listen-to-all)() |
| `void` | [stop_listening_to_all](#method-stop-listening-to-all)() |
| `bool` | [holds](#method-holds)( `event_data: Dictionary` ) |
| `bool` | [concerns_target](#method-concerns-target)( `target: Variant` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Property descriptions

### LocalTimeTriggers.Change change = LocalTimeTriggers.Change.SLOWED {#prop-change}

The change it waits for

### LocalTimeTriggers.ChannelFilter channel = LocalTimeTriggers.ChannelFilter.ANY {#prop-channel}

The part of the time it looks at

### bool count_hit_stops = false {#prop-count-hit-stops}

Do the short stops of a hit count too?

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name of the trigger in the editor

### String get_function_description() {#method-get-function-description}

The sentence the editor shows, with &#123;placeholders&#125; for the values

### void listen_to( unit: Entity ) {#method-listen-to}

Starts to listen to one unit

### void stop_listening_to( unit: Entity ) {#method-stop-listening-to}

Stops listening to one unit

### void listen_to_all() {#method-listen-to-all}

Starts to listen to every unit (This Type and Anyone)

### void stop_listening_to_all() {#method-stop-listening-to-all}

Stops listening to every unit

### bool holds( event_data: Dictionary ) {#method-holds}

Does the data hold what this trigger waits for?

### bool concerns_target( target: Variant ) {#method-concerns-target}

Is this the one it is about?

### String generate_objective_description() {#method-generate-objective-description}

The line of a quest objective

