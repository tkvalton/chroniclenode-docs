<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SetMetadataTask

**Inherits:** [BehaviorTask](/advanced/behaviors/tasks/behavior-task) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Set, modify, or manipulate entity metadata with flexible operations

## Properties

| | | |
|---|---|---|
| `String` | [metadata_key](#prop-metadata-key) | `""` |
| `MetadataOperation` | [operation](#prop-operation) | `MetadataOperation.SET` |
| `String` | [value](#prop-value) | `""` |
| `String` | [secondary_value](#prop-secondary-value) | `""` |
| `ValueType` | [force_type](#prop-force-type) | `ValueType.AUTO` |
| `bool` | [create_if_missing](#prop-create-if-missing) | `true` |

## Methods

| | |
|---|---|
| `void` | [execute_task_start](#method-execute-task-start)() |
| `void` | [execute_task_complete](#method-execute-task-complete)() |
| `void` | [execute_task_interrupt](#method-execute-task-interrupt)() |
| `void` | [execute_task_fail](#method-execute-task-fail)() |
| `void` | [setup_set](#method-setup-set)( `key: String, val: String, type: ValueType = ValueType.AUTO` ) |
| `void` | [setup_increment](#method-setup-increment)( `key: String, amount: String = "1"` ) |
| `void` | [setup_toggle](#method-setup-toggle)( `key: String` ) |
| `void` | [setup_append](#method-setup-append)( `key: String, text: String` ) |
| `void` | [setup_array_add](#method-setup-array-add)( `key: String, item: String` ) |
| `void` | [setup_clamp](#method-setup-clamp)( `key: String, min_val: String, max_val: String` ) |
| `void` | [setup_random](#method-setup-random)( `key: String, min_val: String, max_val: String` ) |
| `void` | [setup_timestamp](#method-setup-timestamp)( `key: String` ) |
| `void` | [setup_copy](#method-setup-copy)( `target_key: String, source_key: String` ) |

## Enumerations

### enum MetadataOperation {#enum-metadataoperation}

The options of metadata operation: set, delete, increment, decrement, multiply, append, prepend, toggle, array add, array remove ....

- **SET** = `0`
- **DELETE** = `1`
- **INCREMENT** = `2`
- **DECREMENT** = `3`
- **MULTIPLY** = `4`
- **APPEND** = `5`
- **PREPEND** = `6`
- **TOGGLE** = `7`
- **ARRAY_ADD** = `8`
- **ARRAY_REMOVE** = `9`
- **ARRAY_CLEAR** = `10`
- **CLAMP** = `11`
- **RANDOM_INT** = `12`
- **TIMESTAMP** = `13`

### enum ValueType {#enum-valuetype}

The options of value type: auto, string, int, float, bool, array.

- **AUTO** = `0`
- **STRING** = `1`
- **INT** = `2`
- **FLOAT** = `3`
- **BOOL** = `4`

## Property descriptions

*Target*

### String metadata_key = "" {#prop-metadata-key}

The name of the value on the NPC. Conditions and events read it by the same name

*Operation*

### MetadataOperation operation = MetadataOperation.SET {#prop-operation}

What to do with the value

### String value = "" {#prop-value}

The value to set, add, take away or multiply by. For *Clamp* and *Random Int*: the lowest number. For *Copy From*: the name of the value to copy

### String secondary_value = "" {#prop-secondary-value}

Only for *Clamp* and *Random Int*: the highest number

*Type Handling*

### ValueType force_type = ValueType.AUTO {#prop-force-type}

What kind of value it becomes. Auto = a number when it looks like one, else a text

### bool create_if_missing = true {#prop-create-if-missing}

Only for *Copy From*: on = when there is nothing to copy the value is made empty, off = it stays as it is

## Method descriptions

### void execute_task_start() {#method-execute-task-start}

Execute the metadata operation

### void execute_task_complete() {#method-execute-task-complete}

Task completed successfully

### void execute_task_interrupt() {#method-execute-task-interrupt}

Nothing to interrupt for metadata operations

### void execute_task_fail() {#method-execute-task-fail}

Nothing to clean up for metadata operations

### void setup_set( key: String, val: String, type: ValueType = ValueType.AUTO ) {#method-setup-set}

Quick setup methods for common operations

### void setup_increment( key: String, amount: String = "1" ) {#method-setup-increment}

Makes the task add to a number of the metadata.

### void setup_toggle( key: String ) {#method-setup-toggle}

Makes the task flip a yes/no value of the metadata.

### void setup_append( key: String, text: String ) {#method-setup-append}

Makes the task append text to a value of the metadata.

### void setup_array_add( key: String, item: String ) {#method-setup-array-add}

Makes the task add an item to a list of the metadata.

### void setup_clamp( key: String, min_val: String, max_val: String ) {#method-setup-clamp}

Makes the task keep a number of the metadata between a minimum and a maximum.

### void setup_random( key: String, min_val: String, max_val: String ) {#method-setup-random}

Makes the task set a random whole number between a minimum and a maximum.

### void setup_timestamp( key: String ) {#method-setup-timestamp}

Makes the task store the current time.

### void setup_copy( target_key: String, source_key: String ) {#method-setup-copy}

Makes the task copy a value of the metadata into another.

