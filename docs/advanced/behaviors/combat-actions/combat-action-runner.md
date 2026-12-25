<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CombatActionRunner

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Does combat actions to their end, one after the other: the one runner of the attack logics, the combat reactions and the entry and exit actions of a phase.

## Description

Actions that take no time all come in the same tick. One that takes time (a Combo, a Delay, a Wait, a walk) keeps the ones after it waiting; whoever owns the runner calls go_on every combat tick until is_running() is false. stop() ends it in the middle: nothing comes after it. The cooldowns of the actions are not touched, they give their timers back themselves

## Variables

| | | |
|---|---|---|
| `CombatAction` | [current](#var-current) | `null` |

## Methods

| | |
|---|---|
| `bool` | [is_running](#method-is-running)() |
| `bool` | [keeps_place](#method-keeps-place)() |
| `void` | [start](#method-start)( `actions: Array[CombatAction], entity: Entity` ) |
| `bool` | [start_one](#method-start-one)( `action: CombatAction, entity: Entity` ) |
| `bool` | [go_on](#method-go-on)( `entity: Entity, delta: float` ) |
| `void` | [stop](#method-stop)() |

## Variable descriptions

### CombatAction current = null {#var-current}

The action that takes time now (null = nothing runs)

## Method descriptions

### bool is_running() {#method-is-running}

Is there anything left to do?

### bool keeps_place() {#method-keeps-place}

Does the entity walk for these actions, or stand where one of them sent it for the next one?

### void start( actions: Array[CombatAction], entity: Entity ) {#method-start}

Does all actions, as far as they go in this tick. An action that cannot be done is left out. What ran before is ended

### bool start_one( action: CombatAction, entity: Entity ) {#method-start-one}

Does one action, which goes on when it takes time. False when it cannot be done (what ran before is ended then too)

### bool go_on( entity: Entity, delta: float ) {#method-go-on}

One tick. False when nothing was done: it is over, or nothing ran

### void stop() {#method-stop}

Ends it: nothing comes any more

