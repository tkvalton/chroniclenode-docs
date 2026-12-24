<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityInstance

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Runtime instance of an ability that references an AbilityDefinition for configuration Handles execution state, cooldowns, and effect application with definition-based logic delegation Now follows the effects architecture pattern - definitions contain logic, instances contain runtime state

## Variables

| | | |
|---|---|---|
| `AbilityDefinition` | [definition](#var-definition) |  |
| `Entity` | [user](#var-user) |  |
| `SourceType` | [source](#var-source) | `SourceType.PERSISTENT` |
| `CombatManager` | [combat_manager](#var-combat-manager) |  |
| `ChronoManager` | [chrono_manager](#var-chrono-manager) |  |
| `TargetStrategyInstance` | [target_strategy_instance](#var-target-strategy-instance) |  |
| `UseStrategyInstance` | [use_strategy_instance](#var-use-strategy-instance) |  |
| `AbilityState` | [current_state](#var-current-state) | `AbilityState.READY` |
| `Variant` | [current_target](#var-current-target) | `null` |
| `Vector3` | [use_aim](#var-use-aim) | `Vector3.ZERO` |
| `Dictionary` | [runtime_data](#var-runtime-data) | `{}` |
| `int` | [current_combo_step](#var-current-combo-step) | `0` |
| `Timer` | [combo_timeout_timer](#var-combo-timeout-timer) | `null` |
| `Array[Timer]` | [charge_timers](#var-charge-timers) | `[]` |
| `int` | [current_charges](#var-current-charges) | `0` |
| `Timer` | [cooldown_timer](#var-cooldown-timer) | `null` |
| `Timer` | [application_delay_timer](#var-application-delay-timer) | `null` |
| `Variant` | [delayed_application_target](#var-delayed-application-target) | `null` |
| `bool` | [effects_pending](#var-effects-pending) | `false` |
| `AbilityRun` | [step_run](#var-step-run) | `null` |
| `AbilityRun` | [effect_watch](#var-effect-watch) | `null` |
| `GameHost.SystemHub` | [game_hub](#var-game-hub) |  |
| `Dictionary` | [last_cost_paid](#var-last-cost-paid) | `{}` |
| `float` | [use_charge_fraction](#var-use-charge-fraction) | `1.0` |
| `Dictionary` | [last_ammo_paid](#var-last-ammo-paid) | `{}` |
| `Array[Effect]` | [ammo_effects_for_use](#var-ammo-effects-for-use) | `[]` |
| `Array[EffectInstance]` | [active_passive_effects](#var-active-passive-effects) | `[]` |
| `bool` | [is_monitoring_requirements](#var-is-monitoring-requirements) | `false` |
| `bool` | [icon_changed](#var-icon-changed) | `false` |
| `bool` | [name_changed](#var-name-changed) | `false` |
| `bool` | [description_changed](#var-description-changed) | `false` |
| `Texture2D` | [current_icon](#var-current-icon) | `null` |
| `String` | [current_display_name](#var-current-display-name) | `""` |
| `String` | [current_description](#var-current-description) | `""` |
| `Dictionary` | [runtime_property_overrides](#var-runtime-property-overrides) | `{}` |
| `PropertyModifierSet` | [modifiers](#var-modifiers) | `PropertyModifierSet.new()` |
| `int` | [trained_rank](#var-trained-rank) | `1` |
| `int` | [rewarded_ranks](#var-rewarded-ranks) | `0` |
| `AbilityDefinition` | [unmorphed_definition](#var-unmorphed-definition) | `null` |

## Methods

| | |
|---|---|
| `int` | [get_ability_school](#method-get-ability-school)() |
| `bool` | [get_on_global_cooldown](#method-get-on-global-cooldown)() |
| `Array` | [get_stat_entries](#method-get-stat-entries)( `property_name: String` ) |
| `int` | [get_max_rank](#method-get-max-rank)() |
| `int` | [get_rank](#method-get-rank)() |
| `int` | [get_rank_bonus](#method-get-rank-bonus)() |
| `bool` | [can_rank_up](#method-can-rank-up)() |
| `bool` | [set_rank](#method-set-rank)( `new_rank: int` ) |
| `bool` | [rank_up](#method-rank-up)( `by: int = 1` ) |
| `void` | [notify_rank_bonus_changed](#method-notify-rank-bonus-changed)( `old_bonus: int` ) |
| `Array` | [get_rank_entries](#method-get-rank-entries)( `property_name: String` ) |
| `float` | [get_cooldown_duration](#method-get-cooldown-duration)() |
| `float` | [get_cost_amount](#method-get-cost-amount)() |
| `float` | [get_gain_amount](#method-get-gain-amount)() |
| `int` | [get_cost_pool_id](#method-get-cost-pool-id)() |
| `int` | [get_gain_pool_id](#method-get-gain-pool-id)() |
| `float` | [get_combo_timeout](#method-get-combo-timeout)() |
| `int` | [get_current_combo_step](#method-get-current-combo-step)() |
| `int` | [get_max_combo_steps](#method-get-max-combo-steps)() |
| `float` | [get_combo_timeout_remaining](#method-get-combo-timeout-remaining)() |
| `bool` | [is_in_combo](#method-is-in-combo)() |
| `void` | [set_runtime_property](#method-set-runtime-property)( `property_name: String, value: Variant` ) |
| `void` | [clear_runtime_property](#method-clear-runtime-property)( `property_name: String` ) |
| `bool` | [has_runtime_override](#method-has-runtime-override)( `property_name: String` ) |
| `Dictionary` | [get_all_runtime_overrides](#method-get-all-runtime-overrides)() |
| `void` | [clear_all_runtime_overrides](#method-clear-all-runtime-overrides)() |
| `AbilityUseAttemptResult` | [use_ability](#method-use-ability)( `target: Variant = null, from_action: bool = false, aim: Vector3 = Vector3.ZERO` ) |
| `AbilityUseAttemptResult` | [use_ability_as](#method-use-ability-as)( `lent_user: Entity, target: Variant = null, from_action: bool = false, aim: Vector3 = Vector3.ZERO` ) |
| `void` | [stop_use](#method-stop-use)() |
| `bool` | [is_use_running](#method-is-use-running)() |
| `void` | [apply_ability_effects](#method-apply-ability-effects)( `target: Variant` ) |
| `CastRecord` | [new_cast_record](#method-new-cast-record)() |
| `AbilityUseAttemptResult` | [can_use](#method-can-use)( `from_action: bool = false` ) |
| `bool` | [is_toggled_on](#method-is-toggled-on)() |
| `void` | [refund_cost](#method-refund-cost)() |
| `bool` | [try_interrupt](#method-try-interrupt)() |
| `Timer` | [track_cooldown_timer](#method-track-cooldown-timer)( `timer: Timer` ) |
| `void` | [receive_shared_cooldown](#method-receive-shared-cooldown)( `duration: float` ) |
| `void` | [set_state](#method-set-state)( `new_state: AbilityState` ) |
| `Array` | [get_current_effects](#method-get-current-effects)() |
| `Array[Effect]` | [with_changed_effects](#method-with-changed-effects)( `effects: Array` ) |
| `bool` | [add_effect_by_id](#method-add-effect-by-id)( `effect_id: int` ) |
| `bool` | [take_back_effect](#method-take-back-effect)( `effect_id: int` ) |
| `bool` | [remove_effect_by_id](#method-remove-effect-by-id)( `effect_id: int` ) |
| `bool` | [restore_effect_by_id](#method-restore-effect-by-id)( `effect_id: int` ) |
| `void` | [reset_to_definition_effects](#method-reset-to-definition-effects)() |
| `bool` | [is_effect_removed](#method-is-effect-removed)( `effect: Effect` ) |
| `bool` | [is_running_steps](#method-is-running-steps)() |
| `bool` | [has_effect_modifications](#method-has-effect-modifications)() |
| `int` | [get_own_definition_id](#method-get-own-definition-id)() |
| `AbilityDefinition` | [swap_definition](#method-swap-definition)( `new_definition: AbilityDefinition` ) |
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_description](#method-get-description)() |
| `bool` | [can_miss](#method-can-miss)() |
| `bool` | [is_ranged_attack](#method-is-ranged-attack)() |
| `float` | [get_max_range](#method-get-max-range)() |
| `float` | [get_ai_range](#method-get-ai-range)() |
| `Texture2D` | [get_icon](#method-get-icon)() |
| `int` | [get_id](#method-get-id)() |
| `int` | [get_school](#method-get-school)() |
| `void` | [set_dynamic_icon](#method-set-dynamic-icon)( `new_icon: Texture2D` ) |
| `void` | [set_dynamic_display_name](#method-set-dynamic-display-name)( `new_name: String` ) |
| `void` | [set_dynamic_description](#method-set-dynamic-description)( `new_description: String` ) |
| `void` | [reset_dynamic_properties](#method-reset-dynamic-properties)() |
| `float` | [get_cooldown_remaining](#method-get-cooldown-remaining)() |
| `bool` | [is_on_cooldown](#method-is-on-cooldown)() |
| `int` | [get_current_charges](#method-get-current-charges)() |
| `int` | [get_max_charges](#method-get-max-charges)() |
| `bool` | [is_inactive](#method-is-inactive)() |
| `String` | [get_requirement_failure_message](#method-get-requirement-failure-message)() |
| `String` | [get_requirements_summary](#method-get-requirements-summary)() |
| `bool` | [is_executing](#method-is-executing)() |
| `bool` | [is_ready](#method-is-ready)() |
| `void` | [setup_requirement_monitoring](#method-setup-requirement-monitoring)() |
| `void` | [cleanup_requirement_monitoring](#method-cleanup-requirement-monitoring)() |
| `void` | [check_and_update_requirement_state](#method-check-and-update-requirement-state)() |
| `void` | [activate_passive_effects](#method-activate-passive-effects)() |
| `void` | [restore_passive_effects](#method-restore-passive-effects)() |
| `void` | [apply_passive_effects](#method-apply-passive-effects)() |
| `void` | [remove_passive_effects](#method-remove-passive-effects)() |
| `bool` | [is_passive_active](#method-is-passive-active)() |
| `Array[EffectInstance]` | [get_active_passive_effects](#method-get-active-passive-effects)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |
| `void` | [cleanup](#method-cleanup)() |
| `void` | [cleanup_timers](#method-cleanup-timers)() |
| `String` | [get_ammo_warning](#method-get-ammo-warning)() |
| `void` | [release_input](#method-release-input)() |

## Signals

### ability_used( ability_instance: AbilityInstance ) {#signal-ability-used}

Emitted when the ability is used

### ability_state_changed( ability_instance: AbilityInstance, old_state: AbilityState, new_state: AbilityState ) {#signal-ability-state-changed}

Emitted when ability state changes (ready, cooldown, etc.)

### ability_appearance_changed( ability_instance: AbilityInstance ) {#signal-ability-appearance-changed}

Emitted when ability properties are dynamically changed (icon, name, description)

### rank_changed( ability_instance: AbilityInstance, old_rank: int, new_rank: int ) {#signal-rank-changed}

Emitted when the rank of the ability changes (trained or given by gear or an effect)

### cooldown_started( ability_instance: AbilityInstance, duration: float ) {#signal-cooldown-started}

Emitted when the ability's cooldown starts

### cooldown_ended( ability_instance: AbilityInstance ) {#signal-cooldown-ended}

Emitted when the ability's cooldown ends

### ability_reflected( ability_instance: AbilityInstance, ward_holder: Entity ) {#signal-ability-reflected}

Emitted when a reflective ward sent this ability back at its caster (`ward_holder` is who it was aimed at)

### charge_consumed( ability_instance: AbilityInstance, charges_remaining: int, max_charges: int ) {#signal-charge-consumed}

Emitted when a charge is consumed (for charge stack abilities)

### charge_restored( ability_instance: AbilityInstance, charges_remaining: int, max_charges: int ) {#signal-charge-restored}

Emitted when a charge is restored/regenerated (for charge stack abilities)

### charges_changed( ability_instance: AbilityInstance, charges_remaining: int, max_charges: int ) {#signal-charges-changed}

Emitted when charge count changes for any reason (consumed, restored, or reset)

### toggle_activated( ability_instance: AbilityInstance ) {#signal-toggle-activated}

Emitted when a toggle ability is activated

### toggle_deactivated( ability_instance: AbilityInstance ) {#signal-toggle-deactivated}

Emitted when a toggle ability is deactivated

### toggle_state_changed( ability_instance: AbilityInstance, is_active: bool ) {#signal-toggle-state-changed}

Emitted when toggle state changes for any reason

## Enumerations

### enum AbilityState {#enum-abilitystate}

The options of ability state: ready, casting, channeling, silenced, on cooldown, inactive.

- **READY** = `0`
- **CASTING** = `1`
- **CHANNELING** = `2`
- **SILENCED** = `3`
- **ON_COOLDOWN** = `4`
- **INACTIVE** = `5`

### enum AbilityUseAttemptResult {#enum-abilityuseattemptresult}

The options of ability use attempt result: ok, entity dead, on global cooldown, on cooldown, insufficient resource, ability not found, ability inactive, silenced, target out of range, disarmed ....

- **OK** = `0`
- **ENTITY_DEAD** = `1`
- **ON_GLOBAL_COOLDOWN** = `2`
- **ON_COOLDOWN** = `3`
- **INSUFFICIENT_RESOURCE** = `4`
- **ABILITY_NOT_FOUND** = `5`
- **ABILITY_INACTIVE** = `6`
- **SILENCED** = `7`
- **TARGET_OUT_OF_RANGE** = `8`
- **DISARMED** = `9`
- **INCAPACITATED** = `10`
- **WEAPON_REQUIREMENT_NOT_MET** = `11`
- **INVALID_TARGET** = `12`
- **REQUIREMENTS_NOT_MET** = `13`
- **BUSY** = `14`
- **SCHOOL_LOCKED** = `15`
- **TOGGLE_TOO_SOON** = `16`
- **NO_AMMO** = `17`
- **REFUSED** = `18`
- **TOGGLE_GROUP_BUSY** = `19`

### enum SourceType {#enum-sourcetype}

The options of source type: intrinsic, external, stateful, persistent.

- **INTRINSIC** = `0`
- **EXTERNAL** = `1`
- **STATEFUL** = `2`

## Constants

- `Array[String]` **STAT_MODIFIED_PROPERTIES** = `["cooldown_duration", "cost_amount", "gain_amount", "cast_duration", "max_ran...` - The properties the stats of the user can change (AbilityModifierStatEffect): cooldown, cost, gain, and the cast time and range of the strategies

## Variable descriptions

### AbilityDefinition definition {#var-definition}

Reference to the immutable ability definition (shared across instances)

### Entity user {#var-user}

The entity that owns/uses this ability. An item's ability has no user of its own: each use is lent the user of the item (`use_ability_as`). A use keeps its user to its end (a cast, a channel, a delay before the effects, a toggle that is on), so all it does comes from them: a user set while it runs is not taken, and a lent user goes back when the use is over (`_give_back_lent_user`)

### SourceType source = SourceType.PERSISTENT {#var-source}

Source type for save/load logic

### CombatManager combat_manager {#var-combat-manager}

SystemManagers refs

### ChronoManager chrono_manager {#var-chrono-manager}

The manager of timers the ability takes its timers from.

### TargetStrategyInstance target_strategy_instance {#var-target-strategy-instance}

Runtime instance of the targeting strategy

### UseStrategyInstance use_strategy_instance {#var-use-strategy-instance}

Runtime instance of the use strategy

### AbilityState current_state = AbilityState.READY {#var-current-state}

Current execution state of the ability

### Variant current_target = null {#var-current-target}

Current target for this ability execution

### Vector3 use_aim = Vector3.ZERO {#var-use-aim}

The way the person who aimed the use that runs now aimed it (flat, one metre long); ZERO when it was not aimed. Every cast record of the use gets it

### Dictionary runtime_data =  {#var-runtime-data}

Runtime data storage for ability-specific information

### int current_combo_step = 0 {#var-current-combo-step}

Current combo step (0 = first use, 1 = second use, etc.)

### Timer combo_timeout_timer = null {#var-combo-timeout-timer}

Timer for combo timeout

### Array[Timer] charge_timers = [] {#var-charge-timers}

Array of charge timers for individual charge cooldowns

### int current_charges = 0 {#var-current-charges}

Current number of available charges

### Timer cooldown_timer = null {#var-cooldown-timer}

Timer for ability cooldown

### Timer application_delay_timer = null {#var-application-delay-timer}

Timer for application delay

### Variant delayed_application_target = null {#var-delayed-application-target}

Target stored for delayed application

### bool effects_pending = false {#var-effects-pending}

True from the end of the use strategy until the delayed effects have been applied: the ability cannot be used again meanwhile

### AbilityRun step_run = null {#var-step-run}

The run of the ability's steps while it runs (AbilityRun): the ability is busy until it ends. Not saved

### AbilityRun effect_watch = null {#var-effect-watch}

The run that is told of the effects that start now, when its steps ask what they did

### GameHost.SystemHub game_hub {#var-game-hub}

The hub of the game systems

### Dictionary last_cost_paid =  {#var-last-cost-paid}

What the last use paid, for a refund: &#123;"pool_id": int, "amount": float&#125;

### float use_charge_fraction = 1.0 {#var-use-charge-fraction}

How far a drawn shot was drawn when it was released (0 to 1; 1 for everything that is not drawn): effects that scale with the charge read it

### Dictionary last_ammo_paid =  {#var-last-ammo-paid}

What the last use took as ammo or reagent (see AmmoCost), for the refund

### Array[Effect] ammo_effects_for_use = [] {#var-ammo-effects-for-use}

The effects of the ammo spent by the last use (a poison arrow): applied with the ability's own effects

### Array[EffectInstance] active_passive_effects = [] {#var-active-passive-effects}

Active effect instances from this passive ability (only for PassiveAbilityDefinition)

### bool is_monitoring_requirements = false {#var-is-monitoring-requirements}

Whether this passive is monitoring requirements reactively

### bool icon_changed = false {#var-icon-changed}

Whether the icon has been dynamically changed

### bool name_changed = false {#var-name-changed}

Whether the name has been dynamically changed

### bool description_changed = false {#var-description-changed}

Whether the description has been dynamically changed

### Texture2D current_icon = null {#var-current-icon}

Current dynamic icon (if changed)

### String current_display_name = "" {#var-current-display-name}

Current dynamic display name (if changed)

### String current_description = "" {#var-current-description}

Current dynamic description (if changed)

### Dictionary runtime_property_overrides =  {#var-runtime-property-overrides}

Runtime overrides for definition properties (only set when modified by effects)

### PropertyModifierSet modifiers = PropertyModifierSet.new() {#var-modifiers}

Modifiers from abilities, effects and stats (cooldown, cost, gain ...): they stack and can be taken away by their source

### int trained_rank = 1 {#var-trained-rank}

The rank the ability was trained to (1 = the first rank). The rank that counts is get_rank(): this plus the ranks gear or an effect add

### int rewarded_ranks = 0 {#var-rewarded-ranks}

The part of trained_rank that rewards give again on every load (the ranks of a skill tree node: the tree applies its rewards again after a load). A save keeps trained_rank minus this, so a rank is never counted twice

### AbilityDefinition unmorphed_definition = null {#var-unmorphed-definition}

What the ability is when nothing morphs it (null = it is not morphed). A save writes down this one: the effect morphs it again after the load

## Method descriptions

### int get_ability_school() {#method-get-ability-school}

Get ability school (runtime override or definition)

### bool get_on_global_cooldown() {#method-get-on-global-cooldown}

Get GCD setting (runtime override or definition)

### Array get_stat_entries( property_name: String ) {#method-get-stat-entries}

What the stats of the user change on a property of this ability: ability modifier stat effects, worked out when asked

### int get_max_rank() {#method-get-max-rank}

The highest rank the ability can be trained to

### int get_rank() {#method-get-rank}

The rank of the ability now: what it was trained to, plus the ranks that gear and effects add (+1 to all fire spells; these can go over the highest trained rank)

### int get_rank_bonus() {#method-get-rank-bonus}

The ranks that gear, auras and other effects of the user add to this ability

### bool can_rank_up() {#method-can-rank-up}

Can the ability be trained one more rank?

### bool set_rank( new_rank: int ) {#method-set-rank}

Trains the ability to a rank (between 1 and its highest). True when the rank changed

### bool rank_up( by: int = 1 ) {#method-rank-up}

Trains the ability one or more ranks. False when it is at its highest rank already

### void notify_rank_bonus_changed( old_bonus: int ) {#method-notify-rank-bonus-changed}

Tells the ability that a bonus to its rank changed (gear on or off): its numbers are read live, so only the announcement is needed

### Array get_rank_entries( property_name: String ) {#method-get-rank-entries}

What the rank of this ability changes on a property: the rank properties of the definition at the current rank (nothing for an ability without ranks)

### float get_cooldown_duration() {#method-get-cooldown-duration}

Get cooldown duration: the runtime override, the weapon speed or the definition, then the modifiers on top

### float get_cost_amount() {#method-get-cost-amount}

Get cost amount (runtime override or definition)

### float get_gain_amount() {#method-get-gain-amount}

Get gain amount (runtime override or definition)

### int get_cost_pool_id() {#method-get-cost-pool-id}

Get cost pool name (runtime override or definition)

### int get_gain_pool_id() {#method-get-gain-pool-id}

Get gain pool name (runtime override or definition)

### float get_combo_timeout() {#method-get-combo-timeout}

Get combo timeout (runtime override or definition)

### int get_current_combo_step() {#method-get-current-combo-step}

Get current combo step (for UI display)

### int get_max_combo_steps() {#method-get-max-combo-steps}

Get max combo steps (for UI display)

### float get_combo_timeout_remaining() {#method-get-combo-timeout-remaining}

Get combo timeout remaining (for UI display)

### bool is_in_combo() {#method-is-in-combo}

Check if ability is in combo sequence

### void set_runtime_property( property_name: String, value: Variant ) {#method-set-runtime-property}

Set a runtime property override

### void clear_runtime_property( property_name: String ) {#method-clear-runtime-property}

Clear a runtime property override (reverts to definition value)

### bool has_runtime_override( property_name: String ) {#method-has-runtime-override}

Check if a property has a runtime override

### Dictionary get_all_runtime_overrides() {#method-get-all-runtime-overrides}

Get all runtime overrides (for debugging/save states)

### void clear_all_runtime_overrides() {#method-clear-all-runtime-overrides}

Clear all runtime overrides

### AbilityUseAttemptResult use_ability( target: Variant = null, from_action: bool = false, aim: Vector3 = Vector3.ZERO ) {#method-use-ability}

Execute the ability with optional target and action flag

### AbilityUseAttemptResult use_ability_as( lent_user: Entity, target: Variant = null, from_action: bool = false, aim: Vector3 = Vector3.ZERO ) {#method-use-ability-as}

Uses the ability for a user it is lent to (an item's ability: whoever uses the item, ItemInstance). The use keeps that user to its end (a cast, a channel, a delay before the effects), then the ability has its own user again (an item's has none). While a use of another user runs it is BUSY

### void stop_use() {#method-stop-use}

Ends what is running of the ability because what gave it is gone (its item came off, the ability is forgotten): a toggle that is on is switched off, a cast or a channel is cancelled, as the player would

### bool is_use_running() {#method-is-use-running}

Is a use of the ability running: a cast or a channel, a toggle that is on, or the delay before its effects

### void apply_ability_effects( target: Variant ) {#method-apply-ability-effects}

Apply ability effects with smart registration logic

### CastRecord new_cast_record() {#method-new-cast-record}

A record for the effects of the use that runs now

### AbilityUseAttemptResult can_use( from_action: bool = false ) {#method-can-use}

Check if ability can be used

### bool is_toggled_on() {#method-is-toggled-on}

Is it a toggle that is on now?

### void refund_cost() {#method-refund-cost}

Give back what the last use cost (a cast that was cancelled, not one that an interrupt effect stopped)

### bool try_interrupt() {#method-try-interrupt}

Try to interrupt this ability (an interrupt effect, a kick): what was spent stays spent and the ability goes on cooldown

### Timer track_cooldown_timer( timer: Timer ) {#method-track-cooldown-timer}

Counts a cooldown timer (or a charge's) in the user's own time (LocalTime): a weapon's swing timer in its Actions channel (it is the speed of the attacks), every other cooldown in its Timers channel. Call it before start(). Gives the timer back

### void receive_shared_cooldown( duration: float ) {#method-receive-shared-cooldown}

A member of one of the ability's groups was used: this ability is on cooldown for the shared time too (unless it is busy or already on a longer one)

### void set_state( new_state: AbilityState ) {#method-set-state}

Enhanced state setting with entity coordination

### Array get_current_effects() {#method-get-current-effects}

Get effects to apply (DELEGATED TO DEFINITION)

### Array[Effect] with_changed_effects( effects: Array ) {#method-with-changed-effects}

The effects of a use with what was changed on this ability: `effects` (of the step of a combo or the tier of a power-up that is used now) without the ones that were taken away, and then the ones that were added

### bool add_effect_by_id( effect_id: int ) {#method-add-effect-by-id}

Adds an effect to every use of this ability (each step, each tier). `take_back_effect` takes it off again

### bool take_back_effect( effect_id: int ) {#method-take-back-effect}

Takes one added effect off again (the ability's own effect with that id stays). False when none was added

### bool remove_effect_by_id( effect_id: int ) {#method-remove-effect-by-id}

Takes an effect away from every use of this ability. Two who take the same one away both have to give it back (`restore_effect_by_id`)

### bool restore_effect_by_id( effect_id: int ) {#method-restore-effect-by-id}

Gives an effect back that was taken away, in its own place. False when it was not taken away

### void reset_to_definition_effects() {#method-reset-to-definition-effects}

Reset to definition effects (clear live modifications)

### bool is_effect_removed( effect: Effect ) {#method-is-effect-removed}

Was the effect taken away from the ability?

### bool is_running_steps() {#method-is-running-steps}

Do the steps of the ability run now?

### bool has_effect_modifications() {#method-has-effect-modifications}

Check if ability has been modified from its definition

### int get_own_definition_id() {#method-get-own-definition-id}

The id of the ability itself, also while an effect morphs it into another

### AbilityDefinition swap_definition( new_definition: AbilityDefinition ) {#method-swap-definition}

Swap this ability's definition to another, returning the original for later restoration. Rebuilds strategy instances and reconnects signals to match the new definition.

### String get_display_name() {#method-get-display-name}

Get the display name (dynamic or from definition)

### String get_description() {#method-get-description}

Get the description (dynamic or from definition)

### bool can_miss() {#method-can-miss}

Can this use of the ability miss? Its Hit rule, or the project's choice when it follows the default. Only active abilities roll to hit

### bool is_ranged_attack() {#method-is-ranged-attack}

Is this a ranged attack? Its Attack style, or for Automatic the range of the ability against the melee range of the game settings (no range limit counts as melee)

### float get_max_range() {#method-get-max-range}

Get the max range

### float get_ai_range() {#method-get-ai-range}

The distance an AI works with: the max range, and for an ability with no range limit (a max range of 0, as the targeting treats it) the Sight Range of the user

### Texture2D get_icon() {#method-get-icon}

Get the icon (dynamic or from definition)

### int get_id() {#method-get-id}

Get the ability ID

### int get_school() {#method-get-school}

Get the ability school (use runtime-aware getter)

### void set_dynamic_icon( new_icon: Texture2D ) {#method-set-dynamic-icon}

Set a dynamic icon for this ability instance

### void set_dynamic_display_name( new_name: String ) {#method-set-dynamic-display-name}

Set a dynamic display name for this ability instance

### void set_dynamic_description( new_description: String ) {#method-set-dynamic-description}

Set a dynamic description for this ability instance

### void reset_dynamic_properties() {#method-reset-dynamic-properties}

Reset dynamic properties to definition defaults

### float get_cooldown_remaining() {#method-get-cooldown-remaining}

Get remaining cooldown time

### bool is_on_cooldown() {#method-is-on-cooldown}

Check if ability is on cooldown

### int get_current_charges() {#method-get-current-charges}

Get current charge count (for UI display)

### int get_max_charges() {#method-get-max-charges}

Get max charges (for UI display)

### bool is_inactive() {#method-is-inactive}

Check if ability is inactive

### String get_requirement_failure_message() {#method-get-requirement-failure-message}

Get requirement failure message for UI tooltips

### String get_requirements_summary() {#method-get-requirements-summary}

Get requirements summary for UI tooltips

### bool is_executing() {#method-is-executing}

Check if ability is currently being executed

### bool is_ready() {#method-is-ready}

Check if ability is ready to use (considers charges and requirements)

### void setup_requirement_monitoring() {#method-setup-requirement-monitoring}

Set up reactive requirement monitoring for any ability with requirements. An ability without a user of its own (an item's) watches nobody: can_use asks the requirements of whoever it is lent to

### void cleanup_requirement_monitoring() {#method-cleanup-requirement-monitoring}

Clean up reactive requirement monitoring

### void check_and_update_requirement_state() {#method-check-and-update-requirement-state}

Check requirements and update ability state accordingly

### void activate_passive_effects() {#method-activate-passive-effects}

Apply the passive effects when this ability is added to an entity, if its requirements hold (or it has none). An instance that starts with unmet requirements is INACTIVE and applies them when they become true (check_and_update_requirement_state)

### void restore_passive_effects() {#method-restore-passive-effects}

Puts the passive effects on the user again that a load or a death took off (Entity.restore_lasting_effects). One that still runs stays as it is and is never doubled. Only the permanent ones come back: what an ability did once when it was learned (an immediate effect, one with a duration) is not done again

### void apply_passive_effects() {#method-apply-passive-effects}

Apply passive ability effects to the user entity

### void remove_passive_effects() {#method-remove-passive-effects}

Remove all passive ability effects from the user entity

### bool is_passive_active() {#method-is-passive-active}

Check if this passive ability's effects are currently active

### Array[EffectInstance] get_active_passive_effects() {#method-get-active-passive-effects}

Get all currently active effect instances from this passive

### Dictionary to_save_data() {#method-to-save-data}

Save instance runtime state

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Load instance runtime state

### void cleanup() {#method-cleanup}

Clean up all resources used by this ability instance

### void cleanup_timers() {#method-cleanup-timers}

Gives the cooldown timer back to the manager.

### String get_ammo_warning() {#method-get-ammo-warning}

What to tell the player when the last attempt was refused for missing ammo or a reagent ("Out Of Ammo!")

### void release_input() {#method-release-input}

The key that started this ability was released: a drawn shot is loosed (or cancelled when released too early)

