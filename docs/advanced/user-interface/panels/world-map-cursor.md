<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapCursor

**Inherits:** [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The gamepad cursor of the world map window (World map M6): a ring that a stick moves over the map. It does what the mouse does, with the same handlers: select = a left click (into a zone, an entrance, a group; a waypoint is followed; a travel point chosen, and pressed again travelled to), waypoint = a right click (set or take off a waypoint, follow a marker), back = the map above, then the window closes. The other stick moves the map, the triggers zoom, the D-pad goes to the next marker that way, the shoulders change the floor of an interior.

## Description

- **Markers draw it** (Gameplay Config &gt; Map Look &gt; Cursor snap distance; the player setting Map Cursor Snap turns it off): it is slower over a marker, and when the stick is let go near one it goes

onto it and stays on it while it walks. What the marker says is shown beside the cursor (a gamepad has no mouse to wait over it with).

- **Shown** after the first gamepad input of one of its actions while the window is open, hidden again when the mouse moves.
- **Its actions** (`map_cursor_...`) are made in code when the project has none of that name in its Input Map (`ensure_actions`), so nothing has to be set up; the player rebinds them in the settings

menu as every action. While the window is open they go to the cursor only (the same sticks and buttons move the focus of the interface otherwise).

- Everything runs on real time: the map can be read while the game is stopped or in slow motion.

## Variables

| | | |
|---|---|---|
| `WorldMapView` | [view](#var-view) | `null` |
| `Vector2` | [at](#var-at) | `Vector2.ZERO` |
| `bool` | [active](#var-active) | `false` |
| `MapMarkerInfo` | [snapped_to](#var-snapped-to) | `null` |

## Methods

| | |
|---|---|
| `void` | [ensure_actions](#method-ensure-actions)() *static* |
| `InputEvent` | [default_event](#method-default-event)( `action: String` ) *static* |
| `void` | [setup](#method-setup)( `map_view: WorldMapView` ) |
| `void` | [reset](#method-reset)() |
| `void` | [set_active](#method-set-active)( `on: bool` ) |
| `bool` | [handle](#method-handle)( `event: InputEvent` ) |
| `void` | [advance](#method-advance)( `delta: float` ) |
| `bool` | [go_to_next](#method-go-to-next)( `direction: Vector2` ) |
| `String` | [get_text](#method-get-text)() |
| `String` | [hint_text](#method-hint-text)() *static* |

## Signals

### select_pressed( at: Vector2 ) {#signal-select-pressed}

Select, waypoint and back were pressed: the window does what they mean

### waypoint_pressed( at: Vector2 ) {#signal-waypoint-pressed}

### back_pressed() {#signal-back-pressed}

### floor_asked( step: int ) {#signal-floor-asked}

The floor above (1) or below (-1) was asked for

### active_changed( active: bool ) {#signal-active-changed}

The cursor came up or went away (the window shows or hides its line of hints)

## Constants

- `Dictionary` **ACTIONS** = `{` - The actions and what they are bound to until the player binds something else: [axis, direction] of a stick or trigger, or a button
- `float` **DEADZONE** = `0.2` - How far a stick has to be pushed before it counts
- `float` **ZOOM_A_SECOND** = `4.0` - How fast the triggers zoom (times a second, with the trigger pulled all the way)
- `float` **SPEED_ON_MARKER** = `0.45` - The part of its speed the cursor keeps over a marker
- `float` **SNAP_SPEED** = `18.0` - How fast the cursor goes onto a marker (the higher the quicker)

## Variable descriptions

### WorldMapView view = null {#var-view}

The map it moves over

### Vector2 at = Vector2.ZERO {#var-at}

Where it is, in the map view

### bool active = false {#var-active}

Is it up?

### MapMarkerInfo snapped_to = null {#var-snapped-to}

The marker it is on (it stays on it while the marker moves)

## Method descriptions

### void ensure_actions() {#method-ensure-actions}

Makes the actions the project has not got in its Input Map. Called whenever the Input Map was read from the project again (KeybindSettingsManager) and when a world map window is made

### InputEvent default_event( action: String ) {#method-default-event}

The event an action has until the player binds another

### void setup( map_view: WorldMapView ) {#method-setup}

Puts the cursor over a map

### void reset() {#method-reset}

The window opened or closed: the cursor starts in the middle of the map and hidden

### void set_active( on: bool ) {#method-set-active}

*No description yet.*

### bool handle( event: InputEvent ) {#method-handle}

Takes an event of one of the cursor's actions: holds it (sticks and triggers) or does it (buttons). True when it was one

### void advance( delta: float ) {#method-advance}

Moves the cursor and the map for a time (real seconds)

### bool go_to_next( direction: Vector2 ) {#method-go-to-next}

Goes to the next marker in a direction (the D-pad): the nearest one that way, one straight ahead before one to the side. False when there is none

### String get_text() {#method-get-text}

What the cursor says: the text of the marker or group under it

### String hint_text() {#method-hint-text}

The line of hints under the map while the cursor is up: what its buttons do, with the buttons the player has them on

