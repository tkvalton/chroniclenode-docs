<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlayerUtility

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Holds the player that is in control now (a static variable): `get_current_player` and `set_current_player`. It is the character this machine shows and controls: for the UI, the camera and the keys. Gameplay never asks it (rules, AI, events, conditions, rewards, quests), because in a co-op game several characters are controlled by a person. There are three questions instead:

## Description

- my character (the screen): get_current_player
- controlled by a person (the AI): Entity.is_controlled_by_human, PartyManager.get_human_players
- who caused this (events, rewards): Event.get_instigator, EventAction.get_instigator, PartyManager.get_responsible_player; nobody in

particular: PartyManager.get_lead_player

## Variables

| | | |
|---|---|---|
| `Player` | [current_player](#var-current-player) |  |

## Methods

| | |
|---|---|
| `void` | [set_current_player](#method-set-current-player)( `new_current_player: Player` ) *static* |
| `Player` | [get_current_player](#method-get-current-player)() *static* |
| `Player` | [get_lead_player](#method-get-lead-player)() *static* |

## Variable descriptions

### Player current_player {#var-current-player}

The player in control now.

## Method descriptions

### void set_current_player( new_current_player: Player ) {#method-set-current-player}

Sets the player in control.

### Player get_current_player() {#method-get-current-player}

The player in control now. null when there is none, also when the one that was set is gone (freed with the party of a game that ended)

### Player get_lead_player() {#method-get-lead-player}

The lead player of the party (PartyManager.get_lead_player), for gameplay that was not given the hub of the game systems (a quest made by hand). In a single-player game the one in control. null when there is no party

