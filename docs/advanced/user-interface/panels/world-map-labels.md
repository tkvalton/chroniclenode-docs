<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapLabels

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The texts of the world map (World map M6): the names of the zones and the labels the developer wrote on the map (MapLabel in WorldData.map_labels). WorldMapView gives it what is on the map (`set_entries`), where the markers are (`layout`), and draws what it placed (`draw`).

## Description

- **Where a name stands:** the middle of its zone (ZoneMap.centre_of), or with Gameplay Config &gt; Map Look &gt; Names inside zones the place of the zone farthest from its border

(ZoneMap.name_place_of: never in the hole of a ring or the bay of a C).

- **Room:** the labels are placed one after the other, the highest priority first. One that may move tries the places round its own that clear a marker or a label standing there, the nearest first,

until it covers none; a zone name stays inside its zone if it can. When no place is free it looks closer, between them, and takes the one that covers least of the markers; when it would cover another label it is left out. A label that may not move (the developer's, unless it says so) stays where it was put and the others go round it.

- **Calm:** a label that moved stays there until the better place is clearly free, so names do not jump while creatures walk past them.
- **Cost:** the layout is made again only when the part of the map shown, the markers or the labels changed (`layout` says so), not every frame. Markers and placed labels lie in a grid, so a

label reads what is near it once and tries its places against that. On a very full map, where a layout takes longer than `wait_over_ms`, the labels only move with the map while it is dragged or zoomed, and the layout is made now and then (and once the map rests).

## Variables

| | | |
|---|---|---|
| `Array[Entry]` | [entries](#var-entries) | `[]` |
| `int` | [layouts](#var-layouts) | `0` |
| `float` | [wait_over_ms](#var-wait-over-ms) | `3.0` |

## Methods

| | |
|---|---|
| `void` | [set_entries](#method-set-entries)( `new_entries: Array[Entry], only_zoom: bool = false` ) |
| `Entry` | [make_label_entry](#method-make-label-entry)( `label: MapLabel, fallback: Font, names_font: Font = null, scale: float = 1.0` ) |
| `void` | [set_size](#method-set-size)( `entry: Entry, pixels: float` ) *static* |
| `bool` | [layout](#method-layout)( `to_screen: Callable, area: Rect2, obstacles: Array[Rect2], zone_at: Callable, stamp: int` ) |
| `bool` | [is_waiting](#method-is-waiting)() |
| `void` | [measure](#method-measure)( `entry: Entry, text: String, widest: float = 0.0` ) |
| `int` | [note_font_size](#method-note-font-size)( `entry: Entry` ) *static* |
| `PackedStringArray` | [broken](#method-broken)( `text: String` ) *static* |
| `Array[Rect2]` | [boxes_of](#method-boxes-of)( `size: Vector2, angle: float` ) *static* |
| `Font` | [font_of](#method-font-of)( `font: Font, letter_spacing: int, fallback: Font` ) |
| `void` | [draw](#method-draw)( `canvas: CanvasItem, entry: Entry, lit: Variant = null, plate: Variant = null` ) *static* |
| `Entry` | [entry_at](#method-entry-at)( `point: Vector2` ) |
| `Entry` | [get_entry](#method-get-entry)( `key: String` ) |

## Constants

- `float` **GAP** = `3.0` - The room kept round a label and a marker (pixels)
- `float` **CALM** = `6.0` - How much clearer a better place has to be before a label that moved goes back to it (pixels)
- `int` **WAIT_TIMES** = `10` - How many times as long as it took the next layout waits (an expensive one): at most a tenth of the time goes into them
- `float` **CELL** = `64.0` - The side of a cell of the grids (pixels)
- `float` **OUTSIDE** = `0.06` - What a place outside its zone costs a zone name, as a part of its size it would have to cover of a marker
- `float` **STEP** = `0.0007` - What every place farther down the list costs, as a part of the label's size it would have to cover of a marker: of two places that are as clear the nearer one wins
- `int` **MOST_HEIGHTS** = `8` - How many heights between the markers a label in a crowd tries
- `float` **MOST_COVERED** = `0.04` - A label may cover this part of itself with another label before it is left out
- `float` **WIDEST** = `0.6` - A name wider than this part of the map is written over two lines
- `float` **ICON_SIZE** = `0.9` - The side of the icon before a label (the weather of a zone), as a part of the height of its line
- `float` **NOTE_SIZE** = `0.72` - The size of the note under a label (the levels of a zone), as a part of the size of the label's text

## Variable descriptions

### Array[Entry] entries = [] {#var-entries}

The texts on the map now

### int layouts = 0 {#var-layouts}

How many times the layout was made (the check and the cost read it)

### float wait_over_ms = 3.0 {#var-wait-over-ms}

A layout that took longer than this (milliseconds) is not made at every step while the map moves: the next one waits WAIT_TIMES as long as it took (a usual map takes about one)

## Method descriptions

### void set_entries( new_entries: Array[Entry], only_zoom: bool = false ) {#method-set-entries}

Gives the texts of the map (those that can be shown on it now). They are laid out at the next `layout`. `only_zoom` = the same texts in the size of another zoom: an expensive layout may wait

### Entry make_label_entry( label: MapLabel, fallback: Font, names_font: Font = null, scale: float = 1.0 ) {#method-make-label-entry}

The text of a map label, ready for the map: its look in its own size times `scale`. `fallback` = the interface's font, `names_font` = the font of the zone names (null = the interface's)

### void set_size( entry: Entry, pixels: float ) {#method-set-size}

Sets the size of a text in pixels. Sizes over 24 are drawn from a font size near it and scaled the rest of the way: a text that grows while the player zooms does not ask the font for a new size at every step

### bool layout( to_screen: Callable, area: Rect2, obstacles: Array[Rect2], zone_at: Callable, stamp: int ) {#method-layout}

Places the labels. `to_screen` gives the point of the screen of a place of the ground (Vector2 -&gt; Vector2), `area` the part of the screen the map covers, `obstacles` the rects of the markers, `zone_at` the zone at a point of the screen (Vector2 -&gt; int; an invalid Callable = not asked), `stamp` a number that changes when one of these does. Nothing happens while nothing changed. True when the layout was made

### bool is_waiting() {#method-is-waiting}

True while the labels only move with the map and a layout is still to come: the map has to be drawn again

### void measure( entry: Entry, text: String, widest: float = 0.0 ) {#method-measure}

Measures a label: its lines (a name wider than `widest` pixels is broken over two), its size on the screen and the boxes its tilted text covers. Call it after its text, font and size are set

### int note_font_size( entry: Entry ) {#method-note-font-size}

The size of the letters of the note under a label

### PackedStringArray broken( text: String ) {#method-broken}

A text broken in two at the space nearest its middle (the text as it is when it has none)

### Array[Rect2] boxes_of( size: Vector2, angle: float ) {#method-boxes-of}

The boxes a text of a size covers round its middle, with its angle: a row of small ones along the text, so a tilted name does not claim the empty corners of one big box

### Font font_of( font: Font, letter_spacing: int, fallback: Font ) {#method-font-of}

A font ready for the map: more room between its letters, and the interface's font behind it for the characters it does not have

### void draw( canvas: CanvasItem, entry: Entry, lit: Variant = null, plate: Variant = null ) {#method-draw}

Draws one label where the layout put it. `lit` = in this colour instead of its own (the zone under the mouse); `plate` = a plate in this colour behind it (high contrast; null = none)

### Entry entry_at( point: Vector2 ) {#method-entry-at}

The label under a point of the screen (the one drawn on top; null when none)

### Entry get_entry( key: String ) {#method-get-entry}

The entry of a key ("zone:&lt;id&gt;", "label:&lt;label id&gt;"; null when it is not on the map)

