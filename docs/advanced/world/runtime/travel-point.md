<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TravelPoint

**Inherits:** [MapMarker](/advanced/world/runtime/map-marker) < [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

A fast travel point (World map M5): a place the party can travel to from the world map (free travel) and a stop of the travel network (routes set in the Worlds editor &gt; Travel). The party arrives where the node is, facing its forward (-Z). It is a map marker of the kind Travel points (its own icon, `fast_travel` by default), so it is on the mini map and the world map, and map discovery finds it like a placed marker (group Discovery: found by walking near it by default, with its zone, or by events; with map discovery off every point is known). Its Marker Id is the point's name: routes, events (Fast Travel, Add To Map), conditions (Map Discovered, Travel) and the save know it by it, so give every point one.

## Description

When the world scene is saved in the editor its travel points are written into the world's data (WorldData.travel_points), so the other worlds can list them and travel here. Place it in the world scene like a MapMarker (Add Child Node &gt; TravelPoint), on the ground. See docs: World &gt; World map &gt; Fast travel.

## Properties

| | | |
|---|---|---|
| `bool` | [free_travel](#prop-free-travel) | `true:` |
| `bool` | [on_network](#prop-on-network) | `true:` |
| `int` | [cost_override](#prop-cost-override) | `-1` |
| `Array[Condition]` | [conditions](#prop-conditions) | `[]` |

## Methods

| | |
|---|---|
| `void` | [fill](#method-fill)( `marker: MapMarkerInfo, registry: MapMarkerRegistry` ) |
| `TravelPointData` | [to_data](#method-to-data)( `world_id: int = 0` ) |

## Constants

- `StringName` **POINT_GROUP** = `&"travel_points"` - The group every travel point is in while it is in the tree

## Property descriptions

*Travel point*

### bool free_travel = true: {#prop-free-travel}

A destination of free travel (Gameplay Config &gt; Fast Travel &gt; Free travel)

### bool on_network = true: {#prop-on-network}

A stop of the travel network (its routes: Worlds editor &gt; Travel)

### int cost_override = -1 {#prop-cost-override}

What free travel to this point costs (-1 = the project's cost and cost per kilometre: Gameplay Config &gt; Fast Travel)

### Array[Condition] conditions = [] {#prop-conditions}

Who may travel here (all must be met; each is asked with the player as its argument): a quest done, a reputation. Empty = anyone

## Method descriptions

### void fill( marker: MapMarkerInfo, registry: MapMarkerRegistry ) {#method-fill}

Fills a marker of the list from this node (what the PlacedMarkerSource gives the registry) *(from [MapMarker](/advanced/world/runtime/map-marker))*

### TravelPointData to_data( world_id: int = 0 ) {#method-to-data}

The point as data (what WorldData.travel_points keeps and what the game reads of a world that is not loaded)

