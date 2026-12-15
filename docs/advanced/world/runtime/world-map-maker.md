<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapMaker

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What is worked out and written when the pictures of a world's map are made (the buttons Generate Map Preview, Generate Zone Maps and Generate Reference Sheet of the WorldScene): which area each zone's picture covers and how high the camera goes, where the files go and what they are called, and the reference sheet a person who draws a stylized map traces. The camera and the rendering are the WorldScene's; this class has no nodes, so the plan can be checked without a renderer. See docs: World &gt; World map.

## Methods

| | |
|---|---|
| `String` | [minimap_tile_name](#method-minimap-tile-name)( `column: int, row: int` ) *static* |
| `Rect2` | [minimap_tile_rect](#method-minimap-tile-rect)( `map_rect: Rect2, divisions: int, column: int, row: int` ) *static* |
| `Rect2` | [square_on_grid](#method-square-on-grid)( `box: Rect2` ) *static* |
| `Image` | [stitch_tiles](#method-stitch-tiles)( `tiles: Dictionary, divisions: int` ) *static* |
| `Image` | [world_picture_from](#method-world-picture-from)( `stitched: Image, side: int` ) *static* |
| `String` | [save_minimap_info](#method-save-minimap-info)( `world_id: int, map_rect: Rect2, divisions: int, tile_side: int` ) *static* |
| `Dictionary` | [load_minimap_info](#method-load-minimap-info)( `world_id: int` ) *static* |
| `Dictionary` | [load_minimap](#method-load-minimap)( `world_id: int` ) *static* |
| `Array[String]` | [stale_minimap_tiles](#method-stale-minimap-tiles)( `world_id: int, divisions: int` ) *static* |
| `String` | [folder_of](#method-folder-of)( `world_id: int` ) *static* |
| `String` | [slug](#method-slug)( `text: String` ) *static* |
| `String` | [zone_file_name](#method-zone-file-name)( `zone: ZoneDefinition` ) *static* |
| `Rect2` | [square_around](#method-square-around)( `box: Rect2, inside: Rect2 = Rect2()` ) *static* |
| `Array[Dictionary]` | [plan_zone_maps](#method-plan-zone-maps)( `world: WorldData, world_rect: Rect2, terrain: Object, volumes: Array, terrain_top: float` ) *static* |
| `Dictionary` | [bake_heights](#method-bake-heights)( `rect: Rect2, side: int, height_of: Callable` ) *static* |
| `float` | [height_of_color](#method-height-of-color)( `color: Color, low: float, high: float` ) *static* |
| `String` | [save_png](#method-save-png)( `image: Image, world_id: int, file_name: String` ) *static* |
| `Image` | [reference_sheet](#method-reference-sheet)( `base: Image, world_rect: Rect2, zone_map: ZoneMap, side: int` ) *static* |
| `String` | [reference_text](#method-reference-text)( `world: WorldData, world_rect: Rect2, side: int, zone_map: ZoneMap` ) *static* |

## Constants

- `String` **FOLDER** = `"res://src/data/worlds/maps/"` - The folder the pictures of every world go in: one folder for each world (by its id), next to the other data of the worlds
- `float` **MARGIN** = `1.25` - How much room is left round a zone in its picture (1.25 = a quarter more than its box)
- `float` **MIN_SIDE** = `64.0` - The smallest side of a zone picture (metres): a house is not a blur
- `float` **GRID** = `4.0` - The grid a picture's corner sits on (the cell of the zones)
- `float` **OUTDOOR_DEPTH** = `2000.0` - How deep (metres) the camera sees for a zone seen from above the whole world
- `float` **SHEET_LINE** = `100.0` - A line of the reference sheet every this many metres, and a stronger one every this many
- `float` **SHEET_STRONG_LINE** = `500.0`
- `String` **WORLD_FILE** = `"world.png"` - The picture of the world (Generate Map Preview, or the minimap tiles put together)
- `String` **REFERENCE_FILE** = `"world_reference.png"` - The reference sheet and the text of its numbers
- `String` **REFERENCE_TEXT_FILE** = `"world_reference.txt"`
- `String` **MINIMAP_TILE_FILE** = `"minimap_%d_%d.png"` - A tile of the minimap: its column (x, from the west) and its row (z, from the north)
- `String` **MINIMAP_INFO_FILE** = `"minimap.json"` - What the minimap tiles cover: the area, the tiles a side, the pixels of a tile (JSON). The tiles and this file go together: the world picture and the custom map check are made from them
- `int` **MAX_STITCHED** = `8192` - The biggest picture made by putting the tiles together (pixels a side): more is scaled down
- `String` **HEIGHT_FILE** = `"world_height.png"` - The heights of the ground for the contour lines of a map style (World map M6): 16 bits a cell over red (the high byte) and green (the low one)
- `int` **MAX_HEIGHT_SIDE** = `1024` - The biggest picture of the heights (pixels a side)
- `int` **MAX_RAY_HEIGHT_SIDE** = `256` - The biggest picture of the heights of a world without a terrain (each cell is a physics ray)

## Method descriptions

### String minimap_tile_name( column: int, row: int ) {#method-minimap-tile-name}

The file of one minimap tile ("minimap_2_0.png": the third column, the first row)

### Rect2 minimap_tile_rect( map_rect: Rect2, divisions: int, column: int, row: int ) {#method-minimap-tile-rect}

The area of the world (x, z in metres) one minimap tile covers: the map area cut into `divisions` tiles a side. The tiles meet edge to edge, with no gap and no overlap

### Rect2 square_on_grid( box: Rect2 ) {#method-square-on-grid}

The square on the grid of 4 m (the cell of the zones) round a box of the world: its corner on the grid and its side a whole number of cells, holding all of the box. The minimap, the world picture and the zone layer share this area, so a cell of the zones is a whole number of pixels of the minimap and every map is a window on the same metres

### Image stitch_tiles( tiles: Dictionary, divisions: int ) {#method-stitch-tiles}

Puts the tiles of the minimap together: `tiles` maps Vector2i(column, row) to its picture (a missing tile is left a flat colour). Each tile is drawn at the size of the first one

### Image world_picture_from( stitched: Image, side: int ) {#method-world-picture-from}

The picture of the world made from the minimap tiles put together: scaled down to `side` pixels (Map Preview Quality), never up

### String save_minimap_info( world_id: int, map_rect: Rect2, divisions: int, tile_side: int ) {#method-save-minimap-info}

Writes what the minimap tiles cover next to them (the area, the tiles a side, the pixels of a tile). Returns the path ("" when it could not be written)

### Dictionary load_minimap_info( world_id: int ) {#method-load-minimap-info}

What the minimap tiles of a world cover: &#123;"rect": Rect2, "divisions": int, "tile_pixels": int&#125;, or &#123;&#125; when the world has no tiles yet

### Dictionary load_minimap( world_id: int ) {#method-load-minimap}

The minimap of a world put together from its tile files: &#123;"image": Image, "rect": Rect2 (the area it covers), "missing": the number of tiles not found&#125;, or &#123;&#125; when it has no tiles. Reads the PNG files themselves (the editor), not the imported textures

### Array[String] stale_minimap_tiles( world_id: int, divisions: int ) {#method-stale-minimap-tiles}

The tile files in a world's folder that are not tiles of a grid of `divisions` a side (left from a bigger grid): their paths

### String folder_of( world_id: int ) {#method-folder-of}

The folder of a world's pictures

### String slug( text: String ) {#method-slug}

A name safe for a file: lower case words joined by underscores

### String zone_file_name( zone: ZoneDefinition ) {#method-zone-file-name}

The file of a zone's picture: its name then its number ("elderwood_9961001.png"). The number is what makes it the zone's, so two zones with one name do not share a file

### Rect2 square_around( box: Rect2, inside: Rect2 = Rect2() ) {#method-square-around}

The square (a corner on the grid) round a box of the world with the room round it, at least MIN_SIDE; moved inside `inside` when it can be

### Array[Dictionary] plan_zone_maps( world: WorldData, world_rect: Rect2, terrain: Object, volumes: Array, terrain_top: float ) {#method-plan-zone-maps}

What to take a picture of: one dictionary for each zone of the world that has ground AND a map of its own (WorldMapLayers.has_own_map: Auto gives one to a zone with no parent and to an interior; a sub-zone is shown on its parent's map and gets none; the default zone is everywhere, its picture is the map of the world, so it is left out): &#123;zone_id, name, rect (the square of the world), top_y (where the camera is), depth (how far down it sees), interior&#125;. A zone that is only a zone volume (a cave under a hill, a building) is an **interior**: the camera is at the top of the volume so the hill above is not in the picture; every other zone is seen from above the whole world. The floors of an interior share one square (round all of them), so the map does not move when the floor drop-down changes; each floor is seen from the top of its own volumes.

### Dictionary bake_heights( rect: Rect2, side: int, height_of: Callable ) {#method-bake-heights}

The heights of the ground over an area, for the contour lines of a map style: `side` cells a side (each read at its middle), `height_of` (x, z) -&gt; metres (NAN = no ground there: it gets the lowest height). Returns &#123;"image": an RG8 picture (16 bits a cell: red the high byte, green the low one), "low", "high": the metres of 0 and 65535, "found": how many cells had ground&#125;

### float height_of_color( color: Color, low: float, high: float ) {#method-height-of-color}

The height (metres) a cell of a picture of the heights holds, from its colour and the metres of 0 and 65535

### String save_png( image: Image, world_id: int, file_name: String ) {#method-save-png}

Writes a picture as a PNG file in the folder of the world (made if it is not there). Returns the path, or "" when it could not be written

### Image reference_sheet( base: Image, world_rect: Rect2, zone_map: ZoneMap, side: int ) {#method-reference-sheet}

The reference sheet of the world map for someone who draws their own: the picture (or a flat colour) darkened, a line every 100 m (a stronger one every 500 m), the borders of the zones in their colours. A drawing that keeps this size and framing fits the world exactly: the corner of the picture is the corner of `world_rect`, a pixel is `world_rect.size.x / width` metres.

### String reference_text( world: WorldData, world_rect: Rect2, side: int, zone_map: ZoneMap ) {#method-reference-text}

The numbers an artist needs, as text: the area, the size and the scale, the grid, and where each zone is in the picture

