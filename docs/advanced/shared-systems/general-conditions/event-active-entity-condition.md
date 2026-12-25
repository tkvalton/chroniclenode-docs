<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EventActiveEntityCondition

**Inherits:** [Condition](/advanced/shared-systems/condition-bases/condition) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Checks if a specific event is currently active

## Properties

| | | |
|---|---|---|
| `int` | [event_id](#prop-event-id) | `0` |
| `bool` | [invert_check](#prop-invert-check) | `false` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `bool` | [evaluate](#method-evaluate)( `argument: Variant = null` ) |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Property descriptions

### int event_id = 0 {#prop-event-id}

The event ID to check

### bool invert_check = false {#prop-invert-check}

Check if event is NOT active

## Method descriptions

### String get_display_name() {#method-get-display-name}

What the lists of an event call this condition. A script may give itself another name *(from [Condition](/advanced/shared-systems/condition-bases/condition))*

### bool evaluate( argument: Variant = null ) {#method-evaluate}

Is the condition met?

### String get_description() {#method-get-description}

A short text about what the condition checks.

### String get_function_description() {#method-get-function-description}

The sentence the editor shows for the condition, with &#123;placeholders&#125; for its values.

