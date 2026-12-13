<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlacementStyle

**Inherits:** [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EvenCirclePlacement](/advanced/shared-systems/random-styles/even-circle-placement), [PoissonDiskPlacement](/advanced/shared-systems/random-styles/poisson-disk-placement)

The family of the placement styles: random points in a circle on the ground (y = 0) around the origin. `points` makes a batch (a group that spawns together, the items of one drop); `next_point` adds one point to the batch that is going on (a spawner that places one thing at a time). The base spreads the points evenly over the circle, each on its own (Even circle). The caller moves, scales (an ellipse) and drops the points on the ground. A null style is the caller's default (Even circle, except where the caller says otherwise, such as the ring of dropped items).

## Methods

| | |
|---|---|
| `StringName` | [get_family](#method-get-family)() |
| `Array[Vector3]` | [points](#method-points)( `rng: RandomStream, count: int, radius: float, state: Dictionary` ) |
| `Vector3` | [next_point](#method-next-point)( `rng: RandomStream, radius: float, _state: Dictionary` ) |
| `void` | [begin_batch](#method-begin-batch)( `_state: Dictionary` ) |
| `Array[Vector3]` | [points_with](#method-points-with)( `style: PlacementStyle, rng: RandomStream, count: int, radius: float, state: Dictionary` ) *static* |
| `Vector3` | [next_point_with](#method-next-point-with)( `style: PlacementStyle, rng: RandomStream, radius: float, state: Dictionary` ) *static* |

## Method descriptions

### StringName get_family() {#method-get-family}

The family of the style: RandomStyles.CHANCE, PICK, VALUE or PLACEMENT (the family bases set it) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Array[Vector3] points( rng: RandomStream, count: int, radius: float, state: Dictionary ) {#method-points}

A batch of `count` points inside a circle of `radius` (a new batch: what an earlier batch placed is forgotten)

### Vector3 next_point( rng: RandomStream, radius: float, _state: Dictionary ) {#method-next-point}

One more point of the batch that is going on

### void begin_batch( _state: Dictionary ) {#method-begin-batch}

Starts a new batch (a style that keeps its points apart forgets the earlier ones)

### Array[Vector3] points_with( style: PlacementStyle, rng: RandomStream, count: int, radius: float, state: Dictionary ) {#method-points-with}

A batch with a style, or Even circle when there is none

### Vector3 next_point_with( style: PlacementStyle, rng: RandomStream, radius: float, state: Dictionary ) {#method-next-point-with}

One point with a style, or Even circle when there is none

