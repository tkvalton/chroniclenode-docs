<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapIconPicker

**Inherits:** [HBoxContainer](https://docs.godotengine.org/en/stable/classes/class_hboxcontainer.html)

A **Map icon** drop-down: the icons of the map icon catalog (UI settings &gt; Map icons), by group, each with its picture in its colour. The first row is the default (empty: the thing gets the icon its role, tags or definition give it). An id that is not in the catalog any more stays chosen and shows as "(missing)". Used by the NPC, character and interactable editors and by the Unique Object panel.

## Variables

| | | |
|---|---|---|
| `Label` | [label](#var-label) |  |
| `OptionButton` | [option_button](#var-option-button) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `label_text: String, icon_id: StringName, on_changed: Callable = Callable(), default_text: String = "(default)"` ) |
| `StringName` | [get_icon_id](#method-get-icon-id)() |
| `void` | [set_icon_id](#method-set-icon-id)( `icon_id: StringName` ) |
| `Array[StringName]` | [get_ids](#method-get-ids)() |

## Signals

### icon_changed( icon_id: StringName ) {#signal-icon-changed}

The icon chosen changed (an id of the catalog; empty = the default)

## Constants

- `int` **ICON_SIDE** = `18` - The side of the pictures in the list (pixels)

## Variable descriptions

### Label label {#var-label}

*No description yet.*

### OptionButton option_button {#var-option-button}

*No description yet.*

## Method descriptions

### void setup( label_text: String, icon_id: StringName, on_changed: Callable = Callable(), default_text: String = "(default)" ) {#method-setup}

Fills the list and chooses an id. `on_changed(icon_id)` is called when the user picks another; `default_text` is the name of the empty choice

### StringName get_icon_id() {#method-get-icon-id}

The id chosen (empty = the default)

### void set_icon_id( icon_id: StringName ) {#method-set-icon-id}

Chooses an id without calling back (an id not in the catalog is added as "(missing)")

### Array[StringName] get_ids() {#method-get-ids}

The ids listed (the default first, as "")

