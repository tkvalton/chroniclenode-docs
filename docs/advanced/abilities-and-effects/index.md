# Abilities & Effects: how it is built

The [Abilities & Effects chapter](/basic/abilities-and-effects/) explains the editors. This page is the map of the code: the classes, who owns them, what happens when a player presses a button, and where to plug in your own. If **definition** and **instance** are new words, read [Definitions and instances](/advanced/definitions-and-instances) first, and [Pooling](/advanced/pooling) for how the short-lived objects here are reused.

## The two halves

An **ability** is something an entity *does*: it has a user, a target, a cost, a cooldown and a way of being used. An **effect** is something that *happens*: damage, a buff, a push, a summon. An ability is mostly a list of effects with rules around them.

```text
AbilityDefinition ──► AbilityInstance (on one entity, in its AbilityComponent)
   │  targeting strategy ──► TargetStrategyInstance
   │  use strategy ───────► UseStrategyInstance
   └─ on_use_effects [ids] ─► Effect ──► EffectInstance (in the target's EffectsComponent,
                                                         or in the world for areas and projectiles)
                                          ├─ DamageEffect ─► CombatManager ─► the damage pipeline
                                          ├─ CompositeEffect ─► child EffectInstances (share a CastRecord)
                                          └─ ProjectileEffect ─► a projectile ─► an EffectInstance on arrival
```

| Layer | Definition (a resource) | Instance (runtime) | Owner |
|---|---|---|---|
| Ability | [`AbilityDefinition`](/advanced/abilities-and-effects/abilities/ability-definition), [`PassiveAbilityDefinition`](/advanced/abilities-and-effects/abilities/passive-ability-definition), [`ActiveAbilityDefinition`](/advanced/abilities-and-effects/abilities/active-ability-definition) and the charge, combo and power-up kinds | [`AbilityInstance`](/advanced/abilities-and-effects/runtime/ability-instance) | [`AbilityComponent`](/advanced/abilities-and-effects/runtime/ability-component) of the entity |
| Targeting | [`TargetStrategyDefinition`](/advanced/abilities-and-effects/target-strategies/target-strategy-definition) and its types | [`TargetStrategyInstance`](/advanced/abilities-and-effects/runtime/target-strategy-instance) | The ability instance |
| Use | [`UseStrategyDefinition`](/advanced/abilities-and-effects/use-strategies/use-strategy-definition): instant, cast, channel, toggle | [`UseStrategyInstance`](/advanced/abilities-and-effects/runtime/use-strategy-instance) | The ability instance |
| Effect | [`Effect`](/advanced/abilities-and-effects/effects-base/effect) and its 80-odd types | [`EffectInstance`](/advanced/abilities-and-effects/runtime/effect-instance), made by the [`EffectInstancePool`](/advanced/abilities-and-effects/runtime/effect-instance-pool) | [`EffectsComponent`](/advanced/abilities-and-effects/runtime/effects-component) of the target, or the [`CombatManager`](/advanced/entity-stats/combat/combat-manager) for world effects |

## What happens when an ability is used

1. `AbilityComponent.attempt_use_ability_instance` calls `AbilityInstance.use_ability(target, from_action)`.
2. `can_use` refuses an inactive ability, one on cooldown, a dead or incapacitated or silenced user, one the user cannot pay for, a missing ammo, and anything the definition's `validate_ability_usage` refuses (the global cooldown, the requirements; charge abilities add "no charges").
3. The **targeting strategy** validates the target. A failed validation tries the auto-target (not for "out of range").
4. The **cost is paid**, then the **use strategy** runs: *instant* completes at once, *cast* waits the cast time (and can be interrupted), *channel* ticks, *toggle* switches.
5. On completion the effects of `on_use_effects` are started on the targets, after the optional `on_use_effects_delay`, and `handle_completion` runs: cooldown, resource gain, state, the `ability_used` signal.
6. The component starts the global cooldown if the ability is on it.

Passive abilities apply their `passive_effects` when their requirements become true, and remove them when they stop being true.

Costs, cooldowns, gains, cast time and range can be changed by stats: the five `STAT_MODIFIED_PROPERTIES` of `AbilityInstance` are asked through [`StatsComponent.get_ability_modifier_entries`](/advanced/entity-stats/runtime/stats-component), and the strategy instances apply them.

## What happens when an effect runs

`EffectInstance.start_effect()`:

1. `process_before_start`, then the **checks that can reject it**: school immunity of the target and the [hit roll](/advanced/entity-stats/pipeline#the-hit-roll) of the ability. A rejected instance cleans up and says why (`rejection_reason`).
2. The **stacking lookup**, per originator or global, in the entity's component (or the world list for point, area and projectile effects). A hit on an existing instance adds a stack (up to `max_stacks`), optionally refreshes the duration and runs `on_stack_reapply`, and the new instance is thrown away.
3. Otherwise by the **time strategy**: *immediate* effects apply and finish at once and are never registered; *persistent* effects apply and wait; *temporary* ones also start a duration timer; the *ticking* ones add a tick timer (the first application is the first tick).
4. `specific_effect_logic(instance)` is what the effect type does. It registers with the component or the world.
5. It ends through `on_apply_finished` (the duration ran out) or `_on_apply_cancelled` (a dispel, death, the owner gone), then `cleanup()` empties it.

`is_one_off_application()` marks effects whose application is not repeated when a save is loaded (a heal, a reward); an effect that keeps state (a stat modifier, a shield, a status) is applied again so its state is rebuilt.

**Composite effects** hold child effect ids; their children share one [`CastRecord`](/advanced/abilities-and-effects/runtime/cast-record), the per-use memory that lets a heal be "half the damage the strike dealt" and makes the hit roll happen once for the whole use. The type of an effect decides its **category** in the editor by the folder of its script.

## Where each group lives

| Group | Folder of the addon | Page |
|---|---|---|
| Abilities and strategies | `data_classes/abilities/` | The class groups on the left |
| Effect base classes | `data_classes/effects/` | `Effect`, [`CombatResultEffect`](/advanced/abilities-and-effects/effects-base/combat-result-effect) (damage and healing), [`CollisionEffect`](/advanced/abilities-and-effects/effects-base/collision-effect), [`ProcEffect`](/advanced/abilities-and-effects/effects-base/proc-effect), [`ScalingEffect`](/advanced/abilities-and-effects/effects-base/scaling-effect) ... |
| Effect types | `data_classes/effects/<category>/` | One group each: ability, area, amount, composite, conditional, damage and healing, item, movement, pets and summons, procs, projectiles and shots, stats, status and control, utility |
| Runtime | `runtime_classes/entity/abilities/`, `.../components/ability_component.gd`, `effects_component.gd` | The *Runtime* group |
| Combat | `runtime_classes/combat/` | See [Entity Stats: the pipeline](/advanced/entity-stats/pipeline) |
| Skill trees | `data_classes/skill_tree/`, `runtime_classes/player/skill_tree/` | [Skill trees](/advanced/abilities-and-effects/skill-trees) |

## Chapters of this section

| Page | What it covers |
|---|---|
| [The effect amount](/advanced/abilities-and-effects/effect-amount) | [`EffectAmount`](/advanced/abilities-and-effects/effects-amount/effect-amount), [`AmountSource`](/advanced/abilities-and-effects/effects-amount/amount-source) and the `CastRecord` |
| [Immunities](/advanced/abilities-and-effects/immunities) | Immunities and the status effect definitions |
| [Skill trees](/advanced/abilities-and-effects/skill-trees) | [`SkillTree`](/advanced/abilities-and-effects/skill-trees/skill-tree) and [`SkillTreeInstance`](/advanced/abilities-and-effects/skill-trees/skill-tree-instance) |
| [Definitions and instances](/advanced/definitions-and-instances) | The idea behind the Definition / Instance classes |
| [Pooling](/advanced/pooling) | How effects, projectiles, VFX, timers and sounds are reused |
| [Entity Stats: the hit and heal pipeline](/advanced/entity-stats/pipeline) | What a damage or heal effect does after it starts |

## Extending

| You want | Do |
|---|---|
| **A new effect type** | A script that `extends Effect` (or `CombatResultEffect`, `ScalingEffect`, `CollisionEffect` for the matching families). Override `specific_effect_logic(instance)`, and `on_apply_finished` / `_on_apply_cancelled` if it must undo something. See [Start, tick and new stack](#start-tick-and-new-stack). Give it a `class_name`: the editor finds every class that extends `Effect`, wherever its script is, and its `@export` variables become its fields. If it has a place of its own in the world, as areas and projectiles do, override `lives_in_world()` to return `true`: the combat manager then keeps it, and it is not on the effect list, the buff bar or the save of its target |
| **Fields with a picker** | Name an integer `ability_id`, `effect_id`, `item_id`, `stat_id`, `proficiency_id` ... : [`PropertySelectorRegistry`](/advanced/editor/tools/property-selector-registry) maps the name to a database, and the editor shows a picker. Lists of ids named `ability_ids`, `effect_ids` and so on get the checklist |
| **A new use strategy or target strategy** | Extend `UseStrategyDefinition` / `TargetStrategyDefinition`; the instance class holds the runtime state |
| **A new start in New Ability** | A class that `extends AbilityRecipe`, see [Recipes for new abilities](#recipes-for-new-abilities) |
| **A new kind of step** | A class that `extends AbilityStep`, see [Steps of your own](#steps-of-your-own) |
| **A new ability kind** | Extend `ActiveAbilityDefinition` (see the charge, combo and power-up kinds) and add a matching `AbilityInstance` branch if it needs state |
| **Something to happen when an effect runs, without an effect type** | A [proc](/basic/abilities-and-effects/effect-types) effect on the entity, or connect to the signals of the entity (`effect_gained`, `ability_cast`, ...), or to those of the [whole world](/advanced/world/#world-events) |

Keep a new effect **free of state in its own fields**: it is a definition shared by every use. State belongs in `effect_instance.custom_effect_data` (which is saved, without objects) or in a field you declare on the instance.

## Start, tick and new stack

[`EffectInstance`](/advanced/abilities-and-effects/runtime/effect-instance) calls three methods of an [`Effect`](/advanced/abilities-and-effects/effects-base/effect):

| Method | When | Default |
|---|---|---|
| `apply(instance)` | The effect starts, and after a load (through `restore_after_load`) | `specific_effect_logic` |
| `tick(instance)` | Each tick | `specific_effect_logic` again, but nothing when `holds_state()` is true |
| `stacks_changed(instance, old, new)` | A new stack, or another application at full stacks (the same number twice), both only with **Reapply on stack**; or stacks that left | `on_stack_reapply`, then `specific_effect_logic` again unless stacks left or `holds_state()` is true |

What this means for a type of your own:

- **It does something each time** (damage, a reward): write `specific_effect_logic`, nothing else.
- **It holds something until its end** (a bonus, a lock, a signal it listens to): also return true from `holds_state`. Without it every tick and new stack puts it on once more, and the end takes only one away. Check the types you already have.

```gdscript
func holds_state() -> bool:
	return true
```

- **One share per stack:** call `count_shares(instance, old, new)` in `on_stack_reapply`. It returns how many shares came or went; `get_shares(instance)` says how many there are, also after a load.

**Something that gets used up** on gear (a cooldown, a shield): override `get_spent` to give `{"cooldown": seconds}` and/or `{"amount": what is gone}`, and `set_spent`, so that taking the item off and on refills nothing. Stacks and **Max Uses** are counted for every type.

**Changing one value of the target** (a faction, a gravity, a switch): don't remember the old value and put it back, two effects would overwrite each other. Use [`SourcedValue`](/advanced/managers/utilities/sourced-value): `SourcedValue.give(...)` when the effect starts and `SourcedValue.take_back(...)` when it ends, with the effect instance as the source. For the maximum or regeneration of a pool use `add_change` and `take_changes` of [`PoolInstance`](/advanced/entity-stats/runtime/pool-instance), and for an immunity `hold_immunity` and `release_immunity` of [`StatsComponent`](/advanced/entity-stats/runtime/stats-component).

**When the party changes world,** an effect that runs on keeps nothing of the old one. Return what is needed from `leave_world(instance)` and make it again in `enter_world(instance, kept)`, as a summoned pet does.

## Steps of your own

The kinds in **Add Step** are the [`AbilityStep`](/advanced/abilities-and-effects/steps/ability-step) classes of the toolkit and those in `res://src/ability_steps/` of your project. Mark yours `@tool` and give it a `class_name` that ends in `AbilityStep`; the rest of the name is what the menu shows.

```gdscript
@tool
class_name LogAbilityStep extends AbilityStep

@export var text: String = "Step reached"

func perform(run: AbilityRun) -> void:
	print(run.user.display_name, ": ", text)

func get_summary(_ability: AbilityDefinition) -> String:
	return text
```

`perform` gets the [`AbilityRun`](/advanced/abilities-and-effects/runtime/ability-run): `run.wait(seconds)` holds the list, `run.apply(effect_ids, self)` applies effects. The exported fields are drawn in the form of the step. Override `get_warnings` to say what is wrong with it.

## What a unit casts

`Entity.cast_state` is a [`CastState`](/advanced/abilities-and-effects/runtime/cast-state), or null when the unit casts nothing. `Entity.cast_state_changed(state)` tells when it begins, when a drawn shot is held at full draw, and when it ends.

| Asked | Read |
|---|---|
| What, at whom, how aimed | `ability`, `target` (null when it is gone), `aim` |
| A cast, a channel, or a step that has the caster stand | `kind`: `CAST`, `CHANNEL`, `STEP` |
| Running, held, over | `phase`: `RUNNING`, `HELD`, `ENDED` |
| Since when, how long, how far | `started_at`, `length`, `get_progress()`, `get_time_left()` |
| Interrupting | `is_interruptible()`, `get_interrupt_shield()` |
| Why it ended | `end`: `DONE`, `EARLY`, `CANCELLED`, `REPLACED`, `INTERRUPTED`, `CONTROLLED`, `LOST_SIGHT`, `DIED` |

- Read the state, not the timers of the ability: a slowed local time stretches those.
- A step is no cast: for `STEP`, `casting_ability` is null and `cast_started` is not sent. With `open_ended` there is no countdown.
- A use strategy of your own ends a cast with `user.note_cast_end(ability, why)` before `user.casting_ability = null`; without it the end is `CANCELLED`.

```gdscript
entity.cast_state_changed.connect(func(state: CastState) -> void:
	if state.is_over() and state.end == CastState.End.INTERRUPTED:
		print("interrupted after ", state.get_progress()))
```

## What effects do

`CombatManager.effect_event(kind, instance, data)` tells what **every** effect does, instant or lasting, on a unit or in the world: `STARTED`, `CHANGED`, `TICKED`, `HIT`, `ENDED` and `REFUSED` (with `data.why`). Use it to follow what comes of one effect; to know what is on a unit now, use the [world events](/advanced/world/#world-events).

- `data.root` is the run id of the effect that began it all: a projectile, its hit and the burn it leaves share it. Started minus ended, counted for one root, reaches 0 when the last of them is over.
- With `ENDED`: `reason`, `finished` (false: cut short), `place`, `hits` and `hit_places`.
- Connect before the effect starts: nothing is put together while nobody listens. `data` is a copy you may keep; the instance is used again after its end, so don't keep it.
- A listener that starts or ends effects does it deferred. An effect that is only shown tells nothing.

```gdscript
InstanceUtility.system_hub.combat_manager.effect_event.connect(
	func(kind: CombatManager.EffectEvent, instance: EffectInstance, data: Dictionary) -> void:
		if kind == CombatManager.EffectEvent.ENDED and not data.finished:
			print(instance.definition.display_name, " was cut short"))
```

## Recipes for new abilities

The [**Start from** list of New Ability](/basic/abilities-and-effects/abilities#new-abilities-and-recipes) holds every class of your project that extends [`AbilityRecipe`](/advanced/editor/tools/ability-recipe) and has a title. Give the class a `class_name`; it can lie anywhere in the project.

```gdscript
@tool
class_name SmiteRecipe extends AbilityRecipe

func get_title() -> String:
	return "Smite"

func get_description() -> String:
	return "An instant hit on an enemy in melee range."

func fill(ability: ActiveAbilityDefinition) -> void:
	ability.use_strategy_definition = instant()
	ability.targeting_strategy_definition = enemy(3.0)
	ability.on_use_effects.append(damage(ability, "hit", 25.0).id)
```

`fill` receives the new, empty ability. The helpers `effect`, `damage`, `enemy` and `instant` make and save what it needs. Override `get_ability_script()` for another kind of ability than an active one, and `get_order()` to place the recipe in the list.

## The amount of an effect

The number of a damage, heal or stat modifier effect is an `EffectAmount`, and the effects of one cast share a `CastRecord` so one effect can react to what another did. See [The effect amount: how it is built](/advanced/abilities-and-effects/effect-amount).
