<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PointAndClickSingleLogic

**Inherits:** [ControllerLogic](/advanced/game-settings/camera-and-controller/controller-logic) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Point-and-click single-character controller Left-click: Select entities/move Right-click: Issue commands Tab: Cycle through party members

## Description

UPDATED: Now uses direct process_interaction() calls instead of interact_with_target() This matches the WASD controller pattern for consistency

## Properties

| | | |
|---|---|---|
| `ControllerLogic.SecondaryActionTrigger` | [secondary_action_trigger](#prop-secondary-action-trigger) | `ControllerLogic.SecondaryActionTrigger.PRESS` |
| `bool` | [click_to_move](#prop-click-to-move) | `true` |
| `bool` | [hold_to_move](#prop-hold-to-move) | `false` |
| `bool` | [movement_cancels_cast](#prop-movement-cancels-cast) | `true` |
| `bool` | [auto_face_on_cast](#prop-auto-face-on-cast) | `true` |
| `bool` | [allow_mouse_interact](#prop-allow-mouse-interact) | `true` |
| `bool` | [allow_keyboard_interact](#prop-allow-keyboard-interact) | `false` |
| `bool` | [auto_attack_on_target](#prop-auto-attack-on-target) | `false` |

## Variables

| | | |
|---|---|---|
| `Variant` | [pending_interaction_target](#var-pending-interaction-target) | `null` |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `pc: PlayerController` ) |
| `void` | [cleanup](#method-cleanup)() |
| `void` | [handle_input_event](#method-handle-input-event)( `event: InputEvent` ) |
| `void` | [process_input](#method-process-input)( `delta: float` ) |
| `Player` | [get_current_player](#method-get-current-player)() |
| `Array[LookBinding]` | [get_look_bindings](#method-get-look-bindings)() |
| `void` | [on_click_completed](#method-on-click-completed)( `button_index: int, position: Vector2` ) |
| `Array[Entity]` | [get_selected_units](#method-get-selected-units)() |
| `void` | [select_single_player](#method-select-single-player)( `player: Entity` ) |
| `bool` | [can_handle_keyboard_interact](#method-can-handle-keyboard-interact)() |
| `bool` | [handle_interact_input](#method-handle-interact-input)() |
| `String` | [get_type_display_name](#method-get-type-display-name)() |

## Constants

- `float` **HOLD_INTERVAL** = `0.15` - How often a held move button gives the next order, in seconds

## Property descriptions

*Single Player Movement*

### ControllerLogic.SecondaryActionTrigger secondary_action_trigger = ControllerLogic.SecondaryActionTrigger.PRESS {#prop-secondary-action-trigger}

When the right-click command fires. RELEASE_WITHOUT_DRAG lets a camera that uses right-drag to look (e.g. third-person) tell "click to command" from "drag to look".

### bool click_to_move = true {#prop-click-to-move}

Click terrain to move there

### bool hold_to_move = false {#prop-hold-to-move}

While the button of a move is held, the character keeps walking to the pointer (off: one click, one order)

### bool movement_cancels_cast = true {#prop-movement-cancels-cast}

Moving cancels active casts

*Single Player Targeting*

### bool auto_face_on_cast = true {#prop-auto-face-on-cast}

Face target when casting

*Interaction*

### bool allow_mouse_interact = true {#prop-allow-mouse-interact}

Allow mouse-click interactions

### bool allow_keyboard_interact = false {#prop-allow-keyboard-interact}

The interact key (E) uses what the character stands near (off: things are used with the mouse only)

*Combat*

### bool auto_attack_on_target = false {#prop-auto-attack-on-target}

Auto-attack when target selected

## Variable descriptions

### Variant pending_interaction_target = null {#var-pending-interaction-target}

Runtime state (not exported)

## Method descriptions

### void setup( pc: PlayerController ) {#method-setup}

Sets the logic up when it becomes the one in use.

### void cleanup() {#method-cleanup}

Lets go of what the logic holds when it is replaced.

### void handle_input_event( event: InputEvent ) {#method-handle-input-event}

Handles one input event (a click, a key).

### void process_input( delta: float ) {#method-process-input}

Handles the input of one frame.

### Player get_current_player() {#method-get-current-player}

The player the logic controls now.

### Array[LookBinding] get_look_bindings() {#method-get-look-bindings}

With RELEASE_WITHOUT_DRAG: report a right-click only if the pointer was not dragged (a camera that uses right-drag to look then waits for the drag instead of starting at the press)

### void on_click_completed( button_index: int, position: Vector2 ) {#method-on-click-completed}

Called when a click ends (the button and the place on the screen).

### Array[Entity] get_selected_units() {#method-get-selected-units}

The entities the player has selected.

### void select_single_player( player: Entity ) {#method-select-single-player}

Selects one player.

### bool can_handle_keyboard_interact() {#method-can-handle-keyboard-interact}

The interact key uses what is near only when Allow Keyboard Interact is on

### bool handle_interact_input() {#method-handle-interact-input}

The interact key: uses the thing the character stands near (the one with the prompt). True when there was one

### String get_type_display_name() {#method-get-type-display-name}

The name of the logic in the editor.

