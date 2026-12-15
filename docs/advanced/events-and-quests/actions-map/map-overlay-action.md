<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapOverlayAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Changes the overlays of the world map from an event (World map M6, P7): "the orcs take the pass" (Set zone faction: the pass is shaded as theirs on the territory overlay), "the town is free again" (Clear zone faction: the faction of its definition), "a dragon attacks the harbour" (Show event: a marker of the kind Events with a pulsing ring at a place, until Hide event). What it changes is the world's (MapOverlays, saved with the world state of the game: the same for every player). The territory shows only with Gameplay Config &gt; Map Look &gt; Map territory on; the events show on the map unless the player hides the kind Events in the legend. See docs: World &gt; World map &gt; Overlays.

## Properties

| | | |
|---|---|---|
| `Command` | [command](#prop-command) | `Command.SET_ZONE_FACTION` |
| `int` | [zone_id](#prop-zone-id) | `0` |
| `int` | [faction_id](#prop-faction-id) | `0` |
| `String` | [event_key](#prop-event-key) | `""` |
| `String` | [label](#prop-label) | `"":` |
| `int` | [world_id](#prop-world-id) | `0` |
| `Vector3` | [position](#prop-position) | `Vector3.ZERO` |
| `float` | [radius](#prop-radius) | `0.0` |
| `StringName` | [icon_id](#prop-icon-id) | `&""` |

## Variables

| | | |
|---|---|---|
| `MapOverlays` | [overlays](#var-overlays) | `null` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Enumerations

### enum Command {#enum-command}

What the action does

- **SET_ZONE_FACTION** = `0` - The zone is held by the faction (0 = by none) until another action changes it
- **CLEAR_ZONE_FACTION** = `1` - The zone has the faction of its definition again
- **SHOW_EVENT** = `2` - A marker of the kind Events at a place (its ring pulses), under the Event key: the same key again moves it
- **HIDE_EVENT** = `3` - Takes the event with the Event key off the map

## Property descriptions

### Command command = Command.SET_ZONE_FACTION {#prop-command}

Set zone faction, Clear zone faction, Show event or Hide event

### int zone_id = 0 {#prop-zone-id}

Set / Clear zone faction: the zone

### int faction_id = 0 {#prop-faction-id}

Set zone faction: the faction that holds it now (0 = none)

### String event_key = "" {#prop-event-key}

Show / Hide event: the name of the event on the map (the same key moves or hides it)

### String label = "": {#prop-label}

Show event: its name on the map (empty = the key). Translated like the text of a popup (the localization tables list it)

### int world_id = 0 {#prop-world-id}

Show event: the world it is in (0 = the world the party is in)

### Vector3 position = Vector3.ZERO {#prop-position}

Show event: where it is (x, y, z in the world)

### float radius = 0.0 {#prop-radius}

Show event: the radius of its pulsing ring (metres, 0 = no ring)

### StringName icon_id = &amp;"" {#prop-icon-id}

Show event: its icon (a map icon id; empty = the icon of events)

## Variable descriptions

### MapOverlays overlays = null {#var-overlays}

The overlays changed (null = the world's: world_container.map_overlays). A check sets it

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

