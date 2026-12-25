<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DelayAction

**Inherits:** [CombatAction](/advanced/behaviors/combat-actions/combat-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

DelayAction waits for a specified duration before completing. Useful in combo sequences to add timing between attacks.

## Description

Example: Combo: [Slash, Delay(0.5s), Sweep, Delay(0.8s), Smash]

## Properties

| | | |
|---|---|---|
| `float` | [delay_duration](#prop-delay-duration) | `0.5` |

## Methods

| | |
|---|---|
| `bool` | [holds_combo](#method-holds-combo)( `_entity: Entity, delta: float` ) |
| `bool` | [is_only_a_pause](#method-is-only-a-pause)() |
| `bool` | [takes_time](#method-takes-time)() |

## Property descriptions

### float delay_duration = 0.5 {#prop-delay-duration}

Seconds the combo waits before its next step

## Method descriptions

### bool holds_combo( _entity: Entity, delta: float ) {#method-holds-combo}

An action that takes time (a Delay, a Wait, a walk): true while the combo or the list waits for it. Asked every tick after it was done. A walk is over when the entity has arrived, was stopped or found no way, when something else sent it elsewhere, and after LONGEST_WALK *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

### bool is_only_a_pause() {#method-is-only-a-pause}

Only a pause (a Delay, a Wait): a list that chooses one action by priority leaves it out, there is nothing after it that could wait *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

### bool takes_time() {#method-takes-time}

True after an action was done that is not over yet (a Delay, a Wait, a walk, a Combo with steps left): the runner asks holds_combo every tick *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

