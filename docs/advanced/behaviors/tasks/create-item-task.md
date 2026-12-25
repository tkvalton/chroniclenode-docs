<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CreateItemTask

**Inherits:** [BehaviorTask](/advanced/behaviors/tasks/behavior-task) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The NPC makes an item and puts it in its own bags: a smith who forges a sword, a baker who bakes bread. All of them or none: with no room in the bags the task fails and says so. (The same way a reward and the effect Create Item give items: InstanceUtility.put_new_items)

## Properties

| | | |
|---|---|---|
| `int` | [item_id](#prop-item-id) | `0` |
| `int` | [quantity](#prop-quantity) | `1` |
| `int` | [item_level](#prop-item-level) | `0` |
| `bool` | [fail_on_invalid_item](#prop-fail-on-invalid-item) | `true` |

## Methods

| | |
|---|---|
| `void` | [execute_task_start](#method-execute-task-start)() |
| `void` | [execute_task_complete](#method-execute-task-complete)() |
| `void` | [execute_task_interrupt](#method-execute-task-interrupt)() |
| `void` | [execute_task_fail](#method-execute-task-fail)() |
| `void` | [set_item](#method-set-item)( `new_item_id: int, new_quantity: int = 1` ) |
| `bool` | [is_item_valid](#method-is-item-valid)() |
| `String` | [get_item_name](#method-get-item-name)() |
| `String` | [get_task_description](#method-get-task-description)() |
| `Dictionary` | [get_configuration](#method-get-configuration)() |

## Property descriptions

*Item Configuration*

### int item_id = 0 {#prop-item-id}

The item. 0 = none, and the task is done at once

### int quantity = 1 {#prop-quantity}

How many of the item

### int item_level = 0 {#prop-item-level}

The item level a generated item is made at (it rolls or scales). 0 = the level of the NPC

*Validation*

### bool fail_on_invalid_item = true {#prop-fail-on-invalid-item}

On: an item that is not in the database makes the task fail. Off: the task is done without it

## Method descriptions

### void execute_task_start() {#method-execute-task-start}

Makes the items.

### void execute_task_complete() {#method-execute-task-complete}

Called when the task finishes well.

### void execute_task_interrupt() {#method-execute-task-interrupt}

Called when something interrupts the task.

### void execute_task_fail() {#method-execute-task-fail}

Called when the task fails.

### void set_item( new_item_id: int, new_quantity: int = 1 ) {#method-set-item}

Set the item and quantity to request

### bool is_item_valid() {#method-is-item-valid}

Check if the configured item ID exists in the database

### String get_item_name() {#method-get-item-name}

Get the item name for display purposes

### String get_task_description() {#method-get-task-description}

Get a description of what this task will do

### Dictionary get_configuration() {#method-get-configuration}

Get the current configuration as a dictionary

