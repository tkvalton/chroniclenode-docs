<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# IdleTask

**Inherits:** [BehaviorTask](/advanced/behaviors/tasks/behavior-task) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Modern IdleTask focused purely on positioning and waiting behavior. MovementStateManager automatically handles all movement and idle animations. This task simply ensures the entity is in the right location and orientation.

## Description

FIXES APPLIED:

- Removed async/await movement calls
- Fixed navigation signal timing (setup BEFORE movement)
- Eliminated duplicate state tracking (single source of truth)
- Centralized signal management with automatic cleanup
- Unique timer naming to prevent conflicts
- Removed timer-based player detection (will use Area3D in EntityStateComponent)

## Properties

| | | |
|---|---|---|
| `Vector3` | [idle_location](#prop-idle-location) | `Vector3.ZERO` |
| `bool` | [move_to_location](#prop-move-to-location) | `true` |
| `float` | [position_threshold](#prop-position-threshold) | `0.5` |
| `Vector3` | [face_direction](#prop-face-direction) | `Vector3.ZERO` |
| `bool` | [use_default_face_direction](#prop-use-default-face-direction) | `true` |
| `float` | [face_delay](#prop-face-delay) | `1.0` |
| `bool` | [look_at_players](#prop-look-at-players) | `false` |
| `float` | [look_at_player_chance](#prop-look-at-player-chance) | `0.3` |

## Variables

| | | |
|---|---|---|
| `bool` | [face_direction_initiated](#var-face-direction-initiated) | `false` |
| `bool` | [facing_complete](#var-facing-complete) | `false` |
| `Timer` | [face_delay_timer](#var-face-delay-timer) | `null` |

## Methods

| | |
|---|---|
| `void` | [execute_task_start](#method-execute-task-start)() |
| `void` | [execute_task_hold](#method-execute-task-hold)() |
| `void` | [execute_task_go_on](#method-execute-task-go-on)() |
| `void` | [execute_task_complete](#method-execute-task-complete)() |
| `void` | [execute_task_interrupt](#method-execute-task-interrupt)() |
| `void` | [execute_task_fail](#method-execute-task-fail)() |
| `void` | [on_player_nearby](#method-on-player-nearby)( `player: Player` ) |
| `void` | [on_player_left](#method-on-player-left)( `player: Player` ) |
| `void` | [handle_path_failure](#method-handle-path-failure)() |
| `void` | [cleanup_timers](#method-cleanup-timers)() |
| `bool` | [has_places](#method-has-places)() |

## Property descriptions

*Location*

### Vector3 idle_location = Vector3.ZERO {#prop-idle-location}

Where it stands. All zeros = where it is when the task starts, each time anew: a guard that was moved to another post stays at the new one

### bool move_to_location = true {#prop-move-to-location}

On: it walks to the place first. Off: it stands still where it is

### float position_threshold = 0.5 {#prop-position-threshold}

This near to the place, in meters, it has arrived

*Facing*

### Vector3 face_direction = Vector3.ZERO {#prop-face-direction}

The way it looks, as a direction (X, Y, Z). All zeros = see *Use Default Face Direction*

### bool use_default_face_direction = true {#prop-use-default-face-direction}

On: without a direction it looks the way it was placed, when it stands where it was placed (a guard is back at its post). Anywhere else, or off: it stays turned as it is

### float face_delay = 1.0 {#prop-face-delay}

Seconds between its arrival and the turn

*Behavior*

### bool look_at_players = false {#prop-look-at-players}

On: it sometimes looks at a player who comes near

### float look_at_player_chance = 0.3 {#prop-look-at-player-chance}

How likely it is to look at a player who comes near. 0 = never, 1 = always

## Variable descriptions

### bool face_direction_initiated = false {#var-face-direction-initiated}

Whether we've started the face direction process

### bool facing_complete = false {#var-facing-complete}

Whether we're currently facing the target direction

### Timer face_delay_timer = null {#var-face-delay-timer}

Timer for face delay

## Method descriptions

### void execute_task_start() {#method-execute-task-start}

Starts the task.

### void execute_task_hold() {#method-execute-task-hold}

Something put it elsewhere while it stood (an event): without a place of its own that is where it stands now

### void execute_task_go_on() {#method-execute-task-go-on}

After a wait (a fight) it goes back to the place of this run

### void execute_task_complete() {#method-execute-task-complete}

Called when the task finishes well.

### void execute_task_interrupt() {#method-execute-task-interrupt}

Called when something interrupts the task.

### void execute_task_fail() {#method-execute-task-fail}

Called when the task fails.

### void on_player_nearby( player: Player ) {#method-on-player-nearby}

Called by EntityStateComponent when player enters detection area

### void on_player_left( player: Player ) {#method-on-player-left}

Called by EntityStateComponent when player leaves detection area

### void handle_path_failure() {#method-handle-path-failure}

When there is no path to the idle place, the entity idles where it stands.

### void cleanup_timers() {#method-cleanup-timers}

Frees the timers of the task.

### bool has_places() {#method-has-places}

Its places can be distances from where the NPC is placed

