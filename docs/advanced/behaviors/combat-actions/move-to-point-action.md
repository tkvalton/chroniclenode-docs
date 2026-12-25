<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MoveToPointAction

**Inherits:** [CombatAction](/advanced/behaviors/combat-actions/combat-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

MoveToPointAction commands the entity to move to a specific world position. Useful for scripted boss movements (e.g., "boss runs to arena center at 30s").

## Properties

| | | |
|---|---|---|
| `Vector3` | [target_position](#prop-target-position) | `Vector3.ZERO` |
| `bool` | [should_walk](#prop-should-walk) | `false` |
| `float` | [min_distance](#prop-min-distance) | `0.5` |

## Methods

| | |
|---|---|
| `bool` | [moves_entity](#method-moves-entity)() |

## Property descriptions

### Vector3 target_position = Vector3.ZERO {#prop-target-position}

The place in the world it goes to. All zeros = no place is set, and the action does nothing

### bool should_walk = false {#prop-should-walk}

On: it walks. Off: it runs

### float min_distance = 0.5 {#prop-min-distance}

How close to get to the target position

## Method descriptions

### bool moves_entity() {#method-moves-entity}

Does this action walk the entity somewhere? (Override it in the actions that do) *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

