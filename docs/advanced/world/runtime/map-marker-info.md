<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapMarkerInfo

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

One marker of the map marker list (MapMarkerRegistry): an icon at a place of the world. The mini map and the world map both draw the list, each by the real position of the marker (the world's x and z in metres), so a marker is where its thing is on every map. A source (MapMarkerSource) makes the marker, gives it to the registry and changes it; the maps only read it.

## Description

A marker that follows a node (`node`) takes the position of the node while the node is valid (the registry updates it a few times a second); one that does not stays at `world_position`.

## Variables

| | | |
|---|---|---|
| `int` | [id](#var-id) | `0` |
| `StringName` | [key](#var-key) | `&""` |
| `StringName` | [source](#var-source) | `&""` |
| `StringName` | [icon_id](#var-icon-id) | `&""` |
| `Texture2D` | [texture_override](#var-texture-override) | `null` |
| `Color` | [tint](#var-tint) | `Color.WHITE` |
| `StringName` | [kind](#var-kind) | `&"place"` |
| `String` | [label](#var-label) | `""` |
| `String` | [tooltip](#var-tooltip) | `""` |
| `int` | [priority](#var-priority) | `0` |
| `Vector3` | [world_position](#var-world-position) | `Vector3.ZERO` |
| `Node3D` | [node](#var-node) | `null` |
| `int` | [zone_id](#var-zone-id) | `0` |
| `int` | [interior_id](#var-interior-id) | `0` |
| `int` | [floor_id](#var-floor-id) | `0` |
| `bool` | [fixed_place](#var-fixed-place) | `false` |
| `int` | [layer_mask](#var-layer-mask) | `LAYER_ALL` |
| `float` | [min_view](#var-min-view) | `0.0` |
| `float` | [max_view](#var-max-view) | `0.0` |
| `State` | [state](#var-state) | `State.DISCOVERED` |
| `bool` | [tracked](#var-tracked) | `false` |
| `bool` | [suppressed](#var-suppressed) | `false` |
| `int` | [opens_zone](#var-opens-zone) | `0` |
| `bool` | [on_minimap](#var-on-minimap) | `true` |
| `bool` | [on_world_map](#var-on-world-map) | `true` |
| `Dictionary` | [data](#var-data) | `{}` |
| `StringName` | [discovery_key](#var-discovery-key) | `&""` |
| `Discovery` | [discovery](#var-discovery) | `Discovery.ALWAYS` |
| `int` | [discovery_zone](#var-discovery-zone) | `0` |
| `float` | [found_radius](#var-found-radius) | `-1.0` |
| `State` | [until_found](#var-until-found) | `State.HIDDEN` |
| `int` | [discovery_xp](#var-discovery-xp) | `-1` |
| `bool` | [counts](#var-counts) | `false` |
| `State` | [known](#var-known) | `State.DISCOVERED` |

## Methods

| | |
|---|---|
| `MapMarkerInfo` | [make](#method-make)( `p_key: StringName, p_icon_id: StringName, p_kind: StringName, p_label: String = ""` ) *static* |
| `Vector3` | [get_position](#method-get-position)() |
| `Vector2` | [ground](#method-ground)() |
| `bool` | [is_live](#method-is-live)() |
| `State` | [get_state](#method-get-state)() |
| `StringName` | [get_relation](#method-get-relation)() |
| `bool` | [is_discoverable](#method-is-discoverable)() |
| `bool` | [is_shown](#method-is-shown)() |
| `bool` | [shows_on_layer](#method-shows-on-layer)( `layer_kind: int, view_width: float` ) |
| `String` | [get_tooltip_text](#method-get-tooltip-text)() |

## Enumerations

### enum State {#enum-state}

How much of the marker the player knows. A source says what it says (`state`), discovery says what the player knows (`known`, M3); the marker is drawn as the lesser of the two (`get_state`)

- **HIDDEN** = `0` - Not drawn at all
- **HEARD_OF** = `1` - Drawn faded, with its name only (the player has heard of the place, not been there)
- **DISCOVERED** = `2` - Drawn as it is
- **CLEARED** = `3` - Drawn greyed (done: a cleared camp, a quest hub with nothing left, a viewpoint used)

### enum Discovery {#enum-discovery}

How the player comes to know a marker when discovery is on (MapDiscovery; with discovery off every marker is known)

- **ALWAYS** = `0` - Always known: it is drawn as its source says (creatures, services and the party: the map fog hides the kinds it hides)
- **FOUND** = `1` - Found by the party: walking within `found_radius`, a viewpoint, a map item or an event
- **WITH_ZONE** = `2` - Known once its zone (`discovery_zone`, else the zone it is in) is discovered; also found like FOUND (an entrance: known with its interior)
- **EVENTS_ONLY** = `3` - Only a viewpoint, a map item or an event makes it known

## Constants

- `int` **LAYER_WORLD** = `1` - The layers of the world map (WorldMapLayers.Kind) as bits: which maps draw the marker
- `int` **LAYER_REGION** = `2`
- `int` **LAYER_INTERIOR** = `4`
- `int` **LAYER_ALL** = `7`
- `StringName` **FRIENDLY** = `&"friendly"` - What a creature or an object is to the player (`data["relation"]`, get_relation): the colour of its icon says it, and the shape behind it with Map Marker Shapes
- `StringName` **NEUTRAL** = `&"neutral"`
- `StringName` **HOSTILE** = `&"hostile"`

## Variable descriptions

### int id = 0 {#var-id}

The number the registry gave it (0 until it is in the list)

### StringName key = &amp;"" {#var-key}

The name the source gave it, unique in the list (a second marker with the same key replaces the first): "entity:1234", "corpse:5678"

### StringName source = &amp;"" {#var-source}

The source that made it (the class name of the MapMarkerSource, or "" for a marker added by code)

### StringName icon_id = &amp;"" {#var-icon-id}

The icon of the map icon catalog (UI settings &gt; Map icons)

### Texture2D texture_override = null {#var-texture-override}

A picture of its own, drawn instead of the catalog icon (the map icon of an entity tag)

### Color tint = Color.WHITE {#var-tint}

The colour laid on the icon

### StringName kind = &amp;"place" {#var-kind}

What the marker is about (MapMarkerKinds: quest, service, creature ...): what the filters and the per-map kinds turn on and off

### String label = "" {#var-label}

The name of the marker: the tooltip and what the search finds

### String tooltip = "" {#var-tooltip}

More lines for the tooltip (a quest state, a service)

### int priority = 0 {#var-priority}

When markers meet (one thing with several markers, a group of markers close together) the highest priority is drawn

### Vector3 world_position = Vector3.ZERO {#var-world-position}

Where the marker is (x, y, z in the world); a marker that follows a node takes the node's position

### Node3D node = null {#var-node}

The node the marker follows while it is valid (null = it stays at world_position)

### int zone_id = 0 {#var-zone-id}

The zone it is in (the innermost; worked out from its position unless `fixed_place`)

### int interior_id = 0 {#var-interior-id}

The interior it is in (the head of the interior's floors; 0 = outdoors) and the floor (the zone of the floor; 0 outdoors)

### int floor_id = 0 {#var-floor-id}

*No description yet.*

### bool fixed_place = false {#var-fixed-place}

The zone, interior and floor were set by the source (an entrance belongs to the map outside its interior): the registry does not work them out

### int layer_mask = LAYER_ALL {#var-layer-mask}

The layers of the world map that draw it (LAYER_* bits)

### float min_view = 0.0 {#var-min-view}

The zoom range that shows it, as the width of the part of the world the map shows (metres; 0 = no limit): drawn when the map shows at least min_view and at most max_view

### float max_view = 0.0 {#var-max-view}

*No description yet.*

### State state = State.DISCOVERED {#var-state}

What its source says of it (Hidden, Heard of, Discovered, Cleared): drawn as the lesser of this and `known`

### bool tracked = false {#var-tracked}

The player follows it: off the map it is an arrow on the edge (the world map and the mini map)

### bool suppressed = false {#var-suppressed}

Hidden for now, apart from what the player knows: its thing is dead, used up, or in the fog of war

### int opens_zone = 0 {#var-opens-zone}

A click on the marker opens the map of this zone (an entrance: 0 = none)

### bool on_minimap = true {#var-on-minimap}

The marker's own say on the mini map and the world map (the icon of the catalog has its own: both must be on)

### bool on_world_map = true {#var-on-world-map}

*No description yet.*

### Dictionary data =  {#var-data}

Anything the source keeps with it

### StringName discovery_key = &amp;"" {#var-discovery-key}

----- discovery (M3: MapDiscovery sets `known`; the source sets the rest) ----- The name what the player knows of it is kept by, in the save ("place:mill", "entrance:5300012"). Markers with the same name share it. "" = it is not part of discovery (always known)

### Discovery discovery = Discovery.ALWAYS {#var-discovery}

How the player comes to know it (Discovery.ALWAYS for a marker with no discovery_key)

### int discovery_zone = 0 {#var-discovery-zone}

The zone whose discovery makes it known (WITH_ZONE; 0 = the zone it is in)

### float found_radius = -1.0 {#var-found-radius}

The party within this many metres finds it (-1 = the project's default, Gameplay Config &gt; Map Discovery; 0 = not by walking)

### State until_found = State.HIDDEN {#var-until-found}

How it is drawn until the player knows it: Hidden or Heard of

### int discovery_xp = -1 {#var-discovery-xp}

The experience the party gets when it finds it by walking (-1 = the project's default)

### bool counts = false {#var-counts}

It counts in the "Discovered 4/7" of the zone it is in (a place, a viewpoint; not an entrance: its interior counts)

### State known = State.DISCOVERED {#var-known}

What the player knows of it (MapDiscovery sets it; Discovered when discovery is off)

## Method descriptions

### MapMarkerInfo make( p_key: StringName, p_icon_id: StringName, p_kind: StringName, p_label: String = "" ) {#method-make}

A marker of an icon and a kind (its priority and layers are the kind's)

### Vector3 get_position() {#method-get-position}

Where the marker is now: its node's position while the node is valid, else world_position

### Vector2 ground() {#method-ground}

Where it is on the ground of the maps (x, z)

### bool is_live() {#method-is-live}

Does it follow a node that is still there?

### State get_state() {#method-get-state}

How it is drawn: the lesser of what its source says (`state`) and what the player knows (`known`). Hidden by either is hidden; Heard of by discovery is Heard of; Cleared by either is Cleared

### StringName get_relation() {#method-get-relation}

What it is to the player (FRIENDLY, NEUTRAL or HOSTILE), when its colour says so; empty for a marker whose colour says nothing about that (a shop, a quest)

### bool is_discoverable() {#method-is-discoverable}

Is it part of discovery (it has a name to keep it by and a way to be found)?

### bool is_shown() {#method-is-shown}

Is it drawn at all (not Hidden and not held back for now)?

### bool shows_on_layer( layer_kind: int, view_width: float ) {#method-shows-on-layer}

Is it drawn on a map of this layer kind (WorldMapLayers.Kind) showing this much of the world (metres across)?

### String get_tooltip_text() {#method-get-tooltip-text}

The text of its tooltip: the name, then the more lines (a "heard of" place shows only its name)

