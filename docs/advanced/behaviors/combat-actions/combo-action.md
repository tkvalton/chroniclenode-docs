<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ComboAction

**Inherits:** [CombatAction](/advanced/behaviors/combat-actions/combat-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

ComboAction executes a sequence of combat actions in order. When executed, it initiates a multi-step attack pattern.

## Description

Example: Boss performs 3-hit combo when in melee range Sequence: [ UseAbility(Slash), DelayAction(0.5s), UseAbility(Sweep), DelayAction(0.8s), UseAbility(Smash), RetreatAction(8m)  # Optional retreat at end ]

## Properties

| | | |
|---|---|---|
| `Array[CombatAction]` | [action_sequence](#prop-action-sequence) | `[]` |

## Variables

| | | |
|---|---|---|
| `bool` | [broken_off](#var-broken-off) | `false` |

## Methods

| | |
|---|---|
| `void` | [set_system_refs](#method-set-system-refs)( `p_system_hub: GameHost.SystemHub` ) |
| `bool` | [is_running](#method-is-running)() |
| `bool` | [go_on](#method-go-on)( `entity: Entity, delta: float` ) |
| `bool` | [must_wait](#method-must-wait)( `_entity: Entity` ) |
| `bool` | [holds_combo](#method-holds-combo)( `entity: Entity, delta: float` ) |
| `bool` | [takes_time](#method-takes-time)() |
| `void` | [break_off](#method-break-off)() |
| `bool` | [keeps_place](#method-keeps-place)() |
| `void` | [stop](#method-stop)() |
| `void` | [cleanup](#method-cleanup)() |

## Constants

- `float` **LONGEST_WAIT** = `10.0` - The longest a step waits for the NPC to be free (seconds; the time of a cast or a channel that runs does not count): nothing hangs

## Property descriptions

### Array[CombatAction] action_sequence = [] {#prop-action-sequence}

The steps, one after the other. Each waits until the NPC is free: the end of its cast or channel, of a stun, and of the global cooldown for an ability that has it. A step whose own conditions are not met is skipped. A step that cannot be done although they are met (out of range, on its own cooldown, no resource) breaks the combo off, and so does one that has waited for 10 seconds. A step that walks is over when the NPC has arrived, or after 20 seconds

## Variable descriptions

### bool broken_off = false {#var-broken-off}

A step could not be done: the combo ended before its last step

## Method descriptions

### void set_system_refs( p_system_hub: GameHost.SystemHub ) {#method-set-system-refs}

Gives the steps the hub as well.

### bool is_running() {#method-is-running}

Are there steps left?

### bool go_on( entity: Entity, delta: float ) {#method-go-on}

One tick of a combo that runs: waits for the step before, or does the next one. False when nothing was done (it is over)

### bool must_wait( _entity: Entity ) {#method-must-wait}

(its steps wait themselves)

### bool holds_combo( entity: Entity, delta: float ) {#method-holds-combo}

A combo inside a combo: the outer one waits until it is over

### bool takes_time() {#method-takes-time}

True after an action was done that is not over yet (a Delay, a Wait, a walk, a Combo with steps left): the runner asks holds_combo every tick *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

### void break_off() {#method-break-off}

An action that takes time ends in the middle *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

### bool keeps_place() {#method-keeps-place}

Has it sent the entity somewhere, and what it went there for is still to come? The chase does not take it away meanwhile (ModularCombatScript.keeps_place) *(from [CombatAction](/advanced/behaviors/combat-actions/combat-action))*

### void stop() {#method-stop}

Ends the combo, and the step that it waits for

### void cleanup() {#method-cleanup}

Cleanup

