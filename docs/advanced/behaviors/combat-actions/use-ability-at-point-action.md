<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UseAbilityAtPointAction

**Inherits:** [CombatAction](/advanced/behaviors/combat-actions/combat-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

UseAbilityAtPointAction uses a specific ability at a target point. Useful for ground-targeted abilities in combat AI.

## Properties

| | | |
|---|---|---|
| `int` | [ability_id](#prop-ability-id) | `0` |
| `Vector3` | [point](#prop-point) | `Vector3.ZERO` |

## Methods

| | |
|---|---|
| `bool` | [must_wait](#method-must-wait)( `entity: Entity` ) |

## Property descriptions

### int ability_id = 0 {#prop-ability-id}

The ID of the ability to use

### Vector3 point = Vector3.ZERO {#prop-point}

The place in the world it is aimed at. All zeros = no place is set, and the action does nothing

## Method descriptions

### bool must_wait( entity: Entity ) {#method-must-wait}

The global cooldown too, when the ability has it. What does not end by itself (its own cooldown, no resource) is not waited for

