<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UseAbilityTask

**Inherits:** [BehaviorTask](/advanced/behaviors/tasks/behavior-task) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

UseAbilityTask uses a specific ability on the current target. This is a common behavior task for combat and utility abilities.

## Properties

| | | |
|---|---|---|
| `int` | [ability_id](#prop-ability-id) | `0` |
| `bool` | [face_target](#prop-face-target) | `true` |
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
| `float` | [get_target_distance](#method-get-target-distance)() |

## Constants

- `int` **MAX_WALKS** = `10` - After this many walks it gives up a target that keeps away

## Property descriptions

*Ability*

### int ability_id = 0 {#prop-ability-id}

The ability. The NPC must have it

### bool face_target = true {#prop-face-target}

On: it turns to its target first

*Range Check*

### bool move_into_range = true {#prop-move-into-range}

On: it walks nearer when the target is out of range, and uses the ability when it is there. The task fails when there is no way, or the target keeps away. Off: the task fails when the target is out of range

### float min_distance = 0.5 {#prop-min-distance}

It does not go nearer to the target than this, in meters

## Variable descriptions

### AbilityInstance ability_instance = null {#var-ability-instance}

The ability the entity uses.

### bool positioned_for_ability = false {#var-positioned-for-ability}

True once the entity is in place to use the ability.

### bool facing_complete = false {#var-facing-complete}

True once the entity faces the target.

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

### float get_target_distance() {#method-get-target-distance}

The distance to the target (-1 when there is none).

