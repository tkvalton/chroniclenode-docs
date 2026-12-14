<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapLayers

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The layers of the world map: which zones have a map of their own and how the maps hang together. **World** (the picture of the world) &gt; **Region** (a zone of the ground with a map of its own) &gt; **Interior** (a zone that is only zone volumes: a building, a cave, a dungeon). The world map window moves between them by click only: a click on a zone with a map of its own goes into it, Back goes up, and the breadcrumb ("World &gt; Elwynn &gt; Fargodeep Mine") goes to any crumb.

## Description

- **Has its own map** (ZoneDefinition.map_rule): Own map / On parent's map, or Auto: a zone with no parent (or whose parent is the default zone) and an interior have one; a sub-zone is shown on the map

of its parent. The default zone of the world never has one (its map is the world's).

- **Interior**: a zone with zone volumes of its own and no cell of it (or of its sub-zones) painted on the terrain.
- **Floors**: an interior with a map whose parent is an interior with a map is a FLOOR of it. The floors of an interior are one layer (the interior, the HEAD) with a floor drop-down, ordered by height

(the highest first).

- Every map is a window on the same coordinates (the world's x and z in metres), so the zone a click finds and the marker of the party need no conversion.

No nodes: made from the world, its zone map and its zone volumes, so the rules can be checked without a renderer. See docs: World &gt; World map.

## Variables

| | | |
|---|---|---|
| `int` | [default_zone](#var-default-zone) | `0` |
| `Array[int]` | [zone_ids](#var-zone-ids) | `[]` |

## Methods

| | |
|---|---|
| `WorldMapLayers` | [build](#method-build)( `world: WorldData, zone_map: ZoneMap, volumes: Array, painted_zones: Array = []` ) *static* |
| `bool` | [rule_says_own_map](#method-rule-says-own-map)( `zone: ZoneDefinition, interior: bool, default_zone_id: int = 0` ) *static* |
| `bool` | [is_interior](#method-is-interior)( `zone_id: int` ) |
| `bool` | [has_own_map](#method-has-own-map)( `zone_id: int` ) |
| `int` | [map_parent](#method-map-parent)( `zone_id: int` ) |
| `bool` | [is_floor](#method-is-floor)( `zone_id: int` ) |
| `int` | [floor_head](#method-floor-head)( `zone_id: int` ) |
| `Array[int]` | [floors_of](#method-floors-of)( `head: int` ) |
| `float` | [height_of](#method-height-of)( `zone_id: int` ) |
| `AABB` | [box_of](#method-box-of)( `zone_id: int` ) |
| `Rect2` | [interior_rect](#method-interior-rect)( `head: int, world_rect: Rect2 = Rect2()` ) |
| `Array` | [volumes_of_floor](#method-volumes-of-floor)( `floor_id: int` ) |
| `Dictionary` | [place_of](#method-place-of)( `zone_id: int` ) |
| `Dictionary` | [opening_place](#method-opening-place)( `chain: Array` ) |
| `Array[int]` | [path_of](#method-path-of)( `layer: int` ) |
| `Kind` | [kind_of](#method-kind-of)( `layer: int` ) |
| `int` | [hover_target](#method-hover-target)( `view_zone: int, found: int` ) |
| `int` | [enter_target](#method-enter-target)( `view_zone: int, found: int` ) |
| `Array[int]` | [names_in](#method-names-in)( `view_zone: int` ) |
| `Array[Dictionary]` | [layer_list](#method-layer-list)() |

## Enumerations

### enum Kind {#enum-kind}

The kinds of layer (what the window calls them: WorldMapPanelUI.world_layer_name ...)

- **WORLD** = `0`
- **REGION** = `1`
- **INTERIOR** = `2`

## Variable descriptions

### int default_zone = 0 {#var-default-zone}

The default zone of the world (0 = none): it has no map of its own

### Array[int] zone_ids = [] {#var-zone-ids}

The zones the layers know: the zones of the world and any zone found on its zone map

## Method descriptions

### WorldMapLayers build( world: WorldData, zone_map: ZoneMap, volumes: Array, painted_zones: Array = [] ) {#method-build}

The layers of a world. `zone_map` is the zone map of the whole world (it says which zones are painted on the terrain), `volumes` its ZoneVolumes. With no zone map, `painted_zones` says which zones are painted on the terrain (the map markers read it from the terrain's palettes, `TerrainLayers.get_values_in_use(&"zones")`, without making a zone map): a zone painted, or with a sub-zone painted, is no interior

### bool rule_says_own_map( zone: ZoneDefinition, interior: bool, default_zone_id: int = 0 ) {#method-rule-says-own-map}

The rule of "has its own map" for one zone: what the zone asks (map_rule), else Auto (a zone with no parent, or an interior)

### bool is_interior( zone_id: int ) {#method-is-interior}

Is the zone an interior (zone volumes of its own, nothing of it painted on the terrain)?

### bool has_own_map( zone_id: int ) {#method-has-own-map}

Does the zone have a map of its own (it can be clicked into)?

### int map_parent( zone_id: int ) {#method-map-parent}

The zone whose map is the next one up: the nearest zone above it that has a map of its own (0 = the world)

### bool is_floor( zone_id: int ) {#method-is-floor}

Is the zone a floor of an interior (an interior with a map, whose parent is an interior with a map)?

### int floor_head( zone_id: int ) {#method-floor-head}

The interior a floor belongs to (the top of its floors); the zone itself when it is not a floor

### Array[int] floors_of( head: int ) {#method-floors-of}

The floors of an interior: the interior itself and every floor of it, the highest first (by the middle of their own volumes). One zone when it has no floors

### float height_of( zone_id: int ) {#method-height-of}

The height of a zone for the order of floors: the middle of its own volumes (0 when it has none)

### AABB box_of( zone_id: int ) {#method-box-of}

The box (world) round the zone's own volumes (an empty box when it has none)

### Rect2 interior_rect( head: int, world_rect: Rect2 = Rect2() ) {#method-interior-rect}

The square of the world an interior's map shows: round the volumes of all its floors (and of the zones on their maps), on the grid, inside `world_rect`. The floors share it, so the map does not move when the floor changes. An empty rectangle when the interior has no volumes

### Array volumes_of_floor( floor_id: int ) {#method-volumes-of-floor}

The volumes drawn on the map of one floor (or of an interior with no floors): its own and those of its sub-zones that are on its map (not the ones of another floor)

### Dictionary place_of( zone_id: int ) {#method-place-of}

Where a zone is shown: &#123;"layer": the map that is opened (0 = the world; an interior with floors is opened at its head), "floor": the floor shown (the layer itself when it has no floors)&#125;

### Dictionary opening_place( chain: Array ) {#method-opening-place}

Where the map opens for the party: the deepest zone with a map of its own that it is in, on the floor it is on. `chain` is the party's zones, the innermost first (ZoneTracker.current_chain)

### Array[int] path_of( layer: int ) {#method-path-of}

The layers from the top down to `layer` (the world, 0, is not in it): the crumbs after "World"

### Kind kind_of( layer: int ) {#method-kind-of}

The kind of a layer

### int hover_target( view_zone: int, found: int ) {#method-hover-target}

What the mouse means at a place of a map: `view_zone` is the zone that is open (0 = the world; a floor for an interior), `found` the zone of the place. The zone the place belongs to on this map: the first zone below the open one with a map of its own (it is clicked into), else the zone just below the open one (a sub-zone shown on this map), else the open zone itself; 0 outside the open zone

### int enter_target( view_zone: int, found: int ) {#method-enter-target}

The zone a click goes into (0 = none: a zone shown on this map, or the open zone)

### Array[int] names_in( view_zone: int ) {#method-names-in}

The zones whose names are written on a map: the zones a click goes into from it and the sub-zones shown on it, and the open zone itself

### Array[Dictionary] layer_list() {#method-layer-list}

The maps of the world for a list: every zone with a map of its own, in tree order (a map under the map it is opened from; the floors of an interior under it): [&#123;"id", "depth"&#125;]

