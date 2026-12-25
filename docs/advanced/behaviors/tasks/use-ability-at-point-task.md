<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UseAbilityAtPointTask

**Inherits:** [BehaviorTask](/advanced/behaviors/tasks/behavior-task) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

UseAbilityAtPointTask uses a specific ability at a target point. Useful for ground-targeted abilities, teleports, summons, etc.

## Properties

| | | |
|---|---|---|
| `int` | [ability_id](#prop-ability-id) | `0` |
| `Vector3` | [target_point](#prop-target-point) | `Vector3.ZERO` |
| `bool` | [face_target_point](#prop-face-target-point) | `true` |
| `bool` | [move_into_range](#prop-move-into-range) | `true` |
| `float` | [min_distance](#prop-min-distance) | `0.5` |

## Variables

| | | |
|---|---|---|
| `AbilityInstance` | [ability_instance](#var-ability-instance) | `null` |
| `bool` | [positioned_for_ability](#var-positioned-for-ability) | `false` |
| `bool` | [facing_complete](#var-facing-complete) | `false` |

## Methods

| | |
|---|---|
| `void` | [execute_task_start](#method-execute-task-start)() |
| `void` | [execute_task_complete](#method-execute-task-complete)() |
| `void` | [execute_task_interrupt](#method-execute-task-interrupt)() |
| `void` | [execute_task_fail](#method-execute-task-fail)() |
| `void` | [handle_path_failure](#method-handle-path-failure)() |
| `AbilityInstance` | [get_ability_instance](#method-get-ability-instance)() |
| `float` | [get_point_distance](#method-get-point-distance)() |
| `void` | [set_target_point](#method-set-target-point)( `point: Vector3` ) |
| `bool` | [has_places](#method-has-places)() |

## Property descriptions

*Ability*

### int ability_id = 0 {#prop-ability-id}

The ability. The NPC must have it

### Vector3 target_point = Vector3.ZERO {#prop-target-point}

The place in the world it is aimed at. All zeros = no place is set, and the task fails

### bool face_target_point = true {#prop-face-target-point}

On: it turns to the place first

*Range Check*

### bool move_into_range = true {#prop-move-into-range}

On: it walks nearer when the place is out of range, and uses the ability when it is there. The task fails when there is no way. Off: the task fails when the place is out of range

### float min_distance = 0.5 {#prop-min-distance}

It does not go nearer to the place than this, in meters

## Variable descriptions

### AbilityInstance ability_instance = null {#var-ability-instance}

The ability the entity uses.

### bool positioned_for_ability = false {#var-positioned-for-ability}

True once the entity is in place to use the ability.

### bool facing_complete = false {#var-facing-complete}

True once the entity faces the point.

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

There is no way there

### AbilityInstance get_ability_instance() {#method-get-ability-instance}

The ability the entity uses.

### float get_point_distance() {#method-get-point-distance}

The distance to the point (-1 when there is no entity).

### void set_target_point( point: Vector3 ) {#method-set-target-point}

Set the target point dynamically

### bool has_places() {#method-has-places}

Its places can be distances from where the NPC is placed

