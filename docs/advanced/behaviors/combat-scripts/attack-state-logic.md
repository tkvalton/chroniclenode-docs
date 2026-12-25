<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AttackStateLogic

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [CompanionAttackLogic](/advanced/behaviors/combat-scripts/companion-attack-logic), [PriorityAttackLogic](/advanced/behaviors/combat-scripts/priority-attack-logic), [SimpleAttackLogic](/advanced/behaviors/combat-scripts/simple-attack-logic), [TacticalAttackLogic](/advanced/behaviors/combat-scripts/tactical-attack-logic), [TimelineAttackLogic](/advanced/behaviors/combat-scripts/timeline-attack-logic)

AttackStateLogic is the base class for defining what an entity does in the ATTACKING state. It handles the decision-making process for ability usage and actions during combat.

## Description

Subclasses implement different combat behaviors:

- SimpleAttackLogic: Just uses basic attacks (Scenario 1 - melee)
- PriorityAttackLogic: Checks conditions and uses abilities by priority (Scenario 1 - caster)
- TimelineAttackLogic: Follows scripted sequence (Scenario 2 - boss)
- TacticalAttackLogic: Complex positioning and decisions (Scenario 3 - action RPG)

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |
| `ModularCombatScript` | [combat_script](#var-combat-script) |  |
| `CombatActionRunner` | [runner](#var-runner) | `CombatActionRunner.new()` |
| `ComboAction` | [active_combo](#var-active-combo) |  |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularCombatScript` ) |
| `bool` | [execute](#method-execute)( `delta: float` ) |
| `bool` | [do_action](#method-do-action)( `action: CombatAction` ) |
| `bool` | [do_first_of](#method-do-first-of)( `actions: Array[CombatAction]` ) |
| `Array[CombatAction]` | [by_priority](#method-by-priority)( `actions: Array[CombatAction]` ) *static* |
| `bool` | [go_on_with_combo](#method-go-on-with-combo)( `delta: float` ) |
| `void` | [pass_time](#method-pass-time)( `_delta: float` ) |
| `void` | [stop_combo](#method-stop-combo)() |
| `void` | [end_combat](#method-end-combat)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |
| `void` | [cleanup](#method-cleanup)() |

## Variable descriptions

### Entity entity {#var-entity}

Reference to the entity using this logic

### ModularCombatScript combat_script {#var-combat-script}

Reference to the combat script that owns this logic

### CombatActionRunner runner = CombatActionRunner.new() {#var-runner}

Does the combos of the logic to their end

### ComboAction active_combo {#var-active-combo}

The combo that runs (null = none): it goes on before anything else is chosen

### GameHost.SystemHub system_hub {#var-system-hub}

The system hub (the actions and conditions it builds need it)

## Method descriptions

### void setup( system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularCombatScript ) {#method-setup}

Initialize the attack logic with entity and combat script references

### bool execute( delta: float ) {#method-execute}

Called every frame when in ATTACKING state to decide what action to take Returns true if an action was executed, false if nothing was done If this returns false, the combat script will attempt a basic attack (if auto_basic_attack enabled)

### bool do_action( action: CombatAction ) {#method-do-action}

Does an action. A combo runs on from here (go_on_with_combo). A walk by itself is not waited for: nothing comes after it

### bool do_first_of( actions: Array[CombatAction] ) {#method-do-first-of}

Chooses one action of a list by its priority: the highest that can be done now, and of the same priority the first in the list. One that turns out to be impossible (out of range, on its cooldown) makes way for the next. A Delay or a Wait is left out. In the middle of a cast only an action with Interrupt Casting comes

### Array[CombatAction] by_priority( actions: Array[CombatAction] ) {#method-by-priority}

The actions, the highest priority first; those of the same priority keep their order

### bool go_on_with_combo( delta: float ) {#method-go-on-with-combo}

One tick of the combo that runs. False when it is over (or none runs): the logic chooses again

### void pass_time( _delta: float ) {#method-pass-time}

Called instead of execute while a combo of a reaction or of a phase runs. Override it in a logic with a clock

### void stop_combo() {#method-stop-combo}

Breaks off the combo that runs

### void end_combat() {#method-end-combat}

The fight is over (the entity left combat: a wipe, a leash, a death): the next fight starts the logic from its beginning. Override in subclasses that keep a state through a fight (a timeline), and call super

### Dictionary to_save_data() {#method-to-save-data}

Save runtime state for persistence Override in subclasses to save specific state

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Restore runtime state from saved data Override in subclasses to restore specific state

### void cleanup() {#method-cleanup}

Cleanup any resources when this logic is no longer needed

