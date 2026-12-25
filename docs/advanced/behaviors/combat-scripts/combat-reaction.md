<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CombatReaction

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

CombatReaction represents an event-driven response that can trigger in any combat state. Unlike actions in priority lists, reactions are always listening for their trigger event.

## Description

Examples:

- OnDamageTaken: Use defensive ability
- OnAllyDied: Enrage
- OnPlayerCasting: Interrupt
- OnHealthBelowPercent: Emergency heal

Reactions work by connecting to entity signals and checking conditions when events fire.

## Properties

| | | |
|---|---|---|
| `String` | [reaction_name](#prop-reaction-name) | `"Unnamed Reaction"` |
| `TriggerEvent` | [trigger_event](#prop-trigger-event) | `TriggerEvent.DAMAGE_TAKEN` |
| `AbilityUser` | [ability_user](#prop-ability-user) | `AbilityUser.ENEMY` |
| `Array[EntityCondition]` | [conditions](#prop-conditions) | `[]` |
| `Array[CombatAction]` | [reaction_actions](#prop-reaction-actions) | `[]` |
| `float` | [reaction_cooldown](#prop-reaction-cooldown) | `0.0` |
| `float` | [health_threshold_percent](#prop-health-threshold-percent) | `30.0` |

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |
| `ModularCombatScript` | [combat_script](#var-combat-script) |  |
| `float` | [cooldown_remaining](#var-cooldown-remaining) | `0.0` |
| `CombatActionRunner` | [runner](#var-runner) | `CombatActionRunner.new()` |
| `CombatSession` | [current_encounter](#var-current-encounter) | `null` |
| `ChronoManager` | [chrono_manager](#var-chrono-manager) |  |
| `EventManager` | [event_manager](#var-event-manager) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularCombatScript` ) |
| `void` | [set_encounter](#method-set-encounter)( `encounter: CombatSession` ) |
| `bool` | [should_trigger](#method-should-trigger)() |
| `void` | [execute_reaction](#method-execute-reaction)() |
| `void` | [go_on](#method-go-on)( `delta: float` ) |
| `void` | [process](#method-process)( `delta: float` ) |
| `void` | [cleanup](#method-cleanup)() |

## Enumerations

### enum TriggerEvent {#enum-triggerevent}

The options of trigger event: damage taken, damage dealt, health below percent, ally died, enemy died, target changed, effect gained, effect lost, ability used.

- **DAMAGE_TAKEN** = `0` - When this entity takes damage
- **DAMAGE_DEALT** = `1` - When this entity deals damage
- **HEALTH_BELOW_PERCENT** = `2` - When health drops below threshold
- **ALLY_DIED** = `3` - When an ally dies
- **ENEMY_DIED** = `4` - When an enemy dies
- **TARGET_CHANGED** = `5` - When target changes
- **EFFECT_GAINED** = `6` - When this entity gains an effect
- **EFFECT_LOST** = `7` - When this entity loses an effect
- **ABILITY_USED** = `8` - When somebody in the fight uses an ability (ability_user says who)

### enum AbilityUser {#enum-abilityuser}

Whose ability sets Ability Used off: an enemy's, its own, anyone's in the fight.

- **ENEMY** = `0` - An enemy in the fight
- **ITSELF** = `1` - The entity itself
- **ANYONE** = `2` - Anyone in the fight, the entity too

## Property descriptions

### String reaction_name = "Unnamed Reaction" {#prop-reaction-name}

Its name in the lists

### TriggerEvent trigger_event = TriggerEvent.DAMAGE_TAKEN {#prop-trigger-event}

What has to happen

### AbilityUser ability_user = AbilityUser.ENEMY {#prop-ability-user}

Whose ability it is: an enemy's in the fight, its own, or anyone's in the fight. It comes when the ability is used (a cast begins). A basic attack is none

### Array[EntityCondition] conditions = [] {#prop-conditions}

It only comes when all of these are met as well

### Array[CombatAction] reaction_actions = [] {#prop-reaction-actions}

What the NPC does, in this order

### float reaction_cooldown = 0.0 {#prop-reaction-cooldown}

After it came, it does not come again for this many seconds

### float health_threshold_percent = 30.0 {#prop-health-threshold-percent}

It comes when the health is below this part of the full health, in percent

## Variable descriptions

### Entity entity {#var-entity}

Reference to the entity

### ModularCombatScript combat_script {#var-combat-script}

Reference to the combat script

### float cooldown_remaining = 0.0 {#var-cooldown-remaining}

Internal cooldown timer

### CombatActionRunner runner = CombatActionRunner.new() {#var-runner}

Does its actions, a combo to its end

### CombatSession current_encounter = null {#var-current-encounter}

The fight the entity is in

### ChronoManager chrono_manager {#var-chrono-manager}

SystemRefrences

### EventManager event_manager {#var-event-manager}

The event manager the reaction listens to.

## Method descriptions

### void setup( system_hub: GameHost.SystemHub, entity_ref: Entity, script: ModularCombatScript ) {#method-setup}

Setup the reaction with entity and behavior script references

### void set_encounter( encounter: CombatSession ) {#method-set-encounter}

Set the current encounter and connect/disconnect encounter signals

### bool should_trigger() {#method-should-trigger}

Check if reaction should trigger (called by combat script or signal handlers)

### void execute_reaction() {#method-execute-reaction}

Execute the reaction

### void go_on( delta: float ) {#method-go-on}

One tick of what takes time in its actions (called by the combat script)

### void process( delta: float ) {#method-process}

Update cooldown (called by combat script)

### void cleanup() {#method-cleanup}

Cleanup

