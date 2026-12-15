<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapView

**Inherits:** [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The map itself, for the world map window: the picture of the world with the zones laid over it (the shader world_map.gdshader reads the ZoneMap), the names of the zones, the marker of the party, and the mouse: the zone under the mouse lights up (`zone_hovered`), a click on it (`zone_clicked`) is for the window to open its map. `view_uv` is the part of the map that is shown (the whole of it, or the window of a zone). The map is drawn as a square of the shape of the area it covers, in the middle of this control. Everything it needs is given with `set_map`. Every map is a window on the same coordinates (the world's x and z in metres): a picture is placed by the area of the world it covers (`set_map` for the picture of the world, `set_detail` for the picture of the open region or interior), and `view_world` is the part of the world shown. With `layers` (WorldMapLayers) the mouse follows the layers of the map: a zone with a map of its own is the one meant (and clicked into), a sub-zone shown on this map is lit up.

## Description

**Markers** (M2): the window gives the markers of the open map (`set_markers`); they are drawn at their place with their catalog icon and colour, one icon per thing, markers that crowd together as one group with a count (`group_radius`). The mouse over a marker or group gives its tooltip (and `marker_hovered`); a click on an entrance opens its interior (`entrance_clicked`), a click on a group zooms to it (`group_clicked`), a right click on a marker tracks it or stops (`track_toggled`). A tracked marker off the part of the map shown gets an arrow on the edge pointing at it.

**Discovery** (M3): with `discovery` (MapDiscovery; null = the running one) a zone not discovered is drawn dark with no name and cannot be clicked into, a zone heard of has a faded name, and the map fog (`refresh_discovery` gives the shader its picture) darkens the ground the party has not walked. Markers are drawn as what the player knows of them (MapMarkerInfo.get_state).

**Quests and routes** (M4): the window gives the areas of the objectives (`areas`: circles under the icons), the zones objectives ask for (`set_objective_zones`: shaded by the shader), the route to the followed target (`set_route`: a line, dashed where it is straight) and the followed marker (`target_marker`: a double ring). A right click on the map away from the markers asks for a waypoint there (`waypoint_requested`).

**Fast travel** (M5): a left click on a travel point asks the window to travel there (`travel_point_clicked`, when `travel_clicks`); in travel mode the window gives the routes of the network between known points (`set_travel_lines`: a line each, the trip chosen brighter, an arrow on a one-way route) and the place chosen (`travel_target`: a ring).

**The player's map settings** (M6, MapLook): the size of icons and text, whether the route is drawn, high contrast (a calm dark picture, thick light borders, dark plates behind names and icons) and shapes (what a marker is to the player as a circle, square or diamond; travel routes as double lines). They are read when the map is drawn; the window calls `refresh_look` while it is open, which draws the map again only when one of them changed.

## Variables

| | | |
|---|---|---|
| `ZoneMap` | [zone_map](#var-zone-map) | `null` |
| `Texture2D` | [map_texture](#var-map-texture) | `null` |
| `Rect2` | [map_texture_rect](#var-map-texture-rect) | `Rect2()` |
| `Texture2D` | [detail_texture](#var-detail-texture) | `null` |
| `Rect2` | [detail_rect](#var-detail-rect) | `Rect2()` |
| `WorldMapLayers` | [layers](#var-layers) | `null` |
| `Rect2` | [view_uv](#var-view-uv) | `Rect2(0.0, 0.0, 1.0, 1.0):` |
| `Rect2:` | [view_world](#var-view-world) |  |
| `int` | [focus_zone](#var-focus-zone) | `0:` |
| `int` | [hover_zone](#var-hover-zone) | `0` |
| `bool` | [show_names](#var-show-names) | `true` |
| `WorldMapLabels` | [labels](#var-labels) | `WorldMapLabels.new()` |
| `WorldMapOverlays` | [overlays](#var-overlays) | `WorldMapOverlays.new()` |
| `int` | [layer_kind](#var-layer-kind) | `WorldMapLayers.Kind.WORLD:` |
| `MapStyle` | [world_style](#var-world-style) | `null` |
| `bool` | [map_is_custom](#var-map-is-custom) | `false` |
| `bool` | [detail_is_custom](#var-detail-is-custom) | `false` |
| `Texture2D` | [height_texture](#var-height-texture) | `null` |
| `Rect2` | [height_rect](#var-height-rect) | `Rect2()` |
| `Vector2` | [height_range](#var-height-range) | `Vector2.ZERO` |
| `Rect2` | [open_rect](#var-open-rect) | `Rect2()` |
| `Variant` | [party_position](#var-party-position) | `null` |
| `Vector2` | [party_facing](#var-party-facing) | `Vector2(0.0, -1.0)` |
| `float` | [marker_size](#var-marker-size) | `22.0` |
| `float` | [group_radius](#var-group-radius) | `18.0` |
| `Array[MapMarkerInfo]` | [markers](#var-markers) | `[]` |
| `Array[MapMarkerInfo]` | [tracked_markers](#var-tracked-markers) | `[]` |
| `MapMarkerRegistry` | [registry](#var-registry) | `null` |
| `MapMarkerInfo` | [highlighted](#var-highlighted) | `null` |
| `float` | [highlight_time](#var-highlight-time) | `0.0` |
| `Array[Dictionary]` | [areas](#var-areas) | `[]` |
| `Array[int]` | [objective_zones](#var-objective-zones) | `[]` |
| `Array[PackedVector2Array]` | [route_runs](#var-route-runs) | `[]` |
| `bool` | [route_straight](#var-route-straight) | `false` |
| `MapMarkerInfo` | [target_marker](#var-target-marker) | `null` |
| `bool` | [waypoint_clicks](#var-waypoint-clicks) | `true` |
| `Color` | [route_color](#var-route-color) | `Color(1.0, 0.85, 0.3, 0.9)` |
| `Color` | [area_color](#var-area-color) | `Color(1.0, 0.82, 0.25, 0.22)` |
| `Color` | [event_color](#var-event-color) | `Color(1.0, 0.45, 0.2)` |
| `float` | [pulse_time](#var-pulse-time) | `0.0` |
| `MapDiscovery` | [discovery](#var-discovery) | `null` |
| `bool` | [travel_clicks](#var-travel-clicks) | `false` |
| `Array[Dictionary]` | [travel_lines](#var-travel-lines) | `[]` |
| `Variant` | [travel_target](#var-travel-target) | `null` |
| `Color` | [travel_color](#var-travel-color) | `Color(0.5, 0.85, 1.0, 0.75)` |

## Methods

| | |
|---|---|
| `void` | [set_map](#method-set-map)( `p_zone_map: ZoneMap, p_texture: Texture2D, picture_rect: Rect2 = Rect2()` ) |
| `void` | [set_heights](#method-set-heights)( `texture: Texture2D, rect: Rect2, metres: Vector2` ) |
| `MapStyle` | [get_style](#method-get-style)() |
| `bool` | [is_styled](#method-is-styled)() |
| `bool` | [draws_contours](#method-draws-contours)() |
| `void` | [refresh_discovery](#method-refresh-discovery)() |
| `MapDiscovery` | [get_discovery](#method-get-discovery)() |
| `int` | [zone_state_of](#method-zone-state-of)( `zone_id: int` ) |
| `void` | [set_detail](#method-set-detail)( `texture: Texture2D, rect: Rect2, custom: bool = false` ) |
| `Rect2` | [get_map_rect](#method-get-map-rect)() |
| `Vector2` | [uv_at](#method-uv-at)( `local_position: Vector2` ) |
| `Vector2` | [local_of_world](#method-local-of-world)( `x: float, z: float` ) |
| `Vector2` | [world_at](#method-world-at)( `local_position: Vector2` ) |
| `void` | [set_objective_zones](#method-set-objective-zones)( `ids: Array` ) |
| `void` | [set_route](#method-set-route)( `runs: Array[PackedVector2Array], straight: bool = false` ) |
| `void` | [refresh_party](#method-refresh-party)() |
| `float` | [icon_side](#method-icon-side)() |
| `bool` | [refresh_look](#method-refresh-look)() |
| `bool` | [refresh_overlays](#method-refresh-overlays)() |
| `Dictionary` | [icon_of](#method-icon-of)( `icon_id: StringName` ) |
| `void` | [set_markers](#method-set-markers)( `shown: Array, tracked: Array = []` ) |
| `void` | [layout_markers](#method-layout-markers)() |
| `Array[Dictionary]` | [get_marker_groups](#method-get-marker-groups)() |
| `Array[Dictionary]` | [get_arrows](#method-get-arrows)() |
| `Dictionary` | [group_at](#method-group-at)( `local_position: Vector2` ) |
| `Rect2` | [group_world_rect](#method-group-world-rect)( `group: Dictionary` ) |
| `int` | [target_zone_at](#method-target-zone-at)( `local_position: Vector2` ) |
| `void` | [stop_drag](#method-stop-drag)() |
| `bool` | [is_dragging](#method-is-dragging)() |
| `bool` | [click_at](#method-click-at)( `local_position: Vector2, button: MouseButton = MOUSE_BUTTON_LEFT` ) |
| `void` | [hover_at](#method-hover-at)( `local_position: Vector2` ) |
| `void` | [clear_hover](#method-clear-hover)() |
| `bool` | [can_zoom](#method-can-zoom)() |
| `bool` | [is_zoomed_in](#method-is-zoomed-in)() |
| `float` | [get_zoom](#method-get-zoom)() |
| `bool` | [zoom_at](#method-zoom-at)( `local_position: Vector2, factor: float` ) |
| `bool` | [pan_by](#method-pan-by)( `pixels: Vector2` ) |
| `void` | [set_map_labels](#method-set-map-labels)( `list: Array[MapLabel]` ) |
| `void` | [refresh_labels](#method-refresh-labels)() |
| `bool` | [tick_events](#method-tick-events)( `real_seconds: float` ) |
| `bool` | [is_route_drawn](#method-is-route-drawn)() |
| `void` | [set_travel_lines](#method-set-travel-lines)( `lines: Array[Dictionary], target: Variant = null` ) |

## Signals

### zone_hovered( zone_id: int ) {#signal-zone-hovered}

### zone_clicked( zone_id: int ) {#signal-zone-clicked}

### marker_hovered( text: String ) {#signal-marker-hovered}

The mouse is over a marker or a group (its tooltip text), or left them ("")

### entrance_clicked( zone_id: int ) {#signal-entrance-clicked}

A click on an entrance marker: the interior it opens

### group_clicked( world_rect: Rect2 ) {#signal-group-clicked}

A click on a group of markers: the part of the world (x, z) they cover

### track_toggled( marker: MapMarkerInfo ) {#signal-track-toggled}

A right click on a marker: track it or stop

### waypoint_requested( ground: Vector2 ) {#signal-waypoint-requested}

A right click on the map away from the markers: a waypoint at this place of the world (x, z)

### waypoint_clicked( marker: MapMarkerInfo ) {#signal-waypoint-clicked}

A left click on a waypoint (to follow it)

### travel_point_clicked( marker: MapMarkerInfo ) {#signal-travel-point-clicked}

A left click on a travel point (to travel there; only with `travel_clicks`)

### view_moved() {#signal-view-moved}

The player zoomed or moved the map

## Constants

- `Shader` **SHADER** = `preload("res://addons/chroniclenode/assets/shaders/world_map.gdshader")`
- `float` **ZOOM_STEP** = `1.25` - How much closer one step of the mouse wheel goes
- `float` **DRAG_START** = `5.0` - How far the mouse moves with the button down before it is a drag and not a click (pixels)

## Variable descriptions

### ZoneMap zone_map = null {#var-zone-map}

The zones laid over the picture, and the area of the world they (and the picture) cover

### Texture2D map_texture = null {#var-map-texture}

The picture of the world (null = a flat colour)

### Rect2 map_texture_rect = Rect2() {#var-map-texture-rect}

The area of the world (x, z in metres) the picture of the world covers

### Texture2D detail_texture = null {#var-detail-texture}

The picture of the open region or interior (null = none) and the area it covers

### Rect2 detail_rect = Rect2() {#var-detail-rect}

*No description yet.*

### WorldMapLayers layers = null {#var-layers}

The layers of the map (which zones have a map of their own): what the mouse means. Null = the zone under the mouse is the top zone in the world view and the sub-zone of the open zone inside one

### Rect2 view_uv = Rect2(0.0, 0.0, 1.0, 1.0): {#var-view-uv}

The part of the map that is shown, from 0 to 1 over the whole map (a square, as the map is)

### Rect2: view_world {#var-view-world}

The part of the world that is shown (x, z in metres): the same as view_uv, in the world's own coordinates (it stays right when the zone picture changes, from the world to an interior)

### int focus_zone = 0: {#var-focus-zone}

The zone that is open (0 = the whole world is shown): everything outside it is darker

### int hover_zone = 0 {#var-hover-zone}

The zone the mouse is over, as the window treats it: the zone that lights up and that a click opens

### bool show_names = true {#var-show-names}

Draw the names of the zones and the map labels

### WorldMapLabels labels = WorldMapLabels.new() {#var-labels}

The texts on the map: the names of the zones and the map labels, where they were put

### WorldMapOverlays overlays = WorldMapOverlays.new() {#var-overlays}

What the overlays show (the window fills it; `refresh_overlays` draws it)

### int layer_kind = WorldMapLayers.Kind.WORLD: {#var-layer-kind}

The kind of layer the open map is (WorldMapLayers.Kind; the window gives it): which map labels are for it, and no contour lines on an interior's map

### MapStyle world_style = null {#var-world-style}

The picture style of the world (WorldData.map_style; null = the project's: Gameplay Config &gt; Map Look &gt; Map style)

### bool map_is_custom = false {#var-map-is-custom}

The picture of the world was drawn by hand (WorldData.map_is_custom): the style leaves it alone unless it says so

### bool detail_is_custom = false {#var-detail-is-custom}

The picture of the open region or interior was drawn by hand (its ZoneMapEntry is custom)

### Texture2D height_texture = null {#var-height-texture}

The heights of the ground for the contour lines of the style (WorldData.map_height_image), the area they cover (x, z) and the metres of their lowest and highest value

### Rect2 height_rect = Rect2() {#var-height-rect}

*No description yet.*

### Vector2 height_range = Vector2.ZERO {#var-height-range}

*No description yet.*

### Rect2 open_rect = Rect2() {#var-open-rect}

The part of the world (x, z) the open map shows when it is not zoomed in (the window gives it): a text that grows with the map has its own size then

### Variant party_position = null {#var-party-position}

Where the party is (x, y, z in the world), or null; and the way it faces (a direction on the ground: x, z)

### Vector2 party_facing = Vector2(0.0, -1.0) {#var-party-facing}

*No description yet.*

### float marker_size = 22.0 {#var-marker-size}

The side of a marker's icon (pixels; `icon_side` is the side in the player's icon size)

### float group_radius = 18.0 {#var-group-radius}

Markers closer than this on the screen (pixels) are drawn as one group with a count

### Array[MapMarkerInfo] markers = [] {#var-markers}

The markers drawn: the window gives those of the open map, already filtered

### Array[MapMarkerInfo] tracked_markers = [] {#var-tracked-markers}

The tracked markers, wherever they are: one off the part of the map shown gets an arrow on its edge

### MapMarkerRegistry registry = null {#var-registry}

Where the pictures of the markers come from (their catalog icons)

### MapMarkerInfo highlighted = null {#var-highlighted}

The marker the search found: drawn with a ring while highlight_time is above 0 (the window counts it down)

### float highlight_time = 0.0 {#var-highlight-time}

*No description yet.*

### Array[Dictionary] areas = [] {#var-areas}

The areas of objectives drawn under the icons: [&#123;"ground": Vector2 (x, z), "radius": metres, "lit": the followed one&#125;]

### Array[int] objective_zones = [] {#var-objective-zones}

The zones objectives ask for (shaded by the shader)

### Array[PackedVector2Array] route_runs = [] {#var-route-runs}

The route to the followed target: runs of points of the ground (x, z) drawn on this map, and whether it is a straight line (no walkable path)

### bool route_straight = false {#var-route-straight}

*No description yet.*

### MapMarkerInfo target_marker = null {#var-target-marker}

The followed marker (drawn with a double ring)

### bool waypoint_clicks = true {#var-waypoint-clicks}

A right click away from the markers asks for a waypoint

### Color route_color = Color(1.0, 0.85, 0.3, 0.9) {#var-route-color}

The colour of the route and of the areas

### Color area_color = Color(1.0, 0.82, 0.25, 0.22) {#var-area-color}

*No description yet.*

### Color event_color = Color(1.0, 0.45, 0.2) {#var-event-color}

The colour of the rings of the events under way (M6: markers of the kind Events)

### float pulse_time = 0.0 {#var-pulse-time}

The clock of the pulsing rings of the events (real seconds: they pulse while the game is paused). The window moves it (tick_events)

### MapDiscovery discovery = null {#var-discovery}

What the player knows of the maps (null = MapDiscovery.current; none running = everything known, no fog)

### bool travel_clicks = false {#var-travel-clicks}

A left click on a travel point is for fast travel (`travel_point_clicked`; M5)

### Array[Dictionary] travel_lines = [] {#var-travel-lines}

The routes of the travel network drawn: [&#123;"a": Vector2, "b": Vector2 (x, z), "lit": on the trip chosen, "one_way": from a to b only&#125;]

### Variant travel_target = null {#var-travel-target}

The place chosen to travel to (x, z: a ring), or null

### Color travel_color = Color(0.5, 0.85, 1.0, 0.75) {#var-travel-color}

The colour of the routes of the network

## Method descriptions

### void set_map( p_zone_map: ZoneMap, p_texture: Texture2D, picture_rect: Rect2 = Rect2() ) {#method-set-map}

Gives the map its zones, its picture and the area it shows. The whole map is shown, no zone is open. `picture_rect` is the area of the world the picture covers (empty = the area of the zones)

### void set_heights( texture: Texture2D, rect: Rect2, metres: Vector2 ) {#method-set-heights}

Gives the heights of the ground for the contour lines of the style: a picture of them (16 bits over red and green; null = none), the area of the world it covers and the metres of its lowest and highest value (WorldData.map_height_image, map_height_rect, map_height_range)

### MapStyle get_style() {#method-get-style}

The picture style drawn now: the world's own, else the project's (null = none)

### bool is_styled() {#method-is-styled}

Is a picture style drawn now (a style that changes something)?

### bool draws_contours() {#method-draws-contours}

Are contour lines drawn now (a style with contours, the heights of the world, a map that is not an interior's)?

### void refresh_discovery() {#method-refresh-discovery}

What the player knows changed (a zone discovered, the fog cleared): the zones not discovered and the fog are drawn again

### MapDiscovery get_discovery() {#method-get-discovery}

The discovery the map follows: its own, else the running one

### int zone_state_of( zone_id: int ) {#method-zone-state-of}

What the player knows of a zone (Discovered without discovery)

### void set_detail( texture: Texture2D, rect: Rect2, custom: bool = false ) {#method-set-detail}

Puts the picture of the open region or interior over the picture of the world, where it covers (null = none). `custom` = it was drawn by hand (a style leaves it alone unless it says so)

### Rect2 get_map_rect() {#method-get-map-rect}

The square of the control the map is drawn in

### Vector2 uv_at( local_position: Vector2 ) {#method-uv-at}

The place of the whole map (uv from 0 to 1) that a place of this control shows (outside the map is below 0 or above 1)

### Vector2 local_of_world( x: float, z: float ) {#method-local-of-world}

Where a place of the world is in this control (it can be outside the control)

### Vector2 world_at( local_position: Vector2 ) {#method-world-at}

The place of the world (x, z) under a place of this control

### void set_objective_zones( ids: Array ) {#method-set-objective-zones}

Gives the zones objectives ask for (shaded); the shader's marks are made again only when they changed

### void set_route( runs: Array[PackedVector2Array], straight: bool = false ) {#method-set-route}

Gives the route to draw: runs of points of the ground, straight or walkable

### void refresh_party() {#method-refresh-party}

Draws the marker of the party again (it moved)

### float icon_side() {#method-icon-side}

The side an icon is drawn with: marker_size in the player's icon size

### bool refresh_look() {#method-refresh-look}

The player's map settings changed? Then the map is drawn again with them (the window asks while it is open). True when they did. The picture style (developer config) is looked at too

### bool refresh_overlays() {#method-refresh-overlays}

Draws again what the overlays show when it changed (the window calls it after filling `overlays`; the look calls it when a switch changed). True when something changed

### Dictionary icon_of( icon_id: StringName ) {#method-icon-of}

The picture and colour of a map icon by its id (&#123;&#125; when there is none): the project's catalog, else the toolkit's own icon

### void set_markers( shown: Array, tracked: Array = [] ) {#method-set-markers}

Gives the markers to draw (those of the open map) and the tracked ones (wherever they are)

### void layout_markers() {#method-layout-markers}

Works out the groups and the arrows of the markers for the part of the map shown now: what is drawn and what the mouse finds

### Array[Dictionary] get_marker_groups() {#method-get-marker-groups}

The groups drawn the last time: [&#123;"at": the point in this control, "markers": the markers, the top first, "top": the marker drawn&#125;]

### Array[Dictionary] get_arrows() {#method-get-arrows}

The arrows of the tracked markers drawn the last time: [&#123;"marker", "at", "towards"&#125;]

### Dictionary group_at( local_position: Vector2 ) {#method-group-at}

The group under a point of this control (empty when none)

### Rect2 group_world_rect( group: Dictionary ) {#method-group-world-rect}

The part of the world (x, z) the markers of a group cover, with room round it

### int target_zone_at( local_position: Vector2 ) {#method-target-zone-at}

Which zone the mouse means, for a zone found at a place: in the world view the top zone of the place (its sub-zones come when it is opened); inside a zone the sub-zone of it that holds the place (or the zone itself on its own ground); 0 outside of everything

### void stop_drag() {#method-stop-drag}

Lets go of the map (the button came up, the window closed)

### bool is_dragging() {#method-is-dragging}

Is the map being dragged?

### bool click_at( local_position: Vector2, button: MouseButton = MOUSE_BUTTON_LEFT ) {#method-click-at}

A click at a point of this control: on a marker, on a zone (left), on the ground (right: a waypoint). True when it was for something

### void hover_at( local_position: Vector2 ) {#method-hover-at}

The mouse (or the gamepad cursor) is over a point of this control: the zone and the marker there light up

### void clear_hover() {#method-clear-hover}

Nothing is under the mouse

### bool can_zoom() {#method-can-zoom}

Can the player zoom and move this map (Gameplay Config &gt; Map Look; the window gave the part the open map shows)?

### bool is_zoomed_in() {#method-is-zoomed-in}

Is a part of the open map shown, so there is something to drag?

### float get_zoom() {#method-get-zoom}

How many times closer than the whole open map it is shown now (1 = all of it)

### bool zoom_at( local_position: Vector2, factor: float ) {#method-zoom-at}

Shows the map `factor` times closer (below 1: farther) with the place under a point of this control staying where it is, inside the open map and no closer than Map zoom most. The whole map when it is zoomed out all the way. True when the map moved

### bool pan_by( pixels: Vector2 ) {#method-pan-by}

Moves the map by pixels of this control (to the right: what lies to the left comes in), not past the edge of the open map. True when it moved

### void set_map_labels( list: Array[MapLabel] ) {#method-set-map-labels}

Gives the map labels of the world (WorldData.map_labels)

### void refresh_labels() {#method-refresh-labels}

Brings the texts of the map up to date: which there are (the open map, what the player knows, the language, the settings, the zoom) and where they stand (the markers, the part shown). Does nothing while nothing changed. Drawing the map does this; a check calls it

### bool tick_events( real_seconds: float ) {#method-tick-events}

Moves the clock of the pulsing rings of the events by real seconds, and draws them again when there are any. True when some are drawn

### bool is_route_drawn() {#method-is-route-drawn}

Is there a route to draw (one was given and the player wants it)?

### void set_travel_lines( lines: Array[Dictionary], target: Variant = null ) {#method-set-travel-lines}

Gives the routes of the travel network to draw and the place chosen (null = none)

