<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DriveLogic

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [GroundDriveLogic](/advanced/entities/mounts/ground-drive-logic), [VehicleDriveLogic](/advanced/entities/mounts/vehicle-drive-logic), [WalkDriveLogic](/advanced/entities/mounts/walk-drive-logic)

How the player steers a mount or a vehicle. The logic gets the keys every physics frame and moves the body of the mount (a creature or a vehicle), the way a controller logic moves the player. Make your own by extending this class: override `drive` (and `begin` and `end` if it keeps a state). A script that extends DriveLogic in the folder data_classes/mount/drive_logic/ is found by the Mounts editor and can be chosen there, and its exported variables appear in the editor.

## Description

The body is moved through its NavigationController (`session.set_move`), so gravity, swimming and flying work as for any entity.

## Variables

| | | |
|---|---|---|
| `MountSession` | [session](#var-session) |  |

## Methods

| | |
|---|---|
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |
| `String` | [get_drive_type_name](#method-get-drive-type-name)() |
| `String` | [get_drive_type_description](#method-get-drive-type-description)() |
| `void` | [begin](#method-begin)( `p_session: MountSession` ) |
| `void` | [drive](#method-drive)( `_input: Vector2, _delta: float` ) |
| `Dictionary` | [save_state](#method-save-state)() |
| `void` | [load_state](#method-load-state)( `_state: Dictionary` ) |
| `bool` | [look](#method-look)( `_yaw_delta: float` ) |
| `bool` | [steadies_camera](#method-steadies-camera)() |
| `float` | [get_camera_lift](#method-get-camera-lift)() |
| `bool` | [camera_goes_behind](#method-camera-goes-behind)() |
| `float` | [get_camera_distance](#method-get-camera-distance)() |
| `void` | [end](#method-end)() |
| `float` | [get_top_speed](#method-get-top-speed)() |

## Variable descriptions

### MountSession session {#var-session}

The mount session this logic belongs to (set when the rider gets on)

## Method descriptions

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The sentences the editor shows as tooltips: &#123;name of an exported variable: text&#125;. A logic of your own adds its variables (call super and merge)

### String get_drive_type_name() {#method-get-drive-type-name}

What this logic is called in the editor list

### String get_drive_type_description() {#method-get-drive-type-description}

A sentence about how this logic steers, for the editor

### void begin( p_session: MountSession ) {#method-begin}

The rider got on. Override to set up a state

### void drive( _input: Vector2, _delta: float ) {#method-drive}

Every physics frame while the rider is on. `input` is the move keys (x right, y forward, each -1 to 1), zero when the player does not steer this rider. Override this

### Dictionary save_state() {#method-save-state}

What a save keeps of the drive (the speed it had), so that a mount in motion is in motion after a load. Numbers, texts and lists only

### void load_state( _state: Dictionary ) {#method-load-state}

Reads what `save_state` gave. Called after `begin` when a game is loaded

### bool look( _yaw_delta: float ) {#method-look}

The mouse turns the rider by this many radians (positive to the left), while it is the mouse that turns the character. Override it to steer by it and return true; false leaves the mouse to the rider, as before

### bool steadies_camera() {#method-steadies-camera}

Does this logic keep the camera steady? Then it stays over the mount, not on the seat, which bobs and leans with the body, and the three below count

### float get_camera_lift() {#method-get-camera-lift}

How far the camera is above the true place of the mount now (a step that is climbed at once, seen as a smooth rise)

### bool camera_goes_behind() {#method-camera-goes-behind}

Should the camera swing back behind the mount now?

### float get_camera_distance() {#method-get-camera-distance}

How much further away the camera is than on foot

### void end() {#method-end}

The rider got off. Override to clean up

### float get_top_speed() {#method-get-top-speed}

The speed of the body of the mount (its movement speed stat) times the multiplier of the mount

