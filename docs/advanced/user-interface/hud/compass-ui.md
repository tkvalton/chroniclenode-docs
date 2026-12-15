<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CompassUI

**Inherits:** [HUDUIElement](/advanced/user-interface/hud/hudui-element) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The compass bar (World map M4): a bar at the top of the screen that turns with the camera, with the directions (N, NE, E ...), the followed target with its distance (on the edge of the bar when it is behind), the player's waypoints and the markers near the player. It reads the same marker list as the maps (MapMarkerRegistry): the kinds Gameplay Config &gt; Map Quests and Routes &gt; Compass kinds gives, the player's map filters (the legend of the world map), what the player knows (map discovery: hidden markers and creatures in the fog are left out by the registry), the interior the player is in. North is -Z (up on the maps).

## Description

Cost: the markers near the player are read `refresh_seconds` apart (the cells of the marker grid round the player, at most `max_markers` kept, the nearest); every frame only their place on the bar is worked out again from the camera (a few angles). Gameplay Config &gt; Compass turns it on (off by default); the game's HUD gets one made in code when the HUD scene has none. The player can hide it (Show Compass) and chooses the size of its icons and text, shapes behind markers and high contrast (a solid dark bar with light ticks and an edge; MapLook).

## Properties

| | | |
|---|---|---|
| `Vector2` | [bar_size](#prop-bar-size) | `Vector2(520, 34)` |
| `float` | [icon_size](#prop-icon-size) | `18.0` |
| `float` | [refresh_seconds](#prop-refresh-seconds) | `0.2` |
| `int` | [max_markers](#prop-max-markers) | `24` |
| `Color` | [bar_color](#prop-bar-color) | `Color(0.05, 0.05, 0.07, 0.62)` |
| `Color` | [tick_color](#prop-tick-color) | `Color(1.0, 1.0, 1.0, 0.45)` |
| `Color` | [letter_color](#prop-letter-color) | `Color(1.0, 0.95, 0.8, 0.95)` |
| `Color` | [target_color](#prop-target-color) | `Color(1.0, 0.9, 0.45)` |

## Variables

| | | |
|---|---|---|
| `MapMarkerRegistry` | [registry](#var-registry) | `null` |
| `MapNavigation` | [navigation](#var-navigation) | `null` |
| `GameplayConfig` | [config](#var-config) | `null` |
| `Camera3D` | [camera](#var-camera) | `null` |
| `Node3D` | [walker](#var-walker) | `null` |
| `MapMarkerFilters` | [filters](#var-filters) | `null` |
| `int` | [markers_read](#var-markers-read) | `0` |

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `p_system_hub: GameHost.SystemHub` ) |
| `GameplayConfig` | [get_config](#method-get-config)() |
| `MapMarkerRegistry` | [get_registry](#method-get-registry)() |
| `MapNavigation` | [get_navigation](#method-get-navigation)() |
| `void` | [refresh_markers](#method-refresh-markers)() |
| `void` | [place](#method-place)() |
| `float` | [heading_of](#method-heading-of)( `view: Node3D` ) *static* |
| `float` | [bearing](#method-bearing)( `from: Vector3, to: Vector3` ) *static* |
| `String` | [distance_text](#method-distance-text)( `metres: float` ) *static* |
| `Array[Dictionary]` | [get_placed](#method-get-placed)() |
| `Array[Dictionary]` | [get_entries](#method-get-entries)() |

## Property descriptions

### Vector2 bar_size = Vector2(520, 34) {#prop-bar-size}

The size of the bar (pixels)

### float icon_size = 18.0 {#prop-icon-size}

The size of an icon (pixels)

### float refresh_seconds = 0.2 {#prop-refresh-seconds}

Seconds (real time) between two reads of the marker list

### int max_markers = 24 {#prop-max-markers}

The most markers near the player on the bar (the nearest; the target and the waypoints come on top)

### Color bar_color = Color(0.05, 0.05, 0.07, 0.62) {#prop-bar-color}

The colours of the bar, its ticks and letters, and the target

### Color tick_color = Color(1.0, 1.0, 1.0, 0.45) {#prop-tick-color}

*No description yet.*

### Color letter_color = Color(1.0, 0.95, 0.8, 0.95) {#prop-letter-color}

*No description yet.*

### Color target_color = Color(1.0, 0.9, 0.45) {#prop-target-color}

*No description yet.*

## Variable descriptions

### MapMarkerRegistry registry = null {#var-registry}

The marker list read (null = the world container's, else MapMarkerRegistry.current)

### MapNavigation navigation = null {#var-navigation}

Where the player is going (null = the world container's, else MapNavigation.current)

### GameplayConfig config = null {#var-config}

The settings (null = the project's)

### Camera3D camera = null {#var-camera}

The camera the bar turns with (null = the camera of the viewport)

### Node3D walker = null {#var-walker}

Who stands in the middle of the compass (null = the current player)

### MapMarkerFilters filters = null {#var-filters}

The player's map filters (the kinds the player turned off on the world map)

### int markers_read = 0 {#var-markers-read}

How many markers the last read looked at (the test reads it)

## Method descriptions

### void initialize_ui( p_system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the part up with the hub of the game systems

### GameplayConfig get_config() {#method-get-config}

The settings used

### MapMarkerRegistry get_registry() {#method-get-registry}

The marker list read

### MapNavigation get_navigation() {#method-get-navigation}

Where the player is going

### void refresh_markers() {#method-refresh-markers}

Reads the markers near the player again: the kinds of the settings the player shows, drawn (what the player knows), in the player's interior or outdoors, within the range; the nearest kept; the target and the waypoints of the world always

### void place() {#method-place}

Works out where each marker is on the bar for the camera now (cheap: an angle each)

### float heading_of( view: Node3D ) {#method-heading-of}

The way the camera looks (radians: 0 = north, -Z; east, +X, is a quarter turn)

### float bearing( from: Vector3, to: Vector3 ) {#method-bearing}

The bearing from one place to another (radians: 0 = north)

### String distance_text( metres: float ) {#method-distance-text}

A distance for the player: "35 m", "1.2 km"

### Array[Dictionary] get_placed() {#method-get-placed}

What was drawn the last time: [&#123;"marker", "x", "distance", "target", "edge"&#125;]

### Array[Dictionary] get_entries() {#method-get-entries}

The markers on the bar (before the camera): [&#123;"marker", "target"&#125;]

