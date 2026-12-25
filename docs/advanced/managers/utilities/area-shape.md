<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AreaShape

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What an area really covers. The shape window makes a cone, a donut, a cross ... as a ConvexPolygonShape3D, and the physics fills such a shape up: the hole of a donut, the bow of an arc and the corners between the arms of a cross were hit as well. The corners of the shape are saved in the order they were made in (RPGShapeUtility), so the kind and its sizes can be read back from any saved shape. Everyone who asks who is in an area asks here (hits), so the area, the zone, the trap, the random place and the telegraph agree. The edge: a body is in the area when it touches it, at the inner edge as at the outer one. In the middle of a donut a body is safe while all of it is inside the hole.

## Methods

| | |
|---|---|
| `Dictionary` | [read](#method-read)( `shape: Shape3D` ) *static* |
| `Array[PackedVector2Array]` | [outlines](#method-outlines)( `shape: Shape3D` ) *static* |
| `Array[Shape3D]` | [pieces](#method-pieces)( `shape: Shape3D` ) *static* |
| `Array[Dictionary]` | [hits](#method-hits)( `space: PhysicsDirectSpaceState3D, query: PhysicsShapeQueryParameters3D, most: int = 32` ) *static* |
| `bool` | [contains](#method-contains)( `shape: Shape3D, point: Vector3` ) *static* |
| `Vector3` | [random_place](#method-random-place)( `shape: ConvexPolygonShape3D, random: RandomStream` ) *static* |

## Constants

- `float` **NEAR** = `0.02`
- `int` **DONUT_SIDES** = `32`

## Method descriptions

### Dictionary read( shape: Shape3D ) {#method-read}

The kind and the sizes a shape was made with: &#123;"kind": &amp;"donut", "params": &#123;the names RPGShapeUtility takes&#125;&#125;. Empty: not one of the shapes of the shape window

### Array[PackedVector2Array] outlines( shape: Shape3D ) {#method-outlines}

The lines round an upright shape seen from above: closed lines, each a list of corners (x, z); a hole is a line of its own. Empty: a cone, a dome, or not a shape of the shape window

### Array[Shape3D] pieces( shape: Shape3D ) {#method-pieces}

The convex pieces of a shape the physics would fill up. Empty: the shape is right as it is

### Array[Dictionary] hits( space: PhysicsDirectSpaceState3D, query: PhysicsShapeQueryParameters3D, most: int = 32 ) {#method-hits}

As PhysicsDirectSpaceState3D.intersect_shape, without who is only in a hole, a bow or between two arms

### bool contains( shape: Shape3D, point: Vector3 ) {#method-contains}

Is a point of the shape's own space in it? Only for a shape with outlines()

### Vector3 random_place( shape: ConvexPolygonShape3D, random: RandomStream ) {#method-random-place}

A random place on the floor of a shape the shape window made, spread evenly over what it covers. Vector3.ZERO when none is found

