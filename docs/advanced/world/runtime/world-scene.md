<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldScene

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

WorldScene manages all objects within a specific map/scene Handles object discovery, tracking, and provides query methods

## Properties

| | | |
|---|---|---|
| `WorldData` | [world_data](#prop-world-data) |  |
| `TerrainProvider` | [terrain_provider](#prop-terrain-provider) |  |
| `Marker3D` | [party_spawn](#prop-party-spawn) |  |
| `Array[Marker3D]` | [respawn_points](#prop-respawn-points) | `[]` |
| `Callable` | [generate_minimap](#prop-generate-minimap) | `_generate_minimap` |
| `Callable` | [fit_minimap_button](#prop-fit-minimap-button) | `fit_minimap_to_terrain` |
| `float` | [minimap_size](#prop-minimap-size) | `512.0` |
| `Vector2` | [minimap_center](#prop-minimap-center) | `Vector2.ZERO` |
| `int` | [minimap_grid_divisions](#prop-minimap-grid-divisions) | `4` |
| `Vector2i` | [minimap_image_size](#prop-minimap-image-size) | `Vector2i(512, 512)` |
| `MapQuality` | [map_preview_quality](#prop-map-preview-quality) | `MapQuality.MEDIUM` |
| `MapQuality` | [zone_map_quality](#prop-zone-map-quality) | `MapQuality.HIGH` |
| `Callable` | [generate_map_preview_button](#prop-generate-map-preview-button) | `_generate_map_preview` |
| `Callable` | [generate_zone_maps_button](#prop-generate-zone-maps-button) | `_generate_zone_maps` |
| `Callable` | [generate_reference_sheet_button](#prop-generate-reference-sheet-button) | `_generate_reference_sheet` |

## Variables

| | | |
|---|---|---|
| `bool` | [objects_discovered_flag](#var-objects-discovered-flag) | `false` |
| `Callable` | [capture_override](#var-capture-override) | `Callable()` |
| `Callable` | [height_override](#var-height-override) | `Callable()` |

## Methods

| | |
|---|---|
| `Dictionary` | [get_world_objects](#method-get-world-objects)() |
| `bool` | [fit_minimap_to_terrain](#method-fit-minimap-to-terrain)() |
| `int` | [get_minimap_tile_pixels](#method-get-minimap-tile-pixels)() |
| `bool` | [bake_heights](#method-bake-heights)( `force: bool = false` ) |
| `Array[Dictionary]` | [get_zone_map_plan](#method-get-zone-map-plan)() |
| `float` | [get_map_top](#method-get-map-top)() |
| `AABB` | [get_scene_bounds](#method-get-scene-bounds)() |
| `Rect2` | [get_map_rect](#method-get-map-rect)() |
| `Camera3D` | [make_capture_camera](#method-make-capture-camera)( `map_rect: Rect2, top_y: float, depth: float` ) |
| `String` | [get_terrain_surface_type](#method-get-terrain-surface-type)( `target_position: Vector3` ) |
| `Dictionary` | [get_ground_hit](#method-get-ground-hit)( `position: Vector3` ) |
| `int` | [sync_travel_points](#method-sync-travel-points)() |
| `int` | [get_world_id](#method-get-world-id)() |
| `String` | [get_display_name](#method-get-display-name)() |

## Signals

### objects_discovered() {#signal-objects-discovered}

Emitted when object discovery is complete

### object_interacted( interactable: InteractableObject ) {#signal-object-interacted}

Emitted when an object is interacted with

### world_objects_ready() {#signal-world-objects-ready}

Emitted when all world objects have been collected and are ready for registration

### world_scene_ready() {#signal-world-scene-ready}

Emitted when the world scene is fully ready (after _ready() completes)

## Enumerations

### enum MapQuality {#enum-mapquality}

Quality preset for full map preview capture

- **LOW** = `256`
- **MEDIUM** = `512`
- **HIGH** = `1024`
- **ULTRA** = `2048`

## Property descriptions

### WorldData world_data {#prop-world-data}

WorldData reference for this scene

### TerrainProvider terrain_provider {#prop-terrain-provider}

Terrain3D reference for surface detection

### Marker3D party_spawn {#prop-party-spawn}

Party spawn point marker

### Array[Marker3D] respawn_points = [] {#prop-respawn-points}

Respawn/checkpoint points for player death respawning

*Minimap Settings*

### Callable generate_minimap = _generate_minimap {#prop-generate-minimap}

A button of the editor: takes the pictures of the minimap (tiles seen straight from above, files in the maps folder of the world) and makes the picture of the world from them.

### Callable fit_minimap_button = fit_minimap_to_terrain {#prop-fit-minimap-button}

A button of the editor: sets the size and the middle of the minimap to the area of the terrain of this scene, its corner on the grid of 4 m (a world with no terrain keeps the numbers you typed).

### float minimap_size = 512.0 {#prop-minimap-size}

The side of the square of the world the minimap covers (metres; it is cut into grid tiles). This square is the ONE map space of the world: the minimap, the world map picture, the fog of war and the reference sheet all cover it

### Vector2 minimap_center = Vector2.ZERO {#prop-minimap-center}

The middle of the area the minimap covers (x, z in metres). 0, 0 for a world built round the origin; Fit Size to Terrain sets it for a terrain that is not

### int minimap_grid_divisions = 4 {#prop-minimap-grid-divisions}

Number of grid tiles per side (map_size will be divided by this)

### Vector2i minimap_image_size = Vector2i(512, 512) {#prop-minimap-image-size}

The pixels of each tile (a square: the first number is used for both sides)

*Map Preview Settings*

### MapQuality map_preview_quality = MapQuality.MEDIUM {#prop-map-preview-quality}

The size of the picture of the world (the minimap tiles put together, scaled down to this; never up) and of the reference sheet.

### MapQuality zone_map_quality = MapQuality.HIGH {#prop-zone-map-quality}

The size of the picture of each zone (the pictures of the zones for the world map).

### Callable generate_map_preview_button = _generate_map_preview {#prop-generate-map-preview-button}

A button of the editor: makes the picture of the world again from the minimap tiles (it takes the tiles first when there are none, or when the minimap area changed).

### Callable generate_zone_maps_button = _generate_zone_maps {#prop-generate-zone-maps-button}

A button of the editor: makes a picture of every zone of the world for the world map (files in the maps folder of the world).

### Callable generate_reference_sheet_button = _generate_reference_sheet {#prop-generate-reference-sheet-button}

A button of the editor: makes the reference sheet for drawing a stylized map (a grid, the borders of the zones, a text file of the numbers).

## Variable descriptions

### bool objects_discovered_flag = false {#var-objects-discovered-flag}

Whether object discovery has been completed

### Callable capture_override = Callable() {#var-capture-override}

Takes the top-down pictures (rect, side, top_y, depth) -&gt; Image instead of the renderer: empty = the real capture (`_capture_area`). A check without a renderer sets it

### Callable height_override = Callable() {#var-height-override}

Gives the height of the ground (x, z) -&gt; metres (NAN = none) instead of the terrain or physics rays, for the heights of the map style's contour lines. A check sets it

## Method descriptions

### Dictionary get_world_objects() {#method-get-world-objects}

Get world objects from live scene tree at runtime Always collects current instances to ensure we work with actual scene nodes

### bool fit_minimap_to_terrain() {#method-fit-minimap-to-terrain}

Sets the size and the middle of the minimap to the area of the terrain of this scene, so the minimap covers all of it: the square on the grid of 4 m round the terrain (WorldMapMaker.square_on_grid), so its corner is on the cells of the zones. A world with no terrain is not changed: type its size and middle by hand. Says how sharp the tiles will be, so the divisions and the image size can be raised for a big terrain. Returns false when there is nothing to fit to

### int get_minimap_tile_pixels() {#method-get-minimap-tile-pixels}

The pixels of a minimap tile (a square)

### bool bake_heights( force: bool = false ) {#method-bake-heights}

Bakes the heights of the ground over the map area for the contour lines of the map style (World map M6): only when the style of this world (its own, else the project's) draws contours, so a world without them gets no file. From the terrain (its data, no physics: at most 1024 cells a side, Map Preview Quality), else from physics rays down onto the ground (at most 256 a side: slow on a big world). world_height.png in the maps folder of the world, WorldData.map_height_image, map_height_rect and map_height_range. Returns true when the heights were made

### Array[Dictionary] get_zone_map_plan() {#method-get-zone-map-plan}

What Generate Zone Maps takes a picture of (see WorldMapMaker.plan_zone_maps)

### float get_map_top() {#method-get-map-top}

Where the camera goes to see all of the world from above: over the highest ground (or the top of the scene bounds)

### AABB get_scene_bounds() {#method-get-scene-bounds}

Get the bounds of the entire scene (uses same area as minimap)

### Rect2 get_map_rect() {#method-get-map-rect}

The ONE map space of the world (x, z in metres): the square of the minimap (minimap_center, minimap_size). The minimap tiles, the world picture (WorldData.map_rect), the zone pictures, the fog of war and the reference sheet all cover it, so a place of the world is the same place on every map. Fit Size to Terrain puts it round the terrain with its corner on the grid of 4 m (the cell of the zones)

### Camera3D make_capture_camera( map_rect: Rect2, top_y: float, depth: float ) {#method-make-capture-camera}

The camera that takes a top-down picture of an area of the world (a square, x and z in metres): ORTHOGONAL, as wide as the area, at top_y looking straight down and seeing `depth` metres, on the layers of the minimap. Every pixel of its picture is the place of the world below it, whatever the height of the ground there

### String get_terrain_surface_type( target_position: Vector3 ) {#method-get-terrain-surface-type}

The kind of ground at a position (for footsteps): the object under it first, then the terrain.

### Dictionary get_ground_hit( position: Vector3 ) {#method-get-ground-hit}

Updated raycast to return the full result dictionary The ground under a foot at a position, from half a metre above it to a metre below: &#123;"position", "normal", "collider"&#125;, or &#123;&#125; when there is none (for the marks on the ground)

### int sync_travel_points() {#method-sync-travel-points}

Writes the TravelPoint nodes of the scene into the world's data (WorldData.travel_points): what the other worlds read of this one for fast travel. Done when the scene is saved in the editor. Returns how many points it wrote

### int get_world_id() {#method-get-world-id}

Get world ID

### String get_display_name() {#method-get-display-name}

Get world name

