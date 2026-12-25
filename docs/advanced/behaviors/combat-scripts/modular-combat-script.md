<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ModularCombatScript

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Modular combat script system that defines how an entity behaves in combat. This resource-based approach allows for flexible AI behavior from simple NPCs to complex scripted boss encounters.

## Description

The combat script owns and manages all action states, making decisions about when to transition and what actions to take in each state.

## Properties

| | | |
|---|---|---|
| `bool` | [auto_basic_attack](#prop-auto-basic-attack) | `true` |
| `float` | [basic_attack_interval](#prop-basic-attack-interval) | `0.5` |
| `LeashRule` | [leash](#prop-leash) | `LeashRule.GAME_SETTING` |
| `float` | [leash_distance](#prop-leash-distance) | `40.0` |
| `bool` | [uses_target_search](#prop-uses-target-search) | `true` |
| `bool` | [uses_chasing](#prop-uses-chasing) | `true` |
| `bool` | [uses_attacking](#prop-uses-attacking) | `true` |
| `AttackLogicType` | [attack_logic_type](#prop-attack-logic-type) | `AttackLogicType.SIMPLE` |
| `AttackStateLogic` | [attack_state_logic](#prop-attack-state-logic) |  |
| `PhaseSystem` | [phase_system](#prop-phase-system) |  |
| `Array[CombatReaction]` | [global_reactions](#prop-global-reactions) | `[]` |

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |
| `bool` | [enabled](#var-enabled) | `true` |
| `ActionState` | [current_action_state](#var-current-action-state) |  |
| `Dictionary` | [action_states](#var-action-states) | `{}` |
| `float` | [basic_attack_timer](#var-basic-attack-timer) | `0.0` |
| `bool` | [executing_action](#var-executing-action) | `false` |
| `Array` | [fight_adds](#var-fight-adds) | `[]` |
| `bool` | [holds_loaded_fight](#var-holds-loaded-fight) | `false` |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `system_hub: GameHost.SystemHub, entity_ref: Entity` ) |
| `void` | [set_encounter](#method-set-encounter)( `encounter: CombatSession` ) |
| `void` | [start_combat](#method-start-combat)() |
| `void` | [end_combat](#method-end-combat)() |
| `void` | [add_fight_add](#method-add-fight-add)( `add: NPC` ) |
| `void` | [process_combat](#method-process-combat)( `delta: float` ) |
| `void` | [go_on_with_actions](#method-go-on-with-actions)( `delta: float` ) |
| `bool` | [keeps_place](#method-keeps-place)() |
| `bool` | [has_actions_running](#method-has-actions-running)() |
| `void` | [stop_actions](#method-stop-actions)() |
| `void` | [change_state](#method-change-state)( `state_name: ActionStateName, from_death: bool = false` ) |
| `ActionStateName` | [get_current_state_name](#method-get-current-state-name)() |
| `bool` | [has_state](#method-has-state)( `state_name: ActionStateName` ) |
| `ActionStateName` | [get_combat_entry_state](#method-get-combat-entry-state)() |
| `String` | [get_state_name_string](#method-get-state-name-string)( `state_name: ActionStateName` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |
| `void` | [cleanup](#method-cleanup)() |

## Enumerations

### enum ActionStateName {#enum-actionstatename}

Combat script state names

- **INACTIVE** = `0`
- **TARGET_SEARCH** = `1`
- **CHASING** = `2`
- **ATTACKING** = `3`
- **INCAPACITATED** = `4`
- **DEAD** = `5`
- **FOLLOWING** = `6`
- **PLAYER_COMMAND** = `7`
- **DISORIENTED** = `8`
- **FLEE** = `9`

### enum AttackLogicType {#enum-attacklogictype}

Type of attack logic this script uses

- **SIMPLE** = `0` - Just spam basic attack (Scenario 1 - melee)
- **PRIORITY** = `1` - Check conditions, use highest priority action (Scenario 1 - caster)
- **TIMELINE** = `2` - Scripted sequence based on time/phases (Scenario 2 - boss)
- **TACTICAL** = `3` - Complex positioning and action decisions (Scenario 3 - action RPG)

### enum LeashRule {#enum-leashrule}

How far a unit follows (see Leash)

- **GAME_SETTING** = `0`
- **OWN_DISTANCE** = `1`
- **NEVER** = `2`

## Property descriptions

*Script Settings*

### bool auto_basic_attack = true {#prop-auto-basic-attack}

Whether the unit uses its basic attack when it has nothing else to do. Off, and with no attack logic, it never attacks

### float basic_attack_interval = 0.5 {#prop-basic-attack-interval}

The least time between two basic attacks that the script starts, in seconds. The speed of the weapon counts as well: the longer of the two

### LeashRule leash = LeashRule.GAME_SETTING {#prop-leash}

How far the unit follows from where it joined the fight. Farther than that, or with a target it cannot get to for 10 seconds, it gives up: it walks back to that place, cannot be hurt or pulled on its way, and is healthy again. Game setting: the Leash Distance of Game Settings, Gameplay. Own distance: the one below. Never: it does not give up (a boss in its hall)

### float leash_distance = 40.0 {#prop-leash-distance}

How far it follows, with Own distance. A boss that walks through its hall by its own actions needs more than the size of the hall

*State Configuration*

### bool uses_target_search = true {#prop-uses-target-search}

On: when its target is dead or gone, the unit looks for another enemy of the fight, and leaves the fight when there is none. Off: it does not look for one. It goes on with whoever fights it already (the highest threat), or with the next one that hits it, and stands there until then or until the fight ends

### bool uses_chasing = true {#prop-uses-chasing}

On: the unit goes after a target that is out of its reach. Off: it fights from where it stands, and leaves the fight when its target is out of reach

### bool uses_attacking = true {#prop-uses-attacking}

On: the unit attacks a target in its reach. Off: it goes after its target but does not attack

*Combat Behavior*

### AttackLogicType attack_logic_type = AttackLogicType.SIMPLE {#prop-attack-logic-type}

Type of attack logic this script uses

### AttackStateLogic attack_state_logic {#prop-attack-state-logic}

The logic resource that defines what to do in the ATTACKING state

### PhaseSystem phase_system {#prop-phase-system}

Optional phase system for scripted boss fights (Scenario 2)

### Array[CombatReaction] global_reactions = [] {#prop-global-reactions}

Global reactions that work in any state

## Variable descriptions

### Entity entity {#var-entity}

Reference to the entity using this script

### bool enabled = true {#var-enabled}

Whether this script is currently active (can be toggled at runtime for player control)

### ActionState current_action_state {#var-current-action-state}

Current active action state

### Dictionary action_states =  {#var-action-states}

Dictionary to store all states this script uses

### float basic_attack_timer = 0.0 {#var-basic-attack-timer}

Timer for basic attack intervals

### bool executing_action = false {#var-executing-action}

Whether we're currently executing an action

### Array fight_adds = [] {#var-fight-adds}

The NPCs this entity called into its current fight (see add_fight_add)

### bool holds_loaded_fight = false {#var-holds-loaded-fight}

True from a load that gave back the state of a fight until the next fight starts or ends: a save keeps that state (the load ended the fight)

## Method descriptions

### void setup( system_hub: GameHost.SystemHub, entity_ref: Entity ) {#method-setup}

Initialize the combat script with entity reference

### void set_encounter( encounter: CombatSession ) {#method-set-encounter}

Set the current encounter and notify all combat reactions

### void start_combat() {#method-start-combat}

Starts the script: the phase system is told and the script is enabled.

### void end_combat() {#method-end-combat}

Ends the combat part of the script: the entity left combat. A boss goes back to its first phase for its next fight, its attack logic starts again (a timeline at its first entry), and the adds it called go when it left the fight alive (a wipe, a leash). (Whether the script runs stays as it is: a companion waiting in the reserve stays off)

### void add_fight_add( add: NPC ) {#method-add-fight-add}

Remembers an NPC this entity called into its fight (a Spawn NPC action with Remove when the fight ends): it goes when the fight ends with this entity alive

### void process_combat( delta: float ) {#method-process-combat}

Called every frame to process combat logic

### void go_on_with_actions( delta: float ) {#method-go-on-with-actions}

One tick of what takes time in the actions of the reactions and the phases: their combos, delays and waits. (Outside a fight it is called on its own: a reaction can come there too.) One that is stunned, confused or flees goes on after it, like the combos of the attack logic

### bool keeps_place() {#method-keeps-place}

Did an action send the entity somewhere, and what it went there for is still to come? Or does it cast, with steps after it? Then it is not made to chase its target meanwhile

### bool has_actions_running() {#method-has-actions-running}

Do actions of a reaction or of a phase still run?

### void stop_actions() {#method-stop-actions}

Ends the actions of the reactions and the phases that still run

### void change_state( state_name: ActionStateName, from_death: bool = false ) {#method-change-state}

Change to a new action state

### ActionStateName get_current_state_name() {#method-get-current-state-name}

Get the current state as an enum

### bool has_state( state_name: ActionStateName ) {#method-has-state}

Check if this script has a specific state

### ActionStateName get_combat_entry_state() {#method-get-combat-entry-state}

Get the next appropriate state when entering combat

### String get_state_name_string( state_name: ActionStateName ) {#method-get-state-name-string}

Convert state name enum to string for debugging

### Dictionary to_save_data() {#method-to-save-data}

Save runtime state for persistence

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Restore runtime state from saved data

### void cleanup() {#method-cleanup}

Cleanup any resources when script is no longer needed

