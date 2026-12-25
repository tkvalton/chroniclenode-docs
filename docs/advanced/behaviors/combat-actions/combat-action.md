<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CombatAction

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ActivateQuestCombatAction](/advanced/behaviors/combat-actions/activate-quest-combat-action), [CallForHelpAction](/advanced/behaviors/combat-actions/call-for-help-action), [ClearTargetAction](/advanced/behaviors/combat-actions/clear-target-action), [ComboAction](/advanced/behaviors/combat-actions/combo-action), [DelayAction](/advanced/behaviors/combat-actions/delay-action), [FaceTargetAction](/advanced/behaviors/combat-actions/face-target-action), [KeepDistanceAction](/advanced/behaviors/combat-actions/keep-distance-action), [MoveToAllyPositionAction](/advanced/behaviors/combat-actions/move-to-ally-position-action), [MoveToPointAction](/advanced/behaviors/combat-actions/move-to-point-action), [PlayStingerCombatAction](/advanced/behaviors/combat-actions/play-stinger-combat-action), [RetreatAction](/advanced/behaviors/combat-actions/retreat-action), [SayCombatAction](/advanced/behaviors/combat-actions/say-combat-action), [SetMusicIntensityCombatAction](/advanced/behaviors/combat-actions/set-music-intensity-combat-action), [SetMusicStateCombatAction](/advanced/behaviors/combat-actions/set-music-state-combat-action), [SpawnInteractableCombatAction](/advanced/behaviors/combat-actions/spawn-interactable-combat-action), [SpawnNPCCombatAction](/advanced/behaviors/combat-actions/spawn-npc-combat-action), [SpawnWorldEffectCombatAction](/advanced/behaviors/combat-actions/spawn-world-effect-combat-action), [StrafeAction](/advanced/behaviors/combat-actions/strafe-action), [SwitchToAllyAction](/advanced/behaviors/combat-actions/switch-to-ally-action), [SwitchToEnemyAction](/advanced/behaviors/combat-actions/switch-to-enemy-action), [SwitchToHighestThreatAction](/advanced/behaviors/combat-actions/switch-to-highest-threat-action), [TriggerEventCombatAction](/advanced/behaviors/combat-actions/trigger-event-combat-action), [UseAbilityAction](/advanced/behaviors/combat-actions/use-ability-action), [UseAbilityAtPointAction](/advanced/behaviors/combat-actions/use-ability-at-point-action), [WaitForConditionAction](/advanced/behaviors/combat-actions/wait-for-condition-action)

CombatAction is the base class for all combat actions. Actions represent things an entity can do during combat.

## Properties

| | | |
|---|---|---|
| `int` | [priority](#prop-priority) | `0` |
| `Array[EntityCondition]` | [conditions](#prop-conditions) | `[]` |
| `float` | [action_cooldown](#prop-action-cooldown) | `0.0` |
| `bool` | [interrupt_casting](#prop-interrupt-casting) | `false` |

## Variables

| | | |
|---|---|---|
| `Timer` | [cooldown_timer](#var-cooldown-timer) |  |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [set_system_refs](#method-set-system-refs)( `p_system_hub: GameHost.SystemHub` ) |
| `bool` | [can_execute](#method-can-execute)( `entity: Entity` ) |
| `bool` | [conditions_met](#method-conditions-met)( `entity: Entity` ) |
| `bool` | [holds_combo](#method-holds-combo)( `entity: Entity, delta: float` ) |
| `bool` | [must_wait](#method-must-wait)( `entity: Entity` ) |
| `bool` | [is_casting](#method-is-casting)( `entity: Entity` ) *static* |
| `bool` | [is_only_a_pause](#method-is-only-a-pause)() |
| `bool` | [takes_time](#method-takes-time)() |
| `void` | [break_off](#method-break-off)() |
| `bool` | [keeps_place](#method-keeps-place)() |
| `bool` | [moves_entity](#method-moves-entity)() |
| `void` | [process](#method-process)( `_delta: float` ) |
| `bool` | [execute](#method-execute)( `entity: Entity` ) |
| `void` | [cleanup](#method-cleanup)() |

## Constants

- `float` **LONGEST_WALK** = `20.0` - The longest that a combo or a list waits for a walk (seconds): one that is held, or cannot get there, is over then

## Property descriptions

### int priority = 0 {#prop-priority}

Priority of this action (higher = checked first in priority lists)

### Array[EntityCondition] conditions = [] {#prop-conditions}

Conditions that must be met for this action to execute

### float action_cooldown = 0.0 {#prop-action-cooldown}

Cooldown for this specific action (independent of ability cooldown)

### bool interrupt_casting = false {#prop-interrupt-casting}

On: the NPC breaks off a cast to do this

## Variable descriptions

### Timer cooldown_timer {#var-cooldown-timer}

Internal cooldown timer

### GameHost.SystemHub system_hub {#var-system-hub}

SystemRefs

## Method descriptions

### void set_system_refs( p_system_hub: GameHost.SystemHub ) {#method-set-system-refs}

Gives the action and its conditions the hub of the game systems.

### bool can_execute( entity: Entity ) {#method-can-execute}

Check if this action can be executed

### bool conditions_met( entity: Entity ) {#method-conditions-met}

Are all conditions of the action met?

### bool holds_combo( entity: Entity, delta: float ) {#method-holds-combo}

An action that takes time (a Delay, a Wait, a walk): true while the combo or the list waits for it. Asked every tick after it was done. A walk is over when the entity has arrived, was stopped or found no way, when something else sent it elsewhere, and after LONGEST_WALK

### bool must_wait( entity: Entity ) {#method-must-wait}

Does a combo have to wait before it does this step? While the NPC casts or channels (not when the step has Interrupt Casting), stands through a step of an ability, or is stunned

### bool is_casting( entity: Entity ) {#method-is-casting}

Is the entity in the middle of an ability: a cast, a channel, or a step that has it stand?

### bool is_only_a_pause() {#method-is-only-a-pause}

Only a pause (a Delay, a Wait): a list that chooses one action by priority leaves it out, there is nothing after it that could wait

### bool takes_time() {#method-takes-time}

True after an action was done that is not over yet (a Delay, a Wait, a walk, a Combo with steps left): the runner asks holds_combo every tick

### void break_off() {#method-break-off}

An action that takes time ends in the middle

### bool keeps_place() {#method-keeps-place}

Has it sent the entity somewhere, and what it went there for is still to come? The chase does not take it away meanwhile (ModularCombatScript.keeps_place)

### bool moves_entity() {#method-moves-entity}

Does this action walk the entity somewhere? (Override it in the actions that do)

### void process( _delta: float ) {#method-process}

Called every combat tick by the logic that owns the action (cooldowns count on timers: nothing to do here, subclasses may)

### bool execute( entity: Entity ) {#method-execute}

Execute this action

### void cleanup() {#method-cleanup}

Cleanup any resources

