<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapLabel

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A text written on the map of a world (World map M6): the name of a sea, a mountain range, a warning on a hand-drawn map. It has a place on the ground (x, z in metres), a look of its own (font, size, colour, outline, angle, spacing) and says on which layers of the map and between which zooms it is shown. Kept in WorldData.map_labels; made in the Worlds editor &gt; Map labels (a click on the map picture places it). WorldMapLabels lays it out with the names of the zones, the world map draws it. See docs: World &gt; World map &gt; Labels.

## Description

The text is translated by the label's own id (`world/<world id>/map_label/<label id>/text`), so labels can be moved in the list or taken out without mixing up translations.

## Properties

| | | |
|---|---|---|
| `String` | [label_id](#prop-label-id) | `""` |
| `String` | [text](#prop-text) | `"":` |
| `Vector2` | [position](#prop-position) | `Vector2.ZERO` |
| `int` | [zone_id](#prop-zone-id) | `0` |
| `int` | [layer_mask](#prop-layer-mask) | `MapMarkerInfo.LAYER_ALL` |
| `float` | [min_view](#prop-min-view) | `0.0` |
| `float` | [max_view](#prop-max-view) | `0.0` |
| `int` | [priority](#prop-priority) | `10` |
| `bool` | [may_move](#prop-may-move) | `false` |
| `Font` | [font](#prop-font) | `null` |
| `int` | [font_size](#prop-font-size) | `22` |
| `bool` | [scales_with_map](#prop-scales-with-map) | `false` |
| `float` | [angle](#prop-angle) | `0.0` |
| `Color` | [color](#prop-color) | `Color(1.0, 1.0, 1.0, 0.92)` |
| `Color` | [outline_color](#prop-outline-color) | `Color(0.0, 0.0, 0.0, 0.85)` |
| `int` | [outline_size](#prop-outline-size) | `4` |
| `int` | [letter_spacing](#prop-letter-spacing) | `0` |
| `bool` | [uppercase](#prop-uppercase) | `false` |

## Methods

| | |
|---|---|
| `bool` | [shows_on_layer](#method-shows-on-layer)( `layer_kind: int, view_width: float` ) |
| `String` | [get_drawn_text](#method-get-drawn-text)() |
| `String` | [describe](#method-describe)() |

## Property descriptions

### String label_id = "" {#prop-label-id}

Its name in the world: the translation is kept by it. Made when the label is added; do not change it once the text is translated

### String text = "": {#prop-text}

What it says. A new line starts a new line on the map

### Vector2 position = Vector2.ZERO {#prop-position}

Where its middle is (x, z in metres: the world's own coordinates)

### int zone_id = 0 {#prop-zone-id}

The zone it belongs to (0 = none): it is shown as the zone is known (not while the zone is undiscovered, faded while it is only heard of), and for a zone of an interior on the map of that interior (its floor) instead of the outdoor maps

*Shown*

### int layer_mask = MapMarkerInfo.LAYER_ALL {#prop-layer-mask}

The layers of the map it is shown on

### float min_view = 0.0 {#prop-min-view}

Shown only while the map shows at least this many metres across (0 = no limit): a big name that goes away when the player zooms in

### float max_view = 0.0 {#prop-max-view}

Shown only while the map shows at most this many metres across (0 = no limit): a small name that appears when the player zooms in

### int priority = 10 {#prop-priority}

Which labels win when there is no room for all of them: the higher one is placed first (the names of zones have 0)

### bool may_move = false {#prop-may-move}

It may be moved a little to keep clear of markers and other labels, and is left out when it would cover another label. Off: it stays exactly where you put it and the others go round it

*Look*

### Font font = null {#prop-font}

Its font (empty = the font of the zone names, Gameplay Config &gt; Map Look). Characters the font does not have are drawn in the interface's font

### int font_size = 22 {#prop-font-size}

The size of the text (pixels, while the whole map is shown)

### bool scales_with_map = false {#prop-scales-with-map}

The text grows as the player zooms in, as if it was written on the map. Off: it keeps its size on the screen

### float angle = 0.0 {#prop-angle}

The angle of the text (degrees, clockwise)

### Color color = Color(1.0, 1.0, 1.0, 0.92) {#prop-color}

The colour of the text

### Color outline_color = Color(0.0, 0.0, 0.0, 0.85) {#prop-outline-color}

The colour of its outline

### int outline_size = 4 {#prop-outline-size}

The width of its outline (pixels, 0 = none)

### int letter_spacing = 0 {#prop-letter-spacing}

More room between the letters (pixels)

### bool uppercase = false {#prop-uppercase}

Written in capitals

## Method descriptions

### bool shows_on_layer( layer_kind: int, view_width: float ) {#method-shows-on-layer}

Is it shown on a map of this layer kind (WorldMapLayers.Kind) showing this much of the world (metres across)?

### String get_drawn_text() {#method-get-drawn-text}

The text as it is drawn (translated; in capitals when it says so)

### String describe() {#method-describe}

One line about it, for the editor's list

