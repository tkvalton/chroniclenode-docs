<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CustomMapCheck

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The check of a map you drew yourself, in the Worlds editor (Map Preview &gt; Check my maps over the minimap): your picture over the minimap of the world (its tiles put together: the real ground, to scale) at half opacity, so you see at once whether it lines up. The minimap is the guide: every map is a window on the same coordinates (the world's x and z in meters), so a drawing made over the reference sheet fits by itself. When it is a little off, **Move** (meters east and south) and **Scale** (round its middle) nudge the area it covers; **Save** writes it to the world (WorldData.map_rect for the world's picture with Map Is Custom ticked, ZoneMapEntry.rect for a zone picture with Is custom ticked). See docs: World &gt; World map.

## Variables

| | | |
|---|---|---|
| `WorldData` | [world](#var-world) | `null` |
| `Dictionary` | [minimap](#var-minimap) | `{}` |
| `Array[Dictionary]` | [pictures](#var-pictures) | `[]` |
| `int` | [current](#var-current) | `-1` |
| `Rect2` | [original_rect](#var-original-rect) | `Rect2()` |
| `OptionButton` | [picker](#var-picker) |  |
| `Control` | [view](#var-view) |  |
| `SpinBox` | [move_x_spin](#var-move-x-spin) |  |
| `SpinBox` | [move_z_spin](#var-move-z-spin) |  |
| `SpinBox` | [scale_spin](#var-scale-spin) |  |
| `HSlider` | [opacity_slider](#var-opacity-slider) |  |
| `Label` | [rect_label](#var-rect-label) |  |
| `Label` | [status_label](#var-status-label) |  |
| `Button` | [save_button](#var-save-button) |  |
| `Button` | [reset_button](#var-reset-button) |  |

## Methods

| | |
|---|---|
| `Rect2` | [nudge](#method-nudge)( `rect: Rect2, offset: Vector2, scale: float` ) *static* |
| `Array[Dictionary]` | [custom_pictures](#method-custom-pictures)( `world_data: WorldData` ) *static* |
| `void` | [show_world](#method-show-world)( `world_data: WorldData` ) |
| `void` | [select_picture](#method-select-picture)( `index: int` ) |
| `void` | [reset_nudge](#method-reset-nudge)() |
| `Rect2` | [get_nudged_rect](#method-get-nudged-rect)() |
| `void` | [save_rect](#method-save-rect)() |
| `Rect2` | [get_view_world](#method-get-view-world)() |
| `Rect2` | [local_rect_of](#method-local-rect-of)( `world_rect: Rect2` ) |

## Signals

### rect_saved() {#signal-rect-saved}

The area was saved to the world (the editor refreshes what shows it)

## Variable descriptions

### WorldData world = null {#var-world}

*No description yet.*

### Dictionary minimap =  {#var-minimap}

The minimap put together: &#123;"image", "rect"&#125; (&#123;&#125; when the world has no tiles yet)

### Array[Dictionary] pictures = [] {#var-pictures}

The pictures of your own: [&#123;"label", "texture", "rect", "entry" (a ZoneMapEntry, or null for the world's picture)&#125;]

### int current = -1 {#var-current}

The picture being checked (an index of `pictures`, -1 = none) and the area it covered when chosen

### Rect2 original_rect = Rect2() {#var-original-rect}

*No description yet.*

### OptionButton picker {#var-picker}

*No description yet.*

### Control view {#var-view}

*No description yet.*

### SpinBox move_x_spin {#var-move-x-spin}

*No description yet.*

### SpinBox move_z_spin {#var-move-z-spin}

*No description yet.*

### SpinBox scale_spin {#var-scale-spin}

*No description yet.*

### HSlider opacity_slider {#var-opacity-slider}

*No description yet.*

### Label rect_label {#var-rect-label}

*No description yet.*

### Label status_label {#var-status-label}

*No description yet.*

### Button save_button {#var-save-button}

*No description yet.*

### Button reset_button {#var-reset-button}

*No description yet.*

## Method descriptions

### Rect2 nudge( rect: Rect2, offset: Vector2, scale: float ) {#method-nudge}

The area nudged: moved by `offset` (meters, x east and z south) and scaled by `scale` round its middle

### Array[Dictionary] custom_pictures( world_data: WorldData ) {#method-custom-pictures}

The pictures of your own a world has: its picture when Map Is Custom is ticked, and each zone picture with Is custom ticked

### void show_world( world_data: WorldData ) {#method-show-world}

Shows a world: its minimap and its pictures of your own (the first one is chosen)

### void select_picture( index: int ) {#method-select-picture}

Chooses the picture to check

### void reset_nudge() {#method-reset-nudge}

The nudge back to nothing (the area the picture covered when chosen)

### Rect2 get_nudged_rect() {#method-get-nudged-rect}

The area the picture covers with the nudge

### void save_rect() {#method-save-rect}

Writes the nudged area to the world (and saves it): the world's map_rect, or the zone picture's rect

### Rect2 get_view_world() {#method-get-view-world}

The part of the world the view shows: the minimap and the picture for the world's picture, the picture with room round it for a zone's

### Rect2 local_rect_of( world_rect: Rect2 ) {#method-local-rect-of}

Where a rect of the world is in the view

