<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlayerUtility

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Holds the player that is in control now (a static variable): `get_current_player` and `set_current_player`.

## Variables

| | | |
|---|---|---|
| `Player` | [current_player](#var-current-player) |  |

## Methods

| | |
|---|---|
| `void` | [set_current_player](#method-set-current-player)( `new_current_player: Player` ) *static* |
| `Player` | [get_current_player](#method-get-current-player)() *static* |

## Variable descriptions

### Player current_player {#var-current-player}

The player in control now.

## Method descriptions

### void set_current_player( new_current_player: Player ) {#method-set-current-player}

Sets the player in control.

### Player get_current_player() {#method-get-current-player}

The player in control now. null when there is none, also when the one that was set is gone (freed with the party of a game that ended)

