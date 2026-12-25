<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapPanelUI

**Inherits:** [PanelUI](/advanced/user-interface/panels/panel-ui) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The world map window: the picture of the world with its zones laid over it, in LAYERS: **World** &gt; **Region** (a zone of the ground with a map of its own) &gt; **Interior** (a zone that is only zone volumes: a building, a cave, a dungeon). Move the mouse over the map and the zone under it lights up with its name; click a zone that has a map of its own and the map goes into it (an interior is entered from its region's map); **Back** goes up one map, and every crumb of the breadcrumb ("World &gt; Elwynn &gt; Fargodeep Mine") can be clicked. An interior with floors (an interior inside an interior) has a floor drop-down, the highest floor first. The map opens on the player's layer: the deepest zone with a map of its own the party is in, on its floor. Which zones have a map is the zone's Map choice (ZoneDefinition.map_rule; see WorldMapLayers). The pictures: the world's (WorldData.map_image over WorldData.map_rect), a region's or an interior's (its ZoneMapEntry, over its rect) laid over it; every map is a window on the same coordinates (the world's x and z in meters), so the party marker is at its real place on every map. The zones are worked out from the world (ZoneMap): painted on the terrain, zone volumes and the default zone. It opens like any panel: its panel name is `world_map`. See docs: World &gt; World map.

## Description

**Markers** (M2): the map marker list (MapMarkerRegistry) drawn on the map, those of the open map only: outdoors on the world and region maps, an interior's own on its floor, the kinds the map shows (the Worlds editor's Map markers: WorldData.map_hidden_kinds, ZoneMapEntry.hidden_kinds) and the layers and zoom range of each marker. The legend (%MarkerLegend) lists the kinds on the open map with how many there are, each with a tick the player turns off and on (kept for the player: MapMarkerFilters). The search box (%MarkerSearch) finds markers by name or kind and centers the map on them (Enter again for the next one). The list of markers is read `marker_refresh_seconds` apart while the window is open.

**Quests and routes** (M4, MapNavigation): the areas of the objectives on the open map (circles) and the zones they ask for (shaded), the route to the followed target (the part of it on the open map: outdoors, or in the interior that is open), the followed marker with a double ring. A right click on a marker follows it (again: stops; super-tracking off: tracks it, as in M2), a right click on a waypoint takes it off, a left click on a waypoint follows it, a right click on the map away from the markers puts a waypoint there (followed at once).

**Fast travel** (M5, FastTravel; only with Gameplay Config &gt; Fast Travel on): a **Travel** button (made in code in the top row) turns travel mode on: the list of the maps gives way to the list of where the party can go (by world: the points of this world first, then the other worlds'; with the cost and the time), the routes of the network between known points are drawn, and a bar under the map says what the place chosen costs and why the party cannot go yet. A click on a travel point (on the map) or a row of the list chooses it; **Go** travels and the window closes. The window opens in travel mode when a script asks for it (`request_travel`: the Fast Travel event) or when an interaction opens it while the party stands at a travel point.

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
| `bool` | [travel_mode](#var-travel-mode) | `false` |
| `FastTravel` | [fast_travel](#var-fast-travel) | `null` |
| `Button` | [travel_button](#var-travel-button) | `null` |
| `Tree` | [travel_list](#var-travel-list) | `null` |
| `PanelContainer` | [travel_bar](#var-travel-bar) | `null` |
| `Label` | [travel_info](#var-travel-info) | `null` |
| `Button` | [travel_go](#var-travel-go) | `null` |
| `Array[Dictionary]` | [travel_destinations](#var-travel-destinations) | `[]` |
| `Dictionary` | [travel_selected](#var-travel-selected) | `{}` |
| `WorldMapCursor` | [map_cursor](#var-map-cursor) | `null` |
| `Label` | [cursor_hints](#var-cursor-hints) | `null` |
| `Label` | [clock_label](#var-clock-label) | `null` |
| `Label` | [overlays_title](#var-overlays-title) | `null` |
| `VBoxContainer` | [overlays_box](#var-overlays-box) | `null` |
| `float` | [overlay_refresh_seconds](#var-overlay-refresh-seconds) | `1.0` |
| `ChronoManager` | [chrono](#var-chrono) | `null` |
| `SunConfig` | [sun_path](#var-sun-path) | `null` |
| `WeatherSystem` | [weather_system](#var-weather-system) | `null` |
| `MapOverlays` | [map_overlays](#var-map-overlays) | `null` |
| `int` | [player_level](#var-player-level) | `0` |

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `p_system_hub: GameHost.SystemHub` ) |
| `void` | [on_opened_by_interaction](#method-on-opened-by-interaction)( `_interaction: Interaction, _player: Player` ) |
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
| `FastTravel` | [get_fast_travel](#method-get-fast-travel)() |
| `void` | [request_travel](#method-request-travel)() *static* |
| `bool` | [is_travel_requested](#method-is-travel-requested)() *static* |
| `void` | [cancel_travel_request](#method-cancel-travel-request)() *static* |
| `void` | [set_travel_mode](#method-set-travel-mode)( `on: bool` ) |
| `void` | [refresh_travel](#method-refresh-travel)() |
| `bool` | [select_travel](#method-select-travel)( `key: String, centre: bool = true` ) |
| `void` | [show_travel_place](#method-show-travel-place)( `at: Vector3` ) |
| `bool` | [travel_to_selected](#method-travel-to-selected)() |
| `PackedStringArray` | [get_travel_rows](#method-get-travel-rows)() |
| `String` | [describe_travel](#method-describe-travel)( `destination: Dictionary` ) |
| `Array[Array]` | [available_overlays](#method-available-overlays)() |
| `void` | [refresh_overlays](#method-refresh-overlays)() |
| `void` | [set_overlay_shown](#method-set-overlay-shown)( `on: bool, setting: String` ) |
| `ChronoManager` | [get_chrono](#method-get-chrono)() |
| `SunConfig` | [get_sun_path](#method-get-sun-path)() |
| `MapOverlays` | [get_map_overlays](#method-get-map-overlays)() |
| `int` | [get_player_level](#method-get-player-level)() |
| `WeatherSystem` | [get_weather_system](#method-get-weather-system)() |

## Property descriptions

### float zoom_seconds = 0.35 {#prop-zoom-seconds}

The seconds the map takes to zoom into a zone and back out

### float zoom_margin = 1.35 {#prop-zoom-margin}

How much room is left round a zone when the map zooms into it (1.35 = a third more than the zone's box)

### float minimum_view = 0.06 {#prop-minimum-view}

The smallest part of the map a zoom shows (0.05 = a twentieth of its width): a house is not zoomed into until it is a blur

### float interior_cell = 1.0 {#prop-interior-cell}

The cell of the map of an interior (meters): finer than the 4 m of the ground, so a small room has a shape of its own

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

### bool travel_mode = false {#var-travel-mode}

Travel mode (M5): the list of destinations, the network, the bar

### FastTravel fast_travel = null {#var-fast-travel}

Fast travel read (null = the world container's; a check sets its own)

### Button travel_button = null {#var-travel-button}

The Travel button (made in code in the top row)

### Tree travel_list = null {#var-travel-list}

Where the party can go (a Tree made in code under the list of the maps; shown in travel mode): a row per destination, its whole text wrapped over as many lines as it needs, under its world's name

### PanelContainer travel_bar = null {#var-travel-bar}

The bar under the map: what the place chosen costs, and Go

### Label travel_info = null {#var-travel-info}

*No description yet.*

### Button travel_go = null {#var-travel-go}

*No description yet.*

### Array[Dictionary] travel_destinations = [] {#var-travel-destinations}

The destinations listed now (FastTravel.destinations) and the one chosen (empty = none)

### Dictionary travel_selected =  {#var-travel-selected}

*No description yet.*

### WorldMapCursor map_cursor = null {#var-map-cursor}

The gamepad cursor over the map (M6) and the line that says what its buttons do (shown while the cursor is)

### Label cursor_hints = null {#var-cursor-hints}

*No description yet.*

### Label clock_label = null {#var-clock-label}

The clock in the header (M6: Gameplay Config &gt; Map Look &gt; Map clock): the time of the game

### Label overlays_title = null {#var-overlays-title}

The Overlays list in the side column (M6): a switch for each overlay the game has (the player's settings); hidden when it has none

### VBoxContainer overlays_box = null {#var-overlays-box}

*No description yet.*

### float overlay_refresh_seconds = 1.0 {#var-overlay-refresh-seconds}

How often the overlays (the clock, the night, the weather) are read again while the window is open (seconds of real time)

### ChronoManager chrono = null {#var-chrono}

Where the overlays are read from (null = the game's: the ChronoManager, the sun of the world, the weather of the world). A check sets them

### SunConfig sun_path = null {#var-sun-path}

*No description yet.*

### WeatherSystem weather_system = null {#var-weather-system}

*No description yet.*

### MapOverlays map_overlays = null {#var-map-overlays}

What events changed of the overlays (the factions of the zones; null = the world's: world_container.map_overlays). A check sets it

### int player_level = 0 {#var-player-level}

The level of the player for the colors of the level ranges (0 = the level of the player on this screen). A check sets it

## Method descriptions

### void initialize_ui( p_system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the window up with the hub of the game systems.

### void on_opened_by_interaction( _interaction: Interaction, _player: Player ) {#method-on-opened-by-interaction}

An interaction opened the window (a Show UI Panel world_map on a flight master): travel mode when the party stands at a travel point and fast travel is on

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

Centers the next opening of the world map on a place of the world (null = none): a click on the mini map. Applied at once when the window is open

### Variant get_pending_focus() {#method-get-pending-focus}

The place the next opening is centered on (null = none)

### WorldMapLayers.Kind open_layer_kind() {#method-open-layer-kind}

The kind of layer of the open map

### Array[StringName] kinds_hidden_on_open_map() {#method-kinds-hidden-on-open-map}

The kinds of marker the open map does not show (the developer's choice: the world picture's, else the open floor's or zone's picture)

### bool shows_on_open_map( marker: MapMarkerInfo, view_width: float = 0.0, hidden_kinds: Variant = null ) {#method-shows-on-open-map}

Is a marker one of the open map (before the player's filters)? Shown, on the world map, a kind this map shows, on this layer and zoom (`view_width`: meters across; 0 = the open map's own), and on this map: outdoors for the world and region maps, in the interior and on the floor that is open for an interior

### void refresh_markers() {#method-refresh-markers}

Reads the markers again: those of the open map (for the legend) and those drawn now (the player's filters, the part shown)

### Dictionary get_legend_counts() {#method-get-legend-counts}

How many markers of each kind the open map has (before the player's filters): what the legend shows

### void set_kind_shown( shown: bool, kind: StringName ) {#method-set-kind-shown}

Shows or hides a kind of marker (the player's filter, kept for the player)

### MapMarkerInfo search_markers( text: String ) {#method-search-markers}

Finds the markers whose name or kind holds the text and centers the map on the first one; again with the same text, on the next one. Opens the map the marker is on when it is not the open one. The marker found is lit up for highlight_seconds. Returns the marker (null when none)

### void focus_marker( marker: MapMarkerInfo, animate: bool = true ) {#method-focus-marker}

Opens the map a marker is on (its interior and floor, or the outdoor map that shows it) and centers it there, lit up

### void focus_world_point( at: Vector3, animate: bool = true ) {#method-focus-world-point}

Opens the map of a place of the world (the deepest zone with a map of its own there, on its floor) centered on it: what a click on the mini map does

### Vector3 ground_point( ground: Vector2 ) {#method-ground-point}

A place of the ground as a point of the world: the height of the terrain there, else the player's

### MapNavigation get_navigation() {#method-get-navigation}

Where the player is going (the world container's MapNavigation; null when there is none)

### FastTravel get_fast_travel() {#method-get-fast-travel}

Fast travel (the world container's; null when there is none)

### void request_travel() {#method-request-travel}

The next opening of the world map is in travel mode (the Fast Travel event: Open the travel map)

### bool is_travel_requested() {#method-is-travel-requested}

Is the next opening in travel mode?

### void cancel_travel_request() {#method-cancel-travel-request}

The next opening is not in travel mode after all (the window could not be opened)

### void set_travel_mode( on: bool ) {#method-set-travel-mode}

Turns travel mode on or off (on only while fast travel is on): the list of destinations instead of the list of the maps, the network on the map, the bar under it

### void refresh_travel() {#method-refresh-travel}

Reads where the party can go again (the list, the network on the map, the bar)

### bool select_travel( key: String, centre: bool = true ) {#method-select-travel}

Chooses a destination by its key ("&lt;world&gt;:&lt;point&gt;" or "zone:&lt;id&gt;"): the map is centered on it (when it is in this world and `centre`). False when the party cannot go there from here

### void show_travel_place( at: Vector3 ) {#method-show-travel-place}

Shows a destination chosen in the travel list: the map it is on, whole, so the view stays inside the map (M6 fix: it was centered on the place, which moved a map shown whole off its edges); on the map that is open and zoomed in, the place is put in the middle as before

### bool travel_to_selected() {#method-travel-to-selected}

Travels to the destination chosen; the window closes when the trip starts. False when it did not start

### PackedStringArray get_travel_rows() {#method-get-travel-rows}

The rows of the travel list as they read, from the top: the names of the worlds and the destinations

### String describe_travel( destination: Dictionary ) {#method-describe-travel}

One line about a destination: "Goldshire: 25 Gold, 2 h, 2 stops" (the time only when a trip moves the clock on: otherwise no time passes)

### Array[Array] available_overlays() {#method-available-overlays}

The overlays the game has (Gameplay Config &gt; Map Look): [setting of the player, name] for each, in the order of the list

### void refresh_overlays() {#method-refresh-overlays}

Reads the overlays again (the clock, the night, the weather of the zones, the factions events gave them, the level of the player) and the list of their switches; the map draws what changed. The window does it once a second while it is open

### void set_overlay_shown( on: bool, setting: String ) {#method-set-overlay-shown}

The player turns an overlay on or off from the list (`setting`: map_show_weather ...): the setting of the player, saved like the settings menu saves it

### ChronoManager get_chrono() {#method-get-chrono}

The game's clock (null when there is none)

### SunConfig get_sun_path() {#method-get-sun-path}

The path of the sun now (null when there is none: no night)

### MapOverlays get_map_overlays() {#method-get-map-overlays}

What events changed of the overlays of the world (null when there is none)

### int get_player_level() {#method-get-player-level}

The level of the player looking at the map (0 = unknown): for the colors of the level ranges only (a look: it decides nothing)

### WeatherSystem get_weather_system() {#method-get-weather-system}

The weather of the world (null when there is none)

