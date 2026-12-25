<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimelineAttackLogic

**Inherits:** [AttackStateLogic](/advanced/behaviors/combat-scripts/attack-state-logic) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

TimelineAttackLogic follows a scripted sequence of actions at specific times. Used for Scenario 2 - scripted MMO boss fights with predictable patterns.

## Description

Example boss timeline:

- 0s: UseAbilityAction (Fireball)
- 10s: UseAbilityAction (Summon Adds)
- 20s: MoveToPointAction (Arena Center)
- 30s: Loop back to 0s

Between timeline events, the combat script's auto_basic_attack handles filler.

## Properties

| | | |
|---|---|---|
| `Array[CombatAction]` | [timeline_actions](#prop-timeline-actions) | `[]` |
| `Array[float]` | [action_times](#prop-action-times) | `[]` |
| `bool` | [loop_timeline](#prop-loop-timeline) | `true` |
| `float` | [retry_seconds](#prop-retry-seconds) | `5.0` |

## Variables

| | | |
|---|---|---|
| `Array[TimelineEntry]` | [timeline](#var-timeline) | `[]` |
| `float` | [timeline_time](#var-timeline-time) | `0.0` |
| `int` | [next_event_index](#var-next-event-index) | `0` |
| `bool` | [timeline_completed](#var-timeline-completed) | `false` |
| `bool` | [entry_waiting](#var-entry-waiting) | `false` |
| `float` | [entry_waited](#var-entry-waited) | `0.0` |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularCombatScript` ) |
| `void` | [pass_time](#method-pass-time)( `delta: float` ) |
| `bool` | [execute](#method-execute)( `delta: float` ) |
| `void` | [reset_timeline](#method-reset-timeline)() |
| `void` | [end_combat](#method-end-combat)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |
| `void` | [cleanup](#method-cleanup)() |

## Property descriptions

### Array[CombatAction] timeline_actions = [] {#prop-timeline-actions}

The scripted timeline of actions with their trigger times

### Array[float] action_times = [] {#prop-action-times}

Times when each action should trigger (must match timeline_actions length)

### bool loop_timeline = true {#prop-loop-timeline}

Whether the timeline loops

### float retry_seconds = 5.0 {#prop-retry-seconds}

How long an entry whose time came is tried again when it cannot go off (out of range, busy casting, a condition not met), in seconds of the fight. It is tried on every tick until it goes off; the timeline waits for it, so the entries after it keep their spacing. When it still cannot go off after this long (a target out of reach), it is given up and the timeline goes on. 0 = an entry that fails is skipped at once

## Variable descriptions

### Array[TimelineEntry] timeline = [] {#var-timeline}

Internal timeline entries (built from actions + times)

### float timeline_time = 0.0 {#var-timeline-time}

Current time in the timeline (seconds)

### int next_event_index = 0 {#var-next-event-index}

Index of the next event to execute

### bool timeline_completed = false {#var-timeline-completed}

Whether the timeline has completed (if not looping)

### bool entry_waiting = false {#var-entry-waiting}

True while the next entry waits: its time came and it could not go off yet

### float entry_waited = 0.0 {#var-entry-waited}

How long the next entry has waited since it first failed (seconds)

## Method descriptions

### void setup( system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularCombatScript ) {#method-setup}

Setup the timeline

### void pass_time( delta: float ) {#method-pass-time}

Called instead of execute while a combo of a reaction or of a phase runs. Override it in a logic with a clock *(from [AttackStateLogic](/advanced/behaviors/combat-scripts/attack-state-logic))*

### bool execute( delta: float ) {#method-execute}

Execute timeline logic

### void reset_timeline() {#method-reset-timeline}

Reset the timeline (useful for phase transitions)

### void end_combat() {#method-end-combat}

The fight is over: the next fight starts the timeline from its first entry

### Dictionary to_save_data() {#method-to-save-data}

Save runtime state

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Restore runtime state

### void cleanup() {#method-cleanup}

Cleanup

