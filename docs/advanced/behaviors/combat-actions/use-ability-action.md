<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UseAbilityAction

**Inherits:** [CombatAction](/advanced/behaviors/combat-actions/combat-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

UseAbilityAction uses a specific ability on the current target. This is the most common combat action.

## Properties

| | | |
|---|---|---|
| `int` | [ability_id](#prop-ability-id) | `0` |

## Methods

| | |
|---|---|
| `bool` | [must_wait](#method-must-wait)( `entity: Entity` ) |

## Property descriptions

### int ability_id = 0 {#prop-ability-id}

The ID of the ability to use

## Method descriptions

### bool must_wait( entity: Entity ) {#method-must-wait}

The global cooldown too, when the ability has it. What does not end by itself (its own cooldown, no resource) is not waited for

