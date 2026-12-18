<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SaveFileButton

**Inherits:** `MarginContainer`

One saved game in the list of the load menu: its name and details, with colors for the unselected, the hovered and the selected state. `save_button_selected` is emitted when it is clicked.

## Properties

| | | |
|---|---|---|
| `Color` | [unselected_background_colour](#prop-unselected-background-colour) |  |
| `Color` | [mouse_over_background_colour](#prop-mouse-over-background-colour) |  |
| `Color` | [selected_background_colour](#prop-selected-background-colour) |  |

## Variables

| | | |
|---|---|---|
| `String` | [save_file_path](#var-save-file-path) |  |
| `Dictionary` | [header](#var-header) | `{}` |
| `bool` | [is_automatic](#var-is-automatic) | `false` |

## Methods

| | |
|---|---|
| `void` | [set_save](#method-set-save)( `save_name: String, _file_path: String = "", p_header: Dictionary = {}` ) |
| `String` | [local_time_text](#method-local-time-text)( `unix_seconds: int` ) *static* |
| `String` | [details_text](#method-details-text)( `save_header: Dictionary` ) *static* |
| `Dictionary` | [character_line](#method-character-line)( `save_header: Dictionary` ) *static* |
| `void` | [save_file_selected](#method-save-file-selected)() |
| `void` | [unselect_save_file](#method-unselect-save-file)() |

## Signals

### save_button_selected( save_file: SaveFileButton ) {#signal-save-button-selected}

Emitted when the button is clicked.

## Constants

- `float` **PICTURE_HEIGHT** = `54.0` - How tall a picture made by the button is, in pixels

## Property descriptions

### Color unselected_background_colour {#prop-unselected-background-colour}

The color of the background when it is not picked.

### Color mouse_over_background_colour {#prop-mouse-over-background-colour}

The color of the background under the mouse.

### Color selected_background_colour {#prop-selected-background-colour}

The color of the background when it is picked.

## Variable descriptions

### String save_file_path {#var-save-file-path}

The name of the save (it is not a path: the storage keeps it where it wants, SaveLoadUtil.storage).

### Dictionary header =  {#var-header}

What the save's header says (SaveFormat: whose save it is, where, when, the play time); empty for a save that cannot be read

### bool is_automatic = false {#var-is-automatic}

Is it an autosave or the quick save (the player does not save over them)?

## Method descriptions

### void set_save( save_name: String, _file_path: String = "", p_header: Dictionary = &#123;&#125; ) {#method-set-save}

Fills the button with a save: its name, its details and the time it was written, in the time of this computer (finding S25). `p_header` is what the save's header says (SaveLoadUtil.read_header); without it the header is read here

### String local_time_text( unix_seconds: int ) {#method-local-time-text}

The time of a save as the player reads it: day/month/year hours:minutes, in the time of this computer (a save keeps its time in UTC)

### String details_text( save_header: Dictionary ) {#method-details-text}

The details of a save in one line: the character (its name and level), the place, the play time. "" when the header says nothing

### Dictionary character_line( save_header: Dictionary ) {#method-character-line}

The line of the header for the character a save is of (&#123;id, name, level, class_id, dead&#125;); the first character when it says none; &#123;&#125; without one

### void save_file_selected() {#method-save-file-selected}

Marks the button as the one picked.

### void unselect_save_file() {#method-unselect-save-file}

Marks the button as not picked.

