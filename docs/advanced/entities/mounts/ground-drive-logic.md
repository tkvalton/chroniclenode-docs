<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# GroundDriveLogic

**Inherits:** [DriveLogic](/advanced/entities/mounts/drive-logic) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [HorseDriveLogic](/advanced/entities/mounts/horse-drive-logic), [WheeledDriveLogic](/advanced/entities/mounts/wheeled-drive-logic)

What the drive logics of a creature and of a vehicle on the ground share (HorseDriveLogic, WheeledDriveLogic): the hold on the ground, climbing a step, the time in the air, rays that see what the mount collides with, the drawn body and what a save keeps. It is not a way to ride: it is outside the folder the Mounts editor looks in. Extend it for a logic of your own.

## Methods

| | |
|---|---|
| `void` | [begin](#method-begin)( `p_session: MountSession` ) |
| `void` | [end](#method-end)() |
| `bool` | [steadies_camera](#method-steadies-camera)() |
| `float` | [get_camera_lift](#method-get-camera-lift)() |
| `Dictionary` | [save_state](#method-save-state)() |
| `void` | [load_state](#method-load-state)( `state: Dictionary` ) |

## Constants

- `float` **JUMP_GRACE** = `0.15` - Off the ground for less than this is a bump, not the air (seconds)
- `float` **GROUND_SNAP** = `0.1` - It stays on the ground over a drop this deep while it runs (metres, on top of the step height)

## Method descriptions

### void begin( p_session: MountSession ) {#method-begin}

The rider got on. Override to set up a state *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### void end() {#method-end}

The rider got off. Override to clean up *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### bool steadies_camera() {#method-steadies-camera}

Does this logic keep the camera steady? Then it stays over the mount, not on the seat, which bobs and leans with the body, and the three below count *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### float get_camera_lift() {#method-get-camera-lift}

How far the camera is above the true place of the mount now (a step that is climbed at once, seen as a smooth rise) *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

### Dictionary save_state() {#method-save-state}

A save keeps how fast it falls or rises; a logic adds what it has (call super and merge)

### void load_state( state: Dictionary ) {#method-load-state}

Reads what `save_state` gave. Called after `begin` when a game is loaded *(from [DriveLogic](/advanced/entities/mounts/drive-logic))*

