<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MoveVFX

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The VFX of a move (A of docs/systems/vfx-hooks-plan.md), for every movement effect: On leave where the mover starts, While moving on it until the move is over, On arrival where it ends. A move effect calls `begin` as it moves and `arrive` when the move is done (an early stop counts). Everything else (a dispel, a death, another move taking over, a load) ends the loop with no arrival: EffectInstance.cleanup and Entity.active_movement_effect call `stop`. A look alone: nothing here moves or changes anything.

## Methods

| | |
|---|---|
| `bool` | [has_slots](#method-has-slots)( `effect: Effect` ) *static* |
| `void` | [begin](#method-begin)( `instance: EffectInstance, mover: Entity, direction: Vector3, lasting: bool = true, speed: float = 0.0` ) *static* |
| `void` | [arrive](#method-arrive)( `instance: EffectInstance, mover: Entity, direction: Vector3 = Vector3.ZERO, at: Variant = null` ) *static* |
| `void` | [stop](#method-stop)( `instance: EffectInstance, mover: Entity = null` ) *static* |

## Constants

- `StringName` **META** = `&"move_vfx"` - The meta of the running instance that holds its moves: instance id of the mover -&gt; &#123;"from", "loops": [[id, play]]&#125;

## Method descriptions

### bool has_slots( effect: Effect ) {#method-has-slots}

Has the effect any of the three slots?

### void begin( instance: EffectInstance, mover: Entity, direction: Vector3, lasting: bool = true, speed: float = 0.0 ) {#method-begin}

A move starts, the mover still where it was. `direction`: the way of the move. `lasting` false: a move that is over at once (no While moving). `speed`: the metres a second it sets off with (0 when not known)

### void arrive( instance: EffectInstance, mover: Entity, direction: Vector3 = Vector3.ZERO, at: Variant = null ) {#method-arrive}

The move is over where the mover is now (or at `at`): the loop ends through its end animation and On arrival plays. `direction`: the last way it travelled (zero: from where it started to where it ends). Nothing for a move that was not begun, that was taken over, or of a mover that died

### void stop( instance: EffectInstance, mover: Entity = null ) {#method-stop}

The move ends without an arrival (of `mover`; of every mover when null)

