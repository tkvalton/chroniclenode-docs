<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapPanelUI

**Inherits:** [PanelUI](/advanced/user-interface/panels/panel-ui) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The world map window: the picture of the world with its zones laid over it, in LAYERS: **World** &gt; **Region** (a zone of the ground with a map of its own) &gt; **Interior** (a zone that is only zone volumes: a building, a cave, a dungeon). Move the mouse over the map and the zone under it lights up with its name; click a zone that has a map of its own and the map goes into it (an interior is entered from its region's map); **Back** goes up one map, and every crumb of the breadcrumb ("World &gt; Elwynn &gt; Fargodeep Mine") can be clicked. An interior with floors (an interior inside an interior) has a floor drop-down, the highest floor first. The map opens on the player's layer: the deepest zone with a map of its own the party is in, on its floor. Which zones have a map is the zone's Map choice (ZoneDefinition.map_rule; see WorldMapLayers). The pictures: the world's (WorldData.map_image over WorldData.map_rect), a region's or an interior's (its ZoneMapEntry, over its rect) laid over it; every map is a window on the same coordinates (the world's x and z in metres), so the party marker is at its real place on every map. The zones are worked out from the world (ZoneMap): painted on the terrain, zone volumes and the default zone. It opens like any panel: its panel name is `world_map`. See docs: World &gt; World map.

## Properties

| | | |
|---|---|---|
| `float` | [zoom_seconds](#prop-zoom-seconds) | `0.35` |
| `float` | [zoom_margin](#prop-zoom-margin) | `1.35` |
| `float` | [minimum_view](#prop-minimum-view) | `0.06` |
| `float` | [interior_cell](#prop-interior-cell) | `1.0` |
| `String` | [world_layer_name](#prop-world-layer-name) | `"World"` |
| `String` | [region_layer_name](#prop-region-layer-name) | `"Region"` |
| `String` | [interior_layer_name](#prop-interior-layer-name) | `"Interior"` |

## Variables

| | | |
|---|---|---|
| `ZoneMap` | [zone_map](#var-zone-map) | `null` |
| `WorldMapLayers` | [layers](#var-layers) | `null` |
| `int` | [open_zone_id](#var-open-zone-id) | `0` |
| `int` | [open_floor_id](#var-open-floor-id) | `0` |

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `p_system_hub: GameHost.SystemHub` ) |
| `void` | [refresh](#method-refresh)() |
| `void` | [open_on_player](#method-open-on-player)( `party_chain: Variant = null` ) |
| `void` | [show_world](#method-show-world)( `world: WorldData, rect: Rect2, terrain: Object, volumes: Array` ) |
| `void` | [open_zone](#method-open-zone)( `zone_id: int` ) |
| `void` | [open_layer](#method-open-layer)( `layer: int, floor_id: int = 0, animate: bool = true` ) |
| `void` | [back](#method-back)() |
| `Array[Dictionary]` | [get_crumbs](#method-get-crumbs)() |
| `String` | [layer_name](#method-layer-name)( `kind: WorldMapLayers.Kind` ) |

## Property descriptions

### float zoom_seconds = 0.35 {#prop-zoom-seconds}

The seconds the map takes to zoom into a zone and back out

### float zoom_margin = 1.35 {#prop-zoom-margin}

How much room is left round a zone when the map zooms into it (1.35 = a third more than the zone's box)

### float minimum_view = 0.06 {#prop-minimum-view}

The smallest part of the map a zoom shows (0.05 = a twentieth of its width): a house is not zoomed into until it is a blur

### float interior_cell = 1.0 {#prop-interior-cell}

The cell of the map of an interior (metres): finer than the 4 m of the ground, so a small room has a shape of its own

*Layer names*

### String world_layer_name = "World" {#prop-world-layer-name}

The name of the map of the whole world: the first crumb of the breadcrumb and the name of the layer. Shown in the player's language (Localization.t: a translation found by this text)

### String region_layer_name = "Region" {#prop-region-layer-name}

The name of the layer of a zone of the ground with a map of its own (a region)

### String interior_layer_name = "Interior" {#prop-interior-layer-name}

The name of the layer of an interior (a building, a cave, a dungeon)

## Variable descriptions

### ZoneMap zone_map = null {#var-zone-map}

The zones of the whole world laid over the map (the map of the world and of its regions)

### WorldMapLayers layers = null {#var-layers}

The layers of the world: which zones have a map of their own

### int open_zone_id = 0 {#var-open-zone-id}

The map that is open (0 = the whole world; an interior with floors is opened at its head)

### int open_floor_id = 0 {#var-open-floor-id}

The floor shown (the open map itself when it has no floors)

## Method descriptions

### void initialize_ui( p_system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the window up with the hub of the game systems.

### void refresh() {#method-refresh}

Makes the map from the world that is loaded

### void open_on_player( party_chain: Variant = null ) {#method-open-on-player}

Opens the map on the player's layer: the deepest zone with a map of its own the party is in (ZoneTracker), on the floor it is on. The whole world when it is in none. `party_chain` (the party's zones, the innermost first) is read from the zone tracker when it is not given

### void show_world( world: WorldData, rect: Rect2, terrain: Object, volumes: Array ) {#method-show-world}

Shows the map of a world: its picture, the area of the zones (the one map space: the minimap area), and where its zones are (the terrain painted with them and its zone volumes)

### void open_zone( zone_id: int ) {#method-open-zone}

Opens the map a zone is shown on: its own map when it has one, else the map of the zone above it with a map (and on the floor it is on). 0 goes back to the whole world

### void open_layer( layer: int, floor_id: int = 0, animate: bool = true ) {#method-open-layer}

Opens a map: `layer` (0 = the world, a region, or the head of an interior) on `floor_id` (one of its floors; 0 = its first). `animate` = zoom over zoom_seconds, else at once

### void back() {#method-back}

Goes up one map (to the map it is opened from, or to the whole world)

### Array[Dictionary] get_crumbs() {#method-get-crumbs}

The crumbs of the map that is open: [&#123;"id": 0 for the world or the zone, "text"&#125;], the world first

### String layer_name( kind: WorldMapLayers.Kind ) {#method-layer-name}

The name of a layer kind (the names can be changed on the panel, and are translated by their text)

