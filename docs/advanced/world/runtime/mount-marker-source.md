<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MountMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The mount a party member left in the world: a world mount or vehicle (an NPC with a Mount interaction) stays where its rider got off, and gets a `mount` marker that follows it until someone rides it again, it dies or it leaves the world. A summoned mount (a Mount effect) goes away with the dismount, so it leaves no marker. The mount system has no signal for getting on, so the party's riding is looked at twice a second.

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [refresh](#method-refresh)() |
| `void` | [park](#method-park)( `mount: Entity, member: Entity` ) |

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void refresh() {#method-refresh}

Called every `refresh_interval` seconds (real time) when it is above 0: for what has no signal *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void park( mount: Entity, member: Entity ) {#method-park}

Puts the marker of a mount left by a member

