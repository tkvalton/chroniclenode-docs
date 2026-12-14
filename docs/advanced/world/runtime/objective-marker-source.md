<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ObjectiveMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The objectives of quests on the maps (World map M4): a marker (the `hint` icon, kind Quests) at each place of each open objective, with its area (data "radius" for a circle, "zone" for a zone the world map shades), and for a quest ready to hand in a marker on who takes it in (the `quest_complete` icon; objective 0). Where an objective is comes from QuestMapLocator (its On the map place, else worked out from its trigger). Which objectives: Gameplay Config &gt; Map Quests and Routes &gt; Objective markers (none, the tracked quests by default, or every quest running).

## Description

It follows the quest system's signals (a quest given, done, failed, given up, tracked; an objective done) and looks again every two seconds (NPCs walk, spawn and die without a signal to it). The markers are not part of discovery: always known, never hidden by the map fog. `markers_of(quest, objective)` gives the markers of one objective (super-tracking picks the nearest).

## Variables

| | | |
|---|---|---|
| `int` | [looks](#var-looks) | `0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `Array[Quest]` | [shown_quests](#method-shown-quests)() |
| `void` | [refresh](#method-refresh)() |
| `Array[MapMarkerInfo]` | [markers_of](#method-markers-of)( `quest_id: int, objective_id: int` ) |
| `StringName` | [key_of](#method-key-of)( `quest_id: int, objective_id: int, index: int` ) |

## Constants

- `float` **REFRESH_SECONDS** = `2.0` - Seconds (real time) between two looks
- `int` **HAND_IN** = `0` - The objective number of the hand-in of a quest

## Variable descriptions

### int looks = 0 {#var-looks}

How many looks were taken (the test reads it)

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### Array[Quest] shown_quests() {#method-shown-quests}

The quests whose objectives are drawn now (by the settings)

### void refresh() {#method-refresh}

Makes, moves and takes away the markers of the objectives

### Array[MapMarkerInfo] markers_of( quest_id: int, objective_id: int ) {#method-markers-of}

The markers of one objective (objective 0: the hand-in of the quest)

### StringName key_of( quest_id: int, objective_id: int, index: int ) {#method-key-of}

The key of the marker of a place of an objective

