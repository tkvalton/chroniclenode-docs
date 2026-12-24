<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RetreatAction

**Inherits:** [CombatAction](/advanced/behaviors/combat-actions/combat-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

RetreatAction moves the entity away from their target by a specified distance. Useful for tactical repositioning after attacks or when health is low.

## Properties

| | | |
|---|---|---|
| `float` | [retreat_distance](#prop-retreat-distance) | `8.0` |
| `bool` | [should_walk](#prop-should-walk) | `false` |

## Methods

| | |
|---|---|
| `bool` | [moves_entity](#method-moves-entity)() |

## Property descriptions

### float retreat_distance = 8.0 {#prop-retreat-distance}

Distance to retreat (meters)

### bool should_walk = false {#prop-should-walk}

Whether to walk (true) or run (false) while retreating

## Method descriptions

### bool moves_entity() {#method-moves-entity}

Does this action walk the entity somewhere? (Override it in the actions that do) *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

