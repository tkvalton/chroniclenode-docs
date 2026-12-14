<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WaypointMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The player's waypoints on the maps (World map M4): a marker (the `map_pin` icon, kind Waypoints) for each waypoint of the world that runs, from MapNavigation (the waypoints are kept there, saved per character). It follows MapNavigation.waypoints_changed. On the world map a left click on a waypoint follows it, a right click takes it off.

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `StringName` | [key_of_waypoint](#method-key-of-waypoint)( `waypoint_id: int` ) *static* |
| `void` | [refresh](#method-refresh)() |

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### StringName key_of_waypoint( waypoint_id: int ) {#method-key-of-waypoint}

The key of the marker of a waypoint

### void refresh() {#method-refresh}

Makes the markers of the waypoints of the world that runs again (and takes away the others)

