<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RepairInteractableAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Action to repair/heal a destructible object

## Properties

| | | |
|---|---|---|
| `int` | [interactable_unique_id](#prop-interactable-unique-id) | `0` |
| `int` | [repair_amount](#prop-repair-amount) | `10` |

## Variables

| | | |
|---|---|---|
| `InteractableObject` | [target_destructible](#var-target-destructible) | `null` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `InteractableObject` | [find_target_destructible](#method-find-target-destructible)() |
| `Dictionary` | [save](#method-save)() |
| `void` | [load_data](#method-load-data)( `data: Dictionary` ) |

## Property descriptions

### int interactable_unique_id = 0 {#prop-interactable-unique-id}

ID of the destructible object to repair

### int repair_amount = 10 {#prop-repair-amount}

Amount of health to restore

## Variable descriptions

### InteractableObject target_destructible = null {#var-target-destructible}

Reference to the target destructible

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action *(from [EventAction](/advanced/events-and-quests/bases/event-action))*

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

### InteractableObject find_target_destructible() {#method-find-target-destructible}

Find the target destructible by ID

### Dictionary save() {#method-save}

Save action state to a dictionary

### void load_data( data: Dictionary ) {#method-load-data}

Load action state from a dictionary

