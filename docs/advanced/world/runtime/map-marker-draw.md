<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapMarkerDraw

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

How map markers are drawn, the same on the mini map and the world map: the icon in its colour and its state (Heard of = faded with a dotted ring, Cleared = greyed with a tick), one icon per thing (the highest priority of the markers of one node), groups of markers that crowd together, and the arrow on the edge for a tracked marker that is off the map.

## Description

**Told apart without colour** (M6): with the player setting Map Marker Shapes a marker whose colour says what it is to the player stands on a shape that says the same: friendly a circle, neutral a square, hostile a diamond. With Map High Contrast every icon stands on a dark disc (or that shape, dark) with a light edge.

## Methods

| | |
|---|---|
| `Color` | [state_color](#method-state-color)( `tint: Color, state: int` ) *static* |
| `bool` | [has_backing](#method-has-backing)( `relation: StringName = &""` ) *static* |
| `float` | [ring_scale](#method-ring-scale)( `relation: StringName = &""` ) *static* |
| `PackedVector2Array` | [backing_points](#method-backing-points)( `at: Vector2, side: float, relation: StringName = &""` ) *static* |
| `void` | [draw_backing](#method-draw-backing)( `canvas: CanvasItem, at: Vector2, side: float, tint: Color, state: int, relation: StringName = &""` ) *static* |
| `Color` | [readable](#method-readable)( `color: Color` ) *static* |
| `void` | [draw_icon](#method-draw-icon)( `canvas: CanvasItem, texture: Texture2D, at: Vector2, side: float, tint: Color, state: int, relation: StringName = &""` ) *static* |
| `void` | [draw_arrow](#method-draw-arrow)( `canvas: CanvasItem, at: Vector2, direction: Vector2, tint: Color, length: float = 12.0` ) *static* |
| `void` | [draw_double_line](#method-draw-double-line)( `canvas: CanvasItem, points: PackedVector2Array, color: Color, width: float = 6.0` ) *static* |
| `void` | [draw_count](#method-draw-count)( `canvas: CanvasItem, at: Vector2, side: float, count: int, font: Font, font_size: int` ) *static* |
| `Vector2` | [edge_of_rect](#method-edge-of-rect)( `centre: Vector2, target: Vector2, rect: Rect2, inset: float = 10.0` ) *static* |
| `Vector2` | [edge_of_circle](#method-edge-of-circle)( `centre: Vector2, target: Vector2, radius: float` ) *static* |
| `Array[MapMarkerInfo]` | [one_per_node](#method-one-per-node)( `markers: Array` ) *static* |
| `Array[Dictionary]` | [group_entries](#method-group-entries)( `entries: Array, radius: float` ) *static* |
| `String` | [group_tooltip](#method-group-tooltip)( `markers: Array, most: int = 6` ) *static* |

## Constants

- `float` **HEARD_OF_ALPHA** = `0.5` - How a Heard-of marker is faded
- `Color` **OUTLINE** = `Color(0.07, 0.08, 0.1, 0.95)` - The dark outline of arrows and badges

## Method descriptions

### Color state_color( tint: Color, state: int ) {#method-state-color}

The colour a marker is drawn in by its state

### bool has_backing( relation: StringName = &amp;"" ) {#method-has-backing}

Is something drawn behind an icon (the player's settings: high contrast, or shapes for a marker whose colour says what it is to the player)?

### float ring_scale( relation: StringName = &amp;"" ) {#method-ring-scale}

How much wider a ring round an icon has to be to clear what is behind it (1 = nothing is)

### PackedVector2Array backing_points( at: Vector2, side: float, relation: StringName = &amp;"" ) {#method-backing-points}

The outline of the shape behind an icon of `side` pixels: a circle (friendly, and every icon in high contrast), a square (neutral) or a diamond (hostile)

### void draw_backing( canvas: CanvasItem, at: Vector2, side: float, tint: Color, state: int, relation: StringName = &amp;"" ) {#method-draw-backing}

Draws what is behind an icon: the shape of what it is to the player, and in high contrast a dark ground with a light edge

### Color readable( color: Color ) {#method-readable}

A colour light enough to be read on a dark disc (high contrast): its own hue, lightened until it is half as bright as white

### void draw_icon( canvas: CanvasItem, texture: Texture2D, at: Vector2, side: float, tint: Color, state: int, relation: StringName = &amp;"" ) {#method-draw-icon}

Draws one icon centred at a point (a square of `side` pixels) in its colour and state. `relation` = what it is to the player when its colour says so (MapMarkerInfo.get_relation): its shape with the player setting Map Marker Shapes

### void draw_arrow( canvas: CanvasItem, at: Vector2, direction: Vector2, tint: Color, length: float = 12.0 ) {#method-draw-arrow}

Draws an arrow at a point pointing along a direction (a tracked marker off the map), in a colour with a dark outline

### void draw_double_line( canvas: CanvasItem, points: PackedVector2Array, color: Color, width: float = 6.0 ) {#method-draw-double-line}

Draws a line of points as a double line (a dark line between two thin ones): a route that is told from a plain line without its colour

### void draw_count( canvas: CanvasItem, at: Vector2, side: float, count: int, font: Font, font_size: int ) {#method-draw-count}

Draws the number of a group on the corner of its icon

### Vector2 edge_of_rect( centre: Vector2, target: Vector2, rect: Rect2, inset: float = 10.0 ) {#method-edge-of-rect}

Where a line from `centre` towards `target` leaves a rect (shrunk by `inset`): where an edge arrow stands

### Vector2 edge_of_circle( centre: Vector2, target: Vector2, radius: float ) {#method-edge-of-circle}

Where a line from `centre` towards `target` leaves a circle: the edge of a round mini map

### Array[MapMarkerInfo] one_per_node( markers: Array ) {#method-one-per-node}

One marker per thing: of the markers that follow the same node, the one with the highest priority (markers that follow no node are all kept)

### Array[Dictionary] group_entries( entries: Array, radius: float ) {#method-group-entries}

Groups markers that crowd together on the screen. `entries` are &#123;"marker", "at"&#125; (the point on the screen); a group is &#123;"at": the point of its top marker, "markers": the markers, the top first, "top": the marker drawn&#125;. Markers within `radius` pixels of a group's top marker join it; the highest priority markers start groups first. A grid of cells keeps it fast for hundreds

### String group_tooltip( markers: Array, most: int = 6 ) {#method-group-tooltip}

The text of a group's tooltip: one marker's own text, or how many and the names of the first ones

