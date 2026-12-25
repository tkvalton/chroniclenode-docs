<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# NearGround

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The nearest place that can be walked on, for questions that are asked often. NavigationServer3D.map_get_closest_point looks at every polygon of the map (3 ms in a world with 90,000 of them), wherever the point is; this looks only at the regions the point is in or beside. The answer is the same: when what it finds is further off than MARGIN, something nearer could be in a region it left out, and the whole map is asked.

## Methods

| | |
|---|---|
| `Vector3` | [nearest](#method-nearest)( `map: RID, point: Vector3` ) *static* |
| `Vector3` | [nearest_within](#method-nearest-within)( `map: RID, point: Vector3` ) *static* |

## Constants

- `float` **MARGIN** = `1.0` - A region counts as beside the point when its box is this near (meters, over the ground)

## Method descriptions

### Vector3 nearest( map: RID, point: Vector3 ) {#method-nearest}

*No description yet.*

### Vector3 nearest_within( map: RID, point: Vector3 ) {#method-nearest-within}

The same, but no further than MARGIN from the point: Vector3.INF when there is nothing so near. It never asks the whole map

