<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityWaiter

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Effects that change an ability the entity does not have (yet): a load brings the effects back before the abilities that are learned, worn or given by a skill tree, and a buff can be there before the ability is learned. The effect waits here and does its work when the entity gets the ability.

## Methods

| | |
|---|---|
| `void` | [wait_for](#method-wait-for)( `effect_instance: EffectInstance, ability_id: int, on_learned: Callable` ) *static* |
| `void` | [stop](#method-stop)( `effect_instance: EffectInstance` ) *static* |

## Constants

- `StringName` **META** = `&"waits_for_ability"`

## Method descriptions

### void wait_for( effect_instance: EffectInstance, ability_id: int, on_learned: Callable ) {#method-wait-for}

Calls `on_learned` (no arguments) once, when the target of the effect gets the ability. An effect waits once, however often it asks

### void stop( effect_instance: EffectInstance ) {#method-stop}

The effect waits no longer (it ended, or the ability came)

