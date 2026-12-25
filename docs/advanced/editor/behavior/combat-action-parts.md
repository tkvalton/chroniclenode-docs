<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CombatActionParts

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

What is inside a combat action, in a list of actions with two columns (the reactions of a combat script, the entry and exit actions of a phase): the steps of a combo, a combo in a combo, the conditions of a step and what a Wait waits for. The rows, their right-click menu and what it does. The rows of the actions themselves belong to the list that has them.

## Variables

| | | |
|---|---|---|
| `DialogManager` | [dialog_manager](#var-dialog-manager) |  |
| `ConditionalEditDialog` | [condition_dialog](#var-condition-dialog) |  |
| `PopupMenu` | [menu](#var-menu) |  |

## Methods

| | |
|---|---|
| `String` | [condition_name](#method-condition-name)( `condition: Condition` ) *static* |
| `String` | [action_name](#method-action-name)( `action: CombatAction` ) *static* |
| `String` | [ability_name](#method-ability-name)( `id: int` ) *static* |
| `String` | [action_details](#method-action-details)( `action: CombatAction` ) *static* |
| `void` | [add_rows](#method-add-rows)( `row: TreeItem, action: CombatAction, with_conditions: bool = true` ) |
| `bool` | [is_part](#method-is-part)( `data: Variant` ) *static* |
| `void` | [show_menu](#method-show-menu)( `row: TreeItem, at: Vector2i` ) |
| `void` | [fill_menu](#method-fill-menu)( `popup: PopupMenu, data: Dictionary` ) |
| `void` | [add_to_menu](#method-add-to-menu)( `popup: PopupMenu, action: CombatAction` ) |
| `void` | [do](#method-do)( `id: int, data: Dictionary` ) |
| `void` | [edit](#method-edit)( `data: Dictionary` ) |

## Signals

### changed() {#signal-changed}

Something was changed: the list is built again and the script saved

## Enumerations

### enum Item {#enum-item}

(Above the numbers of the menus of the lists)

- **EDIT** = `1000`
- **REMOVE** = `1001`
- **ADD_CONDITION** = `1002`
- **ADD_STEP** = `1003`
- **ADD_STEP_AFTER** = `1004`
- **MOVE_UP** = `1005`
- **MOVE_DOWN** = `1006`
- **SET_WAIT** = `1007`
- **REMOVE_WAIT** = `1008`

## Constants

- `String` **ACTION** = `"action"`
- `String` **STEP** = `"part_step"`
- `String` **CONDITION** = `"part_condition"`
- `String` **WAIT** = `"part_wait"`

## Variable descriptions

### DialogManager dialog_manager {#var-dialog-manager}

*No description yet.*

### ConditionalEditDialog condition_dialog {#var-condition-dialog}

*No description yet.*

### PopupMenu menu {#var-menu}

The menu of a list that has none of its own (show_menu)

## Method descriptions

### String condition_name( condition: Condition ) {#method-condition-name}

*No description yet.*

### String action_name( action: CombatAction ) {#method-action-name}

*No description yet.*

### String ability_name( id: int ) {#method-ability-name}

The name of an ability

### String action_details( action: CombatAction ) {#method-action-details}

What an action does, in a few words

### void add_rows( row: TreeItem, action: CombatAction, with_conditions: bool = true ) {#method-add-rows}

The rows of what is in an action, under its row

### bool is_part( data: Variant ) {#method-is-part}

Is it a row of this class?

### void show_menu( row: TreeItem, at: Vector2i ) {#method-show-menu}

Opens the menu of this class for a row: of an action (its data needs "list", "index" and "resource") or of a part

### void fill_menu( popup: PopupMenu, data: Dictionary ) {#method-fill-menu}

The entries of a part

### void add_to_menu( popup: PopupMenu, action: CombatAction ) {#method-add-to-menu}

The entries that only a combo or a Wait has

### void do( id: int, data: Dictionary ) {#method-do}

Does an entry for a row (its data)

### void edit( data: Dictionary ) {#method-edit}

Opens the window of a row

