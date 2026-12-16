<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldPhases

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Who a change to the world is for, and "does this exist for this player?" (multiplayer audit B6, D20).

## Description

An event action that changes the world (opens a door, hides an NPC, starts an encounter) says who its change is for: everyone (the default), the party or the player who set it off (EventAction.applies_to). The change happens for everyone; when it is not for everyone it is kept here too (record_change), with whom it is for, and saved with the world. In a single-player or a co-op game that is all: everyone sees the same world.

A game on a server can build phases on it: a class of its own that extends this one, answers is_phased() with true and exists_for() from the records (or from the player's quests), put in place with EventManager.set_phases. The use of objects, talking, targeting and hits ask it (can_meet). Hiding and showing things per player on the screen, and sending, are that game's work (B10).

## Variables

| | | |
|---|---|---|
| `Array[Dictionary]` | [records](#var-records) | `[]` |

## Methods

| | |
|---|---|
| `void` | [record_change](#method-record-change)( `action: EventAction, audience: EventAction.Audience, owner_id: int` ) |
| `Array[Dictionary]` | [get_records_for](#method-get-records-for)( `owner_id: int` ) |
| `bool` | [is_phased](#method-is-phased)() |
| `bool` | [exists_for](#method-exists-for)( `_thing: Variant, _player: Player` ) |
| `bool` | [can_meet](#method-can-meet)( `a: Variant, b: Variant` ) |
| `bool` | [can_meet_in](#method-can-meet-in)( `hub: GameHost.SystemHub, a: Variant, b: Variant` ) *static* |
| `Array` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `saved: Variant` ) |

## Variable descriptions

### Array[Dictionary] records = [] {#var-records}

The changes events made for the party or for one player. Each: "change" (the action's class), "ids" (what it changed: EventAction.get_changed_ids), "audience" ("party" or "player"), "owner" (the party's or the character's id, as text) and "event" (the id of the event, as text; "0" for none)

## Method descriptions

### void record_change( action: EventAction, audience: EventAction.Audience, owner_id: int ) {#method-record-change}

Keeps a change an action made that is for the party or one player (EventAction.applies_to)

### Array[Dictionary] get_records_for( owner_id: int ) {#method-get-records-for}

The changes kept for one owner (a party's or a character's id)

### bool is_phased() {#method-is-phased}

Does this rule hide anything from anyone? False here: everything exists for everyone, and can_meet answers at once. A game's own rule says true

### bool exists_for( _thing: Variant, _player: Player ) {#method-exists-for}

Does this thing (an entity, an object) exist for this player? Always here. A game's own rule answers from the records or the player's quests

### bool can_meet( a: Variant, b: Variant ) {#method-can-meet}

Can these two meet: use, talk, target, hit? Each one that is not a player's must exist for the player on the other side (a pet or a summon counts as its owner's). Two players, or two that are no player's, always can

### bool can_meet_in( hub: GameHost.SystemHub, a: Variant, b: Variant ) {#method-can-meet-in}

Asks the rule of a game's hub (EventManager.phases) whether two can meet: yes when there is no hub

### Array to_save_data() {#method-to-save-data}

The records as saved (with the world)

### void from_save_data( saved: Variant ) {#method-from-save-data}

Loads the records (to_save_data)

