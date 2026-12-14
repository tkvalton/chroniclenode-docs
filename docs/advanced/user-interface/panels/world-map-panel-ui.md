<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapPanelUI

**Inherits:** [PanelUI](/advanced/user-interface/panels/panel-ui) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The world map window: the picture of the world with its zones laid over it, in LAYERS: **World** &gt; **Region** (a zone of the ground with a map of its own) &gt; **Interior** (a zone that is only zone volumes: a building, a cave, a dungeon). Move the mouse over the map and the zone under it lights up with its name; click a zone that has a map of its own and the map goes into it (an interior is entered from its region's map); **Back** goes up one map, and every crumb of the breadcrumb ("World &gt; Elwynn &gt; Fargodeep Mine") can be clicked. An interior with floors (an interior inside an interior) has a floor drop-down, the highest floor first. The map opens on the player's layer: the deepest zone with a map of its own the party is in, on its floor. Which zones have a map is the zone's Map choice (ZoneDefinition.map_rule; see WorldMapLayers). The pictures: the world's (WorldData.map_image over WorldData.map_rect), a region's or an interior's (its ZoneMapEntry, over its rect) laid over it; every map is a window on the same coordinates (the world's x and z in metres), so the party marker is at its real place on every map. The zones are worked out from the world (ZoneMap): painted on the terrain, zone volumes and the default zone. It opens like any panel: its panel name is `world_map`. See docs: World &gt; World map.

## Description

**Markers** (M2): the map marker list (MapMarkerRegistry) drawn on the map, those of the open map only: outdoors on the world and region maps, an interior's own on its floor, the kinds the map shows (the Worlds editor's Map markers: WorldData.map_hidden_kinds, ZoneMapEntry.hidden_kinds) and the layers and zoom range of each marker. The legend (%MarkerLegend) lists the kinds on the open map with how many there are, each with a tick the player turns off and on (kept for the player: MapMarkerFilters). The search box (%MarkerSearch) finds markers by name or kind and centres the map on them (Enter again for the next one). The list of markers is read `marker_refresh_seconds` apart while the window is open.

**Quests and routes** (M4, MapNavigation): the areas of the objectives on the open map (circles) and the zones they ask for (shaded), the route to the followed target (the part of it on the open map: outdoors, or in the interior that is open), the followed marker with a double ring. A right click on a marker follows it (again: stops; super-tracking off: tracks it, as in M2), a right click on a waypoint takes it off, a left click on a waypoint follows it, a right click on the map away from the markers puts a waypoint there (followed at once).

## Properties

| | | |
|---|---|---|
| `float` | [zoom_seconds](#prop-zoom-seconds) | `0.35` |
| `float` | [zoom_margin](#prop-zoom-margin) | `1.35` |
| `float` | [minimum_view](#prop-minimum-view) | `0.06` |
| `float` | [interior_cell](#prop-interior-cell) | `1.0` |
| `float` | [marker_refresh_seconds](#prop-marker-refresh-seconds) | `0.1` |
| `float` | [highlight_seconds](#prop-highlight-seconds) | `2.0` |
| `String` | [world_layer_name](#prop-world-layer-name) | `"World"` |
| `String` | [region_layer_name](#prop-region-layer-name) | `"Region"` |
| `String` | [interior_layer_name](#prop-interior-layer-name) | `"Interior"` |

## Variables

| | | |
|---|---|---|
| `Label` | [discovery_label](#var-discovery-label) | `null` |
| `MapDiscovery` | [discovery](#var-discovery) | `null` |
| `ZoneMap` | [zone_map](#var-zone-map) | `null` |
| `WorldMapLayers` | [layers](#var-layers) | `null` |
| `int` | [open_zone_id](#var-open-zone-id) | `0` |
| `int` | [open_floor_id](#var-open-floor-id) | `0` |
| `MapMarkerFilters` | [filters](#var-filters) | `null` |
| `MapMarkerRegistry` | [marker_registry](#var-marker-registry) | `null` |
| `MapNavigation` | [marker_navigation](#var-marker-navigation) | `null` |
| `Array[MapMarkerInfo]` | [shown_markers](#var-shown-markers) | `[]` |
| `Array[MapMarkerInfo]` | [map_markers](#var-map-markers) | `[]` |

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
| `MapDiscovery` | [get_discovery](#method-get-discovery)() |
| `String` | [get_discovery_text](#method-get-discovery-text)() |
| `void` | [refresh_discovery](#method-refresh-discovery)() |
| `MapMarkerRegistry` | [get_registry](#method-get-registry)() |
| `void` | [request_focus](#method-request-focus)( `at: Variant` ) *static* |
| `Variant` | [get_pending_focus](#method-get-pending-focus)() *static* |
| `WorldMapLayers.Kind` | [open_layer_kind](#method-open-layer-kind)() |
| `Array[StringName]` | [kinds_hidden_on_open_map](#method-kinds-hidden-on-open-map)() |
| `bool` | [shows_on_open_map](#method-shows-on-open-map)( `marker: MapMarkerInfo, view_width: float = 0.0, hidden_kinds: Variant = null` ) |
| `void` | [refresh_markers](#method-refresh-markers)() |
| `Dictionary` | [get_legend_counts](#method-get-legend-counts)() |
| `void` | [set_kind_shown](#method-set-kind-shown)( `shown: bool, kind: StringName` ) |
| `MapMarkerInfo` | [search_markers](#method-search-markers)( `text: String` ) |
| `void` | [focus_marker](#method-focus-marker)( `marker: MapMarkerInfo, animate: bool = true` ) |
| `void` | [focus_world_point](#method-focus-world-point)( `at: Vector3, animate: bool = true` ) |
| `Vector3` | [ground_point](#method-ground-point)( `ground: Vector2` ) |
| `MapNavigation` | [get_navigation](#method-get-navigation)() |

## Property descriptions

### float zoom_seconds = 0.35 {#prop-zoom-seconds}

The seconds the map takes to zoom into a zone and back out

### float zoom_margin = 1.35 {#prop-zoom-margin}

How much room is left round a zone when the map zooms into it (1.35 = a third more than the zone's box)

### float minimum_view = 0.06 {#prop-minimum-view}

The smallest part of the map a zoom shows (0.05 = a twentieth of its width): a house is not zoomed into until it is a blur

### float interior_cell = 1.0 {#prop-interior-cell}

The cell of the map of an interior (metres): finer than the 4 m of the ground, so a small room has a shape of its own

### float marker_refresh_seconds = 0.1 {#prop-marker-refresh-seconds}

How often the markers are read again while the window is open (seconds, real time): they follow what moves at this rate

### float highlight_seconds = 2.0 {#prop-highlight-seconds}

How long the marker the search found is lit up (seconds, real time)

*Layer names*

### String world_layer_name = "World" {#prop-world-layer-name}

The name of the map of the whole world: the first crumb of the breadcrumb and the name of the layer. Shown in the player's language (Localization.t: a translation found by this text)

### String region_layer_name = "Region" {#prop-region-layer-name}

The name of the layer of a zone of the ground with a map of its own (a region)

### String interior_layer_name = "Interior" {#prop-interior-layer-name}

The name of the layer of an interior (a building, a cave, a dungeon)

## Variable descriptions

### Label discovery_label = null {#var-discovery-label}

How much of the open map is discovered ("Discovered 4/7"; M3): a label named DiscoveryLabel of the scene, else one made next to the layer's name

### MapDiscovery discovery = null {#var-discovery}

What the player knows of the maps (null = the world container's)

### ZoneMap zone_map = null {#var-zone-map}

The zones of the whole world laid over the map (the map of the world and of its regions)

### WorldMapLayers layers = null {#var-layers}

The layers of the world: which zones have a map of their own

### int open_zone_id = 0 {#var-open-zone-id}

The map that is open (0 = the whole world; an interior with floors is opened at its head)

### int open_floor_id = 0 {#var-open-floor-id}

The floor shown (the open map itself when it has no floors)

### MapMarkerFilters filters = null {#var-filters}

The kinds the player turned off (kept for the player)

### MapMarkerRegistry marker_registry = null {#var-marker-registry}

The marker list drawn (null = the world's: WorldContainer.map_markers)

### MapNavigation marker_navigation = null {#var-marker-navigation}

The navigation read (null = the world container's; a test sets its own)

### Array[MapMarkerInfo] shown_markers = [] {#var-shown-markers}

The markers drawn on the open map now (after every filter) and those of the whole open map before the player's filters (the legend counts them)

### Array[MapMarkerInfo] map_markers = [] {#var-map-markers}

*No description yet.*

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

### MapDiscovery get_discovery() {#method-get-discovery}

What the player knows of the maps: its own, else the world container's (null = none: everything known)

### String get_discovery_text() {#method-get-discovery-text}

The text of the counter for the open map ("Discovered 4/7"; "" when discovery is off, the counters are off or there is nothing to find there)

### void refresh_discovery() {#method-refresh-discovery}

What the player knows changed: the zones not discovered, the fog, the list and the counter are drawn again

### MapMarkerRegistry get_registry() {#method-get-registry}

The marker list of the world (null when there is none)

### void request_focus( at: Variant ) {#method-request-focus}

Centres the next opening of the world map on a place of the world (null = none): a click on the mini map. Applied at once when the window is open

### Variant get_pending_focus() {#method-get-pending-focus}

The place the next opening is centred on (null = none)

### WorldMapLayers.Kind open_layer_kind() {#method-open-layer-kind}

The kind of layer of the open map

### Array[StringName] kinds_hidden_on_open_map() {#method-kinds-hidden-on-open-map}

The kinds of marker the open map does not show (the developer's choice: the world picture's, else the open floor's or zone's picture)

### bool shows_on_open_map( marker: MapMarkerInfo, view_width: float = 0.0, hidden_kinds: Variant = null ) {#method-shows-on-open-map}

Is a marker one of the open map (before the player's filters)? Shown, on the world map, a kind this map shows, on this layer and zoom (`view_width`: metres across; 0 = the open map's own), and on this map: outdoors for the world and region maps, in the interior and on the floor that is open for an interior

### void refresh_markers() {#method-refresh-markers}

Reads the markers again: those of the open map (for the legend) and those drawn now (the player's filters, the part shown)

### Dictionary get_legend_counts() {#method-get-legend-counts}

How many markers of each kind the open map has (before the player's filters): what the legend shows

### void set_kind_shown( shown: bool, kind: StringName ) {#method-set-kind-shown}

Shows or hides a kind of marker (the player's filter, kept for the player)

### MapMarkerInfo search_markers( text: String ) {#method-search-markers}

Finds the markers whose name or kind holds the text and centres the map on the first one; again with the same text, on the next one. Opens the map the marker is on when it is not the open one. The marker found is lit up for highlight_seconds. Returns the marker (null when none)

### void focus_marker( marker: MapMarkerInfo, animate: bool = true ) {#method-focus-marker}

Opens the map a marker is on (its interior and floor, or the outdoor map that shows it) and centres it there, lit up

### void focus_world_point( at: Vector3, animate: bool = true ) {#method-focus-world-point}

Opens the map of a place of the world (the deepest zone with a map of its own there, on its floor) centred on it: what a click on the mini map does

### Vector3 ground_point( ground: Vector2 ) {#method-ground-point}

A place of the ground as a point of the world: the height of the terrain there, else the player's

### MapNavigation get_navigation() {#method-get-navigation}

Where the player is going (the world container's MapNavigation; null when there is none)

