<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapMarker

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

**Inherited by:** [MapViewpoint](/advanced/world/runtime/map-viewpoint), [TravelPoint](/advanced/world/runtime/travel-point)

A marker placed in a world by hand: an icon of the map icon catalog with a name, at the place of this node, on the mini map and the world map (a town, a point of interest, a graveyard, a mailbox, a hint, a cave mouth). Add it anywhere in the world scene. The zone, interior and floor it belongs to are worked out from its place, unless Zone Id is set (then it belongs to the map of that zone). An entrance opens the map of its zone when it is clicked (Opens Zone). In the editor it shows its icon over the node. The game reads it through the map marker list (PlacedMarkerSource). With map discovery on (Gameplay Config &gt; Map Discovery) a placed marker is hidden (or heard of) until the party finds it: walking near it, a viewpoint, a map item or an event (group Discovery; its Marker Id is the name events use). See docs: World &gt; World map &gt; Markers and Discovery.

## Properties

| | | |
|---|---|---|
| `StringName` | [icon_id](#prop-icon-id) | `&"poi":` |
| `StringName` | [kind](#prop-kind) | `&"place":` |
| `String` | [label](#prop-label) | `"":` |
| `String` | [tooltip](#prop-tooltip) | `"":` |
| `bool` | [use_icon_tint](#prop-use-icon-tint) | `true:` |
| `Color` | [tint](#prop-tint) | `Color.WHITE:` |
| `int` | [priority](#prop-priority) | `-1:` |
| `int` | [zone_id](#prop-zone-id) | `0:` |
| `int` | [opens_zone](#prop-opens-zone) | `0:` |
| `int` | [layers](#prop-layers) | `7:` |
| `float` | [min_view](#prop-min-view) | `0.0:` |
| `float` | [max_view](#prop-max-view) | `0.0:` |
| `bool` | [on_minimap](#prop-on-minimap) | `true:` |
| `bool` | [on_world_map](#prop-on-world-map) | `true:` |
| `MapMarkerInfo.State` | [state](#prop-state) | `MapMarkerInfo.State.DISCOVERED:` |
| `bool` | [tracked](#prop-tracked) | `false:` |
| `String` | [marker_id](#prop-marker-id) | `"":` |
| `MapMarkerInfo.Discovery` | [discovery](#prop-discovery) | `MapMarkerInfo.Discovery.FOUND:` |
| `MapMarkerInfo.State` | [until_found](#prop-until-found) | `MapMarkerInfo.State.HIDDEN:` |
| `float` | [found_radius](#prop-found-radius) | `-1.0:` |
| `int` | [discovery_xp](#prop-discovery-xp) | `-1:` |
| `bool` | [counts_for_completion](#prop-counts-for-completion) | `true:` |

## Methods

| | |
|---|---|
| `void` | [fill](#method-fill)( `marker: MapMarkerInfo, registry: MapMarkerRegistry` ) |
| `String` | [get_marker_id](#method-get-marker-id)() |
| `StringName` | [discovery_key_of](#method-discovery-key-of)( `id: String` ) *static* |

## Constants

- `StringName` **GROUP** = `&"map_markers"` - The group every placed marker is in while it is in the tree
- `String` **DISCOVERY_PREFIX** = `"place:"` - The start of the discovery name of a placed marker ("place:" + its Marker Id)

## Property descriptions

### StringName icon_id = &amp;"poi": {#prop-icon-id}

The icon (an id of the map icon catalog: UI settings &gt; Map icons)

### StringName kind = &amp;"place": {#prop-kind}

What the marker is about (quest, service, place, entrance ... or a kind of your own): the filters of the world map and the kinds a map shows turn it on and off

### String label = "": {#prop-label}

The name: the tooltip and what the search of the world map finds (shown in the player's language: Localization.t)

### String tooltip = "": {#prop-tooltip}

More lines for the tooltip

### bool use_icon_tint = true: {#prop-use-icon-tint}

Use the colour of the icon (UI settings &gt; Map icons); off: the tint below

### Color tint = Color.WHITE: {#prop-tint}

The colour laid on the icon when Use Icon Tint is off

### int priority = -1: {#prop-priority}

When markers meet the highest is drawn (-1 = the priority of its kind)

*Where it shows*

### int zone_id = 0: {#prop-zone-id}

The zone it belongs to (0 = the zone at its place). Set it to put the marker on the map of another zone (a marker for a building on its region's map)

### int opens_zone = 0: {#prop-opens-zone}

A click on the marker in the world map opens the map of this zone (an entrance: 0 = none)

### int layers = 7: {#prop-layers}

The layers of the world map that draw it

### float min_view = 0.0: {#prop-min-view}

Drawn only when the map shows at least this much of the world (metres across; 0 = any): a city icon for the zoomed-out maps

### float max_view = 0.0: {#prop-max-view}

Drawn only when the map shows at most this much of the world (metres across; 0 = any): a small thing for the zoomed-in maps

### bool on_minimap = true: {#prop-on-minimap}

On the mini map

### bool on_world_map = true: {#prop-on-world-map}

On the world map

*State*

### MapMarkerInfo.State state = MapMarkerInfo.State.DISCOVERED: {#prop-state}

How it is drawn: Hidden is not drawn, Heard of is faded, Cleared is greyed. With map discovery on (Gameplay Config &gt; Map Discovery) the player must also know it: see Discovery below

### bool tracked = false: {#prop-tracked}

The player follows it: off the map it is an arrow on the edge

*Discovery*

### String marker_id = "": {#prop-marker-id}

The name events, conditions and the save know it by (Add To Map, Map Discovered): empty = its path in the world scene. Give it a name before you point an event at it

### MapMarkerInfo.Discovery discovery = MapMarkerInfo.Discovery.FOUND: {#prop-discovery}

How the player comes to know it when map discovery is on: Found (walking near it, a viewpoint, a map item or an event), With its zone (known once its zone is discovered), Events only (a viewpoint, a map item or an event), Always (not part of discovery). With discovery off it is always known

### MapMarkerInfo.State until_found = MapMarkerInfo.State.HIDDEN: {#prop-until-found}

How it is drawn until the player knows it: Hidden (not drawn) or Heard of (faded, its name only)

### float found_radius = -1.0: {#prop-found-radius}

The party within this many metres finds it (-1 = the project's default; 0 = not by walking)

### int discovery_xp = -1: {#prop-discovery-xp}

The experience the party gets when it finds it (-1 = the project's default; 0 = none)

### bool counts_for_completion = true: {#prop-counts-for-completion}

It counts in the "Discovered 4/7" of its zone on the world map

## Method descriptions

### void fill( marker: MapMarkerInfo, registry: MapMarkerRegistry ) {#method-fill}

Fills a marker of the list from this node (what the PlacedMarkerSource gives the registry)

### String get_marker_id() {#method-get-marker-id}

The name events, conditions and the save know it by: its Marker Id, else its path in the world scene (else its node name)

### StringName discovery_key_of( id: String ) {#method-discovery-key-of}

The discovery name of a marker by its Marker Id ("place:" + id)

