<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapLabelsSection

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

**Map labels** in the Map Preview section of the Worlds editor (World map M6): the texts written on the map of this world (MapLabel: the name of a sea, a mountain range, a warning on a hand-drawn map). Add a label and click on the map picture where it belongs; drag a label to move it, click one to choose it. Its text, the layers and zooms it is shown on and its look are the fields below. The picture is the world's own, the minimap when the world has none, or the picture of a zone. Kept in WorldData.map_labels. How the names of zones look is Gameplay Config &gt; Map Look.

## Variables

| | | |
|---|---|---|
| `WorldData` | [world](#var-world) | `null` |
| `OptionButton` | [map_option](#var-map-option) |  |
| `ItemList` | [label_list](#var-label-list) |  |
| `Button` | [add_button](#var-add-button) |  |
| `Button` | [remove_button](#var-remove-button) |  |
| `Button` | [place_button](#var-place-button) |  |
| `Control` | [view](#var-view) |  |
| `Label` | [place_label](#var-place-label) |  |
| `VBoxContainer` | [fields](#var-fields) |  |
| `Array[Dictionary]` | [pictures](#var-pictures) | `[]` |

## Methods

| | |
|---|---|
| `void` | [show_world](#method-show-world)( `new_world: WorldData` ) |
| `MapLabel` | [get_selected_label](#method-get-selected-label)() |
| `MapLabel` | [add_label](#method-add-label)() |
| `void` | [remove_selected_label](#method-remove-selected-label)() |
| `void` | [select_label](#method-select-label)( `index: int` ) |
| `Rect2` | [get_view_world](#method-get-view-world)() |
| `Rect2` | [get_picture_rect](#method-get-picture-rect)() |
| `Vector2` | [world_at](#method-world-at)( `point: Vector2` ) |
| `Vector2` | [local_of](#method-local-of)( `ground: Vector2` ) |
| `void` | [place_selected](#method-place-selected)( `ground: Vector2` ) |
| `int` | [label_at](#method-label-at)( `point: Vector2` ) |

## Signals

### world_changed() {#signal-world-changed}

Something of the world changed: the editor saves the world.

## Constants

- `float` **GAME_SIDE** = `600.0` - The side of the map in the game's window the sizes are meant for: the labels on the picture here are drawn to that scale
- `PackedStringArray` **LAYER_NAMES** = `["World", "Region", "Interior"]`

## Variable descriptions

### WorldData world = null {#var-world}

*No description yet.*

### OptionButton map_option {#var-map-option}

*No description yet.*

### ItemList label_list {#var-label-list}

*No description yet.*

### Button add_button {#var-add-button}

*No description yet.*

### Button remove_button {#var-remove-button}

*No description yet.*

### Button place_button {#var-place-button}

*No description yet.*

### Control view {#var-view}

*No description yet.*

### Label place_label {#var-place-label}

*No description yet.*

### VBoxContainer fields {#var-fields}

*No description yet.*

### Array[Dictionary] pictures = [] {#var-pictures}

The pictures that can be shown: [&#123;"texture": Texture2D or null, "rect": the area of the world&#125;]

## Method descriptions

### void show_world( new_world: WorldData ) {#method-show-world}

Shows a world (null: nothing can be changed)

### MapLabel get_selected_label() {#method-get-selected-label}

The label chosen (null when none)

### MapLabel add_label() {#method-add-label}

Adds a label in the middle of the picture and chooses it; the next click on the picture places it

### void remove_selected_label() {#method-remove-selected-label}

Takes the label chosen out

### void select_label( index: int ) {#method-select-label}

Chooses a label of the list

### Rect2 get_view_world() {#method-get-view-world}

The part of the world the picture shows

### Rect2 get_picture_rect() {#method-get-picture-rect}

The part of the view the picture is drawn in

### Vector2 world_at( point: Vector2 ) {#method-world-at}

The place of the world (x, z) under a point of the view

### Vector2 local_of( ground: Vector2 ) {#method-local-of}

Where a place of the world (x, z) is in the view

### void place_selected( ground: Vector2 ) {#method-place-selected}

Puts the label chosen at a place of the world (x, z)

### int label_at( point: Vector2 ) {#method-label-at}

The label of the list under a point of the view (-1 = none)

