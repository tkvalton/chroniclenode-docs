<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SaveLoadMenu

**Inherits:** [PanelUI](/advanced/user-interface/panels/panel-ui) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

SaveLoadMenu manages the save/load interface for both main menu and in-game menu. Displays available save files, allows selecting and loading saves, and provides save functionality during gameplay.

## Description

Key features (decision D9 of the save audit):

- The saves grouped by the character they are of, newest first, each with its details (character, level, place, play time) and the time in local time
- Load the picked save via signal emission
- Save over the picked save (after a question) or under a new name (checked: SaveLoadUtil.check_save_name; one that is taken asks first; Max Save Slots)
- Delete the picked save (after a question); a message says how a save or a delete went

A scene of your own can have a Button %DeleteButton and a ConfirmationDialog %QuestionDialog; without them the menu makes them

## Properties

| | | |
|---|---|---|
| `PackedScene` | [save_file_button_scene](#prop-save-file-button-scene) |  |

## Variables

| | | |
|---|---|---|
| `SaveFileButton` | [current_selected_save_file](#var-current-selected-save-file) | `null` |
| `Button` | [delete_button](#var-delete-button) | `null` |
| `ConfirmationDialog` | [question_dialog](#var-question-dialog) | `null` |

## Methods

| | |
|---|---|
| `bool` | [refresh_save_block](#method-refresh-save-block)( `again: bool = false` ) |
| `void` | [open](#method-open)( `can_save: bool` ) |
| `void` | [add_save_files_to_list](#method-add-save-files-to-list)() |
| `Array[Dictionary]` | [save_groups](#method-save-groups)( `save_files: Array[String], first_id: String = ""` ) *static* |
| `Array[String]` | [get_group_titles](#method-get-group-titles)() |
| `Array[SaveFileButton]` | [get_save_buttons](#method-get-save-buttons)() |
| `bool` | [save_as](#method-save-as)( `save_name: String` ) |
| `bool` | [delete_save](#method-delete-save)( `save_name: String` ) |
| `void` | [close_panel](#method-close-panel)() |
| `void` | [ask](#method-ask)( `text: String, on_yes: Callable` ) |
| `void` | [answer_yes](#method-answer-yes)() |
| `void` | [answer_no](#method-answer-no)() |
| `bool` | [is_asking](#method-is-asking)() |
| `void` | [go_back](#method-go-back)() |

## Signals

### save_load_menu_exit_button_clicked() {#signal-save-load-menu-exit-button-clicked}

Emitted when the exit button is clicked

### save_deleted() {#signal-save-deleted}

A save was deleted here (the main menu shows its buttons anew)

### load_game_button_pressed( save_file_name: String ) {#signal-load-game-button-pressed}

Emitted when a save file is selected to load save_file_name: The name of the save file to load (without extension)

## Constants

- `String` **ASK_OVERWRITE** = `"Save over \"%s\"?" # Localization.t("Save over \"%s\"?")` - The texts of the menu. A word of the interface is found by its English text, so that text is the key: Localization.t(text)
- `String` **ASK_DELETE** = `"Delete \"%s\"? It cannot be brought back." # Localization.t("Delete \"%s\"? ...`
- `String` **DELETED** = `"Save deleted." # Localization.t("Save deleted.")`
- `String` **DELETE_FAILED** = `"The save could not be deleted." # Localization.t("The save could not be dele...`
- `String` **OTHER_SAVES** = `"Other saves" # Localization.t("Other saves")`

## Property descriptions

### PackedScene save_file_button_scene {#prop-save-file-button-scene}

The scene to instantiate for each save file button

## Variable descriptions

### SaveFileButton current_selected_save_file = null {#var-current-selected-save-file}

Currently selected save file button

### Button delete_button = null {#var-delete-button}

The Delete button: a Button of the scene by its unique name %DeleteButton, else a copy of the Save button made under it

### ConfirmationDialog question_dialog = null {#var-question-dialog}

The yes/no question of the menu (overwrite, delete): a ConfirmationDialog of the scene by its unique name %QuestionDialog, else one made in code

## Method descriptions

### bool refresh_save_block( again: bool = false ) {#method-refresh-save-block}

Greys out Save and says why while the hub refuses a save (GameHost.SystemHub.save_block_reason). Loading is not affected. Returns true when saving is refused. `again` writes the text again for the same reason (the window opens: the language may have changed)

### void open( can_save: bool ) {#method-open}

Shows the window with the saves. `can_save`: opened from the menu of a running game, where it saves and loads; else it only loads. Its title says which

### void add_save_files_to_list() {#method-add-save-files-to-list}

Populate the save file list with all available saves: grouped by the character they are of (the character played now first), newest first in each group

### Array[Dictionary] save_groups( save_files: Array[String], first_id: String = "" ) {#method-save-groups}

The saves in groups for the list: [&#123;id, title, saves: [&#123;name, header, time&#125;]&#125;], the group of `first_id` first, then by their newest save; the saves of each group newest first. A save that says no character (one of before phase 2) goes in Other saves, last

### Array[String] get_group_titles() {#method-get-group-titles}

The titles of the groups in the list, in their order (the names of the characters, Other saves)

### Array[SaveFileButton] get_save_buttons() {#method-get-save-buttons}

The buttons of the saves in the list, in their order

### bool save_as( save_name: String ) {#method-save-as}

Saves under a name the menu checked, tells the player how it went and shows the list again. Returns whether it was saved

### bool delete_save( save_name: String ) {#method-delete-save}

Deletes a save, tells the player and shows the list again. Returns whether it was deleted

### void close_panel() {#method-close-panel}

Handle exit button press

### void ask( text: String, on_yes: Callable ) {#method-ask}

Asks the player a yes/no question; `on_yes` runs on yes

### void answer_yes() {#method-answer-yes}

The player said yes to the open question (the dialog's Confirm; a test calls it too)

### void answer_no() {#method-answer-no}

The player said no (or closed the question)

### bool is_asking() {#method-is-asking}

Is a question open?

### void go_back() {#method-go-back}

Esc: one step back. An open question is answered with no, the line for a name goes, and with neither the window closes

