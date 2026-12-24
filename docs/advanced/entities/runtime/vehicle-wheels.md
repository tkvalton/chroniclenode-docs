<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VehicleWheels

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Put this in the model of a vehicle to draw its wheels and its springs: the wheels roll as fast as the ground goes by, the front ones steer, each one follows the ground, and the body tilts with them, leans out of turns and dips when it brakes. It works with or without a driver, so a parked vehicle also stands along its slope.

## Description

The model (front +Z, as every model) needs one node for the body with everything on it, and under it a node in the middle of each wheel. What rolls is the first child of the wheel node. The steering, the lean and the dip come from the drive logic (WheeledDriveLogic). Looks only: nothing of the game depends on it but where the seats are.

## Properties

| | | |
|---|---|---|
| `Node3D` | [body](#prop-body) |  |
| `Array[Node3D]` | [wheels](#prop-wheels) | `[]` |
| `float` | [wheel_radius](#prop-wheel-radius) | `0.4` |
| `float` | [travel](#prop-travel) | `0.18` |
| `float` | [stiffness](#prop-stiffness) | `140.0` |
| `float` | [damping](#prop-damping) | `0.55` |

## Methods

| | |
|---|---|
| `WheeledDriveLogic` | [get_logic](#method-get-logic)() |

## Property descriptions

### Node3D body {#prop-body}

The node that carries the whole model

### Array[Node3D] wheels = [] {#prop-wheels}

The middles of the wheels: front left, front right, back left, back right

### float wheel_radius = 0.4 {#prop-wheel-radius}

From the middle of a wheel to the ground

### float travel = 0.18 {#prop-travel}

How far a wheel moves up and down against the body

### float stiffness = 140.0 {#prop-stiffness}

How stiff the springs are: high is hard, low is soft

### float damping = 0.55 {#prop-damping}

How soon the body stops swinging (1 = at once, 0.3 = it bounces a few times)

## Method descriptions

### WheeledDriveLogic get_logic() {#method-get-logic}

The drive logic of whoever drives now (null when it is parked)

