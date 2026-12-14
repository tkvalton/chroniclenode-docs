<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# QuestTrackerQuestUI

**Inherits:** `MarginContainer`

One tracked quest in the quest tracker: the title of the quest and its objectives. It makes an objective label for each objective from `quest_objective_label`, and keeps them up to date. A left click on an objective follows it on the map (World map M4: super-tracking, MapNavigation); a click on the followed one stops. The followed objective has a mark.

## Properties

| | | |
|---|---|---|
| `PackedScene` | [quest_objective_label](#prop-quest-objective-label) |  |

## Variables

| | | |
|---|---|---|
| `int` | [quest_id](#var-quest-id) | `-1` |
| `Dictionary` | [objective_labels](#var-objective-labels) | `{}` |
| `Tween` | [quest_tween](#var-quest-tween) |  |
| `EventManager` | [event_manager](#var-event-manager) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `quest: Quest` ) |
| `void` | [refresh_followed](#method-refresh-followed)() |
| `void` | [animate_quest_removal](#method-animate-quest-removal)() |
| `void` | [update_objective](#method-update-objective)( `objective: QuestObjective` ) |

## Property descriptions

### PackedScene quest_objective_label {#prop-quest-objective-label}

The scene of one objective line.

## Variable descriptions

### int quest_id = -1 {#var-quest-id}

Keep track of the quest being displayed

### Dictionary objective_labels =  {#var-objective-labels}

Dictionary to store objective labels by objective object reference

### Tween quest_tween {#var-quest-tween}

Animation properties

### EventManager event_manager {#var-event-manager}

The event manager (set by the tracker that makes this display: a scene cannot be made with arguments)

## Method descriptions

### void setup( quest: Quest ) {#method-setup}

Fills the tracker with a quest: its title and its objectives.

### void refresh_followed() {#method-refresh-followed}

Marks the objective that is followed on the map (and none other)

### void animate_quest_removal() {#method-animate-quest-removal}

Plays the animation of the quest leaving the tracker.

### void update_objective( objective: QuestObjective ) {#method-update-objective}

Updates the line of an objective (unless it is hidden).

