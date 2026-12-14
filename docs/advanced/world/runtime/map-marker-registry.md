<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapMarkerRegistry

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

The map marker list: every marker of the world that is loaded (MapMarkerInfo), which the mini map and the world map both draw from world positions (the one map space of the world: x and z in metres). The **sources** (MapMarkerSource classes, found by their class) add, change and remove markers from the signals of what they mark; nothing scans the tree every frame.

## Description

- It is `world_container.map_markers` (and `MapMarkerRegistry.current` while it is in the tree). It starts the sources when a world is loaded and stops them (and empties the list) when it is unloaded.
- A marker that follows a node takes the node's position `live_interval` times a second (0.1 s, real time) and moves in the grid of cells the mini map asks (`markers_in_rect`); its zone, interior and

floor are worked out again round-robin, `zone_budget` markers each update, for those that moved more than `zone_move_threshold` metres.

- The zone of a place is the zone volumes holding it (highest priority, then the smallest), else the zone painted on the terrain, else the default zone (the rule of ZoneTracker.resolve_at, with the

volumes and the terrain kept from the world load); the interior and floor come from the layers of the world (WorldMapLayers, made from the zone volumes and the zones painted on the terrain).

See docs: World &gt; World map &gt; Markers.

## Properties

| | | |
|---|---|---|
| `float` | [live_interval](#prop-live-interval) | `0.1` |
| `int` | [zone_budget](#prop-zone-budget) | `16` |
| `float` | [zone_move_threshold](#prop-zone-move-threshold) | `2.0` |

## Variables

| | | |
|---|---|---|
| `MapMarkerRegistry` | [current](#var-current) | `null` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) | `null` |
| `WorldData` | [world_data](#var-world-data) | `null` |
| `WorldMapLayers` | [layers](#var-layers) | `null` |
| `int` | [revision](#var-revision) | `0` |
| `Array[StringName]` | [disabled_sources](#var-disabled-sources) | `[]` |
| `MapDiscovery` | [discovery](#var-discovery) | `null` |

## Methods

| | |
|---|---|
| `void` | [start_world](#method-start-world)( `data: WorldData, root: Node = null` ) |
| `void` | [stop_world](#method-stop-world)() |
| `bool` | [is_running](#method-is-running)() |
| `WorldMapLayers` | [build_layers](#method-build-layers)( `data: WorldData, volumes: Array, terrain: Object` ) *static* |
| `void` | [set_ground](#method-set-ground)( `volumes: Array, terrain: Object` ) |
| `Array` | [get_volumes](#method-get-volumes)() |
| `Object` | [get_terrain](#method-get-terrain)() |
| `void` | [set_layers](#method-set-layers)( `p_layers: WorldMapLayers` ) |
| `Array[Script]` | [find_source_scripts](#method-find-source-scripts)() *static* |
| `Array[StringName]` | [find_source_classes](#method-find-source-classes)() *static* |
| `void` | [clear_source_cache](#method-clear-source-cache)() *static* |
| `MapMarkerSource` | [get_source](#method-get-source)( `class_key: StringName` ) |
| `Array[MapMarkerSource]` | [get_sources](#method-get-sources)() |
| `void` | [set_source_enabled](#method-set-source-enabled)( `class_key: StringName, enabled: bool` ) |
| `void` | [add_source](#method-add-source)( `source: MapMarkerSource` ) |
| `void` | [notify_placed](#method-notify-placed)( `node: Node, entered: bool` ) |
| `MapMarkerInfo` | [add](#method-add)( `marker: MapMarkerInfo` ) |
| `void` | [remove](#method-remove)( `key: StringName` ) |
| `void` | [remove_by_source](#method-remove-by-source)( `source_key: StringName` ) |
| `void` | [changed](#method-changed)( `marker: MapMarkerInfo, replace: bool = false` ) |
| `MapMarkerInfo` | [get_marker](#method-get-marker)( `key: StringName` ) |
| `Array[MapMarkerInfo]` | [get_all](#method-get-all)() |
| `int` | [get_count](#method-get-count)() |
| `Array[MapMarkerInfo]` | [get_tracked](#method-get-tracked)() |
| `void` | [set_tracked](#method-set-tracked)( `marker: MapMarkerInfo, on: bool` ) |
| `Array[MapMarkerInfo]` | [markers_in_rect](#method-markers-in-rect)( `rect: Rect2` ) |
| `Vector2i` | [cell_of](#method-cell-of)( `ground: Vector2` ) *static* |
| `Array[MapMarkerInfo]` | [search](#method-search)( `text: String` ) |
| `Dictionary` | [count_by_kind](#method-count-by-kind)( `markers: Array` ) *static* |
| `void` | [reload_icons](#method-reload-icons)() |
| `MapIconDefinition` | [icon_of](#method-icon-of)( `icon_id: StringName` ) |
| `Texture2D` | [texture_of](#method-texture-of)( `marker: MapMarkerInfo` ) |
| `Color` | [color_of_icon](#method-color-of-icon)( `icon_id: StringName, faction_color: Color = Color.WHITE` ) |
| `bool` | [shows_on_minimap](#method-shows-on-minimap)( `marker: MapMarkerInfo` ) |
| `bool` | [shows_on_world_map](#method-shows-on-world-map)( `marker: MapMarkerInfo` ) |
| `bool` | [is_drawn](#method-is-drawn)( `marker: MapMarkerInfo` ) |
| `bool` | [is_fogged](#method-is-fogged)( `marker: MapMarkerInfo` ) |
| `void` | [apply_discovery](#method-apply-discovery)( `marker: MapMarkerInfo` ) |
| `Array[MapMarkerInfo]` | [markers_with_key](#method-markers-with-key)( `key: StringName` ) |
| `Array[MapMarkerInfo]` | [discoverable_markers](#method-discoverable-markers)() |
| `void` | [refresh_discovery](#method-refresh-discovery)( `key: StringName = &""` ) |
| `int` | [zone_at](#method-zone-at)( `position: Vector3` ) |
| `Dictionary` | [place_of_zone](#method-place-of-zone)( `zone_id: int` ) |
| `void` | [update_live](#method-update-live)() |

## Signals

### marker_added( marker: MapMarkerInfo ) {#signal-marker-added}

A marker was added (or replaced one with the same key)

### marker_removed( marker: MapMarkerInfo ) {#signal-marker-removed}

A marker left the list

### marker_changed( marker: MapMarkerInfo ) {#signal-marker-changed}

A source changed a marker (its icon, state, place ...)

### markers_reset() {#signal-markers-reset}

The list was emptied (the world was unloaded) or filled for a new world

## Constants

- `float` **CELL_SIZE** = `64.0` - The side of a cell of the grid the markers are kept in by place (metres)
- `StringName` **SOURCE_BASE** = `&"MapMarkerSource"` - The base class of the sources
- `Array[StringName]` **SOURCE_ORDER** = `[` - The toolkit's sources first, in this order; the others follow by name

## Property descriptions

### float live_interval = 0.1 {#prop-live-interval}

Seconds (real time) between the updates of the markers that follow a node

### int zone_budget = 16 {#prop-zone-budget}

How many moving markers have their zone worked out again at each update

### float zone_move_threshold = 2.0 {#prop-zone-move-threshold}

A moving marker has its zone worked out again when it moved this far (metres)

## Variable descriptions

### MapMarkerRegistry current = null {#var-current}

The registry in the tree (null when there is none)

### GameHost.SystemHub system_hub = null {#var-system-hub}

The hub of the game systems (null in a bare test)

### WorldData world_data = null {#var-world-data}

The world that is loaded

### WorldMapLayers layers = null {#var-layers}

The layers of the world (which zones are interiors, their floors): what says the interior and floor of a marker

### int revision = 0 {#var-revision}

Goes up whenever a marker is added, removed, changed or moved (a map redraws when it changed)

### Array[StringName] disabled_sources = [] {#var-disabled-sources}

The sources that are not started (class names): set before the world loads, or use set_source_enabled

### MapDiscovery discovery = null {#var-discovery}

What the player knows (M3: MapDiscovery, `world_container.map_discovery`): it says what each marker with a discovery name is known as, and which kinds the map fog hides. Null = everything known

## Method descriptions

### void start_world( data: WorldData, root: Node = null ) {#method-start-world}

Starts the list for a world: keeps its zone volumes, terrain and layers, and starts the sources. `root` is the world scene (or any node of the tree; null = the whole tree)

### void stop_world() {#method-stop-world}

Stops the sources and empties the list (the world is unloaded)

### bool is_running() {#method-is-running}

Is a world started?

### WorldMapLayers build_layers( data: WorldData, volumes: Array, terrain: Object ) {#method-build-layers}

The layers of a world for the markers: the zone volumes and the zones painted on the terrain (from its palettes, without making a zone map)

### void set_ground( volumes: Array, terrain: Object ) {#method-set-ground}

Uses these zone volumes and this terrain (anything with get_zone_at(x, z) and its layers) for the zones of the markers, and makes the layers from them again: start_world finds them in the tree by itself

### Array get_volumes() {#method-get-volumes}

The zone volumes of the world the list uses

### Object get_terrain() {#method-get-terrain}

The terrain of the world the list uses (null = none)

### void set_layers( p_layers: WorldMapLayers ) {#method-set-layers}

Uses these layers (the world map window has the exact ones, made from its zone map) and works the interiors of the markers out again

### Array[Script] find_source_scripts() {#method-find-source-scripts}

The source classes of the project (scripts): the toolkit's first, then the others by name

### Array[StringName] find_source_classes() {#method-find-source-classes}

The class names of the sources of the project

### void clear_source_cache() {#method-clear-source-cache}

Forgets the sources found (the next call looks again)

### MapMarkerSource get_source( class_key: StringName ) {#method-get-source}

The running source of this class (null when it is not running)

### Array[MapMarkerSource] get_sources() {#method-get-sources}

The running sources

### void set_source_enabled( class_key: StringName, enabled: bool ) {#method-set-source-enabled}

Turns a source on or off (started or stopped at once when a world is running)

### void add_source( source: MapMarkerSource ) {#method-add-source}

Starts a source of your own made in code (one that is not a class, or one with settings)

### void notify_placed( node: Node, entered: bool ) {#method-notify-placed}

A placed MapMarker node came into the world or left it (it tells the registry itself)

### MapMarkerInfo add( marker: MapMarkerInfo ) {#method-add}

Adds a marker (it replaces the one with the same key) and works out its zone, interior and floor

### void remove( key: StringName ) {#method-remove}

Takes a marker out by its key

### void remove_by_source( source_key: StringName ) {#method-remove-by-source}

Takes every marker of a source out

### void changed( marker: MapMarkerInfo, replace: bool = false ) {#method-changed}

A source changed a marker: its zone is worked out again when it moved (or `replace` is set), its cell and the tracked list follow

### MapMarkerInfo get_marker( key: StringName ) {#method-get-marker}

The marker with this key (null when there is none)

### Array[MapMarkerInfo] get_all() {#method-get-all}

Every marker of the list

### int get_count() {#method-get-count}

How many markers there are

### Array[MapMarkerInfo] get_tracked() {#method-get-tracked}

The markers the player follows

### void set_tracked( marker: MapMarkerInfo, on: bool ) {#method-set-tracked}

Tracks a marker or stops (an arrow on the edge of the maps while it is off them)

### Array[MapMarkerInfo] markers_in_rect( rect: Rect2 ) {#method-markers-in-rect}

The markers in the cells that touch a rect of the world (x, z): what the mini map draws. Cheap: only the cells of the rect are read

### Vector2i cell_of( ground: Vector2 ) {#method-cell-of}

The cell of the grid a place (x, z) is in

### Array[MapMarkerInfo] search( text: String ) {#method-search}

The markers whose name or kind holds the text (case is ignored), the ones drawn (not hidden, not in the map fog): the highest priority first, then by name

### Dictionary count_by_kind( markers: Array ) {#method-count-by-kind}

How many markers of each kind a list has: &#123;kind: count&#125;

### void reload_icons() {#method-reload-icons}

Reads the map icon catalog again (UI settings &gt; Map icons)

### MapIconDefinition icon_of( icon_id: StringName ) {#method-icon-of}

The icon of the catalog with this id (null when there is none)

### Texture2D texture_of( marker: MapMarkerInfo ) {#method-texture-of}

The picture a marker is drawn with (its own picture, else its catalog icon's)

### Color color_of_icon( icon_id: StringName, faction_color: Color = Color.WHITE ) {#method-color-of-icon}

The colour of an icon: `faction_color` for an icon tinted by faction, else its tint (white for no icon)

### bool shows_on_minimap( marker: MapMarkerInfo ) {#method-shows-on-minimap}

Is the marker drawn on the mini map (its flag and its icon's "on mini map")?

### bool shows_on_world_map( marker: MapMarkerInfo ) {#method-shows-on-world-map}

Is the marker drawn on the world map (its flag and its icon's "on world map")?

### bool is_drawn( marker: MapMarkerInfo ) {#method-is-drawn}

Is a marker drawn at all: shown (not Hidden by its source or by what the player knows, not held back) and not in the map fog?

### bool is_fogged( marker: MapMarkerInfo ) {#method-is-fogged}

Is a marker hidden by the map fog: a kind the fog hides (creatures, services, gathering, loot by default), always known, outdoors, on ground not explored yet, not tracked?

### void apply_discovery( marker: MapMarkerInfo ) {#method-apply-discovery}

Gives a marker what the player knows of it (`known`): Discovered with no discovery, else what MapDiscovery says

### Array[MapMarkerInfo] markers_with_key( key: StringName ) {#method-markers-with-key}

The markers with a discovery name (every entrance of one interior shares its name)

### Array[MapMarkerInfo] discoverable_markers() {#method-discoverable-markers}

Every marker that is part of discovery (it has a discovery name)

### void refresh_discovery( key: StringName = &amp;"" ) {#method-refresh-discovery}

What the player knows changed: every marker with a discovery name (or only those with `key`) takes it again

### int zone_at( position: Vector3 ) {#method-zone-at}

The zone at a place of the world: the zone volumes that hold it (highest priority, then the smallest), else the zone painted on the terrain, else the default zone (0 when none)

### Dictionary place_of_zone( zone_id: int ) {#method-place-of-zone}

The interior and floor a zone is in: &#123;"interior": the head of the interior's floors (0 = outdoors), "floor": the floor&#125;

### void update_live() {#method-update-live}

Moves the markers that follow a node to where it is (their cell of the grid too) and works out the zones of some of the ones that moved: what `_process` does every live_interval

