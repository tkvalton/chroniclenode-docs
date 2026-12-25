<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# BehaviorReaction

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

BehaviorReaction represents an event-driven response that can switch behavior schedules. Uses clean signal-based communication with automatic connection tracking.

## Properties

| | | |
|---|---|---|
| `String` | [reaction_name](#prop-reaction-name) | `"Unnamed Behavior Reaction"` |
| `TriggerEvent` | [trigger_event](#prop-trigger-event) | `TriggerEvent.PLAYER_NEARBY` |
| `Array[EntityCondition]` | [conditions](#prop-conditions) | `[]` |
| `float` | [reaction_cooldown](#prop-reaction-cooldown) | `0.0` |
| `ReactionType` | [reaction_type](#prop-reaction-type) | `ReactionType.SWITCH_SCHEDULE` |
| `int` | [target_schedule_index](#prop-target-schedule-index) | `0` |
| `String` | [target_schedule_name](#prop-target-schedule-name) | `""` |
| `bool` | [return_to_previous](#prop-return-to-previous) | `true` |
| `float` | [return_delay](#prop-return-delay) | `2.0` |
| `int` | [target_hour](#prop-target-hour) | `9` |
| `int` | [target_minute](#prop-target-minute) | `0` |
| `float` | [health_threshold_percent](#prop-health-threshold-percent) | `30.0` |
| `int` | [event_id](#prop-event-id) | `0` |
| `int` | [quest_id](#prop-quest-id) | `0` |
| `int` | [item_id](#prop-item-id) | `0` |

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |
| `ModularBehaviorScript` | [behavior_script](#var-behavior-script) |  |
| `Timer` | [cooldown_timer](#var-cooldown-timer) |  |
| `TaskSchedule` | [previous_schedule](#var-previous-schedule) | `null` |
| `Timer` | [return_timer](#var-return-timer) | `null` |
| `bool` | [is_active](#var-is-active) | `false` |
| `ChronoManager` | [chrono_manager](#var-chrono-manager) |  |
| `EventManager` | [event_manager](#var-event-manager) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularBehaviorScript` ) |
| `bool` | [should_trigger](#method-should-trigger)() |
| `bool` | [try_trigger](#method-try-trigger)() |
| `bool` | [execute_reaction](#method-execute-reaction)() |
| `void` | [return_to_previous_schedule](#method-return-to-previous-schedule)() |
| `void` | [note_time](#method-note-time)() |
| `void` | [on_player_detection_changed](#method-on-player-detection-changed)( `player_nearby: bool` ) |
| `bool` | [is_on_cooldown](#method-is-on-cooldown)() |
| `float` | [get_cooldown_remaining](#method-get-cooldown-remaining)() |
| `void` | [restore_cooldown](#method-restore-cooldown)( `seconds: float` ) |
| `bool` | [force_trigger](#method-force-trigger)() |
| `void` | [cancel_reaction](#method-cancel-reaction)() |
| `void` | [cleanup](#method-cleanup)() |

## Signals

### reaction_triggered( reaction_name: String, trigger_event: TriggerEvent ) {#signal-reaction-triggered}

Emitted when this reaction triggers

### reaction_returned( reaction_name: String ) {#signal-reaction-returned}

Emitted when this reaction returns to previous schedule

### reaction_failed( reaction_name: String, reason: String ) {#signal-reaction-failed}

Emitted when reaction fails to execute

## Enumerations

### enum TriggerEvent {#enum-triggerevent}

Events that can trigger behavior reactions

- **PLAYER_NEARBY** = `0` - When player enters detection radius
- **PLAYER_LEFT** = `1` - When player leaves detection radius
- **TIME_CHANGED** = `2` - When game time reaches specific hour
- **HEALTH_BELOW_PERCENT** = `3` - When entity health drops below threshold
- **EVENT_STARTED** = `4` - When a world event begins
- **EVENT_ENDED** = `5` - When a world event ends
- **QUEST_ACCEPTED** = `6` - When player accepts a quest
- **QUEST_COMPLETED** = `7` - When player completes a quest
- **ITEM_EQUIPPED** = `8` - When entity equips an item
- **ITEM_UNEQUIPPED** = `9` - When entity unequips an item

### enum ReactionType {#enum-reactiontype}

Types of reactions that can be performed

- **SWITCH_SCHEDULE** = `0` - Switch to a different schedule
- **PAUSE_BEHAVIOR** = `1` - Temporarily pause all behavior
- **RESUME_BEHAVIOR** = `2` - Resume paused behavior
- **RESET_SCHEDULE** = `3` - Reset current schedule to beginning
- **TRIGGER_TASK** = `4` - Run the task of the reaction once, then go on with the schedule

## Constants

- `int` **MINUTES_PER_HOUR** = `60`
- `int` **MINUTES_PER_DAY** = `24 * MINUTES_PER_HOUR`

## Property descriptions

### String reaction_name = "Unnamed Behavior Reaction" {#prop-reaction-name}

Its name in the lists

### TriggerEvent trigger_event = TriggerEvent.PLAYER_NEARBY {#prop-trigger-event}

What has to happen

### Array[EntityCondition] conditions = [] {#prop-conditions}

It only comes when all of these are met as well

### float reaction_cooldown = 0.0 {#prop-reaction-cooldown}

After it came, it does not come again for this many seconds

*Reaction Behavior*

### ReactionType reaction_type = ReactionType.SWITCH_SCHEDULE {#prop-reaction-type}

What it does with the schedules

### int target_schedule_index = 0 {#prop-target-schedule-index}

The place of the schedule in the list, the first is 0. It counts when no name is given, or no schedule has that name

### String target_schedule_name = "" {#prop-target-schedule-name}

The name of the schedule. It goes before the number

### bool return_to_previous = true {#prop-return-to-previous}

On: the NPC goes back to the schedule it had

### float return_delay = 2.0 {#prop-return-delay}

Seconds until it goes back

*Event Settings*

### int target_hour = 9 {#prop-target-hour}

The hour of the game's clock (0-23)

### int target_minute = 0 {#prop-target-minute}

The minute of that hour (0-59)

### float health_threshold_percent = 30.0 {#prop-health-threshold-percent}

It comes when the health is below this part of the full health, in percent

### int event_id = 0 {#prop-event-id}

The event of *Event Started* and *Event Ended*. None = any event

### int quest_id = 0 {#prop-quest-id}

The quest of *Quest Accepted* and *Quest Completed*. None = any quest

### int item_id = 0 {#prop-item-id}

The item of *Item Equipped* and *Item Unequipped*: what the NPC itself puts on or takes off (an Equip Item task, an event). None = any item

## Variable descriptions

### Entity entity {#var-entity}

Reference to the entity

### ModularBehaviorScript behavior_script {#var-behavior-script}

Reference to the modular behavior script

### Timer cooldown_timer {#var-cooldown-timer}

Internal cooldown timer

### TaskSchedule previous_schedule = null {#var-previous-schedule}

Previous schedule before this reaction triggered

### Timer return_timer = null {#var-return-timer}

Timer for returning to previous schedule

### bool is_active = false {#var-is-active}

Whether this reaction is currently active

### ChronoManager chrono_manager {#var-chrono-manager}

SystemRefrences

### EventManager event_manager {#var-event-manager}

The event manager the reaction listens to.

## Method descriptions

### void setup( system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularBehaviorScript ) {#method-setup}

Setup the reaction with entity and behavior script references

### bool should_trigger() {#method-should-trigger}

Check if reaction should trigger (called by signal handlers)

### bool try_trigger() {#method-try-trigger}

Execute the reaction if conditions are met

### bool execute_reaction() {#method-execute-reaction}

Execute the specific reaction type

### void return_to_previous_schedule() {#method-return-to-previous-schedule}

Return to previous schedule

### void note_time() {#method-note-time}

The clock was set to another time (a load): what lies between does not count

### void on_player_detection_changed( player_nearby: bool ) {#method-on-player-detection-changed}

External method for player detection (called by behavior state component)

### bool is_on_cooldown() {#method-is-on-cooldown}

Check if reaction is currently on cooldown

### float get_cooldown_remaining() {#method-get-cooldown-remaining}

Get remaining cooldown time

### void restore_cooldown( seconds: float ) {#method-restore-cooldown}

What was left of the cooldown in a save goes on (0 = none)

### bool force_trigger() {#method-force-trigger}

Force trigger the reaction (bypasses cooldown and conditions)

### void cancel_reaction() {#method-cancel-reaction}

Cancel active reaction and return to previous schedule

### void cleanup() {#method-cleanup}

Clean up all resources

