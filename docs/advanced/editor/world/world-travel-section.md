<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldTravelSection

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

**Travel** in the Map Preview section of the Worlds editor (World map M5, fast travel): the travel points of this world and the routes of the travel network that start at them. The points are TravelPoint nodes of the world scene, written into the world (WorldData.travel_points) when the scene is saved; they are listed here to be picked. A route joins a point of this world to a point of this world or of another, one way or both, with a cost (a currency and an amount), a travel time (game minutes), how the player comes to know it (always, with both its points, or only by an event), an optional ride (a Path3D of this world's scene, a mount, a speed) and conditions. Kept in WorldData.travel_routes; whether fast travel is used at all is Gameplay Config &gt; Fast Travel.

## Variables

| | | |
|---|---|---|
| `WorldData` | [world](#var-world) | `null` |
| `Label` | [points_label](#var-points-label) |  |
| `ItemList` | [route_list](#var-route-list) |  |
| `Button` | [add_button](#var-add-button) |  |
| `Button` | [remove_button](#var-remove-button) |  |
| `VBoxContainer` | [fields](#var-fields) |  |
| `Label` | [problems_label](#var-problems-label) |  |
| `Label` | [project_label](#var-project-label) |  |

## Methods

| | |
|---|---|
| `void` | [show_world](#method-show-world)( `new_world: WorldData` ) |
| `TravelRoute` | [get_selected_route](#method-get-selected-route)() |
| `TravelRoute` | [add_route](#method-add-route)() |
| `void` | [remove_selected_route](#method-remove-selected-route)() |
| `void` | [select_route](#method-select-route)( `index: int` ) |

## Signals

### world_changed() {#signal-world-changed}

Something of the world changed: the editor saves the world.

## Constants

- `PackedStringArray` **KNOWN_NAMES** = `["Always", "When both points are known", "Only by an event"]`

## Variable descriptions

### WorldData world = null {#var-world}

*No description yet.*

### Label points_label {#var-points-label}

*No description yet.*

### ItemList route_list {#var-route-list}

*No description yet.*

### Button add_button {#var-add-button}

*No description yet.*

### Button remove_button {#var-remove-button}

*No description yet.*

### VBoxContainer fields {#var-fields}

*No description yet.*

### Label problems_label {#var-problems-label}

*No description yet.*

### Label project_label {#var-project-label}

*No description yet.*

## Method descriptions

### void show_world( new_world: WorldData ) {#method-show-world}

Shows a world (null: nothing can be changed)

### TravelRoute get_selected_route() {#method-get-selected-route}

The route chosen (null when none)

### TravelRoute add_route() {#method-add-route}

Adds a route from the first point of this world (and chooses it)

### void remove_selected_route() {#method-remove-selected-route}

Takes the route chosen out

### void select_route( index: int ) {#method-select-route}

Chooses a route of the list

