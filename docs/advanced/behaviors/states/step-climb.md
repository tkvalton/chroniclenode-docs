<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# StepClimb

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Walking up and down steps. The body of a character is round below: it rolls over an edge of about 11 cm by itself and stops at a higher one.

## Description

- rise_over() finds the step in the way of any body (the mounts on the ground use it too, GroundDriveLogic).
- An instance is the walk of one entity (NavigationController): it lifts the body onto a step a little each frame as it rolls over the edge, keeps it on the ground down a step, and lets what is drawn and the camera catch up smoothly. The height is Gameplay Config &gt; Locomotion &gt; Step Height (0 = no steps).
- One that follows a way of the navigation also climbs a higher step, as high as its way was baked for, but only where the way itself leads over it: a crate beside the way is left alone.

It costs next to nothing while nothing is in the way: it looks for a step only after the body touched a wall, and for the ground only after the body lost it.

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |
| `NavigationController` | [navigation](#var-navigation) | `null` |
| `bool` | [left_to_driver](#var-left-to-driver) | `false` |
| `float` | [camera_lift](#var-camera-lift) | `0.0` |

## Methods

| | |
|---|---|
| `float` | [get_step_height](#method-get-step-height)() *static* |
| `float` | [rise_over](#method-rise-over)( `body: Entity, direction: Vector3, distance: float, step: float, way: NavigationController = null` ) *static* |
| `bool` | [is_on_step](#method-is-on-step)() |
| `void` | [before_slide](#method-before-slide)( `delta: float` ) |
| `void` | [before_effect](#method-before-effect)( `way: Vector3, delta: float` ) |
| `void` | [after_effect](#method-after-effect)( `delta: float` ) |
| `void` | [after_slide](#method-after-slide)( `delta: float` ) |
| `void` | [clear](#method-clear)() |

## Constants

- `float` **HOLD_SECONDS** = `0.1` - On its way over the edge for this long after the last lift (seconds)
- `float` **ON_STEPS_SECONDS** = `0.25` - On steps for this long after the last one (seconds)
- `float` **DOWN_SPEED** = `4.0` - How fast it goes down a step (metres per second), and for each metre per second it walks: the feet reach a step before the next one begins, also at a run down steep stairs
- `float` **DOWN_SPEED_PER_WALK** = `1.5`
- `float` **BODY_CATCH_UP** = `25.0` - How fast the drawn body and the camera catch up (per second)
- `float` **CAMERA_CATCH_UP** = `10.0`

## Variable descriptions

### Entity entity {#var-entity}

*No description yet.*

### NavigationController navigation = null {#var-navigation}

Whose ways it follows (null: none)

### bool left_to_driver = false {#var-left-to-driver}

A mount whose drive logic climbs steps itself (GroundDriveLogic): the walk leaves them to it

### float camera_lift = 0.0 {#var-camera-lift}

How far what the camera follows is above the true place (below it: a minus)

## Method descriptions

### float get_step_height() {#method-get-step-height}

The step height of the project (metres)

### float rise_over( body: Entity, direction: Vector3, distance: float, step: float, way: NavigationController = null ) {#method-rise-over}

How far a body has to be lifted now to get over the step in its way. 0 = nothing is in the way, or it is no step: too high, too steep, no room above it, or another character. `way`: the navigation it follows, whose way may lead over a higher step

### bool is_on_step() {#method-is-on-step}

Is it on its way over a step, up or down? Then it stands on the ground, whatever is_on_floor() says of the edge under it

### void before_slide( delta: float ) {#method-before-slide}

Before the body moves: the step in its way

### void before_effect( way: Vector3, delta: float ) {#method-before-effect}

Before an effect moves the body along the ground (a dash, a charge, a knockback, a pull): it goes over a low step with the speed and to the end point it has. The step is looked for before the body touches it: a charge that stops or bounces at a wall would take the edge for one. `way` is its velocity

### void after_effect( delta: float ) {#method-after-effect}

After an effect moved the body: what is drawn catches up

### void after_slide( delta: float ) {#method-after-slide}

After the body moved: did it lose the ground at a step down?

### void clear() {#method-clear}

Something else moves the body now (an effect, a mount, water): what is drawn is where the body is

