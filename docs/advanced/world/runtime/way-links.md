<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WayLinks

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The links of the navigation that a door (DoorWay) and a platform (PlatformWay) make: on the map of every body size, for the bodies that fit.

## Description

A terrain has a map for each body size it was baked for, and one for those that only walk or only swim; a world without one has a single map for everybody. Where everybody on a map fits, the link is on the usual layer of the navigation (1). Where only some do, it is on the layers of their sizes: each agent asks for the usual layer and the one of its own size (NavigationController). Whoever does not fit finds no way.

## Methods

| | |
|---|---|
| `int` | [layers_of_agent](#method-layers-of-agent)( `size: int, layers: int` ) *static* |
| `Array[RID]` | [maps](#method-maps)() *static* |
| `int` | [layers_for](#method-layers-for)( `map: RID, fits: Array[int], tree: SceneTree` ) *static* |
| `Array[int]` | [sizes_on](#method-sizes-on)( `map: RID, tree: SceneTree` ) *static* |
| `RID` | [make](#method-make)( `map: RID, from: Vector3, to: Vector3, layers: int, both_ways: bool, enter_cost: float = 0.0` ) *static* |

## Constants

- `int` **FIRST_SIZE_LAYER** = `19` - The layers of the five sizes (EntityDefinition.EntityCollisionShape), before those of the keys (DoorWay.FIRST_LOCKED_LAYER)
- `int` **SIZES** = `5`
- `int` **SIZE_LAYERS** = `((1 << SIZES) - 1) << FIRST_SIZE_LAYER`
- `int` **USUAL** = `1 | (1 << (FIRST_SIZE_LAYER + EntityDefinition.EntityCollisionShape.NORMAL))` - What to ask with for somebody of the usual size (a route on the map)

## Method descriptions

### int layers_of_agent( size: int, layers: int ) {#method-layers-of-agent}

The layers an agent of a size asks for, with what it has besides (keys)

### Array[RID] maps() {#method-maps}

The maps that have ground to walk on now

### int layers_for( map: RID, fits: Array[int], tree: SceneTree ) {#method-layers-for}

The layers of a link on a map for the sizes that fit (0 = nobody on this map does)

### Array[int] sizes_on( map: RID, tree: SceneTree ) {#method-sizes-on}

The sizes of those who walk on a map

### RID make( map: RID, from: Vector3, to: Vector3, layers: int, both_ways: bool, enter_cost: float = 0.0 ) {#method-make}

*No description yet.*

