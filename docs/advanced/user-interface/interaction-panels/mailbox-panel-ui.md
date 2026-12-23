<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MailboxPanelUI

**Inherits:** [PanelUI](/advanced/user-interface/panels/panel-ui) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The mailbox: the letters of the player's person on the left (unread first), the open letter on the right with what it holds (Take, Take all) and Delete, which asks first when something is still in it. A Show UI Panel interaction with the panel name `mailbox` opens it; where letters can be read anywhere (Gameplay Config &gt; General &gt; Mail) its key, its button in the mini menu and the mark of unread letters on the HUD do too.

## Description

Built in code. A game replaces it by putting a panel of its own, with the Panel Name `mailbox`, in the UIPanels of its in-game scene: MailManager gives the letters, PlayerRequests reads, takes and deletes.

## Variables

| | | |
|---|---|---|
| `Interaction` | [mailbox](#var-mailbox) | `null` |
| `int` | [open_letter_id](#var-open-letter-id) | `0` |

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `p_system_hub: GameHost.SystemHub` ) |
| `void` | [on_opened_by_interaction](#method-on-opened-by-interaction)( `interaction: Interaction, _player: Player` ) |
| `Player` | [get_reader](#method-get-reader)() |
| `void` | [queue_refresh](#method-queue-refresh)() |
| `void` | [refresh](#method-refresh)() |
| `void` | [open_letter](#method-open-letter)( `letter_id: int` ) |
| `String` | [describe](#method-describe)( `reward: Reward` ) *static* |
| `void` | [take](#method-take)( `index: int` ) |
| `void` | [delete](#method-delete)() |

## Constants

- `int` **PANEL_KEY** = `5` - The number of the panel key where letters can be read anywhere (the action `panel_keybind_5`: it has no key until the game or the player gives it one)
- `PackedScene` **TITLE_SCENE** = `preload("res://addons/chroniclenode/ui_scenes/in_game/panels/shared_panel_com...`
- `PackedScene` **BORDERS_SCENE** = `preload("res://addons/chroniclenode/ui_scenes/in_game/panels/shared_panel_com...`
- `Texture2D` **PAPER** = `preload("res://addons/chroniclenode/ui_scenes/in_game/panels/interaction_pane...`
- `Color` **INK** = `Color(0.13, 0.09, 0.05)`
- `Color` **FADED_INK** = `Color(0.35, 0.27, 0.18)`

## Variable descriptions

### Interaction mailbox = null {#var-mailbox}

The mailbox (or whatever opened the window) the player stands at; null when it was opened from anywhere

### int open_letter_id = 0 {#var-open-letter-id}

The number of the open letter (0 = none)

## Method descriptions

### void initialize_ui( p_system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the part up with the hub of the game systems: connects the signals it listens to and fills it. *(from [PanelUI](/advanced/user-interface/panels/panel-ui))*

### void on_opened_by_interaction( interaction: Interaction, _player: Player ) {#method-on-opened-by-interaction}

A Show UI Panel interaction opened this panel (a chest-like object, an NPC): override it in a panel of your own to show what that interaction belongs to. Called after the panel is visible. Both can be null when the panel was opened by a script *(from [PanelUI](/advanced/user-interface/panels/panel-ui))*

### Player get_reader() {#method-get-reader}

The character whose mail this is: the one in control here

### void queue_refresh() {#method-queue-refresh}

Shows the mail again at the end of the frame (a letter came, was read, emptied or deleted)

### void refresh() {#method-refresh}

*No description yet.*

### void open_letter( letter_id: int ) {#method-open-letter}

Opens a letter: it is read from now on

### String describe( reward: Reward ) {#method-describe}

A thing of a letter in the words of the player

### void take( index: int ) {#method-take}

Takes one thing of the open letter (-1 = everything there is room for)

### void delete() {#method-delete}

Deletes the open letter, with what is still in it

