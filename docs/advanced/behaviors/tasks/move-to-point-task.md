<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MoveToPointTask

**Inherits:** [BehaviorTask](/advanced/behaviors/tasks/behavior-task) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Complete MoveToPointTask with all Phase 1-3 enhancements. Features robust navigation integration, enhanced path failure handling, auto-updating progress, and comprehensive error recovery.

## Properties

| | | |
|---|---|---|
| `Vector3` | [target_position](#prop-target-position) | `Vector3.ZERO` |
| `float` | [min_distance](#prop-min-distance) | `-1.0` |
| `bool` | [force_walking](#prop-force-walking) | `true` |
| `float` | [position_threshold](#prop-position-threshold) | `0.1` |
| `float` | [wait_time](#prop-wait-time) | `0.0` |
| `bool` | [face_direction_on_arrival](#prop-face-direction-on-arrival) | `false` |
| `Vector3` | [arrival_face_direction](#prop-arrival-face-direction) | `Vector3.ZERO` |
| `MovementStyle` | [movement_style](#prop-movement-style) | `MovementStyle.NORMAL` |
| `bool` | [fail_on_path_failure](#prop-fail-on-path-failure) | `false` |
| `bool` | [try_alternative_positions](#prop-try-alternative-positions) | `true` |

## Variables

| | | |
|---|---|---|
| `Timer` | [wait_timer](#var-wait-timer) | `null` |
| `Vector3` | [original_target_position](#var-original-target-position) | `Vector3.ZERO` |
| `bool` | [waiting_at_destination](#var-waiting-at-destination) | `false` |

## Methods

| | |
|---|---|
| `void` | [execute_task_start](#method-execute-task-start)() |
| `void` | [execute_task_complete](#method-execute-task-complete)() |
| `void` | [execute_task_interrupt](#method-execute-task-interrupt)() |
| `void` | [execute_task_fail](#method-execute-task-fail)() |
| `void` | [handle_path_failure](#method-handle-path-failure)() |
| `void` | [set_target_position](#method-set-target-position)( `new_position: Vector3` ) |
| `float` | [get_distance_to_target](#method-get-distance-to-target)() |
| `bool` | [is_movement_complete](#method-is-movement-complete)() |
| `void` | [set_simplified_mode](#method-set-simplified-mode)( `enable: bool` ) |
| `void` | [cleanup_timers](#method-cleanup-timers)() |
| `bool` | [uses_path_recovery](#method-uses-path-recovery)() |
| `bool` | [has_places](#method-has-places)() |

## Enumerations

### enum MovementStyle {#enum-movementstyle}

The options of movement style: normal, keep facing, backpedal.

- **NORMAL** = `0` - Regular movement with turning
- **KEEP_FACING** = `1` - Move without changing facing direction
- **BACKPEDAL** = `2` - Move backwards while keeping current facing

## Property descriptions

*Movement*

### Vector3 target_position = Vector3.ZERO {#prop-target-position}

Where it walks to. All zeros = no place is set, and the task fails

### float min_distance = -1.0 {#prop-min-distance}

How far from the place it stops, in metres. -1 = as near as it can

### bool force_walking = true {#prop-force-walking}

On: it walks. Off: it runs

### float position_threshold = 0.1 {#prop-position-threshold}

This near to the place, in metres, it is already there and does not set off

*Destination Behavior*

### float wait_time = 0.0 {#prop-wait-time}

Seconds it waits there. 0 = the task is done at once

### bool face_direction_on_arrival = false {#prop-face-direction-on-arrival}

On: it turns to the direction below when it is there

### Vector3 arrival_face_direction = Vector3.ZERO {#prop-arrival-face-direction}

The way it looks when it is there, as a direction (X, Y, Z)

*Movement Type*

### MovementStyle movement_style = MovementStyle.NORMAL {#prop-movement-style}

Walk as usual, keep looking the same way, or walk backwards

*Error Handling*

### bool fail_on_path_failure = false {#prop-fail-on-path-failure}

On: the task fails when there is no way to the place. Off: it goes on from where it stands

### bool try_alternative_positions = true {#prop-try-alternative-positions}

On: when it cannot get there it tries a place nearby (*Path Failure Strategy* Find Nearby). Off: it has no other place to try

## Variable descriptions

### Timer wait_timer = null {#var-wait-timer}

Timer for waiting at destination

### Vector3 original_target_position = Vector3.ZERO {#var-original-target-position}

Original target position (before any adjustments)

### bool waiting_at_destination = false {#var-waiting-at-destination}

Whether we're currently waiting at the destination

## Method descriptions

### void execute_task_start() {#method-execute-task-start}

Starts the task.

### void execute_task_complete() {#method-execute-task-complete}

Called when the task finishes well.

### void execute_task_interrupt() {#method-execute-task-interrupt}

Called when something interrupts the task.

### void execute_task_fail() {#method-execute-task-fail}

Called when the task fails.

### void handle_path_failure() {#method-handle-path-failure}

Without another place to try, Find Nearby has nothing to do

### void set_target_position( new_position: Vector3 ) {#method-set-target-position}

Sets the point the entity moves to.

### float get_distance_to_target() {#method-get-distance-to-target}

The distance to the point (-1 when there is no entity).

### bool is_movement_complete() {#method-is-movement-complete}

Did the entity arrive (and wait there, if the task waits)?

### void set_simplified_mode( enable: bool ) {#method-set-simplified-mode}

Check if we can modify this task for simplified behavior (LOD system support)

### void cleanup_timers() {#method-cleanup-timers}

Frees the timers of the task.

### bool uses_path_recovery() {#method-uses-path-recovery}

It uses the settings for when there is no way

### bool has_places() {#method-has-places}

Its places can be distances from where the NPC is placed

