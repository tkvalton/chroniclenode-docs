<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectInstance

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Lightweight runtime instance of an effect that references an EffectDefinition for behavior Handles all runtime state while the definition provides immutable logic

## Variables

| | | |
|---|---|---|
| `Effect` | [definition](#var-definition) |  |
| `int` | [run_id](#var-run-id) | `0` |
| `int` | [root_run_id](#var-root-run-id) | `0` |
| `bool` | [hit_was_crit](#var-hit-was-crit) | `false` |
| `Variant` | [originator](#var-originator) |  |
| `Variant` | [target](#var-target) |  |
| `Variant` | [effect_owner](#var-effect-owner) |  |
| `SignalRegistry` | [signal_registry](#var-signal-registry) |  |
| `SourceType` | [source](#var-source) | `SourceType.PERSISTENT` |
| `CombatManager` | [combat_manager](#var-combat-manager) |  |
| `ChronoManager` | [chrono_manager](#var-chrono-manager) |  |
| `ObjectRegistry` | [object_registry](#var-object-registry) |  |
| `GameHost.SystemHub` | [hub](#var-hub) |  |
| `String` | [registered_with](#var-registered-with) | `""  # "entity", "world", or "none"` |
| `Variant` | [registered_manager](#var-registered-manager) | `null` |
| `bool` | [active](#var-active) | `false` |
| `int` | [stack_count](#var-stack-count) | `1` |
| `float` | [time_started](#var-time-started) |  |
| `bool` | [rejected](#var-rejected) | `false` |
| `String` | [rejection_reason](#var-rejection-reason) | `""` |
| `EndReason` | [end_reason](#var-end-reason) | `EndReason.REMOVED` |
| `bool` | [shown](#var-shown) | `false` |
| `bool` | [restoring](#var-restoring) | `false` |
| `Dictionary` | [saved_state](#var-saved-state) | `{}` |
| `bool` | [of_saved_fight](#var-of-saved-fight) | `false` |
| `Variant` | [intended_target](#var-intended-target) | `null` |
| `float` | [charge_fraction](#var-charge-fraction) | `1.0` |
| `Array[Effect]` | [bonus_child_effects](#var-bonus-child-effects) | `[]` |
| `EffectInstance` | [parent_instance](#var-parent-instance) |  |
| `CastRecord` | [cast_record](#var-cast-record) | `null` |
| `float` | [hit_multiplier](#var-hit-multiplier) | `1.0` |
| `int` | [hit_outcome](#var-hit-outcome) | `0` |
| `Dictionary` | [stack_sources](#var-stack-sources) | `{}` |
| `Dictionary` | [givers](#var-givers) | `{}` |
| `int` | [loose_stacks](#var-loose-stacks) | `0` |
| `Dictionary` | [giver](#var-giver) | `{}` |
| `EffectInstance` | [joined](#var-joined) | `null` |
| `Dictionary` | [spent_before_joining](#var-spent-before-joining) | `{}` |
| `float` | [duration](#var-duration) | `0.0` |
| `float` | [base_duration](#var-base-duration) | `0.0` |
| `float` | [time_remaining](#var-time-remaining) | `0.0` |
| `float` | [tick_interval](#var-tick-interval) | `0.0` |
| `Timer` | [duration_timer](#var-duration-timer) | `null` |
| `Timer` | [tick_timer](#var-tick-timer) | `null` |
| `float` | [last_tick_time](#var-last-tick-time) | `0.0` |
| `Array[EffectInstance]` | [active_child_effects](#var-active-child-effects) | `[]` |
| `Dictionary` | [custom_effect_data](#var-custom-effect-data) | `{}` |
| `Array[Dictionary]` | [signal_connections](#var-signal-connections) | `[]` |

## Methods

| | |
|---|---|
| `void` | [initialize](#method-initialize)( `system_hub: GameHost.SystemHub, effect_def: Effect, new_originator: Variant = null, new_target: Variant = null` ) |
| `Dictionary` | [get_requirement_context](#method-get-requirement-context)() |
| `void` | [start_effect](#method-start-effect)() |
| `bool` | [start_shown](#method-start-shown)( `shown_run_id: int = 0, stacks: int = 1, time_left: float = -1.0, crit: bool = false` ) |
| `void` | [show_change](#method-show-change)( `stacks: int, time_left: float = -1.0` ) |
| `LocalTime` | [get_local_time](#method-get-local-time)() |
| `void` | [update_duration](#method-update-duration)( `new_duration: float` ) |
| `bool` | [use_stacks](#method-use-stacks)( `amount: int, reason: EndReason = EndReason.USED_UP` ) |
| `void` | [remove_effect](#method-remove-effect)( `reason: EndReason = EndReason.REMOVED` ) |
| `void` | [add_giver](#method-add-giver)( `entry: Dictionary` ) |
| `bool` | [is_given_by](#method-is-given-by)( `owner: Object` ) |
| `void` | [leave_giver](#method-leave-giver)( `id: String` ) |
| `float` | [share_of_giver](#method-share-of-giver)( `owner: Object` ) |
| `int` | [stacks_spent_of](#method-stacks-spent-of)( `id: String` ) |
| `void` | [tell](#method-tell)( `kind: CombatManager.EffectEvent, more: Dictionary = {}` ) |
| `void` | [tell_started](#method-tell-started)() |
| `void` | [note_hit](#method-note-hit)( `what: Variant` ) |
| `Array[Node3D]` | [get_hits](#method-get-hits)() |
| `Array[Vector3]` | [get_hit_places](#method-get-hit-places)() |
| `Dictionary` | [get_event_data](#method-get-event-data)() |
| `String` | [end_reason_text](#method-end-reason-text)( `reason: EndReason` ) *static* |
| `float` | [get_time_remaining](#method-get-time-remaining)() |
| `bool` | [is_active](#method-is-active)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary, system_hub: GameHost.SystemHub` ) |
| `CastRecord` | [get_cast_record](#method-get-cast-record)() |
| `void` | [reset](#method-reset)() |
| `void` | [cleanup](#method-cleanup)() |
| `void` | [remove_stacks_from](#method-remove-stacks-from)( `source_entity: Variant` ) |
| `int` | [get_uses_remaining](#method-get-uses-remaining)() |

## Signals

### effect_started( effect: EffectInstance ) {#signal-effect-started}

Emitted when the effect is started

### effect_ended( effect: EffectInstance ) {#signal-effect-ended}

Emitted when the effect has ended or been removed

### sfx_at_position_requested( audio: AudioStream, position: Vector3, volume_db: float, pitch_scale: float, variation: SoundVariation, kind: String, list_key: String ) {#signal-sfx-at-position-requested}

Emitted when SFX needs to be played at a position (for Vector3 targets), with how it varies (its sound variation, kind and list)

### external_inventory_requested( inventory: InventoryComponent, owner: Variant, active: bool ) {#signal-external-inventory-requested}

Emitted when external inventory UI needs to be opened

## Enumerations

### enum EndReason {#enum-endreason}

Why an effect ended (read it in a listener of `effect_ended` / `effect_lost`, or ask `end_reason_text`)

- **REMOVED** = `0` - taken off without a more specific reason (an event action, an item taken off ...)
- **EXPIRED** = `1` - its duration ran out
- **DISPELLED** = `2` - cleansed or purged by a Clear effect
- **REPLACED** = `3` - pushed out by another effect of the same group
- **DEATH** = `4` - the entity it was on died
- **USED_UP** = `5` - its charges, its uses or its shield were used up, or it was consumed
- **COMPLETED** = `6` - it did what it was for (a dash that arrived, a one-off effect that is done)
- **SOURCE_LEFT** = `7` - its source (the caster) left, died or lost its hold

### enum SourceType {#enum-sourcetype}

The options of source type: intrinsic, external, stateful, persistent.

- **INTRINSIC** = `0`
- **EXTERNAL** = `1`
- **STATEFUL** = `2`

### enum _Told {#enum--told}

- **NOTHING** = `0`
- **STARTED** = `1`
- **OVER** = `2`

## Constants

- `float` **MIN_DURATION** = `0.1`
- `int` **MAX_HITS** = `128` - The most units, and the most places, an effect remembers that it hit (the last ones: an aura may run for hours)

## Variable descriptions

### Effect definition {#var-definition}

Reference to the immutable effect definition (shared across all instances)

### int run_id = 0 {#var-run-id}

The id of this run of the effect: every start gets a new one, while the instance object itself is pooled and used again. It tells apart three copies of the same buff from three casters (EffectsComponent.find_effect_by_run_id): a request to remove one names it, and in a game several players share it is the same on every machine. 0 while the instance waits in the pool

### int root_run_id = 0 {#var-root-run-id}

The run id of the effect that began it all: its own for an effect nobody applied as a child, the one of the outermost parent for a child. It is known also when the parents have ended, so whoever started an effect can follow everything that came of it (CombatManager.effect_event)

### bool hit_was_crit = false {#var-hit-was-crit}

True when a hit or heal of this effect was a critical strike (set by the damage and heal effects; the crit VFX reads it)

### Variant originator {#var-originator}

The entity that created this effect

### Variant target {#var-target}

The entity that this effect is applied to

### Variant effect_owner {#var-effect-owner}

The effect owner (Ability, InteractableObject, etc.)

### SignalRegistry signal_registry {#var-signal-registry}

Signal registry for managing signal connections

### SourceType source = SourceType.PERSISTENT {#var-source}

Source type for save/load logic

### CombatManager combat_manager {#var-combat-manager}

SystemManager refs

### ChronoManager chrono_manager {#var-chrono-manager}

The manager of timers the effect takes its timers from.

### ObjectRegistry object_registry {#var-object-registry}

The registry of the objects of the world.

### GameHost.SystemHub hub {#var-hub}

The systems of the game, for the effects that evaluate conditions (a condition may look an entity up by its id)

### String registered_with = ""  # "entity", "world", or "none" {#var-registered-with}

Track where this effect is registered for proper cleanup

### Variant registered_manager = null {#var-registered-manager}

Reference to the manager

### bool active = false {#var-active}

Whether the effect is currently active

### int stack_count = 1 {#var-stack-count}

Current number of stacks this effect has

### float time_started {#var-time-started}

When this effect was started (timestamp)

### bool rejected = false {#var-rejected}

Set by an effect that found, while it applied, that it cannot stay (a status effect the target is immune to): the instance ends without registering

### String rejection_reason = "" {#var-rejection-reason}

Why the effect was rejected (a requirement it did not meet, an exclusive group that refused it), for the log and the UI

### EndReason end_reason = EndReason.REMOVED {#var-end-reason}

Why the effect ended (set just before `effect_ended` is emitted; EXPIRED when the duration ran out)

### bool shown = false {#var-shown}

This instance only shows an effect that runs on another machine (CombatManager.show_effect): its VFX, sound, icon and time left. Its logic, its ticks and what its end does never run here

### bool restoring = false {#var-restoring}

True while a loaded effect applies for the first time: the effect restores itself instead of running its application (see Effect.restore_after_load)

### Dictionary saved_state =  {#var-saved-state}

What the effect saved of what it had made (Effect.get_save_state), there for Effect.restore_after_load; empty at any other time

### bool of_saved_fight = false {#var-of-saved-fight}

A load gave it back to an NPC that had gained it in a fight: it is not the NPC's own (NPC.is_effect_of_its_fight)

### Variant intended_target = null {#var-intended-target}

What the effect was aimed at, also when it applies to the originator (applies_to Self makes `target` the originator): a misdirection on the caster still knows who it was aimed at

### float charge_fraction = 1.0 {#var-charge-fraction}

How far the shot that caused this effect was drawn (0 to 1; 1 when it was not drawn): damage and healing that scale with the charge read it

### Array[Effect] bonus_child_effects = [] {#var-bonus-child-effects}

Effects a composite effect applies to its targets on top of its own children: the ammo of a shot (a poison arrow poisons whoever the arrow hits)

### EffectInstance parent_instance {#var-parent-instance}

The effect that applied this one as one of its children (null for a root effect)

### CastRecord cast_record = null {#var-cast-record}

What the effects of this cast did so far (shared by every effect instance of the cast); see get_cast_record

### float hit_multiplier = 1.0 {#var-hit-multiplier}

How much of its damage and healing the effect keeps: 1 normally, less after a glancing hit (see HitRules). Set when the effect starts

### int hit_outcome = 0 {#var-hit-outcome}

The outcome of the hit roll this effect took part in (HitRules.Outcome.HIT when it did not roll)

### Dictionary stack_sources =  {#var-stack-sources}

Who contributed the stacks of a shared effect (originator -&gt; stacks), so losing one source only takes away its own stacks

### Dictionary givers =  {#var-givers}

The worn gear that gives this effect (GearGifts): id -&gt; &#123;"gifts": GearGifts, "key": String, "owner": item, set or armor class, "stacks": int&#125;. Two rings with the same stacking effect are two givers of one instance

### int loose_stacks = 0 {#var-loose-stacks}

The stacks that do not come from worn gear

### Dictionary giver =  {#var-giver}

Set by GearGifts before the start: which gift this is (an entry of `givers`)

### EffectInstance joined = null {#var-joined}

The running effect this one stacked with instead of starting itself, and what was used of it then (only told to GearGifts)

### Dictionary spent_before_joining =  {#var-spent-before-joining}

*No description yet.*

### float duration = 0.0 {#var-duration}

Effect duration (0 = permanent, -1 = immediate)

### float base_duration = 0.0 {#var-base-duration}

The duration the effect starts with and goes back to when a stack refreshes it (a loaded effect starts with what was left)

### float time_remaining = 0.0 {#var-time-remaining}

Time remaining for the effect

### float tick_interval = 0.0 {#var-tick-interval}

Tick interval for ticking effects (0 = no ticking)

### Timer duration_timer = null {#var-duration-timer}

Timer for duration management (only created when needed)

### Timer tick_timer = null {#var-tick-timer}

Timer for tick management (only created when needed)

### float last_tick_time = 0.0 {#var-last-tick-time}

Last tick time for manual tick tracking

### Array[EffectInstance] active_child_effects = [] {#var-active-child-effects}

Array of active child effect instances (for cleanup tracking)

### Dictionary custom_effect_data =  {#var-custom-effect-data}

Custom data dictionary for effect-specific runtime information

### Array[Dictionary] signal_connections = [] {#var-signal-connections}

Array of connected signal connections for cleanup

## Method descriptions

### void initialize( system_hub: GameHost.SystemHub, effect_def: Effect, new_originator: Variant = null, new_target: Variant = null ) {#method-initialize}

Initialize the effect instance with definition and basic setup

### Dictionary get_requirement_context() {#method-get-requirement-context}

What the requirements of the effect may ask about what it belongs to: the rank of its ability, the item level of its item

### void start_effect() {#method-start-effect}

Start the effect and begin its logic. Effects that start inside effects are counted: past GameplayConfig.max_effect_depth the effect is refused (An effect on or from a unit that is only shown here is refused: the machine that has its rules starts it, and CombatManager.show_effect shows it)

### bool start_shown( shown_run_id: int = 0, stacks: int = 1, time_left: float = -1.0, crit: bool = false ) {#method-start-shown}

Shows the effect instead of starting it (CombatManager.show_effect). False when the effect is this machine's to run: then nothing is shown

### void show_change( stacks: int, time_left: float = -1.0 ) {#method-show-change}

An effect that is shown has other stacks or another time left (below 0: its whole duration again)

### LocalTime get_local_time() {#method-get-local-time}

The local time the duration and the ticks count in: the one of the entity the effect is on (LocalTime, its Timers channel), so a time zone or a Time Dilation stretches a buff or a damage over time (paused at 0) and a haste of time shortens it. Null, world time: an effect on no entity, and one that keeps world time (Effect.uses_local_time: Follows local time off, or a time effect itself)

### void update_duration( new_duration: float ) {#method-update-duration}

Update the duration of an active effect (useful for diminishing returns, etc.)

### bool use_stacks( amount: int, reason: EndReason = EndReason.USED_UP ) {#method-use-stacks}

Uses up stacks: what the effect does gets weaker by their share, and its icon is told. It ends when none is left: true then

### void remove_effect( reason: EndReason = EndReason.REMOVED ) {#method-remove-effect}

Remove/cancel the effect

### void add_giver( entry: Dictionary ) {#method-add-giver}

Worn gear gives this effect (GearGifts)

### bool is_given_by( owner: Object ) {#method-is-given-by}

Does this item, set bonus or armor class give the effect?

### void leave_giver( id: String ) {#method-leave-giver}

One giver goes with its stacks. The effect goes on with those of the others, and ends when nobody gives it any more

### float share_of_giver( owner: Object ) {#method-share-of-giver}

The share of the effect that is only there because of this owner (0 to 1)

### int stacks_spent_of( id: String ) {#method-stacks-spent-of}

The stacks of this giver that were used up (a proc that costs stacks). Stacks that wear off with the time are not used

### void tell( kind: CombatManager.EffectEvent, more: Dictionary = &#123;&#125; ) {#method-tell}

Tells the outlet something about this effect. `more` goes on top of what is always told (get_event_data). Nothing is told of an effect that is only shown here

### void tell_started() {#method-tell-started}

Tells that the effect started, once: when it runs, or just before the first thing that comes of it (a hit, a child). An effect that found it cannot stay is refused

### void note_hit( what: Variant ) {#method-note-hit}

The effect reached `what` (a unit, or a place): its children are applied there next. Called by CompositeEffect.apply_child_effects_to_target

### Array[Node3D] get_hits() {#method-get-hits}

The units the effect hit so far that are still there, each once. An effect without children hits what it is on

### Array[Vector3] get_hit_places() {#method-get-hit-places}

The places it hit so far (an effect that reaches points: random places of an area, where a projectile struck the world)

### Dictionary get_event_data() {#method-get-event-data}

What is told with every event (see CombatManager.effect_event)

### String end_reason_text( reason: EndReason ) {#method-end-reason-text}

The words for a reason an effect ended ("expired", "was dispelled" ...), for logs and the interface

### float get_time_remaining() {#method-get-time-remaining}

Get time remaining for this effect

### bool is_active() {#method-is-active}

Check if effect is still active

### Dictionary to_save_data() {#method-to-save-data}

Save instance runtime state

### void from_save_data( save_data: Dictionary, system_hub: GameHost.SystemHub ) {#method-from-save-data}

Load instance runtime state

### CastRecord get_cast_record() {#method-get-cast-record}

What the effects of this cast did so far. Made when first asked for; a child effect shares the record of its parent, and the effects an ability starts share one

### void reset() {#method-reset}

Sets the instance up for reuse: whatever it was doing ends quietly and its runtime state goes back to the start

### void cleanup() {#method-cleanup}

Clean up all resources used by this effect instance

### void remove_stacks_from( source_entity: Variant ) {#method-remove-stacks-from}

Takes away the stacks one source added to this shared effect (that source left combat, died, or its charm broke). The effect ends when no source is left; otherwise it carries on with the stacks that remain, and with another source as its originator when the first one is the one leaving

### int get_uses_remaining() {#method-get-uses-remaining}

How many counted uses are left (-1 when the effect is not limited)

