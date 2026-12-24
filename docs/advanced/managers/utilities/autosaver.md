<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Autosaver

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

When the game saves by itself (decision D6 of the save audit). Each character has autosaves of its own: autosave_&lt;character id&gt;_&lt;time&gt;, and it keeps the newest few (Gameplay Config &gt; Saving &gt; Autosaves Kept, 3); a new one takes the place of the oldest.

## Description

The game autosaves:

- when the player leaves through the menu (Main menu, Exit game), also in a fight (the menu asks first)
- when the party arrives in another map (Save On Area Transition)
- every few minutes when the player turned it on (Settings: Auto Save and Auto Save Frequency); any autosave starts the count again
- when the window is closed during a game (Autosave On Close)

An autosave that comes in a fight waits until the fight ends (except leaving and closing: the game ends then). It is made in the next frame of play, never by the end of the fight itself: a game that is taken apart (the program ends) ends its fights too, and would be saved without what is gone already. None is made while a game loads, the map changes or the whole party is dead (SystemHub.always_save_block_reason). Made by the GameHost: system_hub.autosaver

It also takes the keys of quick save and quick load (Gameplay Config &gt; Saving &gt; Quick Save: SystemHub.quick_save and quick_load). Their input actions are quick_save and quick_load; a project that has none gets them with F5 and F9

## Variables

| | | |
|---|---|---|
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |
| `bool` | [pending](#var-pending) | `false` |
| `float` | [seconds_since_save](#var-seconds-since-save) | `0.0` |
| `float` | [play_seconds](#var-play-seconds) | `0.0` |

## Methods

| | |
|---|---|
| `void` | [tick](#method-tick)( `seconds: float` ) |
| `bool` | [autosave](#method-autosave)( `now: bool = false` ) |
| `bool` | [on_close](#method-on-close)() |
| `bool` | [is_in_game](#method-is-in-game)() |

## Signals

### autosaved( save_name: String ) {#signal-autosaved}

An autosave was written (the name of the save)

## Constants

- `StringName` **QUICK_SAVE_ACTION** = `&"quick_save"` - The input actions of quick save and quick load, and their keys when the project has no such action
- `StringName` **QUICK_LOAD_ACTION** = `&"quick_load"`
- `Key` **QUICK_SAVE_KEY** = `KEY_F5`
- `Key` **QUICK_LOAD_KEY** = `KEY_F9`

## Variable descriptions

### GameHost.SystemHub system_hub {#var-system-hub}

*No description yet.*

### bool pending = false {#var-pending}

An autosave came in a fight: it is made in the first frame of play after the fight (tick). One that still waits when the game is left is dropped

### float seconds_since_save = 0.0 {#var-seconds-since-save}

The seconds of play since the last autosave (the timer of Settings &gt; Auto Save)

### float play_seconds = 0.0 {#var-play-seconds}

The seconds this game was played, over all its sessions: kept in the save ("play_seconds") and shown in the save menu. 0 outside a game

## Method descriptions

### void tick( seconds: float ) {#method-tick}

A frame of play: the autosave that waited for the end of a fight is made when the fight is over, and the timer of Settings &gt; Auto Save goes on by `seconds` and autosaves when it is up. Only during a game

### bool autosave( now: bool = false ) {#method-autosave}

Makes an autosave of the character the save is of. `now`: also in a fight (the game is left or closed); without it, an autosave in a fight waits until the fight ends (pending). Returns whether one was written now

### bool on_close() {#method-on-close}

The window is being closed: an autosave when the game is on (Autosave On Close)

### bool is_in_game() {#method-is-in-game}

Is a game being played (not the main menu or character creation, with a party)?

