<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WheeledDriveLogic

**Inherits:** [GroundDriveLogic](/advanced/entities/mounts/ground-drive-logic) < [DriveLogic](/advanced/entities/mounts/drive-logic) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The way something on four wheels is driven: W speeds up, S brakes and, once it stands, reverses, A and D turn the front wheels, jump is the handbrake. It turns only as far as its wheels roll, the wheels turn less far the faster it goes, and they hold it only so well: too fast in a turn it runs wide and slides a little, with the handbrake on its tail comes round.

## Description

It moves the way every character moves (a CharacterBody3D through its NavigationController), not as a physics body: that way the riders, saves, local time, slopes and an AI driver work as for any mount. The capsule of an entity is only its middle; the whole bodywork (length and width) is kept out of walls here.

The wheels and the springs are drawn by a VehicleWheels node in the model. Without one the whole model is tilted.

## Properties

| | | |
|---|---|---|
| `float` | [acceleration](#prop-acceleration) | `7.0` |
| `float` | [coasting](#prop-coasting) | `2.0` |
| `float` | [braking](#prop-braking) | `14.0` |
| `float` | [reverse_speed](#prop-reverse-speed) | `5.0` |
| `float` | [reverse_pause](#prop-reverse-pause) | `0.35` |
| `float` | [steering_angle](#prop-steering-angle) | `34.0` |
| `float` | [fast_steering_angle](#prop-fast-steering-angle) | `8.0` |
| `float` | [steering_speed](#prop-steering-speed) | `110.0` |
| `float` | [grip](#prop-grip) | `13.0` |
| `float` | [slide](#prop-slide) | `1.25` |
| `float` | [handbrake_braking](#prop-handbrake-braking) | `6.0` |
| `float` | [handbrake_grip](#prop-handbrake-grip) | `0.35` |
| `float` | [step_height](#prop-step-height) | `0.3` |
| `float` | [max_climb_degrees](#prop-max-climb-degrees) | `34.0` |
| `float` | [slope_pull](#prop-slope-pull) | `0.6` |
| `float` | [body_length](#prop-body-length) | `3.2` |
| `float` | [body_width](#prop-body-width) | `1.7` |
| `float` | [wheelbase](#prop-wheelbase) | `2.0` |
| `bool` | [stops_for_people](#prop-stops-for-people) | `true` |
| `float` | [body_roll_degrees](#prop-body-roll-degrees) | `5.0` |
| `float` | [body_pitch_degrees](#prop-body-pitch-degrees) | `3.0` |
| `bool` | [camera_behind](#prop-camera-behind) | `true` |
| `float` | [camera_distance](#prop-camera-distance) | `2.5` |
| `float` | [fast_camera_distance](#prop-fast-camera-distance) | `2.0` |

## Methods

| | |
|---|---|
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |
| `bool` | [shows_field_groups](#method-shows-field-groups)() |
| `String` | [get_drive_type_name](#method-get-drive-type-name)() |
| `String` | [get_drive_type_description](#method-get-drive-type-description)() |
| `void` | [begin](#method-begin)( `p_session: MountSession` ) |
| `void` | [end](#method-end)() |
| `Dictionary` | [save_state](#method-save-state)() |
| `void` | [load_state](#method-load-state)( `state: Dictionary` ) |
| `float` | [get_speed](#method-get-speed)() |
| `float` | [get_slip](#method-get-slip)() |
| `float` | [get_wheel_angle](#method-get-wheel-angle)() |
| `float` | [get_body_roll](#method-get-body-roll)() |
| `float` | [get_body_pitch](#method-get-body-pitch)() |
| `bool` | [is_braking](#method-is-braking)() |
| `bool` | [is_handbrake_on](#method-is-handbrake-on)() |
| `String` | [get_state_name](#method-get-state-name)() |
| `void` | [drive](#method-drive)( `input: Vector2, delta: float` ) |
| `bool` | [camera_goes_behind](#method-camera-goes-behind)() |
| `float` | [get_camera_distance](#method-get-camera-distance)() |

## Signals

### bumped( speed: float ) {#signal-bumped}

It ran into a wall or someone at this speed (units per second): a place for a sound, dust, damage of your own. `drive_logic` of the MountSession has it; sliding, braking and the speed are getters

### landed( speed: float ) {#signal-landed}

It came down after being in the air, at this speed downwards

## Constants

- `float` **STANDING** = `0.35` - Slower than this it stands still when nothing drives it
- `float` **WALL_GAP** = `0.04` - It stays this far from a wall
- `float` **BUMP_SPEED** = `2.0` - Slower than this into a wall is no bump
- `float` **LANDING_SPEED** = `1.0` - Coming down slower than this is no landing
- `float` **BODY_HEIGHT** = `0.8` - How high the bodywork is that meets walls
- `float` **CLEARANCE** = `0.25` - The bodywork is this far above the highest step it climbs, so its nose goes over the bumps its wheels are still to meet
- `float` **TAKE_OFF** = `1.2` - Going up this much faster than the ground after the edge of a ramp does, it flies off it; less stays on the ground
- `float` **MOST_TAKE_OFF** = `5.0` - It leaves the ground no faster than this upwards, however steep the ramp
- `float` **GRAVITY** = `9.8`

## Property descriptions

*Engine and brakes*

### float acceleration = 7.0 {#prop-acceleration}

*No description yet.*

### float coasting = 2.0 {#prop-coasting}

*No description yet.*

### float braking = 14.0 {#prop-braking}

*No description yet.*

### float reverse_speed = 5.0 {#prop-reverse-speed}

*No description yet.*

### float reverse_pause = 0.35 {#prop-reverse-pause}

*No description yet.*

*Steering*

### float steering_angle = 34.0 {#prop-steering-angle}

*No description yet.*

### float fast_steering_angle = 8.0 {#prop-fast-steering-angle}

*No description yet.*

### float steering_speed = 110.0 {#prop-steering-speed}

*No description yet.*

*Grip*

### float grip = 13.0 {#prop-grip}

*No description yet.*

### float slide = 1.25 {#prop-slide}

*No description yet.*

### float handbrake_braking = 6.0 {#prop-handbrake-braking}

*No description yet.*

### float handbrake_grip = 0.35 {#prop-handbrake-grip}

*No description yet.*

*Ground*

### float step_height = 0.3 {#prop-step-height}

*No description yet.*

### float max_climb_degrees = 34.0 {#prop-max-climb-degrees}

*No description yet.*

### float slope_pull = 0.6 {#prop-slope-pull}

*No description yet.*

*Body*

### float body_length = 3.2 {#prop-body-length}

*No description yet.*

### float body_width = 1.7 {#prop-body-width}

*No description yet.*

### float wheelbase = 2.0 {#prop-wheelbase}

*No description yet.*

### bool stops_for_people = true {#prop-stops-for-people}

*No description yet.*

### float body_roll_degrees = 5.0 {#prop-body-roll-degrees}

*No description yet.*

### float body_pitch_degrees = 3.0 {#prop-body-pitch-degrees}

*No description yet.*

*Camera*

### bool camera_behind = true {#prop-camera-behind}

*No description yet.*

### float camera_distance = 2.5 {#prop-camera-distance}

*No description yet.*

### float fast_camera_distance = 2.0 {#prop-fast-camera-distance}

*No description yet.*

## Method descriptions

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The sentences the editor shows as tooltips: &#123;name of an exported variable: text&#125;. A logic of your own adds its variables (call super and merge) *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### bool shows_field_groups() {#method-shows-field-groups}

*No description yet.*

### String get_drive_type_name() {#method-get-drive-type-name}

What this logic is called in the editor list *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### String get_drive_type_description() {#method-get-drive-type-description}

A sentence about how this logic steers, for the editor *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### void begin( p_session: MountSession ) {#method-begin}

*Overrides this function of [GroundDriveLogic](/advanced/entities/mounts/ground-drive-logic).*

### void end() {#method-end}

*Overrides this function of [GroundDriveLogic](/advanced/entities/mounts/ground-drive-logic).*

### Dictionary save_state() {#method-save-state}

A save keeps how fast it falls or rises; a logic adds what it has (call super and merge) *(from [GroundDriveLogic](/advanced/entities/mounts/ground-drive-logic))*

### void load_state( state: Dictionary ) {#method-load-state}

*Overrides this function of [GroundDriveLogic](/advanced/entities/mounts/ground-drive-logic).*

### float get_speed() {#method-get-speed}

The speed it has now along the way it points (units per second, negative backwards)

### float get_slip() {#method-get-slip}

How fast it goes sideways (units per second, always positive)

### float get_wheel_angle() {#method-get-wheel-angle}

How far the front wheels are turned (radians, positive to the left)

### float get_body_roll() {#method-get-body-roll}

How far the body leans (radians, positive: its left side up) and how far its nose is up (radians), on top of the slope of the ground

### float get_body_pitch() {#method-get-body-pitch}

*No description yet.*

### bool is_braking() {#method-is-braking}

*No description yet.*

### bool is_handbrake_on() {#method-is-handbrake-on}

*No description yet.*

### String get_state_name() {#method-get-state-name}

What it is doing, in a word

### void drive( input: Vector2, delta: float ) {#method-drive}

Every physics frame while the rider is on. `input` is the move keys (x right, y forward, each -1 to 1), zero when the player does not steer this rider. Override this *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### bool camera_goes_behind() {#method-camera-goes-behind}

Should the camera swing back behind the mount now? *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### float get_camera_distance() {#method-get-camera-distance}

How much further away the camera is than on foot *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

