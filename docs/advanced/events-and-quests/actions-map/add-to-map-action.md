<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AddToMapAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Adds a place to the player's map (M3, discovery): "the old hermit tells you of the hidden lake", "the guard marks the bandit camp on your map". It sets what the player knows of a zone (and, with With Sub-Zones, of its sub-zones and placed markers, and the map fog over its ground) or of a placed marker (by its Marker Id), or uses a viewpoint. No experience (an event is not the party finding it), except Use a viewpoint, which gives the viewpoint's. Only with map discovery on (Gameplay Config &gt; Map Discovery): with it off everything is known and the action does nothing but complete. The condition Map Discovered asks what is known. See docs: World &gt; World map &gt; Discovery.

## Properties

| | | |
|---|---|---|
| `Command` | [command](#prop-command) | `Command.DISCOVERED` |
| `int` | [zone_id](#prop-zone-id) | `0` |
| `String` | [marker_id](#prop-marker-id) | `""` |
| `int` | [world_id](#prop-world-id) | `0` |
| `bool` | [with_sub_zones](#prop-with-sub-zones) | `true` |
| `bool` | [clear_fog](#prop-clear-fog) | `true` |
| `bool` | [show_notice](#prop-show-notice) | `true` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Enumerations

### enum Command {#enum-command}

What the action does

- **HEARD_OF** = `0` - The place becomes Heard of (faded on the map, its name only); a place known better stays as it is
- **DISCOVERED** = `1` - The place becomes Discovered; a cleared one stays cleared
- **CLEARED** = `2` - The place becomes Cleared (done: grayed on the map)
- **FORGET** = `3` - The player forgets it: Hidden again (a marker goes back to how it is drawn until found)
- **USE_VIEWPOINT** = `4` - Uses the viewpoint with the Marker Id: what it shows is revealed, with its experience and message

## Property descriptions

### Command command = Command.DISCOVERED {#prop-command}

Heard of, Discovered, Cleared, Forget, or Use a viewpoint

### int zone_id = 0 {#prop-zone-id}

The zone (0 = none)

### String marker_id = "" {#prop-marker-id}

The Marker Id of a placed marker or viewpoint (empty = none)

### int world_id = 0 {#prop-world-id}

The world of the marker (0 = the world the party is in). Zones are the same in every world

### bool with_sub_zones = true {#prop-with-sub-zones}

Heard of and Discovered: the zone's sub-zones and the placed markers in it too

### bool clear_fog = true {#prop-clear-fog}

Heard of and Discovered: clear the map fog over the zone's ground too

### bool show_notice = true {#prop-show-notice}

Show "Added to your map: ..." to the player

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

