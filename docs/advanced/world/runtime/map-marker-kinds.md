<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapMarkerKinds

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The kinds of map marker: what a marker is about (a quest, a service, a creature ...). The player turns kinds on and off in the world map window (its filters and legend), and the developer turns them off for one map (WorldData.map_hidden_kinds for the world picture, ZoneMapEntry.hidden_kinds for the map of a zone), so a hand-drawn map shows only the kinds it wants. A kind is a plain name: a source of your own can use a kind of its own ("bounty"); it is listed after these with its name made from the id. See docs: World &gt; World map &gt; Markers.

## Methods

| | |
|---|---|
| `String` | [name_of](#method-name-of)( `kind: StringName` ) *static* |
| `int` | [priority_of](#method-priority-of)( `kind: StringName` ) *static* |
| `int` | [layers_of](#method-layers-of)( `kind: StringName` ) *static* |
| `StringName` | [icon_of](#method-icon-of)( `kind: StringName` ) *static* |
| `StringName` | [kind_of_icon](#method-kind-of-icon)( `icon: MapIconDefinition, fallback: StringName = CREATURE` ) *static* |
| `Array[StringName]` | [sorted](#method-sorted)( `kinds: Array` ) *static* |

## Constants

- `StringName` **QUEST** = `&"quest"`
- `StringName` **SERVICE** = `&"service"`
- `StringName` **CREATURE** = `&"creature"`
- `StringName` **GATHERING** = `&"gathering"`
- `StringName` **LOOT** = `&"loot"`
- `StringName` **PLACE** = `&"place"`
- `StringName` **ENTRANCE** = `&"entrance"`
- `StringName` **PARTY** = `&"party"`
- `StringName` **CORPSE** = `&"corpse"`
- `StringName` **MOUNT** = `&"mount"`
- `StringName` **WAYPOINT** = `&"waypoint"` - A waypoint the player put on the map (World map M4)
- `StringName` **TRAVEL** = `&"travel"` - A fast travel point (World map M5: TravelPoint)
- `StringName` **EVENT** = `&"event"` - An event under way (World map M6: a local event with Show on map while running, or one a Map Overlay action showed): EventMarkerSource
- `Array[StringName]` **LIST** = `[QUEST, WAYPOINT, EVENT, SERVICE, PLACE, TRAVEL, ENTRANCE, GATHERING, CREATUR...` - The kinds of the toolkit, in the order the legend and the editor list them
- `Dictionary` **NAMES** = `{` - The name of each kind (shown in the player's language through Localization.t)
- `Dictionary` **PRIORITIES** = `{` - How a marker of each kind ranks when markers meet (one icon per thing, the icon of a group): the highest is drawn
- `Dictionary` **LAYERS** = `{` - The layers of the map a marker of each kind is drawn on (MapMarkerInfo.LAYER_*): a creature, a gathering node or a service is left off the picture of the whole world (too many, too small); they are on the map of a region or an interior and on the mini map (6 = MapMarkerInfo.LAYER_REGION | MapMarkerInfo.LAYER_INTERIOR)
- `Dictionary` **KIND_ICONS** = `{` - The icon of each kind in the legend of the world map and the Worlds editor (a catalog id)
- `Dictionary` **KIND_OF_CATEGORY** = `{` - The kind a group of the map icon catalog stands for (an icon chosen by hand says what the thing is)

## Method descriptions

### String name_of( kind: StringName ) {#method-name-of}

The name of a kind for the player (a kind of your own: its id with capitals)

### int priority_of( kind: StringName ) {#method-priority-of}

How a marker of this kind ranks (0 for a kind of your own)

### int layers_of( kind: StringName ) {#method-layers-of}

The layers a marker of this kind is drawn on (every layer for most kinds)

### StringName icon_of( kind: StringName ) {#method-icon-of}

The icon of a kind in the legend (a kind of your own: the point of interest)

### StringName kind_of_icon( icon: MapIconDefinition, fallback: StringName = CREATURE ) {#method-kind-of-icon}

The kind of an icon of the catalog, by its group (`fallback` when the group stands for no kind)

### Array[StringName] sorted( kinds: Array ) {#method-sorted}

Puts kinds in the order of the legend: the toolkit's first, then the others by name

