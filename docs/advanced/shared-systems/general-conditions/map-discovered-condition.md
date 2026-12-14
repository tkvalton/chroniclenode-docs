<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapDiscoveredCondition

**Inherits:** [Condition](/advanced/shared-systems/condition-bases/condition) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Asks what the player knows of a place on the map (M3, discovery): "the party has discovered Goldshire", "the hidden lake is not known yet", "the viewpoint is used" (a used viewpoint is Cleared). A zone, or a placed marker by its Marker Id. With map discovery off everything is Discovered. The action Add To Map sets it. See docs: World &gt; World map &gt; Discovery.

## Properties

| | | |
|---|---|---|
| `int` | [zone_id](#prop-zone-id) | `0` |
| `String` | [marker_id](#prop-marker-id) | `""` |
| `int` | [world_id](#prop-world-id) | `0` |
| `Check` | [check](#prop-check) | `Check.DISCOVERED` |

## Methods

| | |
|---|---|
| `bool` | [evaluate](#method-evaluate)( `_argument: Variant = null` ) |
| `int` | [known_state](#method-known-state)() |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `String` | [get_expected_argument_type](#method-get-expected-argument-type)() |
| `bool` | [is_valid](#method-is-valid)() |

## Enumerations

### enum Check {#enum-check}

What is asked

- **HEARD_OF** = `0` - Known at least by name (Heard of, Discovered or Cleared)
- **DISCOVERED** = `1` - Discovered or Cleared
- **CLEARED** = `2` - Cleared (done; a used viewpoint)
- **NOT_KNOWN** = `3` - Not known at all (Hidden)

## Property descriptions

### int zone_id = 0 {#prop-zone-id}

The zone (0 = ask the marker instead)

### String marker_id = "" {#prop-marker-id}

The Marker Id of a placed marker or viewpoint (when no zone is chosen)

### int world_id = 0 {#prop-world-id}

The world of the marker (0 = the world the party is in)

### Check check = Check.DISCOVERED {#prop-check}

Heard of (at least), Discovered (at least), Cleared, or Not known

## Method descriptions

### bool evaluate( _argument: Variant = null ) {#method-evaluate}

Is the condition met?

### int known_state() {#method-known-state}

What the player knows of the place now (Discovered with discovery off or nothing chosen)

### String get_description() {#method-get-description}

A short text about what the condition checks.

### String get_function_description() {#method-get-function-description}

The sentence the editor shows for the condition, with &#123;placeholders&#125; for its values.

### String get_expected_argument_type() {#method-get-expected-argument-type}

The kind of thing the condition is checked against (an entity, an encounter ...).

### bool is_valid() {#method-is-valid}

Are the settings of the condition complete?

