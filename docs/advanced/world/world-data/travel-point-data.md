<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TravelPointData

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A travel point of a world as data (World map M5, fast travel): what the game needs to know of a point of a world that is not loaded (to list it, draw it, travel to it). The TravelPoint nodes of a world scene are written into WorldData.travel_points when the scene is saved in the editor (WorldScene); in the world that runs, the nodes themselves are read. Not edited by hand. See docs: World &gt; World map &gt; Fast travel.

## Properties

| | | |
|---|---|---|
| `String` | [point_id](#prop-point-id) | `""` |
| `int` | [world_id](#prop-world-id) | `0` |
| `String` | [label](#prop-label) | `""` |
| `Vector3` | [position](#prop-position) | `Vector3.ZERO` |
| `float` | [facing](#prop-facing) | `0.0` |
| `int` | [zone_id](#prop-zone-id) | `0` |
| `StringName` | [icon_id](#prop-icon-id) | `&"fast_travel"` |
| `bool` | [free_travel](#prop-free-travel) | `true` |
| `bool` | [on_network](#prop-on-network) | `true` |
| `int` | [discovery](#prop-discovery) | `MapMarkerInfo.Discovery.FOUND` |
| `int` | [cost_override](#prop-cost-override) | `-1` |
| `Array[Condition]` | [conditions](#prop-conditions) | `[]` |

## Methods

| | |
|---|---|
| `String` | [key_of](#method-key-of)( `p_world_id: int, p_point_id: String` ) *static* |
| `String` | [get_key](#method-get-key)() |
| `String` | [get_display_name](#method-get-display-name)() |
| `StringName` | [get_discovery_key](#method-get-discovery-key)() |

## Property descriptions

### String point_id = "" {#prop-point-id}

The point's name in its world (its Marker Id): routes, events, conditions and the save know it by this

### int world_id = 0 {#prop-world-id}

The world it is in (a WorldData id)

### String label = "" {#prop-label}

The name shown to the player (a text of the developer: shown through Localization.t)

### Vector3 position = Vector3.ZERO {#prop-position}

Where the party arrives (the place of the node)

### float facing = 0.0 {#prop-facing}

Which way the party faces when it arrives (radians round the up axis: the node's own)

### int zone_id = 0 {#prop-zone-id}

The zone it is in (0 = not known: the zone at its place when the world runs)

### StringName icon_id = &amp;"fast_travel" {#prop-icon-id}

Its icon on the maps (a map icon catalog id)

### bool free_travel = true {#prop-free-travel}

A destination of free travel

### bool on_network = true {#prop-on-network}

A stop of the travel network

### int discovery = MapMarkerInfo.Discovery.FOUND {#prop-discovery}

How the player comes to know it with map discovery on (MapMarkerInfo.Discovery: Always, Found, With its zone, Events only)

### int cost_override = -1 {#prop-cost-override}

What free travel to it costs (-1 = the project's: Gameplay Config &gt; Fast Travel)

### Array[Condition] conditions = [] {#prop-conditions}

Who may travel to it (all must be met; each asked with the player as its argument). Empty = anyone

## Method descriptions

### String key_of( p_world_id: int, p_point_id: String ) {#method-key-of}

The key of a point over every world: "&lt;world id&gt;:&lt;point id&gt;"

### String get_key() {#method-get-key}

Its key over every world

### String get_display_name() {#method-get-display-name}

The name for the player (the point id when it has no name)

### StringName get_discovery_key() {#method-get-discovery-key}

The discovery name of the point in its world (the same as a placed marker's: "place:" + its id), what MapDiscovery keeps

