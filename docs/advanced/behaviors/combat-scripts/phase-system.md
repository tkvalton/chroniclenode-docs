<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PhaseSystem

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

PhaseSystem manages phase transitions for boss encounters. Phases can be triggered by health thresholds, time elapsed, or custom events.

## Description

Each phase can have:

- Different attack logic
- Entry/exit actions
- Modified stats
- Visual changes

Example 3-phase boss:

- Phase 1 (100-70% HP): Melee attacks
- Phase 2 (70-30% HP): Summons adds, uses AOE
- Phase 3 (30-0% HP): Enrage mode, faster attacks

## Properties

| | | |
|---|---|---|
| `Array[BossPhase]` | [phases](#prop-phases) | `[]` |

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |
| `ModularCombatScript` | [combat_script](#var-combat-script) |  |
| `int` | [current_phase_index](#var-current-phase-index) | `-1` |
| `bool` | [is_active](#var-is-active) | `false` |
| `bool` | [combat_started](#var-combat-started) | `false` |
| `CombatActionRunner` | [runner](#var-runner) | `CombatActionRunner.new()` |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularCombatScript` ) |
| `void` | [start_combat](#method-start-combat)() |
| `void` | [end_combat](#method-end-combat)() |
| `void` | [check_phase_transition](#method-check-phase-transition)( `delta: float` ) |
| `void` | [go_on](#method-go-on)( `delta: float` ) |
| `bool` | [has_actions_running](#method-has-actions-running)() |
| `void` | [stop_actions](#method-stop-actions)() |
| `BossPhase` | [get_current_phase](#method-get-current-phase)() |
| `void` | [force_phase_transition](#method-force-phase-transition)( `phase_index: int` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |
| `void` | [cleanup](#method-cleanup)() |

## Property descriptions

### Array[BossPhase] phases = [] {#prop-phases}

All phases in this system

## Variable descriptions

### Entity entity {#var-entity}

Reference to the entity

### ModularCombatScript combat_script {#var-combat-script}

Reference to the combat script

### int current_phase_index = -1 {#var-current-phase-index}

Current active phase index

### bool is_active = false {#var-is-active}

Whether phase system is active

### bool combat_started = false {#var-combat-started}

True once the combat has started (the phases are on).

### CombatActionRunner runner = CombatActionRunner.new() {#var-runner}

Does the entry and exit actions of the phases, a combo to its end

## Method descriptions

### void setup( system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularCombatScript ) {#method-setup}

Setup the phase system

### void start_combat() {#method-start-combat}

Start the phase system when combat begins

### void end_combat() {#method-end-combat}

The fight is over (a wipe, a leash, a death: the entity left combat). The phases go back to how they were before the first fight, so the next fight starts in the first phase and runs its entry actions again, and every phase's attack logic starts again (a timeline at 0:00). No phase action runs now: the fight ended, no phase changed.

### void check_phase_transition( delta: float ) {#method-check-phase-transition}

Check if we should transition to a new phase

### void go_on( delta: float ) {#method-go-on}

One tick of the entry and exit actions that take time

### bool has_actions_running() {#method-has-actions-running}

Do entry or exit actions still run?

### void stop_actions() {#method-stop-actions}

Ends the entry and exit actions that run

### BossPhase get_current_phase() {#method-get-current-phase}

Get the current active phase

### void force_phase_transition( phase_index: int ) {#method-force-phase-transition}

Force transition to a specific phase (for scripted events)

### Dictionary to_save_data() {#method-to-save-data}

Save the phase a fight has reached (nothing when no fight started the phases)

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Put the boss back in the saved phase. No entry or exit action runs: what they did is in the save (the adds, the effects). Only entry actions that had not begun come, once the fight goes on; the rest of the exit actions before them does not. The next fight goes on in this phase, and a fight that ends puts the boss back in its first phase as always

### void cleanup() {#method-cleanup}

Cleanup

