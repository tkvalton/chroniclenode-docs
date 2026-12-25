<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapRoute

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

A route to the followed target (World map M4): the points of a walkable path on the navigation of the world (NavigationServer3D.map_get_path), its length, and how it was found. MapNavigation works it out now and then (never every frame: when the player or the target moved far enough, the target changed, at most every Gameplay Config &gt; Route interval real seconds); the world map and the mini map draw it, the compass and the screen markers show its length.

## Description

- **Path**: a walkable path reaches the target (within `reach` meters on the ground).
- **Partial**: the path ends short of the target (the target is off the navigation, behind a wall): the path, then a straight last leg.
- **Straight**: no path at all (no navigation baked, or the player off it): a straight line, when Gameplay Config &gt; Route no path says so; else no route (None).

## Variables

| | | |
|---|---|---|
| `Kind` | [kind](#var-kind) | `Kind.NONE` |
| `PackedVector3Array` | [points](#var-points) | `PackedVector3Array()` |
| `PackedInt32Array` | [interiors](#var-interiors) | `PackedInt32Array()` |
| `float` | [length](#var-length) | `0.0` |
| `int` | [walkable_end](#var-walkable-end) | `0` |

## Methods

| | |
|---|---|
| `MapRoute` | [compute](#method-compute)( `map: RID, from: Vector3, to: Vector3, straight_when_none: bool = true, reach: float = 3.0` ) *static* |
| `MapRoute` | [along](#method-along)( `path: PackedVector3Array, from: Vector3, to: Vector3, straight_when_none: bool = true, reach: float = 3.0` ) *static* |
| `PackedVector3Array` | [whole_path](#method-whole-path)( `map: RID, from: Vector3, to: Vector3, layers: int = WayLinks.USUAL` ) *static* |
| `bool` | [has_navigation](#method-has-navigation)( `map: RID` ) *static* |
| `RID` | [navigation_map_of](#method-navigation-map-of)( `node: Node3D` ) *static* |
| `float` | [length_of](#method-length-of)( `line: PackedVector3Array` ) *static* |
| `void` | [clear](#method-clear)() |
| `bool` | [is_empty](#method-is-empty)() |
| `float` | [remaining_from](#method-remaining-from)( `at: Vector3, max_off: float = INF` ) |
| `Array[PackedVector2Array]` | [runs_in](#method-runs-in)( `interior_id: int` ) |

## Enumerations

### enum Kind {#enum-kind}

- **NONE** = `0` - No route
- **PATH** = `1` - A walkable path to the target
- **PARTIAL** = `2` - A path that ends short of the target, then a straight line
- **STRAIGHT** = `3` - A straight line (no walkable path was found)

## Variable descriptions

### Kind kind = Kind.NONE {#var-kind}

How the route was found

### PackedVector3Array points = PackedVector3Array() {#var-points}

The points of the route, from the player to the target (x, y, z in the world)

### PackedInt32Array interiors = PackedInt32Array() {#var-interiors}

The interior each point is in (0 = outdoors): the maps draw the part of the route on the map that is open

### float length = 0.0 {#var-length}

Its length in meters along the points

### int walkable_end = 0 {#var-walkable-end}

Where the walkable part ends (the index of the first point of the straight last leg; points.size() when there is none)

## Method descriptions

### MapRoute compute( map: RID, from: Vector3, to: Vector3, straight_when_none: bool = true, reach: float = 3.0 ) {#method-compute}

Works out a route on a navigation map from one place to another. `straight_when_none`: a straight line when no path is found (else Kind.NONE). `reach`: how near the end of a path has to come to the target (meters on the ground) to be a whole path

### MapRoute along( path: PackedVector3Array, from: Vector3, to: Vector3, straight_when_none: bool = true, reach: float = 3.0 ) {#method-along}

The route along a path that was found (empty = none)

### PackedVector3Array whole_path( map: RID, from: Vector3, to: Vector3, layers: int = WayLinks.USUAL ) {#method-whole-path}

The way from one place to another, however far: NavigationServer3D.map_get_path gives up after 4096 polygons (some 200 m in hills) and ends on the way. For single questions, not for every frame: it looks at all the ground there is when there is no way. `layers`: those of the agent it is for (its size, its keys: WayLinks); else those of a person

### bool has_navigation( map: RID ) {#method-has-navigation}

Is there navigation on a map (a valid map with regions that has been synced at least once)?

### RID navigation_map_of( node: Node3D ) {#method-navigation-map-of}

The navigation map a node walks on: an entity's own navigation agent (the map baked for its size), else the terrain's map for a player, else the world's map

### float length_of( line: PackedVector3Array ) {#method-length-of}

The length of a line of points (meters)

### void clear() {#method-clear}

No route

### bool is_empty() {#method-is-empty}

Is there no route?

### float remaining_from( at: Vector3, max_off: float = INF ) {#method-remaining-from}

The length left from a place on the way (the nearest point of the route to it, then along the route): what the distance shows between two looks at the route. -1 with no route, or when the place is more than `max_off` meters from the route

### Array[PackedVector2Array] runs_in( interior_id: int ) {#method-runs-in}

The points on the ground (x, z) of the part of the route in an interior (0 = outdoors), as runs of points that follow each other: [PackedVector2Array, ...]

