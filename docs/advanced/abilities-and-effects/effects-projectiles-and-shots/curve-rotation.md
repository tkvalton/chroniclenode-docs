<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CurveRotation

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The turn of a curved projectile's curve around its flight line, shared by ParametricCurvedMovement and CurvedHomingMovement (they had a copy each). The modes are the same in both classes' CurveRotationMode enums (FIXED, LEFT, RIGHT, UP, DOWN, ALTERNATING, RANDOM_FULL, RANDOM_RANGE): their values are passed as ints. The random modes roll on the combat stream (one draw).

## Methods

| | |
|---|---|
| `float` | [angle_for](#method-angle-for)( `mode: int, fixed_degrees: float, use_left: bool, random_range_degrees: float` ) *static* |
| `Vector3` | [default_perpendicular](#method-default-perpendicular)( `direction: Vector3` ) *static* |
| `Vector3` | [rotated_perpendicular](#method-rotated-perpendicular)( `direction: Vector3, rotation: float` ) *static* |

## Constants

- `int` **FIXED** = `0`
- `int` **LEFT** = `1`
- `int` **RIGHT** = `2`
- `int` **UP** = `3`
- `int` **DOWN** = `4`
- `int` **ALTERNATING** = `5`
- `int` **RANDOM_FULL** = `6`
- `int` **RANDOM_RANGE** = `7`

## Method descriptions

### float angle_for( mode: int, fixed_degrees: float, use_left: bool, random_range_degrees: float ) {#method-angle-for}

The turn in radians for a mode: `fixed_degrees` for FIXED, `use_left` for ALTERNATING, ±`random_range_degrees` around UP for RANDOM_RANGE

### Vector3 default_perpendicular( direction: Vector3 ) {#method-default-perpendicular}

The direction a curve bends to with no turn: up, made perpendicular to the flight line (forward when the line is nearly vertical)

### Vector3 rotated_perpendicular( direction: Vector3, rotation: float ) {#method-rotated-perpendicular}

The direction a curve bends to, turned by `rotation` radians around the flight line

