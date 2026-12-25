<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldData

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Pure data storage for world information Contains only world metadata, spawn points, and references to unique objects

## Properties

| | | |
|---|---|---|
| `String` | [category](#prop-category) | `""` |
| `String` | [scene_path](#prop-scene-path) | `""` |
| `PersistanceLogic` | [persistance_logic](#prop-persistance-logic) | `PersistanceLogic.PERSISTANT` |
| `float` | [reset_duration](#prop-reset-duration) | `3600.0` |
| `bool` | [allow_partial_persistence](#prop-allow-partial-persistence) | `false` |
| `int` | [item_level](#prop-item-level) | `0` |
| `Array[int]` | [unique_entities](#prop-unique-entities) | `[]` |
| `Array[int]` | [unique_interactables](#prop-unique-interactables) | `[]` |
| `Array[int]` | [trigger_areas](#prop-trigger-areas) | `[]` |
| `Array[int]` | [encounters](#prop-encounters) | `[]` |
| `Array[int]` | [spawners](#prop-spawners) | `[]` |
| `Array[int]` | [zones](#prop-zones) | `[]` |
| `int` | [default_zone_id](#prop-default-zone-id) | `0` |
| `Texture` | [map_image](#prop-map-image) |  |
| `Rect2` | [map_rect](#prop-map-rect) | `Rect2()` |
| `bool` | [map_is_custom](#prop-map-is-custom) | `false` |
| `Array[ZoneMapEntry]` | [zone_maps](#prop-zone-maps) | `[]` |
| `Array[StringName]` | [map_hidden_kinds](#prop-map-hidden-kinds) | `[]` |
| `DiscoveryRule` | [map_discovery](#prop-map-discovery) | `DiscoveryRule.AS_PROJECT` |
| `DiscoveryRule` | [map_fog](#prop-map-fog) | `DiscoveryRule.AS_PROJECT` |
| `Array[TravelPointData]` | [travel_points](#prop-travel-points) | `[]` |
| `Array[TravelRoute]` | [travel_routes](#prop-travel-routes) | `[]` |
| `Array[MapLabel]` | [map_labels](#prop-map-labels) | `[]` |
| `MapStyle` | [map_style](#prop-map-style) | `null` |
| `Texture2D` | [map_height_image](#prop-map-height-image) | `null` |
| `Rect2` | [map_height_rect](#prop-map-height-rect) | `Rect2()` |
| `Vector2` | [map_height_range](#prop-map-height-range) | `Vector2.ZERO` |
| `Texture` | [loading_screen_texture_override](#prop-loading-screen-texture-override) |  |
| `SoundSource` | [music_source](#prop-music-source) |  |
| `SoundSource` | [combat_source](#prop-combat-source) |  |
| `SoundSource` | [ambience_source](#prop-ambience-source) |  |
| `WeatherConfig` | [default_weather_config](#prop-default-weather-config) |  |
| `VFXSelectionWeather` | [default_weather](#prop-default-weather) |  |
| `WeatherTable` | [default_weather_table](#prop-default-weather-table) |  |
| `float` | [ground_wet_seconds](#prop-ground-wet-seconds) | `20.0` |
| `float` | [ground_dry_seconds](#prop-ground-dry-seconds) | `240.0` |
| `float` | [ground_snow_seconds](#prop-ground-snow-seconds) | `120.0` |
| `float` | [ground_melt_seconds](#prop-ground-melt-seconds) | `300.0` |
| `float` | [season](#prop-season) | `1.5` |
| `Color` | [ground_tint](#prop-ground-tint) | `Color(1.0, 0.75, 0.45)` |
| `float` | [ground_tint_strength](#prop-ground-tint-strength) | `0.0` |
| `FlightCeiling` | [flight_ceiling](#prop-flight-ceiling) | `FlightCeiling.NONE` |
| `float` | [flight_ceiling_height](#prop-flight-ceiling-height) | `100.0` |
| `TimeConfig` | [time_override](#prop-time-override) |  |
| `SunConfig` | [sun_override](#prop-sun-override) |  |
| `SkyConfig` | [sky_override](#prop-sky-override) |  |
| `EnvironmentConfig` | [environment_override](#prop-environment-override) |  |
| `int` | [last_validated](#prop-last-validated) | `0` |
| `Array[String]` | [validation_warnings](#prop-validation-warnings) | `[]` |

## Methods

| | |
|---|---|
| `void` | [set_default_weather](#method-set-default-weather)( `weather: VFXSelectionWeather` ) |
| `VFXSelectionWeather` | [get_default_weather](#method-get-default-weather)() |
| `WeatherConfig` | [get_weather_config](#method-get-weather-config)() |
| `bool` | [ensure_weather](#method-ensure-weather)() |
| `bool` | [has_default_weather](#method-has-default-weather)() |
| `void` | [clear_default_weather](#method-clear-default-weather)() |
| `void` | [add_unique_entity](#method-add-unique-entity)( `entity_id: int` ) |
| `void` | [remove_unique_entity](#method-remove-unique-entity)( `entity_id: int` ) |
| `bool` | [has_unique_entity](#method-has-unique-entity)( `entity_id: int` ) |
| `void` | [add_unique_interactable](#method-add-unique-interactable)( `interactable_id: int` ) |
| `void` | [remove_unique_interactable](#method-remove-unique-interactable)( `interactable_id: int` ) |
| `bool` | [has_unique_interactable](#method-has-unique-interactable)( `interactable_id: int` ) |
| `void` | [add_spawner](#method-add-spawner)( `spawner_id: int` ) |
| `void` | [remove_spawner](#method-remove-spawner)( `spawner_id: int` ) |
| `bool` | [has_spawner](#method-has-spawner)( `spawner_id: int` ) |
| `void` | [add_trigger_area](#method-add-trigger-area)( `trigger_area_id: int` ) |
| `void` | [remove_trigger_area](#method-remove-trigger-area)( `trigger_area_id: int` ) |
| `bool` | [has_trigger_area](#method-has-trigger-area)( `trigger_area_id: int` ) |
| `void` | [add_encounter](#method-add-encounter)( `encounter_id: int` ) |
| `void` | [remove_encounter](#method-remove-encounter)( `encounter_id: int` ) |
| `bool` | [has_encounter](#method-has-encounter)( `encounter_id: int` ) |
| `Array[String]` | [validate](#method-validate)() |
| `bool` | [save_to_disk](#method-save-to-disk)() |
| `String` | [get_folder_path](#method-get-folder-path)() |
| `int` | [get_unique_object_count](#method-get-unique-object-count)() |
| `String` | [get_summary](#method-get-summary)() |
| `Dictionary` | [get_display_info](#method-get-display-info)() |
| `bool` | [is_properly_configured](#method-is-properly-configured)() |
| `ZoneMapEntry` | [get_zone_map](#method-get-zone-map)( `zone_id: int` ) |
| `void` | [set_zone_map](#method-set-zone-map)( `entry: ZoneMapEntry` ) |
| `Array[StringName]` | [kinds_hidden_on](#method-kinds-hidden-on)( `zone_id: int` ) |
| `void` | [remove_zone_map](#method-remove-zone-map)( `zone_id: int` ) |
| `TravelPointData` | [get_travel_point](#method-get-travel-point)( `point_id: String` ) |
| `PackedStringArray` | [get_travel_point_ids](#method-get-travel-point-ids)() |
| `TravelRoute` | [get_travel_route](#method-get-travel-route)( `route_id: String` ) |
| `String` | [make_travel_route_id](#method-make-travel-route-id)() |
| `MapLabel` | [get_map_label](#method-get-map-label)( `label_id: String` ) |
| `String` | [make_map_label_id](#method-make-map-label-id)() |

## Enumerations

### enum PersistanceLogic {#enum-persistancelogic}

Defines how the world state is handled when the player leaves or saves

- **PERSISTANT** = `0` - State is saved permanently to the save file
- **INSTANCE** = `1` - State is wiped upon exit; only exists while active
- **TIMED_RESET** = `2` - State persists until a specific duration has passed
- **SESSION_ONLY** = `3` - State persists during gameplay but resets on application restart

### enum DiscoveryRule {#enum-discoveryrule}

Does this world follow the project's map discovery (Gameplay Config &gt; Map Discovery) or say its own: On or Off

- **AS_PROJECT** = `0`
- **ON** = `1`
- **OFF** = `2`

### enum FlightCeiling {#enum-flightceiling}

How the ceiling of a flight is measured: there is none, it follows the ground (over a mountain it is higher), or it is one height of the world

- **NONE** = `0`
- **ABOVE_GROUND** = `1`
- **WORLD_HEIGHT** = `2`

## Property descriptions

### String category = "" {#prop-category}

Category/folder for organization

### String scene_path = "" {#prop-scene-path}

Path to the scene file

### PersistanceLogic persistance_logic = PersistanceLogic.PERSISTANT {#prop-persistance-logic}

The logic used to determine if world changes are saved or reset

### float reset_duration = 3600.0 {#prop-reset-duration}

Time in seconds (in-game) before a TIMED_RESET world reverts to default

### bool allow_partial_persistence = false {#prop-allow-partial-persistence}

If true, specific objects like chests remain saved even if enemies/entities reset

### int item_level = 0 {#prop-item-level}

The item level of the loot of this world when a loot rule or table says "World level" (0 = none: the loot falls back to the party level). A starting zone can be level 5, a late dungeon level 40, whatever the level of the player

### Array[int] unique_entities = [] {#prop-unique-entities}

Unique entity IDs present in this world

### Array[int] unique_interactables = [] {#prop-unique-interactables}

Unique interactable IDs present in this world

### Array[int] trigger_areas = [] {#prop-trigger-areas}

Trigger area IDs in this world

### Array[int] encounters = [] {#prop-encounters}

Encounter IDs in this world

### Array[int] spawners = [] {#prop-spawners}

Spawner IDs in this world (UniqueSpawnerData)

### Array[int] zones = [] {#prop-zones}

The zones of this world (ZoneDefinition ids): its named places. Made in the Zones section of the Worlds editor; the terrain tool paints with them

### int default_zone_id = 0 {#prop-default-zone-id}

The zone of the whole map, wherever no zone is painted and no zone volume holds the place (0 = none)

### Texture map_image {#prop-map-image}

Low Quality map image (read-only in editor, for preview)

### Rect2 map_rect = Rect2() {#prop-map-rect}

The area of the world (x, z in meters) that map_image shows: the corner and the size, a square. Set when the map preview is made from the minimap tiles: the minimap square (the one map space of the world). An empty rectangle = the minimap square. The world map window places the picture by it (a picture of your own may cover another area: nudge it with Check my maps over the minimap in the Worlds editor)

### bool map_is_custom = false {#prop-map-is-custom}

The map picture is one you made yourself (a stylized map drawn over the reference sheet): Generate Minimap and Generate Map Preview leave it and map_rect alone. Set map_rect to the area it is drawn over

### Array[ZoneMapEntry] zone_maps = [] {#prop-zone-maps}

The pictures of the zones for the world map (made by Generate Zone Maps on the world scene, files in src/data/worlds/maps/&lt;world id&gt;/): the picture of each zone and the area it covers

### Array[StringName] map_hidden_kinds = [] {#prop-map-hidden-kinds}

The kinds of map marker NOT drawn on the picture of the world (MapMarkerKinds: quest, service, creature ...): a hand-drawn map shows only the kinds it wants. The map of a zone has its own (ZoneMapEntry.hidden_kinds). Set in the Worlds editor &gt; Map markers

### DiscoveryRule map_discovery = DiscoveryRule.AS_PROJECT {#prop-map-discovery}

Map discovery in this world: places start unknown and the player discovers them (zones, placed markers, viewpoints, map items, events). As project = Gameplay Config &gt; Map Discovery. Set in the Worlds editor &gt; Discovery

### DiscoveryRule map_fog = DiscoveryRule.AS_PROJECT {#prop-map-fog}

The map fog in this world (only with map discovery on): the maps are dark where the party has not walked. As project = Gameplay Config &gt; Map Discovery &gt; Map fog

### Array[TravelPointData] travel_points = [] {#prop-travel-points}

The travel points of this world (World map M5): written from its TravelPoint nodes when the world scene is saved in the editor, so other worlds can list them and travel here. Not edited by hand

### Array[TravelRoute] travel_routes = [] {#prop-travel-routes}

The routes of the travel network that start at a point of this world (World map M5): the other end can be in another world. Set in the Worlds editor &gt; Travel

### Array[MapLabel] map_labels = [] {#prop-map-labels}

The labels written on the map of this world (World map M6): the names of seas and mountains, texts on a hand-drawn map. Made and placed in the Worlds editor &gt; Map labels

### MapStyle map_style = null {#prop-map-style}

The look of this world's map picture (World map M6: parchment, painted, contour lines, sepia, darker edges). Null = the project's (Gameplay Config &gt; Map Look &gt; Map style). Set in the Worlds editor &gt; Map look

### Texture2D map_height_image = null {#prop-map-height-image}

The heights of the ground for the contour lines of a map style (world_height.png: 16 bits over red and green), made by Generate Map Preview when the style of this world draws contours. Not edited by hand

### Rect2 map_height_rect = Rect2() {#prop-map-height-rect}

The area of the world (x, z in meters) map_height_image covers: the minimap square

### Vector2 map_height_range = Vector2.ZERO {#prop-map-height-range}

The meters of the lowest (x) and highest (y) value of map_height_image

### Texture loading_screen_texture_override {#prop-loading-screen-texture-override}

The picture of the loading screen while this world loads (empty = the picture of the loading screen)

*Audio*

### SoundSource music_source {#prop-music-source}

The music of the world: a track with its options, or a Music Album (Audio &gt; Music Albums). A zone or a weather can play something else

### SoundSource combat_source {#prop-combat-source}

The music of a fight in this world: a track, or a Combat Music Album. A zone and an encounter can have their own

### SoundSource ambience_source {#prop-ambience-source}

The ambient sound of the world (the wind, the birds): one track with its options. A zone or a weather can play another

*Weather*

### WeatherConfig default_weather_config {#prop-default-weather-config}

The weather this world starts with (a Weather config of the project). Empty = clear weather

### VFXSelectionWeather default_weather {#prop-default-weather}

The old weather selection of a world. The World editor turns it into a Weather config the first time the world is opened; until then it is used as it is

### WeatherTable default_weather_table {#prop-default-weather-table}

A table of weathers instead of one: the weather of the world is picked from it by weight and changes when its time is up (World Configs &gt; Weather Tables). It wins over the default weather above. A zone can have a weather or a table of its own. Empty = the default weather above

*Ground Weather*

### float ground_wet_seconds = 20.0 {#prop-ground-wet-seconds}

Seconds of play the ground takes to get soaked when the weather asks it

### float ground_dry_seconds = 240.0 {#prop-ground-dry-seconds}

Seconds of play the ground takes to dry again

### float ground_snow_seconds = 120.0 {#prop-ground-snow-seconds}

Seconds of play the snow takes to cover the ground

### float ground_melt_seconds = 300.0 {#prop-ground-melt-seconds}

Seconds of play the snow takes to melt

### float season = 1.5 {#prop-season}

The time of the year in this world: 0 spring begins, 1 summer, 2 autumn, 3 winter, 4 spring again (1.5 = the middle of summer). The ground turns with it, and the plants whose shader reads world_season; an event can change it (Set Season)

### Color ground_tint = Color(1.0, 0.75, 0.45) {#prop-ground-tint}

A color the ground is tinted with in this world (autumn orange, a withered gray): the textures are multiplied by it. With a strength above 0 it takes the place of the tint of the season

### float ground_tint_strength = 0.0 {#prop-ground-tint-strength}

How much of the tint shows (0 = none of its own: the ground follows the season)

*Flying*

### FlightCeiling flight_ceiling = FlightCeiling.NONE {#prop-flight-ceiling}

How high anyone can fly in this world (a Flight effect, a flying mount). It is no wall: the way up slows down below it, and who is above it sinks to it. A zone can have its own

### float flight_ceiling_height = 100.0 {#prop-flight-ceiling-height}

The ceiling: meters above the ground, or the height in the world (y)

*Environment Overrides*

### TimeConfig time_override {#prop-time-override}

Override time settings for this world (null = use default)

### SunConfig sun_override {#prop-sun-override}

Override sun settings for this world (null = use default)

### SkyConfig sky_override {#prop-sky-override}

Override sky settings for this world (null = use default)

### EnvironmentConfig environment_override {#prop-environment-override}

Override environment settings for this world (null = use default)

*Validation*

### int last_validated = 0 {#prop-last-validated}

Timestamp of last validation

### Array[String] validation_warnings = [] {#prop-validation-warnings}

Validation warnings from last check

## Method descriptions

### void set_default_weather( weather: VFXSelectionWeather ) {#method-set-default-weather}

Set the default weather for this world

### VFXSelectionWeather get_default_weather() {#method-get-default-weather}

Get the default weather for this world

### WeatherConfig get_weather_config() {#method-get-weather-config}

The weather this world starts with: its Weather config, else the old selection made into one, else null (clear)

### bool ensure_weather() {#method-ensure-weather}

Every world has a weather: a world with none (a new world, or one made before this rule) gets the built-in Clear weather, the no-weather state. Returns true when it changed something (the caller saves the world). A world with a weather table counts as having one

### bool has_default_weather() {#method-has-default-weather}

Check if world has default weather assigned

### void clear_default_weather() {#method-clear-default-weather}

Clear the default weather

### void add_unique_entity( entity_id: int ) {#method-add-unique-entity}

Add reference to a unique entity

### void remove_unique_entity( entity_id: int ) {#method-remove-unique-entity}

Remove reference to a unique entity

### bool has_unique_entity( entity_id: int ) {#method-has-unique-entity}

Check if world references a unique entity

### void add_unique_interactable( interactable_id: int ) {#method-add-unique-interactable}

Add reference to a unique interactable

### void remove_unique_interactable( interactable_id: int ) {#method-remove-unique-interactable}

Remove reference to a unique interactable

### bool has_unique_interactable( interactable_id: int ) {#method-has-unique-interactable}

Check if world references a unique interactable

### void add_spawner( spawner_id: int ) {#method-add-spawner}

Add reference to a spawner

### void remove_spawner( spawner_id: int ) {#method-remove-spawner}

Remove reference to a spawner

### bool has_spawner( spawner_id: int ) {#method-has-spawner}

Check if world references a spawner

### void add_trigger_area( trigger_area_id: int ) {#method-add-trigger-area}

Add reference to a trigger area

### void remove_trigger_area( trigger_area_id: int ) {#method-remove-trigger-area}

Remove reference to a trigger area

### bool has_trigger_area( trigger_area_id: int ) {#method-has-trigger-area}

Check if world references a trigger area

### void add_encounter( encounter_id: int ) {#method-add-encounter}

Add reference to an encounter

### void remove_encounter( encounter_id: int ) {#method-remove-encounter}

Remove reference to an encounter

### bool has_encounter( encounter_id: int ) {#method-has-encounter}

Check if world references an encounter

### Array[String] validate() {#method-validate}

Validate this world data

### bool save_to_disk() {#method-save-to-disk}

Save this WorldData to disk

### String get_folder_path() {#method-get-folder-path}

Get the folder containing this world

### int get_unique_object_count() {#method-get-unique-object-count}

Get total count of unique objects referenced

### String get_summary() {#method-get-summary}

Get a summary of this world data

### Dictionary get_display_info() {#method-get-display-info}

Get display information as dictionary

### bool is_properly_configured() {#method-is-properly-configured}

Check if this world data appears to be properly configured

### ZoneMapEntry get_zone_map( zone_id: int ) {#method-get-zone-map}

The picture of a zone for the world map (null when it has none: the map then shows the zone as a part of the world picture)

### void set_zone_map( entry: ZoneMapEntry ) {#method-set-zone-map}

Puts the picture of a zone in the list (it replaces the one the zone had)

### Array[StringName] kinds_hidden_on( zone_id: int ) {#method-kinds-hidden-on}

The kinds of map marker not drawn on a map: the world picture's (0) or the map of a zone (its picture's entry; none when it has no entry)

### void remove_zone_map( zone_id: int ) {#method-remove-zone-map}

Takes the picture of a zone out of the list

### TravelPointData get_travel_point( point_id: String ) {#method-get-travel-point}

A travel point of this world by its id (null when there is none): what the world scene wrote (WorldData.travel_points)

### PackedStringArray get_travel_point_ids() {#method-get-travel-point-ids}

The ids of the travel points of this world (in the order the scene wrote them)

### TravelRoute get_travel_route( route_id: String ) {#method-get-travel-route}

A route of this world by its id (null when there is none)

### String make_travel_route_id() {#method-make-travel-route-id}

A route id not used in this world yet ("route_1", "route_2" ...)

### MapLabel get_map_label( label_id: String ) {#method-get-map-label}

A map label of this world by its id (null when there is none)

### String make_map_label_id() {#method-make-map-label-id}

A map label id not used in this world yet ("label_1", "label_2" ...). One that was taken out is not given again while a later one is there, so its translation does not land on another label

