<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Effect

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [AbilityBoostEffect](/advanced/abilities-and-effects/effects-stats/ability-boost-effect), [AbilityCastModifierEffect](/advanced/abilities-and-effects/effects-ability/ability-cast-modifier-effect), [AbilityCooldownEffect](/advanced/abilities-and-effects/effects-ability/ability-cooldown-effect), [AbilityEffect](/advanced/abilities-and-effects/effects-ability/ability-effect), [AbilityEffectsModifierEffect](/advanced/abilities-and-effects/effects-ability/ability-effects-modifier-effect), [AbilityMorphEffect](/advanced/abilities-and-effects/effects-ability/ability-morph-effect), [AbilityRangeEffect](/advanced/abilities-and-effects/effects-ability/ability-range-effect), [AbilityRankEffect](/advanced/abilities-and-effects/effects-ability/ability-rank-effect), [AbilityReflectEffect](/advanced/abilities-and-effects/effects-status-and-control/ability-reflect-effect), [AbilityResourceEffect](/advanced/abilities-and-effects/effects-ability/ability-resource-effect), [AbsorbWithPoolEffect](/advanced/abilities-and-effects/effects-stats/absorb-with-pool-effect), [AccessEntityInventoryEffect](/advanced/abilities-and-effects/effects-utility/access-entity-inventory-effect), [ActionBarSlotEffect](/advanced/abilities-and-effects/effects-ability/action-bar-slot-effect), [AddHealthPoolEffect](/advanced/abilities-and-effects/effects-stats/add-health-pool-effect), [AddResourcePoolEffect](/advanced/abilities-and-effects/effects-stats/add-resource-pool-effect), [BasicAttackSwapEffect](/advanced/abilities-and-effects/effects-ability/basic-attack-swap-effect), [CameraShakeEffect](/advanced/abilities-and-effects/effects-status-and-control/camera-shake-effect), [CharmEffect](/advanced/abilities-and-effects/effects-status-and-control/charm-effect), [ClearEffect](/advanced/abilities-and-effects/effects-status-and-control/clear-effect), [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect), [CreateItemEffect](/advanced/abilities-and-effects/effects-item/create-item-effect), [DamageRedirectionEffect](/advanced/abilities-and-effects/effects-damage-and-healing/damage-redirection-effect), [DamageReflectEffect](/advanced/abilities-and-effects/effects-damage-and-healing/damage-reflect-effect), [EffectUnlockInteractable](/advanced/abilities-and-effects/effects-utility/effect-unlock-interactable), [EnchantEquipmentEffect](/advanced/abilities-and-effects/effects-item/enchant-equipment-effect), [EqualizeHealthEffect](/advanced/abilities-and-effects/effects-damage-and-healing/equalize-health-effect), [FlightEffect](/advanced/abilities-and-effects/effects-status-and-control/flight-effect), [GrantRewardEffect](/advanced/abilities-and-effects/effects-utility/grant-reward-effect), [GravityEffect](/advanced/abilities-and-effects/effects-movement/gravity-effect), [GroundMarkEffect](/advanced/abilities-and-effects/effects-utility/ground-mark-effect), [HealAbsorbEffect](/advanced/abilities-and-effects/effects-damage-and-healing/heal-absorb-effect), [HealReflectEffect](/advanced/abilities-and-effects/effects-damage-and-healing/heal-reflect-effect), [HijackableEffect](/advanced/abilities-and-effects/effects-movement/hijackable-effect), [ImmunityEffect](/advanced/abilities-and-effects/effects-status-and-control/immunity-effect), [InterruptEffect](/advanced/abilities-and-effects/effects-status-and-control/interrupt-effect), [LandEffect](/advanced/abilities-and-effects/effects-status-and-control/land-effect), [ModifyHealthPoolEffect](/advanced/abilities-and-effects/effects-stats/modify-health-pool-effect), [ModifyResourcePoolEffect](/advanced/abilities-and-effects/effects-stats/modify-resource-pool-effect), [MountEffect](/advanced/abilities-and-effects/effects-movement/mount-effect), [PetCommandAbilityEffect](/advanced/abilities-and-effects/effects-pets-and-summons/pet-command-ability-effect), [ProficiencyEffect](/advanced/abilities-and-effects/effects-stats/proficiency-effect), [RepeatAbilityEffect](/advanced/abilities-and-effects/effects-ability/repeat-ability-effect), [ResurrectEffect](/advanced/abilities-and-effects/effects-status-and-control/resurrect-effect), [RevealEffect](/advanced/abilities-and-effects/effects-status-and-control/reveal-effect), [RevealMapEffect](/advanced/abilities-and-effects/effects-utility/reveal-map-effect), [ScalingEffect](/advanced/abilities-and-effects/effects-base/scaling-effect), [SchoolLockEffect](/advanced/abilities-and-effects/effects-status-and-control/school-lock-effect), [ScreenLookEffect](/advanced/abilities-and-effects/effects-status-and-control/screen-look-effect), [SetAbilityActiveEffect](/advanced/abilities-and-effects/effects-ability/set-ability-active-effect), [SetStatActiveStateEffect](/advanced/abilities-and-effects/effects-stats/set-stat-active-state-effect), [StatusEffect](/advanced/abilities-and-effects/effects-status-and-control/status-effect), [StealthEffect](/advanced/abilities-and-effects/effects-status-and-control/stealth-effect), [SummonInteractableEffect](/advanced/abilities-and-effects/effects-pets-and-summons/summon-interactable-effect), [SummonPetEffect](/advanced/abilities-and-effects/effects-pets-and-summons/summon-pet-effect), [TauntEffect](/advanced/abilities-and-effects/effects-status-and-control/taunt-effect), [ThreatEffect](/advanced/abilities-and-effects/effects-status-and-control/threat-effect), [TimeDilationEffect](/advanced/abilities-and-effects/effects-status-and-control/time-dilation-effect), [TimeScaleEffect](/advanced/abilities-and-effects/effects-status-and-control/time-scale-effect), [WaterBreathingEffect](/advanced/abilities-and-effects/effects-status-and-control/water-breathing-effect)

Effect is a base class for all effects in the game. It provides a framework for creating, managing, and applying various effects to entities or targets within the game world.

## Description

The class handles effect initialization, application, stacking, and removal. It supports various features such as:

- Aura application and management
- Visual and audio feedback (VFX and SFX)
- Time-based strategies for effect duration and timing
- Stack count management

Child classes of Effect implement a wide variety of specific effects. These child classes should override the _specific_effect_logic() method to implement their unique behavior. This allows for a flexible and extensible effect system that can handle diverse game mechanics.

The Effect class also manages its lifecycle, including initialization, application, refreshing/stacking, and cleanup of resources when the effect ends or is removed.

## Properties

| | | |
|---|---|---|
| `int` | [effect_school](#prop-effect-school) | `0` |
| `AppliedTo` | [applies_to](#prop-applies-to) | `AppliedTo.TARGET` |
| `TimeStrategy` | [time_strategy](#prop-time-strategy) | `TimeStrategy.ImmediateTimeStrategy` |
| `float` | [duration](#prop-duration) | `0.0` |
| `float` | [tick_rate](#prop-tick-rate) | `0.0` |
| `bool` | [follows_local_time](#prop-follows-local-time) | `true` |
| `StackingRule` | [stacking_rule](#prop-stacking-rule) | `StackingRule.NO_LIMITS` |
| `bool` | [refresh](#prop-refresh) | `false` |
| `bool` | [reapply_on_stack](#prop-reapply-on-stack) | `false` |
| `int` | [stack_amount](#prop-stack-amount) | `1` |
| `int` | [max_stacks](#prop-max-stacks) | `1` |
| `WhenFull` | [stack_when_full](#prop-stack-when-full) | `WhenFull.ALLOW` |
| `OnExpire` | [stack_on_expire](#prop-stack-on-expire) | `OnExpire.LOSE_ALL_STACKS` |
| `bool` | [applies_aura](#prop-applies-aura) | `false` |
| `AuraType` | [aura_classification](#prop-aura-classification) |  |
| `bool` | [dispellable_from_gear](#prop-dispellable-from-gear) | `false` |
| `Array[int]` | [groups](#prop-groups) | `[]` |
| `Array[Requirement]` | [requirements](#prop-requirements) | `[]` |
| `int` | [max_uses](#prop-max-uses) | `0` |
| `UseCount` | [uses_count](#prop-uses-count) | `UseCount.ANY_ABILITY` |
| `int` | [uses_filter_id](#prop-uses-filter-id) | `0` |
| `SFXSelection` | [sfx_on_applied](#prop-sfx-on-applied) | `null` |
| `VFXSelection` | [vfx_on_applied](#prop-vfx-on-applied) | `null` |
| `VFXSelectionOneShot` | [footprint_vfx](#prop-footprint-vfx) | `null` |
| `VFXSelectionLoop` | [trail_vfx](#prop-trail-vfx) | `null` |
| `Array[VFXSelection]` | [extra_vfx](#prop-extra-vfx) | `[]` |
| `VFXSelection` | [vfx_on_crit](#prop-vfx-on-crit) | `null` |

## Methods

| | |
|---|---|
| `void` | [process_before_start](#method-process-before-start)( `_effect_instance: EffectInstance` ) |
| `int` | [get_duration_clock](#method-get-duration-clock)() |
| `bool` | [can_follow_local_time](#method-can-follow-local-time)() |
| `bool` | [uses_local_time](#method-uses-local-time)() |
| `bool` | [lives_in_world](#method-lives-in-world)() |
| `Variant` | [get_event_place](#method-get-event-place)( `effect_instance: EffectInstance` ) |
| `Dictionary` | [get_event_details](#method-get-event-details)( `_effect_instance: EffectInstance` ) |
| `Variant` | [place_of](#method-place-of)( `what: Variant` ) *static* |
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `_effect_instance: EffectInstance` ) |
| `void` | [apply](#method-apply)( `effect_instance: EffectInstance` ) |
| `int` | [ticks_in](#method-ticks-in)( `seconds: float, first: float, interval: float` ) *static* |
| `void` | [tick](#method-tick)( `effect_instance: EffectInstance` ) |
| `void` | [stacks_changed](#method-stacks-changed)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `bool` | [holds_state](#method-holds-state)() |
| `int` | [get_shares](#method-get-shares)( `effect_instance: EffectInstance` ) |
| `int` | [count_shares](#method-count-shares)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `bool` | [is_permanent](#method-is-permanent)() |
| `void` | [restore_after_load](#method-restore-after-load)( `effect_instance: EffectInstance` ) |
| `Dictionary` | [get_save_state](#method-get-save-state)( `_effect_instance: EffectInstance` ) |
| `Dictionary` | [get_spent](#method-get-spent)( `_effect_instance: EffectInstance` ) |
| `void` | [set_spent](#method-set-spent)( `_effect_instance: EffectInstance, _spent: Dictionary` ) |
| `Dictionary` | [leave_world](#method-leave-world)( `_effect_instance: EffectInstance` ) |
| `void` | [enter_world](#method-enter-world)( `_effect_instance: EffectInstance, _kept: Dictionary` ) |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |
| `bool` | [ends_on_load](#method-ends-on-load)() |
| `void` | [on_stack_reapply](#method-on-stack-reapply)( `_effect_instance: EffectInstance, _old_stack_count: int, _new_stack_count: int` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `void` | [prepare_shown](#method-prepare-shown)( `_effect_instance: EffectInstance` ) |
| `void` | [show_look](#method-show-look)( `_effect_instance: EffectInstance` ) |
| `void` | [end_look](#method-end-look)( `effect_instance: EffectInstance` ) |
| `void` | [apply_effect_vfx](#method-apply-effect-vfx)( `instance: EffectInstance, crit: bool = false` ) |
| `void` | [cleanup_effect_vfx](#method-cleanup-effect-vfx)( `instance: EffectInstance` ) |
| `Dictionary` | [vfx_plays](#method-vfx-plays)( `spawned: Array` ) *static* |
| `String` | [get_duration_description](#method-get-duration-description)() |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `Array[Effect]` | [get_child_effect_definitions](#method-get-child-effect-definitions)( `path: Array[int] = []` ) |
| `Array[int]` | [get_direct_child_effect_ids](#method-get-direct-child-effect-ids)() |
| `Array[int]` | [find_reference_loop](#method-find-reference-loop)( `path: Array[int] = []` ) |
| `String` | [get_tooltip_text](#method-get-tooltip-text)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `bool` | [has_vfx](#method-has-vfx)() |
| `Array[VFXSelection]` | [selections_to_play](#method-selections-to-play)( `crit: bool = false` ) |
| `Array[VFXSelection]` | [applied_vfx_selections](#method-applied-vfx-selections)( `crit: bool = false` ) |
| `Dictionary` | [check_requirements](#method-check-requirements)( `entity: Variant, context: Dictionary = {}` ) |
| `Array[GroupDefinition]` | [get_group_definitions](#method-get-group-definitions)() |
| `float` | [get_charge_multiplier](#method-get-charge-multiplier)( `effect_instance: EffectInstance, scales_with_charge: bool, minimum: float` ) |
| `bool` | [counts_as_use](#method-counts-as-use)( `ability: AbilityInstance, abilities: AbilityComponent` ) |

## Enumerations

### enum AppliedTo {#enum-appliedto}

The options of applied to: target, self.

- **TARGET** = `0`
- **SELF** = `1`

### enum TimeStrategy {#enum-timestrategy}

The options of time strategy: immediate time strategy, persistent time strategy, persistent ticking time strategy, temporary time strategy, temporary ticking time strategy.

- **ImmediateTimeStrategy** = `0`
- **PersistentTimeStrategy** = `1`
- **PersistentTickingTimeStrategy** = `2`
- **TemporaryTimeStrategy** = `3`
- **TemporaryTickingTimeStrategy** = `4`

### enum AuraType {#enum-auratype}

The options of aura type: buff, debuff.

- **BUFF** = `0`
- **DEBUFF** = `1`

### enum UseCount {#enum-usecount}

The options of use count: any ability, basic attack, abilities in group, abilities of school, specific ability.

- **ANY_ABILITY** = `0` - every ability the entity uses
- **BASIC_ATTACK** = `1` - its basic attack
- **ABILITIES_IN_GROUP** = `2` - abilities that are in a group (uses_filter_id)
- **ABILITIES_OF_SCHOOL** = `3` - abilities of a school (uses_filter_id)
- **SPECIFIC_ABILITY** = `4` - one ability (uses_filter_id)

### enum WhenFull {#enum-whenfull}

What an application does when the effect is already at its maximum stacks: allow (the refresh and reapply options still run) or refuse (nothing happens, not even a refresh).

- **ALLOW** = `0`
- **REFUSE** = `1`

### enum OnExpire {#enum-onexpire}

What happens when the duration of a stacked effect runs out: all the stacks go, or only one goes and the duration starts again.

- **LOSE_ALL_STACKS** = `0`
- **LOSE_ONE_STACK** = `1`

### enum StackingRule {#enum-stackingrule}

The options of stacking rule: no limits, per originator, global.

- **NO_LIMITS** = `0`
- **PER_ORIGINATOR** = `1`
- **GLOBAL** = `2`

## Property descriptions

### int effect_school = 0 {#prop-effect-school}

The type of effect for Aura's, each is a different school for dispels/purges. None cannot be removed

### AppliedTo applies_to = AppliedTo.TARGET {#prop-applies-to}

Wether the effect should apply to the target or the user

### TimeStrategy time_strategy = TimeStrategy.ImmediateTimeStrategy {#prop-time-strategy}

The time strategy that controls how this effect behaves over time

### float duration = 0.0 {#prop-duration}

Time the effect lasts

### float tick_rate = 0.0 {#prop-tick-rate}

Timer for when effect are applied on tick

### bool follows_local_time = true {#prop-follows-local-time}

The duration and the ticks count in the local time of the entity the effect is on (LocalTime, its Timers channel): a time zone or a Time Dilation stretches a buff or a damage over time (paused at 0), a haste of time shortens it. Off: they keep world time whatever happens to the entity's time. The time effects themselves (TimeDilationEffect, TimeZoneEffect) always keep world time

*Stack Settings*

### StackingRule stacking_rule = StackingRule.NO_LIMITS {#prop-stacking-rule}

The stacking logic

### bool refresh = false {#prop-refresh}

Effect duration resets on new stack gain

### bool reapply_on_stack = false {#prop-reapply-on-stack}

A new stack, or another application at full stacks, does something. An effect that does something each time (damage, a heal, a projectile) does it again. One that holds something (a stat, a lock, a ward) gives one share per stack where that makes sense, or fills up again; it is never put on twice. See `stacks_changed`

### int stack_amount = 1 {#prop-stack-amount}

Stacks applied per application

### int max_stacks = 1 {#prop-max-stacks}

Maximum stacks allowed (respects stacking_rule)

### WhenFull stack_when_full = WhenFull.ALLOW {#prop-stack-when-full}

What an application does when the effect is at its maximum stacks. Refuse: it does nothing at all (no refresh of the duration, no reapply), and the application is reported as refused

### OnExpire stack_on_expire = OnExpire.LOSE_ALL_STACKS {#prop-stack-on-expire}

What happens when the duration runs out. Lose one stack: the stacks wear off one at a time, and the duration starts again for the rest

*Aura Settings*

### bool applies_aura = false {#prop-applies-aura}

Show this effect on the interface as a buff or debuff (buff and debuff bars, nameplates, unit frames). Also what a ClearEffect that removes buffs or debuffs looks at

### AuraType aura_classification {#prop-aura-classification}

Whether it is shown as a buff or a debuff

### bool dispellable_from_gear = false {#prop-dispellable-from-gear}

A dispel (Clear effect) and the Remove All Effects actions leave what worn gear, a set bonus, a gem or an enchant keeps on its wearer. Tick this to let them take this effect off also then: it stays off until the item is put on again

*Groups &amp; Requirements*

### Array[int] groups = [] {#prop-groups}

Groups this effect is in (Seal, Well Fed, Battle Elixir ...). A group can limit how many of its effects are active at once: see GroupDefinition

### Array[Requirement] requirements = [] {#prop-requirements}

What the entity the effect applies to must meet when the effect is applied (a level range, a class, a weapon ...). An effect that fails is rejected

### int max_uses = 0 {#prop-max-uses}

The effect ends after this many uses of abilities by the entity it is on (0 = not limited): "your next spell is instant", "your next attack deals extra damage"

### UseCount uses_count = UseCount.ANY_ABILITY {#prop-uses-count}

Which uses count toward `max_uses`

### int uses_filter_id = 0 {#prop-uses-filter-id}

The group, school or ability the uses are counted for (see `uses_count`)

*SFX &amp; VFX*

### SFXSelection sfx_on_applied = null {#prop-sfx-on-applied}

SFX on effect application

### VFXSelection vfx_on_applied = null {#prop-vfx-on-applied}

Can be any VFX type including beam, path, telegraph, etc.

### VFXSelectionOneShot footprint_vfx = null {#prop-footprint-vfx}

While the effect is on a character: its steps leave this, and this trails behind it (MovementLooks; of two effects that give one, the one applied last wins)

### VFXSelectionLoop trail_vfx = null {#prop-trail-vfx}

*No description yet.*

### Array[VFXSelection] extra_vfx = [] {#prop-extra-vfx}

More VFX played with it (2026-11-14, the user: an enchant's particles AND a material on the weapon; barkskin's skin and its leaves). Each can be any kind; a material comes off when the effect ends.

### VFXSelection vfx_on_crit = null {#prop-vfx-on-crit}

Played in place of the main VFX when the hit or heal of this effect is a critical strike (2026-11-14: crit hits, vfx_&lt;theme&gt;_hit_&lt;size&gt;_crit_NN). With it set, the effect's VFX play just after its hit is worked out, so it is known whether it crit. Empty: the main VFX on a crit too.

## Method descriptions

### void process_before_start( _effect_instance: EffectInstance ) {#method-process-before-start}

Performs final processing before starting the effect (should be overridden in child classes)

### int get_duration_clock() {#method-get-duration-clock}

The clock the effect's duration counts in (TimeScale.Clock): GAME by default, so it slows and stops with the world. An effect whose duration is real seconds of play (a bullet time that lasts 4 s of the player's time, not 13 at a scale of 0.3) overrides this with TimeScale.Clock.PLAY. Ticks stay on game time

### bool can_follow_local_time() {#method-can-follow-local-time}

Can the duration and ticks of this kind of effect follow the local time of the entity it is on? False for the time effects themselves (TimeDilationEffect, TimeZoneEffect): their own time is world time, or a time stopped at 0 would never start again

### bool uses_local_time() {#method-uses-local-time}

Do the duration and ticks count in the local time of the entity the effect is on? (follows_local_time, when the kind of effect can)

### bool lives_in_world() {#method-lives-in-world}

Does the effect have a place of its own in the world, instead of a character or object that holds it? Areas and projectiles do: while it runs, the CombatManager keeps it (world_effects), and it is not on the effect list, the buff bar or the save of its target. Override it in an effect type of your own that has a place and is neither of the two. (An effect of any other type goes to the world only when nothing can hold it: its target is a point, or an object that keeps no effects)

### Variant get_event_place( effect_instance: EffectInstance ) {#method-get-event-place}

Where the effect is, or ended, for CombatManager.effect_event: the unit or the point it is on. A kind of effect that is somewhere else (a projectile, an area, a jump) says so. Null when it is nowhere

### Dictionary get_event_details( _effect_instance: EffectInstance ) {#method-get-event-details}

What this kind of effect adds to the data of CombatManager.effect_event: what was rolled or worked out, so that nobody has to work it out again

### Variant place_of( what: Variant ) {#method-place-of}

The place of a point, or of a node that is in the world. Null for anything else

### void specific_effect_logic( _effect_instance: EffectInstance ) {#method-specific-effect-logic}

Applies the specific logic for this effect (should be overridden in child classes)

### void apply( effect_instance: EffectInstance ) {#method-apply}

The effect starts

### int ticks_in( seconds: float, first: float, interval: float ) {#method-ticks-in}

How many ticks fall into `seconds` when the first comes after `first`: one that falls on the end counts

### void tick( effect_instance: EffectInstance ) {#method-tick}

One tick of a ticking effect. The default does again what the start did, but nothing for an effect that holds something

### void stacks_changed( effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int ) {#method-stacks-changed}

The stacks changed from `old_stack_count` to `new_stack_count`: a new stack or, with the same number twice, another application at full stacks (both only with Reapply On Stack), or stacks that left (fewer than before). The default calls `on_stack_reapply` and then, unless stacks left or the effect holds something, does again what the start did

### bool holds_state() {#method-holds-state}

Does the effect hold something from its start to its end (a bonus, a lock, a ward), instead of doing something each time? Then a tick or a new stack does not start it again

### int get_shares( effect_instance: EffectInstance ) {#method-get-shares}

How many shares of itself an effect that gives one per stack carries now (kept in `applied_stacks`, so a load gives them back). It starts with one

### int count_shares( effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int ) {#method-count-shares}

Counts the shares after the stacks changed (only an effect that reapplies on stack gives more than one). Returns how many came or went

### bool is_permanent() {#method-is-permanent}

Does it last until something takes it off (no end of its own)? Then a passive, a type or gear that gives it has to give it again after a load or a death

### void restore_after_load( effect_instance: EffectInstance ) {#method-restore-after-load}

What a loaded effect does instead of `specific_effect_logic` when it starts again after a load. The default applies the effect again in full (right for everything that is a lasting state: a stat modifier, a status, a ward, a lock). Effects that did something once when they were first applied (a hit, a heal, a launch, a summon) return true from `is_one_off_application` and do nothing: only what lasts (their ticks, their duration) comes back. An effect that ticks never gains or loses a tick by a load: its ticks go on where they were, and when it applies itself here, that is its next tick (EffectInstance.from_save_data)

### Dictionary get_save_state( _effect_instance: EffectInstance ) {#method-get-save-state}

What a save keeps of what the effect made and nobody else saves (a summoned pet): numbers, text, lists and dictionaries with text as keys, &#123;&#125; for nothing. `restore_after_load` finds it in `effect_instance.saved_state`

### Dictionary get_spent( _effect_instance: EffectInstance ) {#method-get-spent}

What of the running effect is used, for worn gear that comes off and goes on again (GearGifts), &#123;&#125; for nothing: "cooldown" (the seconds a proc still has to wait) and "amount" (how much is gone of what it had to give: a shield, a total, charges). Its stacks and its `max_uses` are counted for every effect and do not belong here

### void set_spent( _effect_instance: EffectInstance, _spent: Dictionary ) {#method-set-spent}

The effect, just started, goes on with this used of it (`get_spent`)

### Dictionary leave_world( _effect_instance: EffectInstance ) {#method-leave-world}

The party leaves the world and this effect of one of them runs on: what it made in that world goes with it. Return what `enter_world` needs to make it again in the next one (&#123;&#125; for nothing)

### void enter_world( _effect_instance: EffectInstance, _kept: Dictionary ) {#method-enter-world}

The party is in the next world: make again what `leave_world` kept

### bool is_one_off_application() {#method-is-one-off-application}

True for effects whose application happens once and must not be repeated when a save is loaded

### bool ends_on_load() {#method-ends-on-load}

True for effects that are over when a save is loaded (a move that was under way is not taken up again): the loaded one ends at once, with no VFX or sound

### void on_stack_reapply( _effect_instance: EffectInstance, _old_stack_count: int, _new_stack_count: int ) {#method-on-stack-reapply}

Virtual method for custom stack reapply logic, called by `stacks_changed`: when an existing effect gains stacks (reapply_on_stack is on) and when stacks leave (override in child classes if needed)

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Handles the finishing of the effect, including cleanup and VFX/SFX (override in child classes if needed, call .super for cleanup)

### void prepare_shown( _effect_instance: EffectInstance ) {#method-prepare-shown}

Before an effect that is only shown starts: what `process_before_start` would set that its look needs (how long it lasts). Changes nothing of the game

### void show_look( _effect_instance: EffectInstance ) {#method-show-look}

What an effect that is only shown plays besides its VFX and its sound (the animation of a stun, a telegraph, a shake). Override it in an effect whose logic shows something itself; it must change nothing of the game

### void end_look( effect_instance: EffectInstance ) {#method-end-look}

Ends what show_look and the VFX of an effect that is only shown play (override it with show_look, and call super)

### void apply_effect_vfx( instance: EffectInstance, crit: bool = false ) {#method-apply-effect-vfx}

Apply VFX Plays the VFX of the effect (`crit`: its hit was a critical strike: the crit VFX in place of the main one)

### void cleanup_effect_vfx( instance: EffectInstance ) {#method-cleanup-effect-vfx}

Stop any VFX spawned by this effect (and take its materials off)

### Dictionary vfx_plays( spawned: Array ) {#method-vfx-plays}

Which play of each pooled VFX was kept (instance id -&gt; VFX.play_count)

### String get_duration_description() {#method-get-duration-description}

How long and how often, to put behind the text of the effect: " every 1s for 6s" (it starts with a space), or "" for an effect that is over at once

### String get_effect_description() {#method-get-effect-description}

Get the effect description (to be overridden by child classes)

### Array[Effect] get_child_effect_definitions( path: Array[int] = [] ) {#method-get-child-effect-definitions}

The effects inside this one, flattened depth first (its children, then theirs): what the placeholders of its Description count. A plain effect has none

### Array[int] get_direct_child_effect_ids() {#method-get-direct-child-effect-ids}

The ids of the effects this effect applies itself (its children, the else effects of a conditional). A plain effect has none

### Array[int] find_reference_loop( path: Array[int] = [] ) {#method-find-reference-loop}

The ids of an endless loop of effects that apply each other (A applies B applies A), starting and ending with the same id. Empty when there is none. A loop is cut at run time by the depth limit (GameplayConfig.max_effect_depth), but it will not do what was meant

### String get_tooltip_text() {#method-get-tooltip-text}

The text of the aura tooltip. The Description written for the effect when there is one (its &lt;Effect1&gt; placeholders count the child effects), otherwise the text the effect type writes itself. Ability tooltips keep using the type's text unless the ability says &lt;EffectText1&gt;: see EffectTextUtil

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

### bool has_vfx() {#method-has-vfx}

Check if effect has VFX configured

### Array[VFXSelection] selections_to_play( crit: bool = false ) {#method-selections-to-play}

The VFX that apply_effect_vfx plays on the target (a chain makes its beams itself)

### Array[VFXSelection] applied_vfx_selections( crit: bool = false ) {#method-applied-vfx-selections}

Every VFX the effect plays when it is applied: the main one (on a critical strike the crit one, when it has one), then the extra ones

### Dictionary check_requirements( entity: Variant, context: Dictionary = &#123;&#125; ) {#method-check-requirements}

Does the entity the effect applies to meet every requirement of this effect? (`failed_message` is the reason of the first one it fails)

### Array[GroupDefinition] get_group_definitions() {#method-get-group-definitions}

The groups of this effect that exist in the database

### float get_charge_multiplier( effect_instance: EffectInstance, scales_with_charge: bool, minimum: float ) {#method-get-charge-multiplier}

The factor a drawn shot's charge puts on a value: 1 for a fully drawn shot (or an effect that does not scale), `minimum` for one released at once

### bool counts_as_use( ability: AbilityInstance, abilities: AbilityComponent ) {#method-counts-as-use}

Does this use of an ability count toward `max_uses`?

