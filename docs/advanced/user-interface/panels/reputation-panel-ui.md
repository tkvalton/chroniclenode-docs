<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ReputationPanelUI

**Inherits:** [PanelUI](/advanced/user-interface/panels/panel-ui) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The reputation window: the factions the party has met on the left, each with its icon, its name, the level the player has with it in its color and the way to the next level; the chosen one on the right, with its description and what the next level is. A faction the party has not met, or that is not to be shown (Show in the reputation window, on the page of the faction), is not in it.

## Description

Its key is the panel key 6 (it has no key until the game or the player gives it one), its button is in the mini menu. The arrow keys and the directional pad go through the list.

Built in code. A game replaces it by putting a panel of its own, with the Panel Name `reputation`, in the UIPanels of its in-game scene: FactionManager.get_listed_factions gives the factions and describe_player_standing what to show of each.

## Variables

| | | |
|---|---|---|
| `int` | [chosen_id](#var-chosen-id) | `0` |

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `p_system_hub: GameHost.SystemHub` ) |
| `void` | [refresh](#method-refresh)() |
| `void` | [choose](#method-choose)( `faction_id: int` ) |

## Constants

- `String` **PANEL_NAME** = `"reputation"`
- `int` **PANEL_KEY** = `6` - The number of the panel key (the action `panel_keybind_6`)
- `PackedScene` **TITLE_SCENE** = `preload("res://addons/chroniclenode/ui_scenes/in_game/panels/shared_panel_com...`
- `PackedScene` **BORDERS_SCENE** = `preload("res://addons/chroniclenode/ui_scenes/in_game/panels/shared_panel_com...`

## Variable descriptions

### int chosen_id = 0 {#var-chosen-id}

The faction whose details show (0 = none)

## Method descriptions

### void initialize_ui( p_system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the part up with the hub of the game systems: connects the signals it listens to and fills it. *(from [PanelUI](/advanced/user-interface/panels/panel-ui))*

### void refresh() {#method-refresh}

Shows the factions as they are now. The rows stay (and keep the focus), only what they say changes

### void choose( faction_id: int ) {#method-choose}

Shows the details of a faction of the list

