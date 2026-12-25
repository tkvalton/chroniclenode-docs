<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PartPickField

**Inherits:** [HBoxContainer](https://docs.godotengine.org/en/stable/classes/class_hboxcontainer.html)

The field of a setting that holds the id of a part of a definition (PropertySelectorRegistry.register_part): a list of the parts of what the other settings choose, by name. Grayed out while nothing is chosen there. An id that is no part of it stays, and is shown as missing.

## Variables

| | | |
|---|---|---|
| `String` | [setting](#var-setting) |  |
| `OptionButton` | [list](#var-list) |  |
| `String` | [help_text](#var-help-text) | `""  # the tooltip while the list can be used` |

## Methods

| | |
|---|---|
| `int` | [get_id](#method-get-id)() |
| `void` | [set_id](#method-set-id)( `id: Variant` ) |
| `void` | [follow](#method-follow)( `values: Dictionary, changed_by_hand: bool` ) |

## Signals

### id_changed( id: int ) {#signal-id-changed}

## Variable descriptions

### String setting {#var-setting}

*No description yet.*

### OptionButton list {#var-list}

*No description yet.*

### String help_text = ""  # the tooltip while the list can be used {#var-help-text}

*No description yet.*

## Method descriptions

### int get_id() {#method-get-id}

*No description yet.*

### void set_id( id: Variant ) {#method-set-id}

*No description yet.*

### void follow( values: Dictionary, changed_by_hand: bool ) {#method-follow}

Reads the settings the part depends on. `changed_by_hand`: the developer changed one of them, so an id of what was chosen before is cleared

