<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapTrackingAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Points the player somewhere (World map M4): "the guard marks the gate on your map", "follow the courier". Puts a waypoint on the map (at a place, or at a placed marker by its Marker Id: the waypoint takes its name), takes the waypoints off, follows an objective of a quest, or stops following. A waypoint goes on the maps, the compass and the screen (MapNavigation); with Follow it becomes what the player follows (the route, the beam). Only with the parts it uses on (Gameplay Config &gt; Map Quests and Routes: waypoints, super-tracking): with them off it does nothing but complete. See docs: World &gt; World map &gt; Quests and routes.

## Properties

| | | |
|---|---|---|
| `Command` | [command](#prop-command) | `Command.SET_WAYPOINT` |
| `Vector3` | [target_position](#prop-target-position) | `Vector3.ZERO` |
| `String` | [marker_id](#prop-marker-id) | `""` |
| `int` | [world_id](#prop-world-id) | `0` |
| `bool` | [follow](#prop-follow) | `true` |
| `int` | [quest_id](#prop-quest-id) | `0` |
| `int` | [objective_id](#prop-objective-id) | `1` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Enumerations

### enum Command {#enum-command}

What the action does

- **SET_WAYPOINT** = `0` - Puts a waypoint at the place (or at the placed marker with the Marker Id)
- **REMOVE_WAYPOINTS** = `1` - Takes the player's waypoints off (of the world given; 0 = of every world)
- **TRACK_OBJECTIVE** = `2` - Follows an objective of a quest (objective 0: who takes the quest in)
- **STOP_TRACKING** = `3` - Follows nothing

## Property descriptions

### Command command = Command.SET_WAYPOINT {#prop-command}

Set a waypoint, Remove waypoints, Track an objective, or Stop tracking

### Vector3 target_position = Vector3.ZERO {#prop-target-position}

Set a waypoint: the place (x, y, z in the world; in the local event palette a click on the ground sets it)

### String marker_id = "" {#prop-marker-id}

Set a waypoint: the Marker Id of a placed marker (the Discovery group of a MapMarker) to put it at instead (empty = the place above)

### int world_id = 0 {#prop-world-id}

Set a waypoint: the world of the place (0 = the world the party is in). Remove waypoints: the world (0 = every world)

### bool follow = true {#prop-follow}

Set a waypoint: the player follows it at once

### int quest_id = 0 {#prop-quest-id}

Track an objective: the quest

### int objective_id = 1 {#prop-objective-id}

Track an objective: the number of the objective (0 = the hand-in)

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

