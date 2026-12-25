<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FollowEntityTask

**Inherits:** [BehaviorTask](/advanced/behaviors/tasks/behavior-task) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Follow an entity by unique ID with proper validation and error handling. Uses ObjectRegistry to find the target entity and fails gracefully if not found.

## Properties

| | | |
|---|---|---|
| `int` | [target_entity_id](#prop-target-entity-id) | `0` |
| `float` | [follow_distance](#prop-follow-distance) | `3.0` |
| `float` | [max_follow_distance](#prop-max-follow-distance) | `10.0` |
| `bool` | [use_formation_position](#prop-use-formation-position) | `false` |
| `bool` | [force_walking](#prop-force-walking) | `false` |
| `float` | [catch_up_threshold](#prop-catch-up-threshold) | `15.0` |
| `float` | [stop_following_distance](#prop-stop-following-distance) | `1.5` |
| `float` | [update_interval](#prop-update-interval) | `0.5` |

## Variables

| | | |
|---|---|---|
| `Timer` | [follow_timer](#var-follow-timer) | `null` |
| `Entity` | [target_entity](#var-target-entity) | `null` |
| `Vector3` | [last_target_position](#var-last-target-position) | `Vector3.ZERO` |
| `bool` | [is_following](#var-is-following) | `false` |
| `float` | [last_validation_check](#var-last-validation-check) | `0.0` |
| `float` | [validation_interval](#var-validation-interval) | `5.0` |

## Methods

| | |
|---|---|
| `void` | [execute_task_start](#method-execute-task-start)() |
| `void` | [execute_task_complete](#method-execute-task-complete)() |
| `void` | [execute_task_interrupt](#method-execute-task-interrupt)() |
| `void` | [execute_task_fail](#method-execute-task-fail)() |
| `Entity` | [get_target_entity](#method-get-target-entity)() |
| `void` | [set_target_entity_id](#method-set-target-entity-id)( `new_id: int` ) |
| `float` | [get_distance_to_target](#method-get-distance-to-target)() |
| `void` | [cleanup_timers](#method-cleanup-timers)() |

## Property descriptions

*Follow Settings*

### int target_entity_id = 0 {#prop-target-entity-id}

The NPC in the world that it follows

### float follow_distance = 3.0 {#prop-follow-distance}

How far behind the other it stays, in metres

### float max_follow_distance = 10.0 {#prop-max-follow-distance}

Farther away than this it always sets off after the other, in metres

### bool use_formation_position = false {#prop-use-formation-position}

Only for pets: it keeps its own place beside its owner instead of walking behind

### bool force_walking = false {#prop-force-walking}

On: it always walks. Off: it runs

*Behavior*

### float catch_up_threshold = 15.0 {#prop-catch-up-threshold}

Farther away than this, in metres, it is put beside the other at once

### float stop_following_distance = 1.5 {#prop-stop-following-distance}

It stops this near to the place it walks to, in metres

### float update_interval = 0.5 {#prop-update-interval}

How often it looks where the other is, in seconds

## Variable descriptions

### Timer follow_timer = null {#var-follow-timer}

The timer that checks the followed entity.

### Entity target_entity = null {#var-target-entity}

The entity being followed.

### Vector3 last_target_position = Vector3.ZERO {#var-last-target-position}

Where the followed entity was on the last check.

### bool is_following = false {#var-is-following}

True while the entity follows.

### float last_validation_check = 0.0 {#var-last-validation-check}

The time of the last check that the followed entity is still there.

### float validation_interval = 5.0 {#var-validation-interval}

Check target validity every 5 seconds

## Method descriptions

### void execute_task_start() {#method-execute-task-start}

Starts the task.

### void execute_task_complete() {#method-execute-task-complete}

Called when the task finishes well.

### void execute_task_interrupt() {#method-execute-task-interrupt}

Called when something interrupts the task.

### void execute_task_fail() {#method-execute-task-fail}

Called when the task fails.

### Entity get_target_entity() {#method-get-target-entity}

Get the current target entity (for external access)

### void set_target_entity_id( new_id: int ) {#method-set-target-entity-id}

Change the target entity ID (will re-validate on next update)

### float get_distance_to_target() {#method-get-distance-to-target}

Get current distance to target

### void cleanup_timers() {#method-cleanup-timers}

Frees the timers of the task.

