<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlaySFXGlobalAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Action to play a sound effect globally (2D audio) Uses SFXSelection for complete audio configuration

## Properties

| | | |
|---|---|---|
| `SFXSelection` | [sfx_selection](#prop-sfx-selection) |  |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `Dictionary` | [save](#method-save)() |
| `void` | [load_data](#method-load-data)( `data: Dictionary` ) |
| `bool` | [is_presentation](#method-is-presentation)() |

## Property descriptions

### SFXSelection sfx_selection {#prop-sfx-selection}

The SFX to play (includes category, type, volume, pitch)

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action *(from [EventAction](/advanced/events-and-quests/bases/event-action))*

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

### Dictionary save() {#method-save}

Save action state to a dictionary

### void load_data( data: Dictionary ) {#method-load-data}

Load action state from a dictionary

### bool is_presentation() {#method-is-presentation}

Only shows or sounds something: skipped without a presentation, and its failure does not stop the event (G9)

