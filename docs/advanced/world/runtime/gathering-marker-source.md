<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# GatheringMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The gathering nodes of the world (objects with a Gather interaction): ore, herbs, wood, fish. The icon is the node's Map icon, else the one its craft school's name says (mining, ore, stone = node_ore; herb, plant, flower = node_herb; wood, lumber, log, tree = node_wood; fish = node_fish; anything else node_ore). A node that is used up is held back until it grows again.

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [update](#method-update)( `node: InteractableObject` ) |
| `StringName` | [node_icon](#method-node-icon)( `school_id: int` ) *static* |
| `StringName` | [node_icon_for_name](#method-node-icon-for-name)( `school_name: String` ) *static* |

## Constants

- `Array[Array]` **SCHOOL_ICONS** = `[` - The icon of a craft school by the words of its name (the first that matches)
- `StringName` **DEFAULT_ICON** = `&"node_ore"` - The icon of a node whose school says nothing

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void update( node: InteractableObject ) {#method-update}

Makes or brings up to date the marker of a gathering node

### StringName node_icon( school_id: int ) {#method-node-icon}

The icon of a craft school by its name (DEFAULT_ICON when its name says nothing)

### StringName node_icon_for_name( school_name: String ) {#method-node-icon-for-name}

The icon a name of a craft school says

