<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PerformAnimationTask

**Inherits:** [BehaviorTask](/advanced/behaviors/tasks/behavior-task) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The NPC plays a social animation (an emote, an action, a random one) and the task is over when it has played. A clip that loops, or an action with a loop, goes on for the *Task Duration* (its start and end included), else for *Loop Count* rounds, else for one round. A fight ends the pose; it is played again after the fight. An animation the NPC does not have fails the task after a moment. With an *Animation Position* the NPC walks there first; the *Task Duration* counts from its arrival. A place it cannot reach fails the task.

## Properties

| | | |
|---|---|---|
| `AnimationSelectionSocial` | [animation_selection](#prop-animation-selection) |  |
| `int` | [loop_count](#prop-loop-count) | `0` |
| `Vector3` | [facing_direction](#prop-facing-direction) | `Vector3.ZERO` |
| `Vector3` | [animation_position](#prop-animation-position) | `Vector3.ZERO` |

## Variables

| | | |
|---|---|---|
| `int` | [loops_completed](#var-loops-completed) | `0` |
| `bool` | [positioned_for_animation](#var-positioned-for-animation) | `false` |
| `bool` | [facing_complete](#var-facing-complete) | `false` |
| `bool` | [animation_started](#var-animation-started) | `false` |

## Methods

| | |
|---|---|
| `void` | [execute_task_start](#method-execute-task-start)() |
| `void` | [execute_task_complete](#method-execute-task-complete)() |
| `void` | [execute_task_hold](#method-execute-task-hold)() |
| `void` | [execute_task_interrupt](#method-execute-task-interrupt)() |
| `void` | [execute_task_fail](#method-execute-task-fail)() |
| `bool` | [has_places](#method-has-places)() |

## Constants

- `float` **AT_PLACE** = `0.35` - This near to the place (across the ground) it need not walk
- `float` **WALK_PROGRESS** = `1.0` - A walk that is broken off is tried again when it came this much nearer
- `float` **MISSING_SECONDS** = `1.0` - How long the task of a missing animation lasts: a schedule that has nothing else does not start it again every frame

## Property descriptions

*Animation*

### AnimationSelectionSocial animation_selection {#prop-animation-selection}

The animation it plays

### int loop_count = 0 {#prop-loop-count}

How many times it plays (0 = once). With a *Task Duration*, a clip that loops goes on for that time instead

*Positioning*

### Vector3 facing_direction = Vector3.ZERO {#prop-facing-direction}

The way it turns before it starts, as a direction (X, Y, Z). All zeros = it stays turned as it is

### Vector3 animation_position = Vector3.ZERO {#prop-animation-position}

Where it walks to before it starts. All zeros = it stays where it stands

## Variable descriptions

### int loops_completed = 0 {#var-loops-completed}

How many times the animation has played.

### bool positioned_for_animation = false {#var-positioned-for-animation}

True once the entity is at the place of the animation.

### bool facing_complete = false {#var-facing-complete}

True once the entity faces the right way.

### bool animation_started = false {#var-animation-started}

True once the animation has started.

## Method descriptions

### void execute_task_start() {#method-execute-task-start}

Starts the task.

### void execute_task_complete() {#method-execute-task-complete}

Called when the task finishes well.

### void execute_task_hold() {#method-execute-task-hold}

A fight breaks the way there off: the time of the way does not count

### void execute_task_interrupt() {#method-execute-task-interrupt}

Called when something interrupts the task.

### void execute_task_fail() {#method-execute-task-fail}

Called when the task fails.

### bool has_places() {#method-has-places}

Its places can be distances from where the NPC is placed

