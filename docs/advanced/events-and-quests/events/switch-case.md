<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SwitchCase

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

One case of a SwitchAction: a condition, and the actions that run when it is the first one that holds

## Properties

| | | |
|---|---|---|
| `Condition` | [condition](#prop-condition) |  |
| `Array[EventAction]` | [actions](#prop-actions) | `[]` |

## Methods

| | |
|---|---|
| `Dictionary` | [save](#method-save)() |
| `void` | [load_data](#method-load-data)( `data: Dictionary` ) |

## Property descriptions

### Condition condition {#prop-condition}

The condition that must be met for this case

### Array[EventAction] actions = [] {#prop-actions}

Actions to execute if this condition is met

## Method descriptions

### Dictionary save() {#method-save}

Save case state

### void load_data( data: Dictionary ) {#method-load-data}

Load case state

