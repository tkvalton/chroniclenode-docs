<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MovePlatformAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Sends a platform or a lift (MovingPlatform) of the world the party is in on its way, or switches it on or off

## Properties

| | | |
|---|---|---|
| `int` | [platform_id](#prop-platform-id) | `0` |
| `Operation` | [operation](#prop-operation) | `Operation.NEXT_STOP` |
| `int` | [stop](#prop-stop) | `0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Enumerations

### enum Operation {#enum-operation}

- **NEXT_STOP** = `0` - To the stop that is next
- **GO_TO_STOP** = `1` - To the stop with the number, over the ones between
- **SWITCH_ON** = `2`
- **SWITCH_OFF** = `3` - It stands where it is, also between two stops

## Property descriptions

### int platform_id = 0 {#prop-platform-id}

The number of the platform (in its settings)

### Operation operation = Operation.NEXT_STOP {#prop-operation}

*No description yet.*

### int stop = 0 {#prop-stop}

For Go To Stop: 0 is where the platform stands in the scene, 1 its first marker

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action *(from [EventAction](/advanced/events-and-quests/bases/event-action))*

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders *(from [EventAction](/advanced/events-and-quests/bases/event-action))*

