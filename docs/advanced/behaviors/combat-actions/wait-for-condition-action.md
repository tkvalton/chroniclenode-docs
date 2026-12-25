<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WaitForConditionAction

**Inherits:** [CombatAction](/advanced/behaviors/combat-actions/combat-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

WaitForConditionAction pauses execution until a specific condition is met. Useful in combo sequences or scripted encounters where you need to wait for events.

## Description

Example: Wait until player finishes casting before continuing combo Example: Wait until adds are spawned before phase transition

## Properties

| | | |
|---|---|---|
| `EntityCondition` | [wait_condition](#prop-wait-condition) |  |
| `float` | [timeout_duration](#prop-timeout-duration) | `DEFAULT_LONGEST_WAIT` |

## Methods

| | |
|---|---|
| `void` | [set_system_refs](#method-set-system-refs)( `p_system_hub: GameHost.SystemHub` ) |
| `bool` | [holds_combo](#method-holds-combo)( `entity: Entity, delta: float` ) |
| `bool` | [is_only_a_pause](#method-is-only-a-pause)() |
| `bool` | [takes_time](#method-takes-time)() |
| `float` | [longest_wait](#method-longest-wait)() |
| `void` | [cleanup](#method-cleanup)() |

## Constants

- `float` **DEFAULT_LONGEST_WAIT** = `10.0` - The longest wait of a new one, and of one that was saved with none: nothing waits for ever

## Property descriptions

### EntityCondition wait_condition {#prop-wait-condition}

The condition to wait for

### float timeout_duration = DEFAULT_LONGEST_WAIT {#prop-timeout-duration}

The longest wait: after it the combo goes on even when the condition is not met

## Method descriptions

### void set_system_refs( p_system_hub: GameHost.SystemHub ) {#method-set-system-refs}

The condition it waits for gets the hub as well.

### bool holds_combo( entity: Entity, delta: float ) {#method-holds-combo}

An action that takes time (a Delay, a Wait, a walk): true while the combo or the list waits for it. Asked every tick after it was done. A walk is over when the entity has arrived, was stopped or found no way, when something else sent it elsewhere, and after LONGEST_WALK *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

### bool is_only_a_pause() {#method-is-only-a-pause}

Only a pause (a Delay, a Wait): a list that chooses one action by priority leaves it out, there is nothing after it that could wait *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

### bool takes_time() {#method-takes-time}

True after an action was done that is not over yet (a Delay, a Wait, a walk, a Combo with steps left): the runner asks holds_combo every tick *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

### float longest_wait() {#method-longest-wait}

The longest wait in seconds

### void cleanup() {#method-cleanup}

Cleanup

