<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TravelRide

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

A ride of the travel network (World map M5): the party leader carried along a route's path (a Path3D of the world scene) from the end nearer the start, at the route's speed, optionally on a mount (the route's Mount: a mount with no creature of its own, MountSession). The rider does not move by itself while it rides (its physics is held; the camera follows it as always) and gets off at the end; the trip then ends with a fade at the destination (FastTravel). It moves in game time and in the rider's own time (Entity.get_time_factor: slowed, it rides slower; stopped, it waits). Made by FastTravel for one leg and freed at the end. See docs: World &gt; World map &gt; Fast travel.

## Variables

| | | |
|---|---|---|
| `Node3D` | [rider](#var-rider) | `null` |
| `Path3D` | [path](#var-path) | `null` |
| `float` | [speed](#var-speed) | `20.0` |
| `bool` | [reverse](#var-reverse) | `false` |
| `float` | [travelled](#var-travelled) | `0.0` |
| `float` | [length](#var-length) | `0.0` |

## Methods

| | |
|---|---|
| `bool` | [begin](#method-begin)( `p_rider: Node3D, p_path: Path3D, p_speed: float, start_at: Vector3, mount: MountDefinition = null` ) |
| `float` | [progress](#method-progress)() |
| `Vector3` | [point_at](#method-point-at)( `distance: float` ) |
| `void` | [step](#method-step)( `seconds: float` ) |
| `void` | [finish](#method-finish)() |
| `bool` | [is_done](#method-is-done)() |

## Signals

### finished() {#signal-finished}

The ride came to the end of the path (or could not start)

## Variable descriptions

### Node3D rider = null {#var-rider}

Who rides

### Path3D path = null {#var-path}

The path ridden

### float speed = 20.0 {#var-speed}

Metres a second

### bool reverse = false {#var-reverse}

Ridden from the end of the curve to its start

### float travelled = 0.0 {#var-travelled}

How far along the path the rider is (metres)

### float length = 0.0 {#var-length}

The length of the path (metres)

## Method descriptions

### bool begin( p_rider: Node3D, p_path: Path3D, p_speed: float, start_at: Vector3, mount: MountDefinition = null ) {#method-begin}

Starts the ride: `start_at` is where the leg starts (the path is ridden from its end nearer it). False when the path has no length (nothing to ride)

### float progress() {#method-progress}

Where the ride is, 0 to 1

### Vector3 point_at( distance: float ) {#method-point-at}

The point of the path `distance` metres along the ride (the world's coordinates)

### void step( seconds: float ) {#method-step}

Moves the ride on by `seconds` of the rider's time

### void finish() {#method-finish}

Ends the ride (the rider gets off and walks again)

### bool is_done() {#method-is-done}

Is it over?

