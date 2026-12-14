<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectPhysicsTicker

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Calls a function every physics frame with the frame's delta. The delta is game time: it slows with slow motion and is 0 while the game is stopped (the function decides what 0 means; a movement skips its step, since move_and_slide at a delta of 0 can give NaN positions). The movement effects that drive an entity themselves (JumpToPointEffect, ChargeToPointEffect) put one under the entity: the fast Timer they used ran by the frame and read the wall clock, so in slow motion a charge moved by the square of the scale and a jump landed at full speed and then floated. The function is called as `callback.call(delta)`: bind the rest after it (`EffectPhysicsTicker.new(_step.bind(instance, entity))` calls `_step(delta, instance, entity)`). Under an entity the delta is also in the entity's own time (LocalTime, movement): a slowed entity charges and leaps slower, a stopped one gets 0.

## Methods

| | |
|---|---|
| `void` | [stop](#method-stop)() |

## Method descriptions

### void stop() {#method-stop}

Stops calling (it is freed by its owner)

