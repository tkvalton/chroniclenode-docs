<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlayerController

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

---------- Signals ----------

## Variables

| | | |
|---|---|---|
| `ControllerLogic` | [current_controller_logic](#var-current-controller-logic) |  |
| `Node` | [current_mouse_hover_target](#var-current-mouse-hover-target) | `null` |
| `float` | [mouse_hover_check_timer](#var-mouse-hover-check-timer) | `0.0` |
| `float` | [mouse_hover_check_interval](#var-mouse-hover-check-interval) | `0.05` |
| `CollisionShape3D` | [dragbox_collision](#var-dragbox-collision) | `null` |
| `Panel` | [dragbox_visual](#var-dragbox-visual) |  |
| `Dictionary` | [current_targeting_context](#var-current-targeting-context) | `{}` |
| `bool` | [is_targeting_mode](#var-is-targeting-mode) | `false` |
| `PointMarker` | [point_marker](#var-point-marker) |  |
| `RadiusMarker` | [radius_marker](#var-radius-marker) |  |
| `Player` | [current_player](#var-current-player) |  |

## Methods

| | |
|---|---|
| `void` | [unhandled_input](#method-unhandled-input)( `event: InputEvent` ) |
| `bool` | [handle_esc_key](#method-handle-esc-key)() |
| `void` | [clear_selection](#method-clear-selection)() |
| `Entity` | [get_current_player](#method-get-current-player)() |
| `Array[Entity]` | [get_selected_units](#method-get-selected-units)() |
| `void` | [use_ability_from_interface](#method-use-ability-from-interface)( `ability: AbilityInstance` ) |
| `bool` | [is_gameplay_input_off](#method-is-gameplay-input-off)() |
| `void` | [handle_action_bar_button_click](#method-handle-action-bar-button-click)( `slot_number: int` ) |
| `bool` | [start_ability_targeting](#method-start-ability-targeting)( `ability: AbilityInstance, initiator: Variant = null` ) |
| `void` | [create_new_radius_marker](#method-create-new-radius-marker)( `user: Entity, is_marker_friendly: bool, marker_range: float` ) |
| `Dictionary` | [get_mouse_collision_info](#method-get-mouse-collision-info)() |
| `void` | [select_single_player](#method-select-single-player)( `player: Player` ) |
| `void` | [toggle_player_selection](#method-toggle-player-selection)( `player: Player` ) |

## Signals

### input_detected( action_name: String ) {#signal-input-detected}

### rquest_ui_panel( panel_name: String ) {#signal-rquest-ui-panel}

A panel key opened or closed a panel (its name)

### request_warning_message( message: String ) {#signal-request-warning-message}

Emitted when the controller wants to tell the player something (out of range, not ready ...).

## Constants

- `const` **SELECTION_BOX_STYLE** = `preload("res://addons/chroniclenode/assets/targeting/selection_box_style.tres")`

## Variable descriptions

### ControllerLogic current_controller_logic {#var-current-controller-logic}

The controller logic in use.

### Node current_mouse_hover_target = null {#var-current-mouse-hover-target}

*No description yet.*

### float mouse_hover_check_timer = 0.0 {#var-mouse-hover-check-timer}

The time since the last check of what is under the mouse.

### float mouse_hover_check_interval = 0.05 {#var-mouse-hover-check-interval}

How many seconds between checks of what is under the mouse.

### CollisionShape3D dragbox_collision = null {#var-dragbox-collision}

Properties needed by controller logic classes

### Panel dragbox_visual {#var-dragbox-visual}

The rectangle drawn while the player drags a selection.

### Dictionary current_targeting_context =  {#var-current-targeting-context}

*No description yet.*

### bool is_targeting_mode = false {#var-is-targeting-mode}

True while the player picks the target of an ability.

### PointMarker point_marker {#var-point-marker}

*No description yet.*

### RadiusMarker radius_marker {#var-radius-marker}

The circle that shows the radius of an ability while it is aimed.

### Player current_player {#var-current-player}

The player the controller moves.

## Method descriptions

### void unhandled_input( event: InputEvent ) {#method-unhandled-input}

Gameplay input entry point. NOT an engine callback: it is called by InputManager (presses, motion and other events after the GUI; releases before it). Mouse-look no longer comes through here - it is delivered via ControllerLogic.handle_look / on_look_state.

### bool handle_esc_key() {#method-handle-esc-key}

Handle ESC key with priority chain - called directly from GameHost Returns true if handled, false if should go to pause menu

### void clear_selection() {#method-clear-selection}

Clear selection - implement if supporting multi-unit selection

### Entity get_current_player() {#method-get-current-player}

The player the controller logic controls now.

### Array[Entity] get_selected_units() {#method-get-selected-units}

The entities the player has selected.

### void use_ability_from_interface( ability: AbilityInstance ) {#method-use-ability-from-interface}

Uses an ability clicked in a window (the spell book) the way a click on the action bar does: the same checks, the targeting of an ability that needs a click, the global cooldown (N30). Only an ability of the character in control, and nothing while gameplay input is off

### bool is_gameplay_input_off() {#method-is-gameplay-input-off}

Is gameplay input off now (the menu, a popup or a window that stops time, a popup that blocks input)? For a click on the HUD, which does not come through the InputManager

### void handle_action_bar_button_click( slot_number: int ) {#method-handle-action-bar-button-click}

Uses the slot of the action bar that was clicked.

### bool start_ability_targeting( ability: AbilityInstance, initiator: Variant = null ) {#method-start-ability-targeting}

Starts the picking of a target for an ability. False when the logic cannot.

### void create_new_radius_marker( user: Entity, is_marker_friendly: bool, marker_range: float ) {#method-create-new-radius-marker}

Create radius marker for an entity: a ring round it at the ability's range, while the ability is aimed (B25: it was never drawn)

### Dictionary get_mouse_collision_info() {#method-get-mouse-collision-info}

What is under the mouse: the object and the point.

### void select_single_player( player: Player ) {#method-select-single-player}

Selects one player of the party.

### void toggle_player_selection( player: Player ) {#method-toggle-player-selection}

Adds a player to the selection or takes it out.

