<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# BehaviorTask

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ConsumeItemTask](/advanced/behaviors/tasks/consume-item-task), [CreateItemTask](/advanced/behaviors/tasks/create-item-task), [DropItemTask](/advanced/behaviors/tasks/drop-item-task), [EquipItemTask](/advanced/behaviors/tasks/equip-item-task), [FollowEntityTask](/advanced/behaviors/tasks/follow-entity-task), [IdleTask](/advanced/behaviors/tasks/idle-task), [InteractWithObjectTask](/advanced/behaviors/tasks/interact-with-object-task), [MoveToPointTask](/advanced/behaviors/tasks/move-to-point-task), [OpenContainerTask](/advanced/behaviors/tasks/open-container-task), [PatrolTask](/advanced/behaviors/tasks/patrol-task), [PerformAnimationTask](/advanced/behaviors/tasks/perform-animation-task), [SayTask](/advanced/behaviors/tasks/say-task), [SetMetadataTask](/advanced/behaviors/tasks/set-metadata-task), [UseAbilityAtPointTask](/advanced/behaviors/tasks/use-ability-at-point-task), [UseAbilityTask](/advanced/behaviors/tasks/use-ability-task), [UseLadderTask](/advanced/behaviors/tasks/use-ladder-task), [UseRabbitHoleTask](/advanced/behaviors/tasks/use-rabbit-hole-task), [WanderTask](/advanced/behaviors/tasks/wander-task)

Enhanced BehaviorTask base class with comprehensive features and robust integration. Includes centralized signal management, enhanced path failure handling, progress tracking, and LOD system support for production-ready NPC behavior.

## Description

CORRECTED: Restored proper movement functionality and signal handling

## Properties

| | | |
|---|---|---|
| `bool` | [interruptible](#prop-interruptible) | `true` |
| `int` | [priority](#prop-priority) | `0` |
| `CompletionCriteria` | [completion_criteria](#prop-completion-criteria) | `CompletionCriteria.ON_TASK_COMPLETE` |
| `float` | [task_duration](#prop-task-duration) | `0.0` |
| `float` | [cooldown_time](#prop-cooldown-time) | `0.0` |
| `float` | [minimum_runtime](#prop-minimum-runtime) | `0.0` |
| `PathFailureStrategy` | [path_failure_strategy](#prop-path-failure-strategy) | `PathFailureStrategy.FIND_NEARBY` |
| `int` | [max_recovery_attempts](#prop-max-recovery-attempts) | `3` |
| `float` | [recovery_attempt_delay](#prop-recovery-attempt-delay) | `1.0` |
| `float` | [nearby_search_radius](#prop-nearby-search-radius) | `5.0` |
| `bool` | [allow_teleport_recovery](#prop-allow-teleport-recovery) | `false` |
| `Array[EntityCondition]` | [execution_conditions](#prop-execution-conditions) | `[]` |
| `float` | [max_distance_from_start](#prop-max-distance-from-start) | `-1.0` |
| `bool` | [relative_to_spawn](#prop-relative-to-spawn) | `false` |
| `int` | [max_retry_attempts](#prop-max-retry-attempts) | `0` |
| `float` | [retry_delay](#prop-retry-delay) | `1.0` |

## Variables

| | | |
|---|---|---|
| `String` | [display_name](#var-display-name) | `""` |
| `String` | [description](#var-description) | `""` |
| `TaskState` | [state](#var-state) | `TaskState.INACTIVE` |
| `MovementType` | [movement_type](#var-movement-type) | `MovementType.NONE` |
| `Entity` | [entity](#var-entity) |  |
| `float` | [last_completion_time](#var-last-completion-time) | `-INF` |
| `float` | [task_start_time](#var-task-start-time) | `0.0` |
| `Vector3` | [task_start_position](#var-task-start-position) | `Vector3.ZERO` |
| `bool` | [task_actions_completed](#var-task-actions-completed) | `false` |
| `int` | [current_retry_attempt](#var-current-retry-attempt) | `0` |
| `float` | [current_progress](#var-current-progress) | `0.0` |
| `int` | [current_recovery_attempts](#var-current-recovery-attempts) | `0` |
| `Vector3` | [last_failed_position](#var-last-failed-position) | `Vector3.ZERO` |
| `Array[Vector3]` | [alternative_positions](#var-alternative-positions) | `[]` |
| `Timer` | [duration_timer](#var-duration-timer) | `null` |
| `Timer` | [minimum_runtime_timer](#var-minimum-runtime-timer) | `null` |
| `Timer` | [retry_delay_timer](#var-retry-delay-timer) | `null` |
| `Timer` | [recovery_timer](#var-recovery-timer) | `null` |
| `Timer` | [progress_update_timer](#var-progress-update-timer) | `null` |
| `String` | [last_failure](#var-last-failure) | `""` |
| `bool` | [minimum_runtime_satisfied](#var-minimum-runtime-satisfied) | `false` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [apply_spawn_origin](#method-apply-spawn-origin)( `spawn: Vector3` ) |
| `void` | [set_system_hub](#method-set-system-hub)( `p_system_hub: GameHost.SystemHub` ) |
| `void` | [task_start](#method-task-start)() |
| `void` | [task_complete](#method-task-complete)() |
| `void` | [task_fail](#method-task-fail)( `reason: String` ) |
| `void` | [task_interrupt](#method-task-interrupt)( `reason: String` ) |
| `void` | [task_hold](#method-task-hold)() |
| `void` | [task_go_on](#method-task-go-on)() |
| `void` | [notify_task_complete](#method-notify-task-complete)() |
| `void` | [update_progress](#method-update-progress)( `progress: float` ) |
| `float` | [calculate_task_progress](#method-calculate-task-progress)() |
| `bool` | [request_movement](#method-request-movement)( `params: Dictionary` ) |
| `void` | [face](#method-face)( `direction: Vector3, speed: int` ) |
| `bool` | [is_at_destination](#method-is-at-destination)() |
| `void` | [stop_movement](#method-stop-movement)() |
| `float` | [growing_pause](#method-growing-pause)( `times: int` ) *static* |
| `void` | [handle_path_failure](#method-handle-path-failure)() |
| `bool` | [is_active](#method-is-active)() |
| `bool` | [is_held](#method-is-held)() |
| `bool` | [is_finished](#method-is-finished)() |
| `bool` | [can_execute](#method-can-execute)() |
| `bool` | [uses_path_recovery](#method-uses-path-recovery)() |
| `bool` | [has_places](#method-has-places)() |
| `void` | [execute_task_start](#method-execute-task-start)() |
| `void` | [execute_task_complete](#method-execute-task-complete)() |
| `void` | [execute_task_interrupt](#method-execute-task-interrupt)() |
| `void` | [execute_task_hold](#method-execute-task-hold)() |
| `void` | [execute_task_go_on](#method-execute-task-go-on)() |
| `void` | [execute_task_fail](#method-execute-task-fail)() |
| `void` | [cleanup_timers](#method-cleanup-timers)() |

## Signals

### task_state_changed( old_state: TaskState, new_state: TaskState ) {#signal-task-state-changed}

Emitted when the state of the task changes (running, completed, failed ...).

### task_progress_updated( progress: float ) {#signal-task-progress-updated}

Emitted when the progress of the task changes (0 to 1).

## Enumerations

### enum TaskState {#enum-taskstate}

Task execution states

- **INACTIVE** = `0` - Task is not running
- **STARTING** = `1` - Task is initializing
- **RUNNING** = `2` - Task is actively executing
- **COMPLETING** = `3` - Task is finishing up
- **COMPLETED** = `4` - Task finished successfully
- **INTERRUPTED** = `5` - Task was stopped before completion
- **FAILED** = `6` - Task failed due to error
- **HELD** = `7` - Task waits (a fight, a rider on the mount): it goes on afterward

### enum CompletionCriteria {#enum-completioncriteria}

Completion criteria options

- **ON_TASK_COMPLETE** = `0` - Complete when task actions finish
- **ON_DURATION_END** = `1` - Complete when duration timer expires
- **ON_EITHER** = `2` - Complete on whichever happens first

### enum MovementType {#enum-movementtype}

Movement types for behavior tasks

- **NONE** = `0` - No movement
- **MOVE_TO_POINT** = `1` - Move to specific location
- **FOLLOW_ENTITY** = `2` - Follow another entity
- **CUSTOM** = `3` - Custom movement handling

### enum PathFailureStrategy {#enum-pathfailurestrategy}

Path failure recovery strategies

- **RETRY_ORIGINAL** = `0` - Try same position again after delay
- **FIND_NEARBY** = `1` - Find nearby accessible position
- **TELEPORT_CLOSE** = `2` - Teleport closer and try again (last resort)
- **SKIP_GRACEFULLY** = `3` - Skip with meaningful fallback behavior
- **WAIT_AND_RETRY** = `4` - Wait for obstacle to clear

## Constants

- `float` **FIRST_PAUSE** = `4.0`
- `float` **LONGEST_PAUSE** = `30.0`

## Property descriptions

### bool interruptible = true {#prop-interruptible}

Off: another schedule, a reaction or a task with a higher priority waits until this task is done. A fight and a death do not wait. A task without an end (an Idle with no duration) then never makes way

### int priority = 0 {#prop-priority}

Only a Priority schedule reads it: the task with the highest number that may run goes first

*Timing*

### CompletionCriteria completion_criteria = CompletionCriteria.ON_TASK_COMPLETE {#prop-completion-criteria}

When the task is over: when its work is done, when its *Task Duration* is up, or at the first of the two

### float task_duration = 0.0 {#prop-task-duration}

How long the task lasts, in seconds. 0 = no limit

### float cooldown_time = 0.0 {#prop-cooldown-time}

After the task is done, it may not run again for this many seconds. Meanwhile the schedule passes over it

### float minimum_runtime = 0.0 {#prop-minimum-runtime}

The task lasts at least this many seconds, also when its work is done sooner

*Movement*

### PathFailureStrategy path_failure_strategy = PathFailureStrategy.FIND_NEARBY {#prop-path-failure-strategy}

What the NPC does when it finds no way to where it is going

### int max_recovery_attempts = 3 {#prop-max-recovery-attempts}

How many times it tries again to get there before it gives up

### float recovery_attempt_delay = 1.0 {#prop-recovery-attempt-delay}

Seconds between two tries

### float nearby_search_radius = 5.0 {#prop-nearby-search-radius}

How far from the place it was going to, in meters, it looks for another one (Find Nearby)

### bool allow_teleport_recovery = false {#prop-allow-teleport-recovery}

On: when all its tries are used up it is put where it was going, and the task goes on there. Players who watch see it jump. Off: the task has failed

*Conditions*

### Array[EntityCondition] execution_conditions = [] {#prop-execution-conditions}

The task only starts while all of these are met. While they are not, the schedule passes over it

### float max_distance_from_start = -1.0 {#prop-max-distance-from-start}

The task fails when the NPC gets farther than this from where it began, in meters (a follower that is led too far away). On its way back it is let go on. -1 = no limit

*Places*

### bool relative_to_spawn = false {#prop-relative-to-spawn}

The places of this task (patrol points, the place to walk to, the center of a wander, the point of an ability) are distances from where the NPC is placed, not places of the world: the same shape works wherever the NPC is put. Off = they are places of the world. The Behavior tab of the 3D viewport sets it

*Error Handling*

### int max_retry_attempts = 0 {#prop-max-retry-attempts}

How many times the task starts again after it failed. 0 = the schedule goes on at once

### float retry_delay = 1.0 {#prop-retry-delay}

Seconds before it starts again

## Variable descriptions

### String display_name = "" {#var-display-name}

Editor only properties

### String description = "" {#var-description}

A note about what the task is for (shown in the editor).

### TaskState state = TaskState.INACTIVE {#var-state}

Current task state

### MovementType movement_type = MovementType.NONE {#var-movement-type}

Type of movement this task uses

### Entity entity {#var-entity}

Reference to the entity executing this task

### float last_completion_time = -INF {#var-last-completion-time}

When the task was last completed

### float task_start_time = 0.0 {#var-task-start-time}

When the task started

### Vector3 task_start_position = Vector3.ZERO {#var-task-start-position}

Start position of the entity when task began

### bool task_actions_completed = false {#var-task-actions-completed}

Whether the task's main actions have completed

### int current_retry_attempt = 0 {#var-current-retry-attempt}

Current retry attempt number

### float current_progress = 0.0 {#var-current-progress}

Current progress of the task (0.0 to 1.0)

### int current_recovery_attempts = 0 {#var-current-recovery-attempts}

Current path failure recovery attempts

### Vector3 last_failed_position = Vector3.ZERO {#var-last-failed-position}

Last failed position for analysis

### Array[Vector3] alternative_positions = [] {#var-alternative-positions}

Alternative positions found during recovery

### Timer duration_timer = null {#var-duration-timer}

Timer for duration-based completion

### Timer minimum_runtime_timer = null {#var-minimum-runtime-timer}

Timer for minimum runtime enforcement

### Timer retry_delay_timer = null {#var-retry-delay-timer}

Timer for retry delays

### Timer recovery_timer = null {#var-recovery-timer}

Timer for recovery attempts

### Timer progress_update_timer = null {#var-progress-update-timer}

Timer for automatic progress updates

### String last_failure = "" {#var-last-failure}

Why the task failed the last time

### bool minimum_runtime_satisfied = false {#var-minimum-runtime-satisfied}

Whether minimum runtime has been satisfied

### GameHost.SystemHub system_hub {#var-system-hub}

SystemRefs

## Method descriptions

### void apply_spawn_origin( spawn: Vector3 ) {#method-apply-spawn-origin}

Called when the schedule is set up for an NPC: a task with relative places adds the place the NPC was put at to each of them (once). Every NPC has its own copy of the script, so this changes only its own

### void set_system_hub( p_system_hub: GameHost.SystemHub ) {#method-set-system-hub}

Gives the task and its conditions the hub of the game systems.

### void task_start() {#method-task-start}

Called when the task is started

### void task_complete() {#method-task-complete}

Called when the task is completed successfully

### void task_fail( reason: String ) {#method-task-fail}

Called when the task fails

### void task_interrupt( reason: String ) {#method-task-interrupt}

Called when the task is interrupted

### void task_hold() {#method-task-hold}

The task waits: it lets go of its timers and of the movement, and nothing of it runs until task_go_on (a fight, a ridden mount, an NPC that is switched off)

### void task_go_on() {#method-task-go-on}

A held task goes on. Its Task Duration goes on where it was; what the task does starts over, unless the task knows better (execute_task_go_on)

### void notify_task_complete() {#method-notify-task-complete}

Call this from your task implementation when work is done This replaces the complex _complete_task() method

### void update_progress( progress: float ) {#method-update-progress}

Update task progress (0.0 to 1.0)

### float calculate_task_progress() {#method-calculate-task-progress}

Calculate overall task progress based on completion criteria

### bool request_movement( params: Dictionary ) {#method-request-movement}

Request movement to a position (returns immediately) Request movement through the entity with proper movement type handling

### void face( direction: Vector3, speed: int ) {#method-face}

Turns the entity to a direction (X, Y, Z) - the entity itself is told a place to look at

### bool is_at_destination() {#method-is-at-destination}

Check if entity is at destination

### void stop_movement() {#method-stop-movement}

Stop current movement

### float growing_pause( times: int ) {#method-growing-pause}

4, 8, 16 and then 30 seconds: long enough to cost nothing, short enough for a door that opens later

### void handle_path_failure() {#method-handle-path-failure}

Handle path failure with recovery strategies

### bool is_active() {#method-is-active}

Check if the task is currently active

### bool is_held() {#method-is-held}

Is the task held (see task_hold)?

### bool is_finished() {#method-is-finished}

Check if the task has completed (successfully or failed)

### bool can_execute() {#method-can-execute}

Check if task can be executed (conditions and cooldown)

### bool uses_path_recovery() {#method-uses-path-recovery}

Does the task use the settings for when there is no way (strategy, tries, a place nearby, teleport)? The others never walk, or have their own answer: a patrol goes to its next point

### bool has_places() {#method-has-places}

Has the task places that can be distances from where the NPC is placed (relative_to_spawn)?

### void execute_task_start() {#method-execute-task-start}

Override this in subclasses to implement specific task behavior

### void execute_task_complete() {#method-execute-task-complete}

Override this in subclasses for task completion logic

### void execute_task_interrupt() {#method-execute-task-interrupt}

Override this in subclasses for task interruption logic

### void execute_task_hold() {#method-execute-task-hold}

Override this in subclasses for a task that lets go of something else when it waits than when it is broken off

### void execute_task_go_on() {#method-execute-task-go-on}

Override this in subclasses for a task that goes on where it was: without it, what the task does starts over

### void execute_task_fail() {#method-execute-task-fail}

Override this in subclasses for task failure logic

### void cleanup_timers() {#method-cleanup-timers}

Clean up all timers and resources

