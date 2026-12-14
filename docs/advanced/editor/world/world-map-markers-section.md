<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapMarkersSection

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

**Map markers** in the Map Preview section of the Worlds editor: which kinds of map marker (quests, services, creatures ...) each map of this world shows in the game's world map. Pick the map (the picture of the world, or the picture of a zone: its ZoneMapEntry) and untick the kinds it should not show: a hand-drawn map shows only what it wants. It is the developer's choice; the player can also hide kinds in the world map's legend. Kept in WorldData.map_hidden_kinds and ZoneMapEntry.hidden_kinds. A zone map with no picture entry (not generated yet) cannot have its own list.

## Variables

| | | |
|---|---|---|
| `WorldData` | [world](#var-world) | `null` |
| `OptionButton` | [map_option](#var-map-option) |  |
| `GridContainer` | [kinds_box](#var-kinds-box) |  |
| `Label` | [hint](#var-hint) |  |

## Methods

| | |
|---|---|
| `void` | [show_world](#method-show-world)( `new_world: WorldData` ) |
| `int` | [selected_map](#method-selected-map)() |
| `void` | [select_map](#method-select-map)( `zone_id: int` ) |
| `Array[StringName]` | [hidden_kinds](#method-hidden-kinds)() |
| `void` | [set_kind_shown](#method-set-kind-shown)( `kind: StringName, shown: bool` ) |

## Signals

### world_changed() {#signal-world-changed}

Something of the world changed: the editor saves the world.

## Variable descriptions

### WorldData world = null {#var-world}

*No description yet.*

### OptionButton map_option {#var-map-option}

*No description yet.*

### GridContainer kinds_box {#var-kinds-box}

*No description yet.*

### Label hint {#var-hint}

*No description yet.*

## Method descriptions

### void show_world( new_world: WorldData ) {#method-show-world}

Shows a world (null: nothing can be changed). The map chosen stays when it is still there

### int selected_map() {#method-selected-map}

The map chosen: 0 = the world picture, else the zone of its zone map

### void select_map( zone_id: int ) {#method-select-map}

Chooses a map (0 = the world picture)

### Array[StringName] hidden_kinds() {#method-hidden-kinds}

The kinds the map chosen hides

### void set_kind_shown( kind: StringName, shown: bool ) {#method-set-kind-shown}

Shows or hides a kind on the map chosen, and saves the world

