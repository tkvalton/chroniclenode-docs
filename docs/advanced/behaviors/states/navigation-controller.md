<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# NavigationController

**Inherits:** `NavigationAgent3D`

The path-finding and movement of an NPC: a navigation agent that moves the entity to a position, follows a target, or takes direct movement input. It moves in one of five styles (normal, keep facing, backpedal, strafe left, strafe right) and emits `path_failed`, `following_started`, `following_stopped` and `destination_reached`.

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) | `null` |
| `EntityStateComponent` | [entity_states_component](#var-entity-states-component) | `null` |
| `NavigationMode` | [current_navigation_mode](#var-current-navigation-mode) | `NavigationMode.STOPPED` |
| `float` | [desired_distance](#var-desired-distance) | `0.5` |
| `bool` | [force_walking](#var-force-walking) | `false` |
| `bool` | [follow_mode](#var-follow-mode) | `false` |
| `Node3D` | [follow_target](#var-follow-target) | `null` |
| `float` | [follow_distance](#var-follow-distance) | `2.0` |
| `MovementStyle` | [current_movement_style](#var-current-movement-style) | `MovementStyle.NORMAL` |
| `float` | [gravity](#var-gravity) | `ProjectSettings.get_setting("physics/3d/default_gravity")` |
| `float` | [falling_tolerance](#var-falling-tolerance) | `0.5` |
| `float` | [velocity_smoothing](#var-velocity-smoothing) | `3.0  # Lower = wider/smoother turns` |
| `float` | [rotation_smoothing](#var-rotation-smoothing) | `5.0` |
| `float` | [approach_slowdown_distance](#var-approach-slowdown-distance) | `3.0` |
| `float` | [stopping_tolerance](#var-stopping-tolerance) | `0.1` |
| `float` | [path_timeout_duration](#var-path-timeout-duration) | `10.0` |
| `float` | [path_timeout_extension_per_waypoint](#var-path-timeout-extension-per-waypoint) | `2.0` |
| `bool` | [handling_waypoint](#var-handling-waypoint) | `false` |
| `bool` | [direct_input_mode](#var-direct-input-mode) | `false` |
| `Vector3` | [direct_input_velocity](#var-direct-input-velocity) | `Vector3.ZERO` |
| `float` | [direct_input_speed](#var-direct-input-speed) | `5.0` |
| `float` | [vertical_input](#var-vertical-input) | `0.0` |
| `bool` | [steered_externally](#var-steered-externally) | `false` |
| `Vector3` | [previous_position](#var-previous-position) | `Vector3.ZERO` |
| `bool` | [was_on_floor](#var-was-on-floor) | `true` |
| `StepClimb` | [steps](#var-steps) | `null` |
| `bool` | [direction_needs_update](#var-direction-needs-update) | `false` |
| `int` | [navigation_domain](#var-navigation-domain) | `EntityDefinition.NavigationDomain.AMPHIBIOUS` |
| `Vector3` | [original_target_position](#var-original-target-position) | `Vector3.ZERO` |
| `float` | [current_speed](#var-current-speed) | `5.0` |
| `Vector3` | [movement_target](#var-movement-target) | `Vector3.ZERO` |
| `bool` | [is_moving](#var-is-moving) | `false` |
| `int` | [order_count](#var-order-count) | `0` |
| `Timer` | [stall_check_timer](#var-stall-check-timer) |  |
| `Timer` | [follow_update_timer](#var-follow-update-timer) |  |
| `Timer` | [path_update_timer](#var-path-update-timer) |  |

## Methods

| | |
|---|---|
| `void` | [initialize_navigation_controller](#method-initialize-navigation-controller)( `entity_ref: Entity` ) |
| `float` | [get_way_step](#method-get-way-step)() |
| `Vector3` | [get_way_ahead](#method-get-way-ahead)( `distance: float` ) |
| `void` | [set_direct_input_mode](#method-set-direct-input-mode)( `enabled: bool` ) |
| `void` | [set_direct_movement_input](#method-set-direct-movement-input)( `input_vector: Vector2, movement_speed: float, entity_forward: Vector3` ) |
| `void` | [set_vertical_input](#method-set-vertical-input)( `value: float` ) |
| `bool` | [is_using_direct_input](#method-is-using-direct-input)() |
| `Vector3` | [get_direct_input_velocity](#method-get-direct-input-velocity)() |
| `void` | [process_physics](#method-process-physics)( `delta: float` ) |
| `void` | [slide_for_effect](#method-slide-for-effect)() |
| `Vector3` | [get_steer_heading](#method-get-steer-heading)() |
| `PlatformRide` | [get_ride](#method-get-ride)() |
| `bool` | [wants_way](#method-wants-way)() |
| `bool` | [work_out_way](#method-work-out-way)() |
| `void` | [ask_in_turn](#method-ask-in-turn)( `question: Callable` ) |
| `Vector2` | [get_gap](#method-get-gap)() |
| `bool` | [got_there](#method-got-there)() |
| `bool` | [went_nowhere](#method-went-nowhere)() |
| `void` | [face_movement](#method-face-movement)( `delta: float` ) |
| `bool` | [should_ignore_desired_distance_for_los](#method-should-ignore-desired-distance-for-los)() |
| `bool` | [command_move_to](#method-command-move-to)( `target_pos: Vector3, walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [command_move_keep_facing](#method-command-move-keep-facing)( `target_pos: Vector3, walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [command_backpedal_to](#method-command-backpedal-to)( `target_pos: Vector3, walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [command_strafe_to](#method-command-strafe-to)( `target_pos: Vector3, strafe_direction: int, walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [command_follow](#method-command-follow)( `target: Node3D, min_distance: float = 2.0, should_walk: bool = false` ) |
| `void` | [set_follow_walking](#method-set-follow-walking)( `walk: bool` ) |
| `void` | [command_stop](#method-command-stop)() |
| `void` | [command_look_at](#method-command-look-at)( `look_at_direction: Vector3, speed: int = Entity.FaceTargetSpeed.INSTANT` ) |
| `void` | [set_approach_distance](#method-set-approach-distance)( `distance: float` ) |
| `void` | [set_custom_gravity](#method-set-custom-gravity)( `new_gravity: float` ) |
| `void` | [reset_custom_gravity](#method-reset-custom-gravity)() |
| `void` | [cleanup_timers](#method-cleanup-timers)() |

## Signals

### path_failed() {#signal-path-failed}

Emitted when there is no path to the target, or the entity could not get there in time.

### stalled( seconds_in_a_row: int ) {#signal-stalled}

The entity was stuck for a second (it moved less than a fifth of what its speed gives, away from its goal): the number of seconds in a row. Two helps are tried, then path_failed

### following_started( target: Node3D ) {#signal-following-started}

Emitted when the entity starts following a node.

### following_stopped() {#signal-following-stopped}

Emitted when the entity stops following.

### destination_reached( position: Vector3 ) {#signal-destination-reached}

Emitted when the entity reaches the position it was sent to.

## Enumerations

### enum MovementStyle {#enum-movementstyle}

How the entity faces while it moves: normal (it faces where it goes), keep facing, backpedal, or strafe left or right.

- **NORMAL** = `0`
- **KEEP_FACING** = `1`
- **BACKPEDAL** = `2`
- **STRAFE_LEFT** = `3`

### enum NavigationMode {#enum-navigationmode}

What the controller is doing: stopped, moving to a position, following a target or pathfinding.

- **STOPPED** = `0`
- **MOVING_TO_POSITION** = `1`
- **FOLLOWING_TARGET** = `2`
- **PATHFINDING** = `3`

## Constants

- `float` **ARRIVE_DISTANCE** = `0.2` - A walk is over this near (meters across) the end of its path. The agent's own distances end a path up to 2 m early, and are counted in 3D from points that are not at the height of the feet (a mesh can lie a meter above them, so a short one is never reached): a walk keeps its own place on the path. A step never goes past a point, so this only has to cover the rounding of the mesh and the slide of the body
- `float` **DEFAULT_STOP_DISTANCE** = `1.0` - How near a swimmer, a flyer or a driver gets to where it is sent when the move asks for no distance
- `float` **BLOCKED_DISTANCE** = `2.0` - A walk that gets no nearer its end for this long, this near it, is over: something stands on the point (a body, an object the mesh does not know)
- `float` **BLOCKED_SECONDS** = `0.5`
- `float` **CORNER_LOOKAHEAD** = `2.0` - A walk turns for the next point of its path this far before a corner, when the straight way there stays on the mesh (else the body would catch the corner)
- `float` **WAYPOINT_DISTANCE** = `0.7` - How near the agent has to come to a point of its path to count it as passed. For a walk it is a bit more than the look ahead: a walker that cut a corner the agent did not see passed was off its way for it, and it asked for a new one a few meters on
- `float` **PASS_DISTANCE** = `0.3` - This near a point is at it, whatever the way on looks like
- `float` **RIDE_FROM** = `1.5` - This near the place beside a platform it begins to wait for it
- `float` **CLEAR_WAY_LENGTH** = `4.0` - How far along the straight way is looked at, in what steps, and how far off the mesh a step may be
- `float` **CLEAR_WAY_STEP** = `0.25`
- `float` **CLEAR_WAY_SLACK** = `0.15`
- `float` **FOLLOW_SLACK** = `0.5` - Who it follows has to be this far from where the way leads before a new way is asked for: meters, or this part of the distance to them when that is more
- `float` **FOLLOW_SLACK_PART** = `0.1`
- `float` **PIECE_REACH** = `1.0` - One search looks at so many polygons (path_search_max_polygons) and gives the way to the nearest place it saw. Where such a piece ends the walker asks again from there: it has only arrived when the way ends within PIECE_REACH of its goal. Each piece has to bring it nearer than the best one so far, by as much
- `float` **SEARCH_PAUSE** = `5.0` - A piece that brings it no nearer (a pocket) is followed by a search of all the ground: one in a frame for all of them together, SEARCH_PAUSE seconds between two of the same walker, and MOST_SEARCHES in a row whose way is no shorter than the best so far. The walker waits for its turn. One that loses its whole way (pushed off it, held up by a body) looks for it again: a usual piece would lead it back into the pocket. A goal that such a search found no way to is not looked for again in that time
- `int` **MOST_SEARCHES** = `3`
- `float` **ARRIVED_ACROSS** = `2.5` - Whoever walked as near as it could has arrived when its way ends this near the goal (meters, over the ground and in height); else there is no way there (see get_gap)
- `float` **ARRIVED_UP** = `2.0`
- `float` **SWIM_WAYPOINT_DISTANCE** = `1.5` - How near (meters across) a swimmer has to be to a point of its path before it heads for the next one. The agent counts the distance in 3D, and a swimmer is up at the surface while the path runs over the bed, so it would never get near enough: the swimmer keeps its own count
- `float` **STALL_WINDOW** = `1.0` - The seconds between two looks at whether a moving entity has got anywhere, and how much of the distance its speed should have given it counts as having got nowhere
- `float` **STALL_FRACTION** = `0.2`
- `int` **STALL_TRIES** = `3` - How many times of getting nowhere in the last STALL_MEMORY seconds are given a try at getting free (a new path, then the other way of swimming) before the move is given up (path_failed). Counted over a while and not in a row: the help makes the entity move, so a goal it can never reach would look free after every help
- `float` **STALL_MEMORY** = `15.0`
- `float` **STALL_NEW_GOAL** = `3.0`
- `float` **ROUND_ROOM** = `0.25` - A walker held up by another character's body goes round it: this much room between the two, looked for this near, and the side it tried last (1 right, -1 left)
- `float` **ROUND_LOOK** = `0.35`
- `float` **ROUND_LIFT** = `0.2`
- `float` **DETOUR_RATIO** = `1.5`
- `float` **DETOUR_LOOK** = `40.0`
- `float` **DETOUR_STEP_HEIGHT** = `0.4`

## Variable descriptions

### Entity entity = null {#var-entity}

The entity this controller moves.

### EntityStateComponent entity_states_component = null {#var-entity-states-component}

The states component of the entity (movement states).

### NavigationMode current_navigation_mode = NavigationMode.STOPPED {#var-current-navigation-mode}

What the controller is doing now.

### float desired_distance = 0.5 {#var-desired-distance}

How close to the target the entity gets before it counts as arrived.

### bool force_walking = false {#var-force-walking}

True when the entity walks and does not run.

### bool follow_mode = false {#var-follow-mode}

True while the entity follows a node.

### Node3D follow_target = null {#var-follow-target}

The node the entity follows.

### float follow_distance = 2.0 {#var-follow-distance}

How far from the followed node the entity stops.

### MovementStyle current_movement_style = MovementStyle.NORMAL {#var-current-movement-style}

The movement style of the current move.

### float gravity = ProjectSettings.get_setting("physics/3d/default_gravity") {#var-gravity}

The gravity applied to the entity (the project's by default).

### float falling_tolerance = 0.5 {#var-falling-tolerance}

How far the entity can drop before it counts as falling.

### float velocity_smoothing = 3.0  # Lower = wider/smoother turns {#var-velocity-smoothing}

How smooth the turns are: lower is wider and smoother.

### float rotation_smoothing = 5.0 {#var-rotation-smoothing}

Speed of rotation when following movement

### float approach_slowdown_distance = 3.0 {#var-approach-slowdown-distance}

The distance from the target where the entity starts to slow down.

### float stopping_tolerance = 0.1 {#var-stopping-tolerance}

The distance from the target where the entity stops.

### float path_timeout_duration = 10.0 {#var-path-timeout-duration}

The seconds the entity gets to reach the target before the path fails.

### float path_timeout_extension_per_waypoint = 2.0 {#var-path-timeout-extension-per-waypoint}

The seconds added to the timeout for each waypoint of the path.

### bool handling_waypoint = false {#var-handling-waypoint}

True while the entity handles a waypoint of its path.

### bool direct_input_mode = false {#var-direct-input-mode}

True while the entity is moved by direct input (a player) and not by a path.

### Vector3 direct_input_velocity = Vector3.ZERO {#var-direct-input-velocity}

The velocity the direct input asks for.

### float direct_input_speed = 5.0 {#var-direct-input-speed}

The speed of the direct input.

### float vertical_input = 0.0 {#var-vertical-input}

The vertical input of the player in a free movement mode (1 up, -1 down)

### bool steered_externally = false {#var-steered-externally}

A driver (the AI of a seat of a vehicle) moves the body: the navigation only says which way to go (get_steer_heading) and does not move it itself

### Vector3 previous_position = Vector3.ZERO {#var-previous-position}

Where the entity was on the last step (to see if it is stuck).

### bool was_on_floor = true {#var-was-on-floor}

True when the entity was on the floor on the last step.

### StepClimb steps = null {#var-steps}

Walking up and down steps

### bool direction_needs_update = false {#var-direction-needs-update}

True when the direction of the path must be worked out again.

### int navigation_domain = EntityDefinition.NavigationDomain.AMPHIBIOUS {#var-navigation-domain}

Where this entity can go (EntityDefinition.NavigationDomain): it picks the navigation map, and a water-only creature does not walk

### Vector3 original_target_position = Vector3.ZERO {#var-original-target-position}

The position the entity was first sent to.

### float current_speed = 5.0 {#var-current-speed}

The speed of the entity now.

### Vector3 movement_target = Vector3.ZERO {#var-movement-target}

The position the entity is moving to now.

### bool is_moving = false {#var-is-moving}

True while the entity is moving.

### int order_count = 0 {#var-order-count}

Goes up with each order to move (a move, a follow, the keys taking over): whatever sent the entity can tell that another order came since

### Timer stall_check_timer {#var-stall-check-timer}

The timer that checks whether the entity is stuck.

### Timer follow_update_timer {#var-follow-update-timer}

The timer that updates the path to a followed node.

### Timer path_update_timer {#var-path-update-timer}

The timer that updates the path.

## Method descriptions

### void initialize_navigation_controller( entity_ref: Entity ) {#method-initialize-navigation-controller}

Sets the controller up for an entity.

### float get_way_step() {#method-get-way-step}

The highest step it may climb now because the way it follows leads over it: 0 when it follows no way (a player's keys, a push)

### Vector3 get_way_ahead( distance: float ) {#method-get-way-ahead}

The place on its way so far ahead of it (meters over the ground; the height is that of the way). The end of the way when that is nearer

### void set_direct_input_mode( enabled: bool ) {#method-set-direct-input-mode}

Turns direct input on (a player moves it) or off (a path moves it).

### void set_direct_movement_input( input_vector: Vector2, movement_speed: float, entity_forward: Vector3 ) {#method-set-direct-movement-input}

Gives the direct input: the stick or key vector, the speed and the forward direction of the entity.

### void set_vertical_input( value: float ) {#method-set-vertical-input}

The vertical input in a free movement mode: 1 swims or flies up, -1 down, 0 neither (see MovementClaim). The controller of the player sets it every frame

### bool is_using_direct_input() {#method-is-using-direct-input}

Is the entity moved by direct input?

### Vector3 get_direct_input_velocity() {#method-get-direct-input-velocity}

The velocity the direct input asks for.

### void process_physics( delta: float ) {#method-process-physics}

Moves the entity one physics step (the path, the follow or the direct input). Nothing while time is stopped (a delta of 0: move_and_slide divides by it, Godot #108879)

### void slide_for_effect() {#method-slide-for-effect}

One step of an effect that pushes the body: carried by the water or the wind it is in, as a walk is

### Vector3 get_steer_heading() {#method-get-steer-heading}

The flat direction (a unit vector) the navigation wants to go in now: toward the next point of its path, or toward what it follows. Zero when it has nowhere to go. This is what a driver reads when it moves the body itself (steered_externally); reaching the end of the path stops the navigation as usual, so the behavior goes on

### PlatformRide get_ride() {#method-get-ride}

The platform it is waiting for or riding on; null = none

### bool wants_way() {#method-wants-way}

*No description yet.*

### bool work_out_way() {#method-work-out-way}

Its turn: the search itself. True when it was one without a limit

### void ask_in_turn( question: Callable ) {#method-ask-in-turn}

Calls a function that searches the ground when it is this walker's turn (WayQueue), one search a turn. A new order forgets it

### Vector2 get_gap() {#method-get-gap}

How far from its goal the way of the last walk ended (meters): x over the ground, y in height

### bool got_there() {#method-got-there}

Did the last walk end where its goal is, or as near as counts (ARRIVED_ACROSS, ARRIVED_UP)?

### bool went_nowhere() {#method-went-nowhere}

Did the last walk end where it began?

### void face_movement( delta: float ) {#method-face-movement}

*No description yet.*

### bool should_ignore_desired_distance_for_los() {#method-should-ignore-desired-distance-for-los}

Check if we should ignore desired distance due to LOS requirements

### bool command_move_to( target_pos: Vector3, walk: bool = false, min_distance: float = -1.0 ) {#method-command-move-to}

Sends the entity to a position (it faces where it goes). A minimum distance stops it short. False when there is no path.

### bool command_move_keep_facing( target_pos: Vector3, walk: bool = false, min_distance: float = -1.0 ) {#method-command-move-keep-facing}

Sends the entity to a position without turning to the direction of the movement.

### bool command_backpedal_to( target_pos: Vector3, walk: bool = false, min_distance: float = -1.0 ) {#method-command-backpedal-to}

Sends the entity to a position walking backward.

### bool command_strafe_to( target_pos: Vector3, strafe_direction: int, walk: bool = false, min_distance: float = -1.0 ) {#method-command-strafe-to}

Sends the entity to a position sideways (a negative direction is left).

### bool command_follow( target: Node3D, min_distance: float = 2.0, should_walk: bool = false ) {#method-command-follow}

Makes the entity follow a node at a distance.

### void set_follow_walking( walk: bool ) {#method-set-follow-walking}

A follower walks or runs from now on, with no new order

### void command_stop() {#method-command-stop}

Stops the entity.

### void command_look_at( look_at_direction: Vector3, speed: int = Entity.FaceTargetSpeed.INSTANT ) {#method-command-look-at}

Turns the entity to a direction, at a speed (instantly by default).

### void set_approach_distance( distance: float ) {#method-set-approach-distance}

Sets how close the entity gets to its target before it stops.

### void set_custom_gravity( new_gravity: float ) {#method-set-custom-gravity}

Set custom gravity value

### void reset_custom_gravity() {#method-reset-custom-gravity}

Reset gravity to default project setting

### void cleanup_timers() {#method-cleanup-timers}

Frees the timers of the controller.

