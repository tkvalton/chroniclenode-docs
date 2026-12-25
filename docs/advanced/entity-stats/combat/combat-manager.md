<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CombatManager

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Complete combat orchestration system that handles damage calculations, effect pooling, combat logging, world effects management, and encounter coordination.

## Variables

| | | |
|---|---|---|
| `CombatCalculations` | [combat_calculations](#var-combat-calculations) |  |
| `EffectInstancePool` | [effect_instance_pool](#var-effect-instance-pool) |  |
| `CombatLogManager` | [combat_log_manager](#var-combat-log-manager) |  |
| `CombatEventRecorder` | [event_recorder](#var-event-recorder) |  |
| `HitStopReactor` | [hit_stop](#var-hit-stop) |  |
| `VFXManager` | [vfx_manager](#var-vfx-manager) |  |
| `Dictionary` | [active_encounters](#var-active-encounters) | `{}` |
| `Dictionary` | [entity_to_encounter_map](#var-entity-to-encounter-map) | `{}` |
| `float` | [encounter_merge_distance](#var-encounter-merge-distance) | `50.0` |
| `float` | [encounter_cleanup_interval](#var-encounter-cleanup-interval) | `5.0` |
| `bool` | [combat_music_active](#var-combat-music-active) | `false` |
| `float` | [combat_music_stop_delay](#var-combat-music-stop-delay) | `2.0` |
| `EnvironmentalEffects` | [environmental_effects](#var-environmental-effects) |  |
| `Array[EffectInstance]` | [world_effects](#var-world-effects) | `[]` |
| `Dictionary` | [world_effects_by_type](#var-world-effects-by-type) | `{}` |
| `Dictionary` | [world_effects_by_originator](#var-world-effects-by-originator) | `{}` |

## Methods

| | |
|---|---|
| `void` | [connect_party_manager_signals](#method-connect-party-manager-signals)( `party_manager: PartyManager` ) |
| `EnvironmentalEffects` | [get_environmental_effects](#method-get-environmental-effects)() |
| `bool` | [is_environmental_effects_ready](#method-is-environmental-effects-ready)() |
| `Array[EffectInstance]` | [get_active_environmental_effects](#method-get-active-environmental-effects)() |
| `void` | [cleanup_environmental_effects](#method-cleanup-environmental-effects)() |
| `void` | [handle_entity_entered_combat](#method-handle-entity-entered-combat)( `entity: Entity` ) |
| `void` | [handle_entity_left_combat](#method-handle-entity-left-combat)( `entity: Entity` ) |
| `void` | [join_encounter](#method-join-encounter)( `entity: Entity, encounter: CombatSession` ) |
| `void` | [handle_unique_encounter_combat_started](#method-handle-unique-encounter-combat-started)( `encounter_node: EncounterGroup, initiating_entity: Entity` ) |
| `void` | [handle_unique_encounter_combat_ended](#method-handle-unique-encounter-combat-ended)( `encounter_node: EncounterGroup, reason: String` ) |
| `bool` | [is_entity_in_encounter](#method-is-entity-in-encounter)( `entity: Entity` ) |
| `CombatSession` | [get_encounter_for_entity](#method-get-encounter-for-entity)( `entity: Entity` ) |
| `Array[Entity]` | [get_entities_in_encounter_with](#method-get-entities-in-encounter-with)( `entity: Entity` ) |
| `void` | [unregister_entity_from_combat_tracking](#method-unregister-entity-from-combat-tracking)( `entity: Entity` ) |
| `void` | [register_entity_for_combat_tracking](#method-register-entity-for-combat-tracking)( `entity: Entity` ) |
| `Array[CombatSession]` | [get_all_encounters](#method-get-all-encounters)() |
| `void` | [start_combat_music](#method-start-combat-music)() |
| `void` | [register_world_effect](#method-register-world-effect)( `effect_instance: EffectInstance` ) |
| `void` | [unregister_world_effect](#method-unregister-world-effect)( `effect_instance: EffectInstance` ) |
| `bool` | [has_world_effect](#method-has-world-effect)( `effect_instance: EffectInstance` ) |
| `EffectInstance` | [spawn_world_effect](#method-spawn-world-effect)( `effect: Effect, position: Vector3` ) |
| `EffectInstance` | [spawn_world_effect_on_target](#method-spawn-world-effect-on-target)( `effect: Effect, target: Variant` ) |
| `Array[EffectInstance]` | [get_world_effects](#method-get-world-effects)() |
| `Array[EffectInstance]` | [get_world_effects_by_type](#method-get-world-effects-by-type)( `effect_type: String` ) |
| `Array[EffectInstance]` | [get_world_area_effects](#method-get-world-area-effects)() |
| `Array[EffectInstance]` | [get_world_collision_effects](#method-get-world-collision-effects)() |
| `Array[EffectInstance]` | [get_world_projectile_effects](#method-get-world-projectile-effects)() |
| `Array` | [get_world_effects_by_originator](#method-get-world-effects-by-originator)( `originator: Entity` ) |
| `Array[EffectInstance]` | [get_world_area_effects_by_originator](#method-get-world-area-effects-by-originator)( `originator: Entity` ) |
| `Array[EffectInstance]` | [get_world_effects_near_point](#method-get-world-effects-near-point)( `point: Vector3, max_distance: float = 5.0` ) |
| `EffectInstance` | [find_existing_world_effect_by_stacking_rule](#method-find-existing-world-effect-by-stacking-rule)( `effect_def: Effect, originator: Entity` ) |
| `int` | [cleanup_world_effects](#method-cleanup-world-effects)() |
| `int` | [clear_world_effects_by_originator](#method-clear-world-effects-by-originator)( `originator: Entity` ) |
| `void` | [end_world_effects](#method-end-world-effects)( `taken_along: Array` ) |
| `void` | [clear_world_effects](#method-clear-world-effects)() |
| `DamageResult` | [apply_damage](#method-apply-damage)( `attacker: Variant, target: Variant, raw_damage: float, damage_type: int, effect_instance: EffectInstance, can_be_avoided: bool = true, chain_depth: int = 0, named: String = ""` ) |
| `bool` | [is_being_hit](#method-is-being-hit)( `target: Variant` ) |
| `void` | [announce_miss](#method-announce-miss)( `attacker: Entity, target: Entity, effect_instance: EffectInstance` ) |
| `DamageResult` | [run_damage_done](#method-run-damage-done)( `attacker: Variant, raw_damage: float, damage_type: int, effect_instance: EffectInstance = null` ) |
| `bool` | [shows_only](#method-shows-only)() |
| `void` | [show_damage](#method-show-damage)( `result: DamageResult` ) |
| `void` | [show_healing](#method-show-healing)( `result: HealingResult` ) |
| `EffectInstance` | [show_effect](#method-show-effect)( `effect: Effect, originator: Variant, target: Variant, run_id: int = 0, stacks: int = 1, time_left: float = -1.0, crit: bool = false` ) |
| `bool` | [hide_effect](#method-hide-effect)( `run_id: int, on: Variant = null, reason: EffectInstance.EndReason = EffectInstance.EndReason.REMOVED` ) |
| `EffectInstance` | [confirm_effect](#method-confirm-effect)( `guess_id: int, run_id: int, on: Variant = null` ) |
| `HealingResult` | [apply_healing](#method-apply-healing)( `healer_entity: Variant, target_entity: Variant, raw_healing: float, effect_instance: EffectInstance, chain_depth: int = 0, only_pool_id: int = 0` ) |
| `HealingResult` | [run_healing_done](#method-run-healing-done)( `healer: Variant, raw_healing: float, effect_instance: EffectInstance = null` ) |
| `int` | [cleanup_invalid_encounters](#method-cleanup-invalid-encounters)() |
| `Variant` | [killer_of](#method-killer-of)( `entity: Variant` ) |
| `Variant` | [owner_of_summon](#method-owner-of-summon)( `unit: Variant` ) *static* |
| `void` | [cleanup](#method-cleanup)() |
| `Dictionary` | [save_data](#method-save-data)() |
| `void` | [load_data](#method-load-data)( `save_data: Dictionary, system_hub: GameHost.SystemHub` ) |

## Signals

### encounter_started( encounter: CombatSession ) {#signal-encounter-started}

Emitted when a new encounter starts

### encounter_ended( encounter: CombatSession, reason: String ) {#signal-encounter-ended}

Emitted when an encounter ends with the reason

### experience_grant_requested( amount: int ) {#signal-experience-grant-requested}

Emitted when an NPC dies in combat with players, requesting experience grant

### kill_experience_requested( amount: int, source: Node3D, fought: Array ) {#signal-kill-experience-requested}

The same experience, with the NPC it is for and the members of the party who fought it (the rule of who gets it: GameplayConfig.party_experience_rule)

### damage_pipeline_completed( result: DamageResult ) {#signal-damage-pipeline-completed}

Emitted when a hit has been fully resolved, with the typed result (also emitted on both entities)

### healing_pipeline_completed( result: HealingResult ) {#signal-healing-pipeline-completed}

Emitted when a heal has been fully resolved, with the typed result (also emitted on both entities)

### effect_event( kind: EffectEvent, instance: EffectInstance, data: Dictionary ) {#signal-effect-event}

The one outlet for what effects do: every effect tells it, instant or lasting, on a unit or in the world. `kind` is an EffectEvent, `data` a copy that may be kept (the instance is used again after its end). Always in `data`: `run` (its id), `root` (the id of the effect that began it all, the same for a projectile and the burn it leaves), `parent`, `owner` (its ability or item), `originator`, `target`, `aimed_at`, `stacks`, `time_left` (INF: until it is taken off), `place` (where it is now, null when it is nowhere), `loading` (put back by a load). `aimed`: the way the person aimed. With ENDED: `reason` (EffectInstance.EndReason), `finished` (it came to its end; false: it was cut short), `place` (where it ended), `hits` (the units it hit, each once) and `hit_places`. The kinds of effect add their own, see Effect.get_event_details. To know what is on a unit now, use WorldEvents.effect_gained and effect_lost: this one may tell a start before the effect is on the unit's list. Told only where the rules of the effect are: an effect that is only shown here (show_effect) tells nothing. A listener that starts or ends effects does it deferred

## Enumerations

### enum EffectEvent {#enum-effectevent}

What effect_event tells about an effect

- **STARTED** = `0` - it runs (an instant one too)
- **CHANGED** = `1` - other stacks, or its time began again; with `joined` and `joined_root` when another application went into it
- **TICKED** = `2` - a tick is next
- **HIT** = `3` - a composite effect (a projectile, an area, a chain, a jump ...) reached `hit`, a unit or a place: its children are applied there next
- **ENDED** = `4` - it is over; every STARTED has one
- **REFUSED** = `5` - it did not start: `why` (a miss, an immunity, a requirement ...)

## Constants

- `String` **SHOWN_ONLY** = `"Only shown here"` - Why a hit, a heal or an effect did nothing: another machine has the rules of what it was for (Entity.is_shown_only)

## Variable descriptions

### CombatCalculations combat_calculations {#var-combat-calculations}

Global combat configuration loaded from database

### EffectInstancePool effect_instance_pool {#var-effect-instance-pool}

Pool for reusing effect instances

### CombatLogManager combat_log_manager {#var-combat-log-manager}

Manager for combat logging and history

### CombatEventRecorder event_recorder {#var-event-recorder}

Builds the combat events (the record of a fight and the lines of the combat channels)

### HitStopReactor hit_stop {#var-hit-stop}

The hit-stops: the short freeze of a critical strike, a kill, a heavy hit (Gameplay Config &gt; Combat &gt; Hit-stop and the trigger tags)

### VFXManager vfx_manager {#var-vfx-manager}

vfx system ref

### Dictionary active_encounters =  {#var-active-encounters}

All currently active encounters [encounter_id: CombatSession]

### Dictionary entity_to_encounter_map =  {#var-entity-to-encounter-map}

Quick lookup for which encounter an entity is in [entity_id: encounter_id]

### float encounter_merge_distance = 50.0 {#var-encounter-merge-distance}

Maximum distance to merge encounters

### float encounter_cleanup_interval = 5.0 {#var-encounter-cleanup-interval}

How often to clean up invalid encounters (seconds)

### bool combat_music_active = false {#var-combat-music-active}

Whether combat music is currently playing

### float combat_music_stop_delay = 2.0 {#var-combat-music-stop-delay}

Delay before stopping combat music after last encounter ends

### EnvironmentalEffects environmental_effects {#var-environmental-effects}

Environmental effects node for world effect origination

### Array[EffectInstance] world_effects = [] {#var-world-effects}

All active world effects

### Dictionary world_effects_by_type =  {#var-world-effects-by-type}

World effects organized by type [effect_type: Array[EffectInstance]]

### Dictionary world_effects_by_originator =  {#var-world-effects-by-originator}

World effects organized by originator [entity_id: Array[EffectInstance]]

## Method descriptions

### void connect_party_manager_signals( party_manager: PartyManager ) {#method-connect-party-manager-signals}

Setup encounter system

### EnvironmentalEffects get_environmental_effects() {#method-get-environmental-effects}

Get reference to the environmental effects node

### bool is_environmental_effects_ready() {#method-is-environmental-effects-ready}

Check if environmental effects system is ready

### Array[EffectInstance] get_active_environmental_effects() {#method-get-active-environmental-effects}

Get all active environmental effects

### void cleanup_environmental_effects() {#method-cleanup-environmental-effects}

Clean up all environmental effects (useful for scene transitions)

### void handle_entity_entered_combat( entity: Entity ) {#method-handle-entity-entered-combat}

Process entity entering combat - find or create encounter

### void handle_entity_left_combat( entity: Entity ) {#method-handle-entity-left-combat}

Process entity leaving combat - remove from encounter

### void join_encounter( entity: Entity, encounter: CombatSession ) {#method-join-encounter}

Puts an entity that is in no fight into one that is going on (an add a boss calls fights in the boss's fight): it is on the side its faction gives it, and goes for one of its enemies there when it was not fighting. An entity in a fight already stays in its own

### void handle_unique_encounter_combat_started( encounter_node: EncounterGroup, initiating_entity: Entity ) {#method-handle-unique-encounter-combat-started}

Handle when a unique encounter group enters combat

### void handle_unique_encounter_combat_ended( encounter_node: EncounterGroup, reason: String ) {#method-handle-unique-encounter-combat-ended}

Handle when a unique encounter group ends combat

### bool is_entity_in_encounter( entity: Entity ) {#method-is-entity-in-encounter}

Check if an entity is currently in any encounter

### CombatSession get_encounter_for_entity( entity: Entity ) {#method-get-encounter-for-entity}

Get the encounter that an entity is currently in

### Array[Entity] get_entities_in_encounter_with( entity: Entity ) {#method-get-entities-in-encounter-with}

Get all entities in the same encounter as the given entity

### void unregister_entity_from_combat_tracking( entity: Entity ) {#method-unregister-entity-from-combat-tracking}

Remove entity from combat tracking when they're freed/destroyed

### void register_entity_for_combat_tracking( entity: Entity ) {#method-register-entity-for-combat-tracking}

Register an entity for combat tracking and connect signals

### Array[CombatSession] get_all_encounters() {#method-get-all-encounters}

Get all active encounters as an array

### void start_combat_music() {#method-start-combat-music}

Start combat music if not already playing

### void register_world_effect( effect_instance: EffectInstance ) {#method-register-world-effect}

Register an effect with the world manager (called by EffectInstance when no entity owner)

### void unregister_world_effect( effect_instance: EffectInstance ) {#method-unregister-world-effect}

Unregister an effect from the world manager

### bool has_world_effect( effect_instance: EffectInstance ) {#method-has-world-effect}

Check if a world effect is registered

### EffectInstance spawn_world_effect( effect: Effect, position: Vector3 ) {#method-spawn-world-effect}

Spawn a world effect at a specific position using EnvironmentalEffects as originator

### EffectInstance spawn_world_effect_on_target( effect: Effect, target: Variant ) {#method-spawn-world-effect-on-target}

Spawn a world effect targeting a specific entity

### Array[EffectInstance] get_world_effects() {#method-get-world-effects}

Get all world effects (copy for safety)

### Array[EffectInstance] get_world_effects_by_type( effect_type: String ) {#method-get-world-effects-by-type}

Get world effects by type

### Array[EffectInstance] get_world_area_effects() {#method-get-world-area-effects}

Get area effects in the world (every type that is an area, a project's own ones too)

### Array[EffectInstance] get_world_collision_effects() {#method-get-world-collision-effects}

Get collision effects in the world (areas and weapon collisions)

### Array[EffectInstance] get_world_projectile_effects() {#method-get-world-projectile-effects}

Get projectile effects in the world

### Array get_world_effects_by_originator( originator: Entity ) {#method-get-world-effects-by-originator}

Find world effects by originator

### Array[EffectInstance] get_world_area_effects_by_originator( originator: Entity ) {#method-get-world-area-effects-by-originator}

Find world area effects by originator

### Array[EffectInstance] get_world_effects_near_point( point: Vector3, max_distance: float = 5.0 ) {#method-get-world-effects-near-point}

Find world effects by target point (within range)

### EffectInstance find_existing_world_effect_by_stacking_rule( effect_def: Effect, originator: Entity ) {#method-find-existing-world-effect-by-stacking-rule}

Find existing world effect that matches stacking rules (called by EffectInstance)

### int cleanup_world_effects() {#method-cleanup-world-effects}

Clean up finished world effects (call this in _process or _ready)

### int clear_world_effects_by_originator( originator: Entity ) {#method-clear-world-effects-by-originator}

Remove all world effects from a specific originator (useful when entity dies/leaves)

### void end_world_effects( taken_along: Array ) {#method-end-world-effects}

The world is left: every effect it keeps ends, except `taken_along` (what the party's effects take to the next world: Effect.leave_world)

### void clear_world_effects() {#method-clear-world-effects}

Remove all world effects (useful for scene transitions)

### DamageResult apply_damage( attacker: Variant, target: Variant, raw_damage: float, damage_type: int, effect_instance: EffectInstance, can_be_avoided: bool = true, chain_depth: int = 0, named: String = "" ) {#method-apply-damage}

Resolves one hit from start to finish and returns the DamageResult every consumer reads. Phase 1: the attacker's calculation (crits, attack power ...) fills `done`. Phase 2: the target completes the result (redirection, immunity, dodge / block / armor, shields, health, death). A script error inside the target's processing returns null from `take_damage`; it is turned into a FAILED result here, so a crash can never be mistaken for a hit. `chain_depth` is 0 for a normal hit and result.next_chain_depth() for damage caused by reacting to a hit (damage reflection, reactive damage). `named`: what the hit is called when no effect did it (a fall).

### bool is_being_hit( target: Variant ) {#method-is-being-hit}

Is a hit on this unit or object being resolved right now? What dies of it waits until the hit is told, so everyone hears the hit first and the death after it (Entity.entity_death, InteractableObject)

### void announce_miss( attacker: Entity, target: Entity, effect_instance: EffectInstance ) {#method-announce-miss}

Tells everyone that an attack missed (the outcome of a failed hit roll)

### DamageResult run_damage_done( attacker: Variant, raw_damage: float, damage_type: int, effect_instance: EffectInstance = null ) {#method-run-damage-done}

Runs only the attacker's damage-done phase (crits, attack power ...) on a number and returns the DamageResult (`done` is the final number; the triggers and steps are recorded). For effects that apply a number of their own (the pool and stat modifier effects) instead of hitting a target.

### bool shows_only() {#method-shows-only}

Does this game only show what another one decides (SystemHub.shows_only)?

### void show_damage( result: DamageResult ) {#method-show-damage}

Shows a hit another machine resolved, on a target that is only shown here: the number, the log line, the hit-stop, the voices and the flinch. It takes no health (StatsComponent.show_pool), wears no gear, sets off no procs or events and starts no fight

### void show_healing( result: HealingResult ) {#method-show-healing}

Shows a heal another machine resolved, on a target that is only shown here: the number and the log line

### EffectInstance show_effect( effect: Effect, originator: Variant, target: Variant, run_id: int = 0, stacks: int = 1, time_left: float = -1.0, crit: bool = false ) {#method-show-effect}

Shows an effect another machine started: its VFX, its sound, its icon and its time left (below 0: its whole duration). It does nothing else, and it stays until hide_effect. `run_id` is the one the other machine gave it; an effect with that id that is shown already gets the new stacks and time instead. `crit`: its hit was a critical strike. Null when nothing is shown

### bool hide_effect( run_id: int, on: Variant = null, reason: EffectInstance.EndReason = EffectInstance.EndReason.REMOVED ) {#method-hide-effect}

Ends an effect that show_effect shows, by its run id: its look goes, and it does nothing else. `on` is the unit it is on (null: an effect of the world)

### EffectInstance confirm_effect( guess_id: int, run_id: int, on: Variant = null ) {#method-confirm-effect}

The machine with the rules says which id an effect has that was shown here on a guess (an id below 0: show_effect without one). It goes on under that id. When that one is shown already, the guess goes. Returns the effect that is shown now, null when the guess is gone

### HealingResult apply_healing( healer_entity: Variant, target_entity: Variant, raw_healing: float, effect_instance: EffectInstance, chain_depth: int = 0, only_pool_id: int = 0 ) {#method-apply-healing}

Resolves one heal from start to finish and returns the HealingResult: the healer's calculation fills `done`, the target completes the result (healing-taken modifiers, pools, revive). A script error is turned into a FAILED result. `only_pool_id` limits the heal to one pool (0 = every pool that receives healing)

### HealingResult run_healing_done( healer: Variant, raw_healing: float, effect_instance: EffectInstance = null ) {#method-run-healing-done}

Runs only the healer's healing-done phase on a number and returns the HealingResult (`done` is the final number)

### int cleanup_invalid_encounters() {#method-cleanup-invalid-encounters}

Clean up invalid encounters and participants

### Variant killer_of( entity: Variant ) {#method-killer-of}

Who killed the entity: the attacker of the hit it is dying of (null for a hit of the world, or a death that was not a hit). Known only while it dies: Entity.entity_death keeps it in last_damage_source (on-kill reactions) and gives the loot to its owner (owner_of_summon), _on_entity_died gives the experience by it

### Variant owner_of_summon( unit: Variant ) {#method-owner-of-summon}

The one a unit acts for: a pet or a summoned object acts for its summoner, followed up to the top owner (a summon of a summon, at most 3 steps); any other unit acts for itself. A summoner that is gone (freed, or there never was one) ends the walk there. Null for no unit

### void cleanup() {#method-cleanup}

Complete system cleanup - clear all encounters, effects, and environmental effects

### Dictionary save_data() {#method-save-data}

The state of the combat system for a save (the combat music, the world effects).

### void load_data( save_data: Dictionary, system_hub: GameHost.SystemHub ) {#method-load-data}

Restores the combat system from a save.

