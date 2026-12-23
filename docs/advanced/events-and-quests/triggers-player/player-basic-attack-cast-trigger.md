<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlayerBasicAttackCastTrigger

**Inherits:** [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Triggers when target player(s) cast basic attack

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
| `void` | [setup](#method-setup)() |
| `void` | [reset](#method-reset)() |
| `Variant` | [save_progress](#method-save-progress)() |
| `void` | [load_progress](#method-load-progress)( `saved: Variant` ) |
| `void` | [setup_player_connection](#method-setup-player-connection)( `player: Player` ) |
| `void` | [cleanup_player_connection](#method-cleanup-player-connection)( `player: Player` ) |
| `bool` | [is_triggered](#method-is-triggered)( `event_data: Dictionary` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Property descriptions

### int required_basic_attack_count = 1 {#prop-required-basic-attack-count}

How many basic attacks it takes.

## Variable descriptions

### int current_count = 0 {#var-current-count}

How many basic attacks were made so far.

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name of the trigger in the editor.

### String get_function_description() {#method-get-function-description}

The sentence the editor shows for the trigger, with &#123;placeholders&#125; for its values.

### void setup() {#method-setup}

Starts listening: connects the signals the trigger waits for.

### void reset() {#method-reset}

The count starts again (the event that owns this trigger starts over)

### Variant save_progress() {#method-save-progress}

The count for a save

### void load_progress( saved: Variant ) {#method-load-progress}

The count from a save

### void setup_player_connection( player: Player ) {#method-setup-player-connection}

Connects the signal of a player this trigger listens to.

### void cleanup_player_connection( player: Player ) {#method-cleanup-player-connection}

Disconnects the signal of a player.

### bool is_triggered( event_data: Dictionary ) {#method-is-triggered}

Does this event data satisfy the trigger? Called when the signal the trigger listens to fires.

### String generate_objective_description() {#method-generate-objective-description}

The line of the quest objective this trigger makes ("Kill 5 wolves").

