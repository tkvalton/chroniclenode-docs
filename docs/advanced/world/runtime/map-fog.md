<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapFog

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The fog of the world map (M3, discovery): which parts of a world the player has explored, as a grid of cells over the one map space of the world (the minimap square: x and z in metres). The party clears it by walking (MapDiscovery reveals a circle round each member a few times a second), a viewpoint or a map item clears the ground of a zone or a circle. The world map and the mini map draw the part not explored darker. It is NOT the fog of war of the world (FogOfWarSystem, which darkens the 3D world itself): this one is only on the maps, costs a byte a cell and is saved with the character.

## Description

- `cells` is one byte a cell (255 = explored); `get_texture()` is a picture of it (white, alpha = how much fog: 255 unexplored, 0 explored) that the maps draw over their pictures.
- A reveal changes only the cells it touches (and the pixels of the picture); the texture is sent again at most once per call of `get_texture()` after a change.
- Saved as the bytes packed (deflate) in base64 with the area and the cell size; a grid saved for another area or cell size is resampled onto the new one when it is loaded.

## Variables

| | | |
|---|---|---|
| `Rect2` | [rect](#var-rect) | `Rect2()` |
| `float` | [cell](#var-cell) | `4.0` |
| `Vector2i` | [size](#var-size) | `Vector2i(MIN_CELLS, MIN_CELLS)` |
| `PackedByteArray` | [cells](#var-cells) | `PackedByteArray()` |
| `int` | [explored_count](#var-explored-count) | `0` |

## Methods

| | |
|---|---|
| `MapFog` | [make](#method-make)( `area: Rect2, cell_size: float = 4.0` ) *static* |
| `void` | [setup](#method-setup)( `area: Rect2, cell_size: float = 4.0` ) |
| `Vector2` | [cell_size](#method-cell-size)() |
| `Vector2i` | [cell_of](#method-cell-of)( `x: float, z: float` ) |
| `bool` | [is_explored](#method-is-explored)( `x: float, z: float` ) |
| `float` | [explored_share](#method-explored-share)() |
| `int` | [reveal_circle](#method-reveal-circle)( `centre: Vector2, radius: float` ) |
| `bool` | [reveal_cell](#method-reveal-cell)( `x: int, y: int` ) |
| `int` | [reveal_rect](#method-reveal-rect)( `area: Rect2` ) |
| `int` | [reveal_where](#method-reveal-where)( `wanted: Callable` ) |
| `int` | [reveal_all](#method-reveal-all)() |
| `void` | [clear](#method-clear)() |
| `ImageTexture` | [get_texture](#method-get-texture)() |
| `Image` | [get_image](#method-get-image)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `MapFog` | [from_save_data](#method-from-save-data)( `data: Dictionary, area: Rect2 = Rect2(), cell_size_wanted: float = 0.0` ) *static* |
| `void` | [copy_from](#method-copy-from)( `other: MapFog` ) |
| `void` | [merge](#method-merge)( `other: MapFog` ) |

## Constants

- `int` **MAX_CELLS** = `1024` - The most cells a side of the grid has (a larger world gets larger cells)
- `int` **MIN_CELLS** = `16` - The fewest cells a side has

## Variable descriptions

### Rect2 rect = Rect2() {#var-rect}

The area of the world (x, z in metres) the grid covers: the map area of the world

### float cell = 4.0 {#var-cell}

The side of a cell (metres)

### Vector2i size = Vector2i(MIN_CELLS, MIN_CELLS) {#var-size}

Cells along each side

### PackedByteArray cells = PackedByteArray() {#var-cells}

One byte a cell: 0 = in the fog, 255 = explored

### int explored_count = 0 {#var-explored-count}

How many cells are explored

## Method descriptions

### MapFog make( area: Rect2, cell_size: float = 4.0 ) {#method-make}

A grid over an area of the world with cells of about `cell_size` metres (larger when the area would need more than MAX_CELLS a side)

### void setup( area: Rect2, cell_size: float = 4.0 ) {#method-setup}

Sets the grid up over an area (everything in the fog)

### Vector2 cell_size() {#method-cell-size}

The side of a cell along x and along z (the grid fits the area exactly)

### Vector2i cell_of( x: float, z: float ) {#method-cell-of}

The cell a place of the world is in (it can be outside the grid)

### bool is_explored( x: float, z: float ) {#method-is-explored}

Is a place of the world explored? Outside the grid counts as explored (there is no map there)

### float explored_share() {#method-explored-share}

How much of the grid is explored (0 to 1)

### int reveal_circle( centre: Vector2, radius: float ) {#method-reveal-circle}

Clears the fog in a circle of the world (x, z, radius in metres). Returns how many cells were newly explored

### bool reveal_cell( x: int, y: int ) {#method-reveal-cell}

Clears the fog of one cell of the grid. True when it was in the fog

### int reveal_rect( area: Rect2 ) {#method-reveal-rect}

Clears the fog in a rect of the world. Returns how many cells were newly explored

### int reveal_where( wanted: Callable ) {#method-reveal-where}

Clears the fog of every cell a test says yes to (`wanted.call(index)`: the index of the cell, y * size.x + x). Returns how many cells were newly explored

### int reveal_all() {#method-reveal-all}

Clears the whole fog

### void clear() {#method-clear}

Puts the whole grid back in the fog

### ImageTexture get_texture() {#method-get-texture}

The picture of the fog: white, its alpha how much fog there is (1 = not explored). The maps draw it over their pictures, placed by `rect`

### Image get_image() {#method-get-image}

The picture as an Image (white, alpha = fog)

### Dictionary to_save_data() {#method-to-save-data}

The grid as data a JSON save can hold

### MapFog from_save_data( data: Dictionary, area: Rect2 = Rect2(), cell_size_wanted: float = 0.0 ) {#method-from-save-data}

A grid from saved data (null when the data is not one). `area` and `cell_size`, when given, are the grid wanted now: a grid saved for another area or cell size is resampled onto it

### void copy_from( other: MapFog ) {#method-copy-from}

Takes what another grid explored (by the middle of each of this grid's cells): the area or the cell size changed

### void merge( other: MapFog ) {#method-merge}

Takes every explored cell of another grid of the same area and size (account-wide discovery merged with a character's)

