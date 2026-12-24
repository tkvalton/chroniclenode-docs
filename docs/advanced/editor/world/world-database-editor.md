<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldDatabaseEditor

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The editor of the Worlds tab (World &gt; Worlds): lists the world scenes with a search bar and a category filter, and edits the properties of the selected world (loading screen, persistence, level, audio, time, sun, sky and weather).

## Variables

| | | |
|---|---|---|
| `WorldZonesSection` | [zones_section](#var-zones-section) |  |
| `Button` | [custom_map_check_button](#var-custom-map-check-button) |  |
| `AcceptDialog` | [custom_map_check_dialog](#var-custom-map-check-dialog) |  |
| `CustomMapCheck` | [custom_map_check](#var-custom-map-check) |  |
| `WorldGroundSection` | [ground_section](#var-ground-section) |  |
| `WorldFlyingSection` | [flying_section](#var-flying-section) |  |
| `WorldMapMarkersSection` | [map_markers_section](#var-map-markers-section) |  |
| `WorldMapDiscoverySection` | [map_discovery_section](#var-map-discovery-section) |  |
| `WorldTravelSection` | [map_travel_section](#var-map-travel-section) |  |
| `WorldMapLabelsSection` | [map_labels_section](#var-map-labels-section) |  |
| `WorldMapStyleSection` | [map_style_section](#var-map-style-section) |  |
| `Array[WorldData]` | [all_worlds](#var-all-worlds) | `[]` |
| `Array[WorldData]` | [filtered_worlds](#var-filtered-worlds) | `[]` |
| `int` | [selected_world_index](#var-selected-world-index) | `-1` |
| `WorldData` | [current_world_data](#var-current-world-data) | `null` |
| `String` | [current_category_filter](#var-current-category-filter) | `""` |
| `ResourceManager` | [resource_manager](#var-resource-manager) |  |
| `DialogManager` | [dialog_manager](#var-dialog-manager) |  |
| `Array[SoundSourceField]` | [sound_fields](#var-sound-fields) | `[]` |
| `OptionButton` | [weather_config_option](#var-weather-config-option) | `null` |
| `OptionButton` | [weather_table_option](#var-weather-table-option) | `null` |

## Methods

| | |
|---|---|
| `void` | [setup_managers](#method-setup-managers)( `p_resource_manager: ResourceManager, p_dialog_manager: DialogManager` ) |
| `void` | [open_custom_map_check](#method-open-custom-map-check)() |
| `String` | [describe_zone_maps](#method-describe-zone-maps)( `world: WorldData` ) *static* |

## Variable descriptions

### WorldZonesSection zones_section {#var-zones-section}

The Zones section (made in code)

### Button custom_map_check_button {#var-custom-map-check-button}

The button of the Map Preview section that opens the check of your own maps over the minimap (made in code), and its window

### AcceptDialog custom_map_check_dialog {#var-custom-map-check-dialog}

*No description yet.*

### CustomMapCheck custom_map_check {#var-custom-map-check}

*No description yet.*

### WorldGroundSection ground_section {#var-ground-section}

*No description yet.*

### WorldFlyingSection flying_section {#var-flying-section}

*No description yet.*

### WorldMapMarkersSection map_markers_section {#var-map-markers-section}

The kinds of map marker each map of the world shows (in the Map Preview section, made in code)

### WorldMapDiscoverySection map_discovery_section {#var-map-discovery-section}

Discovery of the maps (M3): the world's rule for map discovery and the map fog, under Map markers

### WorldTravelSection map_travel_section {#var-map-travel-section}

Travel (World map M5): the travel points of the world and the routes of the travel network from it

### WorldMapLabelsSection map_labels_section {#var-map-labels-section}

Map labels (World map M6): the texts written on the map of the world

### WorldMapStyleSection map_style_section {#var-map-style-section}

*No description yet.*

### Array[WorldData] all_worlds = [] {#var-all-worlds}

*No description yet.*

### Array[WorldData] filtered_worlds = [] {#var-filtered-worlds}

*No description yet.*

### int selected_world_index = -1 {#var-selected-world-index}

*No description yet.*

### WorldData current_world_data = null {#var-current-world-data}

*No description yet.*

### String current_category_filter = "" {#var-current-category-filter}

*No description yet.*

### ResourceManager resource_manager {#var-resource-manager}

*No description yet.*

### DialogManager dialog_manager {#var-dialog-manager}

*No description yet.*

### Array[SoundSourceField] sound_fields = [] {#var-sound-fields}

The music, the combat music and the ambient sound of the world (sound sources), in the place of the old album menu

### OptionButton weather_config_option = null {#var-weather-config-option}

The list of the default weather of the world: a weather of the project (World Configs &gt; Weather), or clear

### OptionButton weather_table_option = null {#var-weather-table-option}

The list of weather tables of the world: a table instead of one weather (World Configs &gt; Weather Tables)

## Method descriptions

### void setup_managers( p_resource_manager: ResourceManager, p_dialog_manager: DialogManager ) {#method-setup-managers}

*No description yet.*

### void open_custom_map_check() {#method-open-custom-map-check}

Opens the check of your own maps for the world that is chosen

### String describe_zone_maps( world: WorldData ) {#method-describe-zone-maps}

The line about the pictures of the zones (how many, which are the world's own)

