<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EventMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The events under way on the map (World map M6, P7), markers of the kind Events: a local event with **Show on map while running** (LocalEvent &gt; Map) while its actions run, at its place, with its name, ring and icon; and the events a Map Overlay action showed (MapOverlays: the world's) in the world that is loaded, until an action hides them. The world map draws a pulsing ring of the radius round them (on real time: it pulses while the game is paused). The player hides them with the kind Events in the legend.

## Variables

| | | |
|---|---|---|
| `MapOverlays` | [overlays](#var-overlays) | `null` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [track_local_event](#method-track-local-event)( `local_event: LocalEvent` ) |
| `MapOverlays` | [get_overlays](#method-get-overlays)() |
| `MapMarkerInfo` | [make_event_marker](#method-make-event-marker)( `key: StringName, label: String, at: Vector3, radius: float, icon: StringName` ) |

## Variable descriptions

### MapOverlays overlays = null {#var-overlays}

The overlays the shown events come from (null = the world's: world_container.map_overlays). A check sets it

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void track_local_event( local_event: LocalEvent ) {#method-track-local-event}

Listens to a local event that is shown on the map while it runs (one that is not shown is left alone)

### MapOverlays get_overlays() {#method-get-overlays}

The overlays of the world (null when there are none)

### MapMarkerInfo make_event_marker( key: StringName, label: String, at: Vector3, radius: float, icon: StringName ) {#method-make-event-marker}

The marker of an event: the kind Events, its name, place, ring (`data["radius"]`, metres) and icon (empty = the icon of events) in the icon's colour

