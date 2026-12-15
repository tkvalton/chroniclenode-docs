<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MiniMapMarkers

**Inherits:** [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

**Inherited by:** [TagMapMarkers](/advanced/user-interface/hud/tag-map-markers)

The icons of the mini map: the map marker list (MapMarkerRegistry) drawn as Controls over the picture of the mini map camera. A marker's place in the world becomes a point of this layer through the camera: three points of the ground are projected once a frame and every marker after that is a little sum (no projection per marker), so hundreds cost little. Only the markers of the cells the map shows are read (MapMarkerRegistry.markers_in_rect). The icons are drawn, not nodes, so the dark outline of the glyphs shows (the old marks were light decals).

## Description

- **What is drawn:** markers with "on mini map" (their own and their icon's), not hidden, outdoors or in the interior the player is in, one icon per thing (the highest priority), the highest drawn last.
- **Tracked markers** out of range get an arrow on the edge pointing at them. `clamp_to_edge` puts every marker that is off the map on its edge (the old tag layer did that).
- **The player** is the arrow in the middle (the `player` icon, turned to where the player faces).
- **How often:** the camera points every frame, the markers that follow a node move with the registry (10 times a second); this layer redraws every frame while it is visible.
- `world_at(point)` gives the place of the world under a point of the layer: a click on the mini map opens the world map there.
- **Discovery** (M3): markers are drawn as the player knows them (MapMarkerInfo.get_state; hidden ones and creatures in the map fog are left out by the registry), and outdoors the map fog of the

world (MapDiscovery.fog) is drawn under the icons, inside the round edge.

- **Quests and routes** (M4): the areas of the objectives (circles, cut to the edge; a zone an objective asks for is its marker only), the route to the followed target (the part of it outdoors,

or in the interior the player is in; dashed where it is a straight line) and the followed marker with a ring. MapNavigation gives the route; nothing is worked out here.

- **The player's settings** (M6, MapLook): the size of the icons; the route is drawn only while the player wants it; what a marker is to the player as a shape behind it; high contrast darkens the

picture under the icons and puts each on a dark disc with a light edge.

## Properties

| | | |
|---|---|---|
| `Vector2` | [icon_size](#prop-icon-size) | `Vector2(16, 16)` |
| `bool` | [clamp_to_edge](#prop-clamp-to-edge) | `false` |
| `bool` | [tracked_arrows](#prop-tracked-arrows) | `true` |
| `bool` | [round_edge](#prop-round-edge) | `true` |
| `float` | [edge_radius](#prop-edge-radius) | `0.4` |
| `bool` | [show_player](#prop-show-player) | `true` |
| `float` | [player_size](#prop-player-size) | `18.0` |
| `float` | [ground_height](#prop-ground-height) | `0.1` |
| `bool` | [show_fog](#prop-show-fog) | `true` |
| `float` | [fog_radius](#prop-fog-radius) | `0.47` |
| `bool` | [show_areas](#prop-show-areas) | `true` |
| `bool` | [show_route](#prop-show-route) | `true` |
| `Color` | [route_color](#prop-route-color) | `Color(1.0, 0.85, 0.3, 0.95)` |
| `Color` | [area_color](#prop-area-color) | `Color(1.0, 0.82, 0.25, 0.22)` |

## Variables

| | | |
|---|---|---|
| `Camera3D` | [camera](#var-camera) | `null` |
| `MapMarkerRegistry` | [registry](#var-registry) | `null` |
| `MapDiscovery` | [discovery](#var-discovery) | `null` |
| `MapNavigation` | [navigation](#var-navigation) | `null` |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `map_camera: Camera3D, p_registry: Object = null` ) |
| `void` | [refresh](#method-refresh)() |
| `Dictionary` | [get_quest_layers](#method-get-quest-layers)() |
| `bool` | [shows](#method-shows)( `marker: MapMarkerInfo` ) |
| `float` | [icon_side](#method-icon-side)() |
| `bool` | [update_projection](#method-update-projection)() |
| `Vector2` | [screen_of](#method-screen-of)( `ground: Vector2` ) |
| `Vector2` | [world_at](#method-world-at)( `local_point: Vector2` ) |
| `Rect2` | [view_rect](#method-view-rect)() |
| `Array[Dictionary]` | [get_drawn](#method-get-drawn)() |
| `Dictionary` | [get_markers](#method-get-markers)() |
| `PackedVector2Array` | [get_fog_polygon](#method-get-fog-polygon)() |

## Property descriptions

### Vector2 icon_size = Vector2(16, 16) {#prop-icon-size}

The size of an icon (pixels)

### bool clamp_to_edge = false {#prop-clamp-to-edge}

Every marker off the map is shown on its edge (off: only tracked ones, as arrows)

### bool tracked_arrows = true {#prop-tracked-arrows}

A tracked marker out of range gets an arrow on the edge

### bool round_edge = true {#prop-round-edge}

The map is round (its edge is a circle of edge_radius of its size); off: the edge is the rect of the layer

### float edge_radius = 0.4 {#prop-edge-radius}

The radius of the round edge, as a part of the smaller side of the layer (the mini map scene fades its picture out from about 0.43: an arrow at 0.4 stays clear)

### bool show_player = true {#prop-show-player}

Draw the player as an arrow

### float player_size = 18.0 {#prop-player-size}

The size of the player's arrow (pixels)

### float ground_height = 0.1 {#prop-ground-height}

The height of the picture of the mini map in the world (its tile quads lie at 0.1): the markers are put on that ground, so they sit on the picture wherever the camera is

### bool show_fog = true {#prop-show-fog}

Draw the map fog (map discovery) under the icons

### float fog_radius = 0.47 {#prop-fog-radius}

How far out the fog is drawn on a round map, as a part of the smaller side of the layer (the picture fades out from about 0.43)

### bool show_areas = true {#prop-show-areas}

Draw the areas of quest objectives (circles) under the icons

### bool show_route = true {#prop-show-route}

Draw the route to the followed target

### Color route_color = Color(1.0, 0.85, 0.3, 0.95) {#prop-route-color}

The colour of the route and of the areas

### Color area_color = Color(1.0, 0.82, 0.25, 0.22) {#prop-area-color}

*No description yet.*

## Variable descriptions

### Camera3D camera = null {#var-camera}

The camera of the mini map

### MapMarkerRegistry registry = null {#var-registry}

The marker list

### MapDiscovery discovery = null {#var-discovery}

What the player knows of the maps (null = MapDiscovery.current)

### MapNavigation navigation = null {#var-navigation}

Where the player is going (null = MapNavigation.current)

## Method descriptions

### void setup( map_camera: Camera3D, p_registry: Object = null ) {#method-setup}

Sets the layer up with the camera of the mini map and the marker list (null = MapMarkerRegistry.current)

### void refresh() {#method-refresh}

Works out what to draw now (positions through the camera); drawn at the next frame

### Dictionary get_quest_layers() {#method-get-quest-layers}

What the quest layers drew the last time: &#123;"areas": [...], "route": [lines], "target": the followed marker&#125;

### bool shows( marker: MapMarkerInfo ) {#method-shows}

Is a marker drawn on the mini map at all (on the mini map, shown, outdoors or in the player's interior; the party and the corpse always)?

### float icon_side() {#method-icon-side}

The side an icon is drawn with: icon_size in the player's icon size

### bool update_projection() {#method-update-projection}

Works out how the ground of the world (x, z at ground_height) maps onto this layer, from three points projected through the camera. False when the camera cannot see the ground

### Vector2 screen_of( ground: Vector2 ) {#method-screen-of}

The point of this layer that shows a place of the ground (x, z)

### Vector2 world_at( local_point: Vector2 ) {#method-world-at}

The place of the ground (x, z) under a point of this layer (what a click on the mini map means)

### Rect2 view_rect() {#method-view-rect}

The part of the ground (x, z) the layer shows

### Array[Dictionary] get_drawn() {#method-get-drawn}

What was drawn the last time: [&#123;"marker", "at", "edge", "arrow"&#125;]

### Dictionary get_markers() {#method-get-markers}

What was drawn, by the node each marker follows (or the marker when it follows none): &#123;thing: &#123;"marker", "at", ...&#125;&#125;

### PackedVector2Array get_fog_polygon() {#method-get-fog-polygon}

The outline the fog is drawn in (the round edge, or the rect of the layer); empty when no fog is drawn (no fog, indoors, no camera)

