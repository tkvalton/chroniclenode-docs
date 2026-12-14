<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlacedMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The markers placed by hand: every MapMarker node of the world (its icon, name, kind, zone). A node tells the registry when it comes and goes and when its settings change.

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [track](#method-track)( `node: Node` ) |
| `void` | [untrack](#method-untrack)( `node: Node` ) |

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void track( node: Node ) {#method-track}

Adds (or brings up to date) the marker of a placed node

### void untrack( node: Node ) {#method-untrack}

Takes the marker of a placed node out

