<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# HorseDriveLogic

**Inherits:** [GroundDriveLogic](/advanced/entities/mounts/ground-drive-logic) < [DriveLogic](/advanced/entities/mounts/drive-logic) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The way a heavy four-legged mount is ridden: it builds up speed from a walk to a gallop, runs in arcs that get wider the faster it goes, turns on the spot when it stands, climbs steps, jumps, slows down uphill and in front of a wall, and its body leans into turns and follows the slope. The walk logic is the light alternative: it is at full speed at once.

## Description

**Steering.** With the reins, W speeds up, S brakes and then steps back, A and D turn (and the mouse, while it turns the character). Relative to the camera, the horse turns by itself until it runs where the keys point. "As on foot" takes the one the character walks with. Holding crouch, or the walk switch, keeps it at a walk; jump jumps.

The logic only asks the body for a speed and a facing (`session.set_move`); gravity and collisions are those of every entity. An animation can ask it for `get_gait`, `get_speed` and `get_turn_rate`.

## Properties

| | | |
|---|---|---|
| `Steering` | [steering](#prop-steering) | `Steering.AS_ON_FOOT` |
| `float` | [walk_speed](#prop-walk-speed) | `1.8` |
| `float` | [acceleration](#prop-acceleration) | `5.0` |
| `float` | [gallop_acceleration](#prop-gallop-acceleration) | `0.4` |
| `float` | [coasting](#prop-coasting) | `6.0` |
| `float` | [braking](#prop-braking) | `11.0` |
| `float` | [back_speed](#prop-back-speed) | `1.2` |
| `float` | [standing_turn_rate](#prop-standing-turn-rate) | `130.0` |
| `float` | [gallop_turn_rate](#prop-gallop-turn-rate) | `60.0` |
| `float` | [turn_response](#prop-turn-response) | `320.0` |
| `float` | [turn_slowdown](#prop-turn-slowdown) | `0.2` |
| `float` | [step_height](#prop-step-height) | `0.5` |
| `float` | [uphill_slowdown](#prop-uphill-slowdown) | `0.5` |
| `float` | [downhill_slowdown](#prop-downhill-slowdown) | `0.2` |
| `float` | [jump_height](#prop-jump-height) | `1.3` |
| `float` | [body_length](#prop-body-length) | `2.2` |
| `float` | [lean_degrees](#prop-lean-degrees) | `10.0` |
| `float` | [slope_tilt](#prop-slope-tilt) | `0.8` |
| `bool` | [camera_behind](#prop-camera-behind) | `true` |
| `float` | [camera_distance](#prop-camera-distance) | `1.5` |
| `float` | [gallop_camera_distance](#prop-gallop-camera-distance) | `1.5` |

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
| `float` | [get_turn_rate](#method-get-turn-rate)() |
| `Gait` | [get_gait](#method-get-gait)() |
| `bool` | [look](#method-look)( `yaw_delta: float` ) |
| `void` | [drive](#method-drive)( `input: Vector2, delta: float` ) |
| `bool` | [camera_goes_behind](#method-camera-goes-behind)() |
| `float` | [get_camera_distance](#method-get-camera-distance)() |

## Enumerations

### enum Steering {#enum-steering}

What the keys mean

- **AS_ON_FOOT** = `0`
- **CAMERA** = `1`
- **REINS** = `2`

### enum Gait {#enum-gait}

How fast it goes, in the words of a rider

- **STAND** = `0`
- **WALK** = `1`
- **TROT** = `2`
- **GALLOP** = `3`
- **BACK** = `4`
- **JUMP** = `5`

## Constants

- `float` **AIR_TURN** = `0.25` - How much of its turning it keeps in the air
- `float` **TURN_FIRST** = `0.8` - Relative to the camera: standing, it turns on the spot first when the heading is further off than this (radians)
- `float` **BRAKE_FIRST** = `1.9` - Relative to the camera: running, it brakes first when the heading is further off than this (radians)
- `float` **MAX_LOOK_AHEAD** = `2.1` - The mouse can point this far ahead of where the horse faces (radians)
- `float` **FULL_SLOPE** = `PI / 4.0` - The slope at which the uphill and downhill numbers count in full (radians)

## Property descriptions

### Steering steering = Steering.AS_ON_FOOT {#prop-steering}

*No description yet.*

*Speed*

### float walk_speed = 1.8 {#prop-walk-speed}

*No description yet.*

### float acceleration = 5.0 {#prop-acceleration}

*No description yet.*

### float gallop_acceleration = 0.4 {#prop-gallop-acceleration}

*No description yet.*

### float coasting = 6.0 {#prop-coasting}

*No description yet.*

### float braking = 11.0 {#prop-braking}

*No description yet.*

### float back_speed = 1.2 {#prop-back-speed}

*No description yet.*

*Turning*

### float standing_turn_rate = 130.0 {#prop-standing-turn-rate}

*No description yet.*

### float gallop_turn_rate = 60.0 {#prop-gallop-turn-rate}

*No description yet.*

### float turn_response = 320.0 {#prop-turn-response}

*No description yet.*

### float turn_slowdown = 0.2 {#prop-turn-slowdown}

*No description yet.*

*Ground and jumping*

### float step_height = 0.5 {#prop-step-height}

*No description yet.*

### float uphill_slowdown = 0.5 {#prop-uphill-slowdown}

*No description yet.*

### float downhill_slowdown = 0.2 {#prop-downhill-slowdown}

*No description yet.*

### float jump_height = 1.3 {#prop-jump-height}

*No description yet.*

*Body*

### float body_length = 2.2 {#prop-body-length}

*No description yet.*

### float lean_degrees = 10.0 {#prop-lean-degrees}

*No description yet.*

### float slope_tilt = 0.8 {#prop-slope-tilt}

*No description yet.*

*Camera*

### bool camera_behind = true {#prop-camera-behind}

*No description yet.*

### float camera_distance = 1.5 {#prop-camera-distance}

*No description yet.*

### float gallop_camera_distance = 1.5 {#prop-gallop-camera-distance}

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

The speed it has now (units per second, negative when it steps back)

### float get_turn_rate() {#method-get-turn-rate}

How fast it turns now (radians per second, positive to the left)

### Gait get_gait() {#method-get-gait}

*No description yet.*

### bool look( yaw_delta: float ) {#method-look}

The mouse turns the rider by this many radians (positive to the left), while it is the mouse that turns the character. Override it to steer by it and return true; false leaves the mouse to the rider, as before *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### void drive( input: Vector2, delta: float ) {#method-drive}

Every physics frame while the rider is on. `input` is the move keys (x right, y forward, each -1 to 1), zero when the player does not steer this rider. Override this *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### bool camera_goes_behind() {#method-camera-goes-behind}

Should the camera swing back behind the mount now? *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### float get_camera_distance() {#method-get-camera-distance}

How much further away the camera is than on foot *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

