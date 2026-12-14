<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapViewpoint

**Inherits:** [MapMarker](/advanced/world/runtime/map-marker) < [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

A viewpoint (M3, discovery): a high place that shows the land round it on the map. When the party reaches it (within Reach Radius), or an event uses it (Add To Map &gt; Use a viewpoint), the zones it shows (none = the zone it stands in) and the circle round it (Reveal Radius) are revealed: their map fog is cleared and their zones, sub-zones and placed markers become Heard of (or Discovered). The party gets its experience and a message; the viewpoint itself is then Cleared on the map (used).

## Description

It is a map marker too (the same settings: icon, name, Discovery; Heard of until found unless Hidden Until Found, so the player sees where to climb). Only with map discovery on (Gameplay Config &gt; Map Discovery): with it off a viewpoint is a plain marker. Place it in the world scene like a MapMarker (Add Child Node &gt; MapViewpoint). See docs: World &gt; World map &gt; Discovery.

## Properties

| | | |
|---|---|---|
| `float` | [reach_radius](#prop-reach-radius) | `6.0` |
| `Array[int]` | [reveal_zones](#prop-reveal-zones) | `[]` |
| `float` | [reveal_radius](#prop-reveal-radius) | `0.0` |
| `MapMarkerInfo.State` | [reveal_as](#prop-reveal-as) | `MapMarkerInfo.State.HEARD_OF` |
| `int` | [viewpoint_xp](#prop-viewpoint-xp) | `-1` |
| `bool` | [hidden_until_found](#prop-hidden-until-found) | `false:` |

## Methods

| | |
|---|---|
| `bool` | [use](#method-use)( `by_party: bool = true` ) |
| `void` | [fill](#method-fill)( `marker: MapMarkerInfo, registry: MapMarkerRegistry` ) |

## Constants

- `StringName` **VIEWPOINT_GROUP** = `&"map_viewpoints"` - The group every viewpoint is in while it is in the tree

## Property descriptions

*Viewpoint*

### float reach_radius = 6.0 {#prop-reach-radius}

The party within this many metres reaches it (0 = only an event uses it: Add To Map &gt; Use a viewpoint)

### Array[int] reveal_zones = [] {#prop-reveal-zones}

The zones it shows on the map (their ground, their sub-zones, their placed markers). Empty = the zone it stands in (when Reveal Radius is 0)

### float reveal_radius = 0.0 {#prop-reveal-radius}

The circle round it it shows (metres; 0 = none, only the zones)

### MapMarkerInfo.State reveal_as = MapMarkerInfo.State.HEARD_OF {#prop-reveal-as}

What the places it shows become: Heard of (faded, the name only: the player still has to go there) or Discovered

### int viewpoint_xp = -1 {#prop-viewpoint-xp}

The experience the party gets for reaching it (-1 = the project's default, Gameplay Config &gt; Map Discovery; 0 = none)

### bool hidden_until_found = false: {#prop-hidden-until-found}

Not drawn at all until found (off: Heard of until found, so the player sees where to climb). It takes the place of the marker's Until Found

## Method descriptions

### bool use( by_party: bool = true ) {#method-use}

Uses the viewpoint now (an event, a lever at the top): what it shows is revealed. False when it was used or discovery is off

### void fill( marker: MapMarkerInfo, registry: MapMarkerRegistry ) {#method-fill}

Fills a marker of the list from this node (what the PlacedMarkerSource gives the registry) *(from [MapMarker](/advanced/world/runtime/map-marker))*

