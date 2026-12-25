<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CorpseTilt

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

Lays the model of a dead entity along the ground it lies on: the animation of a death ends flat, which on a slope hangs in the air on one side and sinks in on the other. Only the model turns (its skeleton node): the body that collides, the rings and the effects at its feet, the click and the loot stay as they are, and what hangs on a bone goes with the model.

## Description

DeadState puts it on the entity and lets it go when the entity stands up again. It looks at the ground once, when the body has come to it, turns the model while it falls, and then sleeps: it is woken when the body is moved (a push, a fall), when it leaves the water, or when the terrain under it is there. The model stays level in water and in the air, on a mount, and on anything that moves (a lift, a cart, a creature). A model that finds its own slope (VehicleWheels) is left to that.

## Methods

| | |
|---|---|
| `void` | [lay](#method-lay)( `entity: Entity, at_once: bool = false` ) *static* |
| `void` | [let_go](#method-let-go)( `entity: Entity` ) *static* |
| `CorpseTilt` | [of](#method-of)( `entity: Entity` ) *static* |
| `bool` | [is_awake](#method-is-awake)() |

## Constants

- `StringName` **NODE_NAME** = `&"CorpseTilt"`
- `float` **MAX_DEGREES** = `40.0` - The steepest the model is laid
- `float` **TURN_SECONDS** = `0.7` - How long it takes to turn: about as long as a body falls. Upright again it goes faster
- `float` **UPRIGHT_SECONDS** = `0.3`
- `float` **LOOK_INTERVAL** = `0.1` - How often it looks while it waits (for the ground, for a body that is still moving), and for how long before it sleeps
- `float` **GIVE_UP_SECONDS** = `15.0`
- `int` **DIRECTIONS** = `8` - The ground is looked at in this many directions round the body, and this often on the way out in each
- `int` **STEPS** = `3`
- `float` **STEP_HEIGHT** = `0.35` - Between two of those looks the ground may differ this much from its own slope (a stair); more is a table or an edge, and that way is not followed on

## Method descriptions

### void lay( entity: Entity, at_once: bool = false ) {#method-lay}

Lays the model of a dead entity along the ground. `at_once`: a corpse a load puts back lies there from the start

### void let_go( entity: Entity ) {#method-let-go}

The entity stands up again: its model goes back upright

### CorpseTilt of( entity: Entity ) {#method-of}

The tilt of a dead entity, or null

### bool is_awake() {#method-is-awake}

Does it do anything now (false: it sleeps and costs nothing)?

