<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectWarnings

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What is wrong, or likely not meant, in an effect, an ability or an item. Effect types check themselves (validate()); this asks them. A warning is &#123;"severity": "error" or "warning", "message": String&#125;

## Methods

| | |
|---|---|
| `Array[Dictionary]` | [of_effect](#method-of-effect)( `effect: Effect` ) *static* |
| `Array[Dictionary]` | [of_ability](#method-of-ability)( `ability: AbilityDefinition` ) *static* |
| `Array[Dictionary]` | [of_item](#method-of-item)( `item: ItemDefinition` ) *static* |

## Method descriptions

### Array[Dictionary] of_effect( effect: Effect ) {#method-of-effect}

The effect itself (its child effects warn in their own editor, and in the ability that uses them)

### Array[Dictionary] of_ability( ability: AbilityDefinition ) {#method-of-ability}

The effects of an ability and theirs, each warning with the name of its effect in front

### Array[Dictionary] of_item( item: ItemDefinition ) {#method-of-item}

The effects an item applies when it is equipped: one that does its work once does it again at every equip

