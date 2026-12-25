<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# NPC

**Inherits:** [Entity](/advanced/entities/runtime/entity) < [CharacterBody3D](https://docs.godotengine.org/en/stable/classes/class_characterbody3d.html)

NPC represents a non-player character in the game. This class handles BOTH editor placement and runtime behavior.

## Description

Editor Mode:

- Creates visual skeleton for scene preview
- Manages UniqueEntityData creation/deletion
- Syncs position changes to database

Runtime Mode:

- Full entity functionality via Entity base class
- Threat table management
- NPC-specific behavior and combat
- Self-registers with ObjectRegistry when initialized

## Properties

| | | |
|---|---|---|
| `Node3D` | [editor_visual_skeleton](#prop-editor-visual-skeleton) |  |

## Variables

| | | |
|---|---|---|
| `ThreatTableComponent` | [threat_table_component](#var-threat-table-component) |  |
| `Marker3D` | [spawn_point](#var-spawn-point) |  |
| `Interaction` | [interaction](#var-interaction) | `null` |
| `Label3D` | [interact_prompt_label](#var-interact-prompt-label) |  |
| `InteractableObject` | [stands_in_for](#var-stands-in-for) | `null` |
| `bool` | [has_event_interaction](#var-has-event-interaction) | `false` |
| `Timer` | [spawn_delay_timer](#var-spawn-delay-timer) | `null` |
| `Timer` | [respawn_timer](#var-respawn-timer) | `null` |
| `Timer` | [despawn_timer](#var-despawn-timer) | `null` |
| `bool` | [is_waiting_to_spawn](#var-is-waiting-to-spawn) | `false      # During spawn_delay` |
| `bool` | [is_kept_out](#var-is-kept-out) | `false` |
| `bool` | [rescale_pending](#var-rescale-pending) | `false` |
| `bool` | [is_respawning](#var-is-respawning) | `false` |
| `float` | [respawn_time_remaining](#var-respawn-time-remaining) | `0.0` |
| `bool` | [corpse_hidden](#var-corpse-hidden) | `false` |

## Methods

| | |
|---|---|
| `void` | [initialize_entity](#method-initialize-entity)( `system_hub: GameHost.SystemHub` ) |
| `void` | [setup_mount_crew](#method-setup-mount-crew)() |
| `void` | [set_event_interaction](#method-set-event-interaction)( `given: Interaction` ) |
| `void` | [show_death](#method-show-death)() |
| `void` | [show_life](#method-show-life)() |
| `void` | [show_corpse_gone](#method-show-corpse-gone)() |
| `void` | [respawn_now](#method-respawn-now)() |
| `void` | [set_encounter_id](#method-set-encounter-id)( `encounter_id: int` ) |
| `int` | [get_encounter_id](#method-get-encounter-id)() |
| `bool` | [save_unique_entity_data](#method-save-unique-entity-data)( `data: UniqueEntityData` ) |
| `void` | [sync_to_unique_data](#method-sync-to-unique-data)() |
| `int` | [get_experience_worth](#method-get-experience-worth)() |
| `bool` | [rescale_level](#method-rescale-level)() |
| `int` | [get_fixed_experience_worth](#method-get-fixed-experience-worth)() |
| `ThreatTableComponent` | [get_threat_table](#method-get-threat-table)() |
| `Vector3` | [get_spawn_position](#method-get-spawn-position)() |
| `void` | [reset_to_spawn](#method-reset-to-spawn)() |
| `bool` | [is_immobile](#method-is-immobile)() |
| `void` | [remember_effects_before_fight](#method-remember-effects-before-fight)() |
| `bool` | [is_effect_of_its_fight](#method-is-effect-of-its-fight)( `instance: EffectInstance` ) |
| `void` | [recover_after_fight](#method-recover-after-fight)() |
| `void` | [process_interaction](#method-process-interaction)( `entity: Entity` ) |
| `void` | [show_interact_prompt](#method-show-interact-prompt)() |
| `void` | [hide_interact_prompt](#method-hide-interact-prompt)() |
| `Dictionary` | [get_animation_tags](#method-get-animation-tags)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `int` | [run_loot_rules](#method-run-loot-rules)( `trigger: LootRule.Trigger, receiver: Entity = null` ) |
| `void` | [face_home](#method-face-home)( `yaw: float` ) |
| `bool` | [is_going_home](#method-is-going-home)() |
| `void` | [start_fight_with](#method-start-fight-with)( `who: Entity` ) |
| `void` | [leave_world](#method-leave-world)() |
| `void` | [build_outside](#method-build-outside)( `system_hub: GameHost.SystemHub` ) |
| `void` | [let_in](#method-let-in)( `registry: ObjectRegistry` ) |
| `void` | [set_active_state](#method-set-active-state)( `system_hub: GameHost.SystemHub, active: bool` ) |
| `void` | [leave_fight](#method-leave-fight)( `system_hub: GameHost.SystemHub` ) |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary, system_hub: GameHost.SystemHub` ) |

## Signals

### level_rescaled( old_level: int, new_level: int ) {#signal-level-rescaled}

The level of the NPC changed because the party changed (old level, new level)

## Constants

- `float` **CORPSE_DESPAWN_SECONDS** = `300.0` - How long a corpse stays before it is hidden, or freed for an NPC spawned while the game runs (when it has nothing left to loot)
- `float` **SPAWNED_BODY_FADE_SECONDS** = `3.5` - How long the body of an NPC spawned while the game runs fades out before it is freed

## Property descriptions

### Node3D editor_visual_skeleton {#prop-editor-visual-skeleton}

Visual skeleton shown in editor for preview (not used at runtime)

## Variable descriptions

### ThreatTableComponent threat_table_component {#var-threat-table-component}

Threat table for tracking threat from players

### Marker3D spawn_point {#var-spawn-point}

Spawn point marker for respawning

### Interaction interaction = null {#var-interaction}

Entity Interactions - NPCs can have multiple interaction types (conversation, vendor, crafting, etc.) Loaded from UniqueEntityData at runtime

### Label3D interact_prompt_label {#var-interact-prompt-label}

The label above the NPC that tells the player what the key does.

### InteractableObject stands_in_for = null {#var-stands-in-for}

The object it stands in the place of (ObjectStandIn: a mimic and its chest), or null

### bool has_event_interaction = false {#var-has-event-interaction}

Did an event give the NPC its interaction (SetPrimaryInteractionAction)? A save keeps such an interaction (finding S14 of the save audit)

### Timer spawn_delay_timer = null {#var-spawn-delay-timer}

Spawn/Respawn/Despawn Timers (managed via ChronoManager)

### Timer respawn_timer = null {#var-respawn-timer}

The timer that brings the NPC back after its death.

### Timer despawn_timer = null {#var-despawn-timer}

The timer that removes the body after the death.

### bool is_waiting_to_spawn = false      # During spawn_delay {#var-is-waiting-to-spawn}

Respawn State Tracking

### bool is_kept_out = false {#var-is-kept-out}

Is it built already, but not in the game yet (a member of a group a spawner still makes)? Hidden, out of the physics, not in the object registry: nobody knows it

### bool rescale_pending = false {#var-rescale-pending}

The party changed while the NPC was in a fight: it takes the new level when the fight ends

### bool is_respawning = false {#var-is-respawning}

During respawn_timer

### float respawn_time_remaining = 0.0 {#var-respawn-time-remaining}

For save/load

### bool corpse_hidden = false {#var-corpse-hidden}

Is the corpse hidden (its despawn time is over)? A save keeps it hidden

## Method descriptions

### void initialize_entity( system_hub: GameHost.SystemHub ) {#method-initialize-entity}

Override initialize_entity to add NPC-specific setup ## Regsitry should initialize

### void setup_mount_crew() {#method-setup-mount-crew}

Puts an AI crew on this NPC when its Mount interaction has seats with an AI that acts when nobody sits in them (a tank that drives and shoots by itself)

### void set_event_interaction( given: Interaction ) {#method-set-event-interaction}

Gives the NPC the interaction of an event in place of the one it has (its own copy, which knows its NPC). A save keeps it

### void show_death() {#method-show-death}

Shows the death of an NPC that is only shown here. It cannot be talked to any more; its loot, its respawn and when its corpse goes are the other machine's

### void show_life() {#method-show-life}

Shows an NPC that is only shown here alive again, with its interaction (and its body, when the corpse was gone)

### void show_corpse_gone() {#method-show-corpse-gone}

Hides the corpse of an NPC that is only shown here (its time is over, or its loot is taken)

### void respawn_now() {#method-respawn-now}

Brings the NPC back now, at its start, as if its respawn timer had run out (an encounter that respawns uses this)

### void set_encounter_id( encounter_id: int ) {#method-set-encounter-id}

Puts the NPC in an encounter (0 = takes it out of one). Its unique data keeps it; when the data is not made yet it is kept until it is.

### int get_encounter_id() {#method-get-encounter-id}

The encounter this NPC belongs to (0 = none).

### bool save_unique_entity_data( data: UniqueEntityData ) {#method-save-unique-entity-data}

Save unique entity data to disk and update cache

### void sync_to_unique_data() {#method-sync-to-unique-data}

Syncs current entity state to its UniqueEntityData

### int get_experience_worth() {#method-get-experience-worth}

The experience this NPC gives when it is defeated: the amount of the project's Kill Experience settings for its level, times its multipliers (see NpcLevels)

### bool rescale_level() {#method-rescale-level}

Gives the NPC the level the party needs now (see NpcLevels.rescale)

### int get_fixed_experience_worth() {#method-get-fixed-experience-worth}

The Experience worth set on this NPC itself: the override of a placed NPC, else its definition (0 = none). The project may use it as the amount, or ignore it for a table or a formula of the level

### ThreatTableComponent get_threat_table() {#method-get-threat-table}

Get the threat table component

### Vector3 get_spawn_position() {#method-get-spawn-position}

Get the spawn position for this NPC

### void reset_to_spawn() {#method-reset-to-spawn}

Reset NPC to spawn position

### bool is_immobile() {#method-is-immobile}

(one that never moves cannot, whatever a cast or an effect that ends gives back)

### void remember_effects_before_fight() {#method-remember-effects-before-fight}

Its fight starts: what it has now is its own (its passives, a blessing an event gave it); what comes during the fight goes if it leaves the fight alive

### bool is_effect_of_its_fight( instance: EffectInstance ) {#method-is-effect-of-its-fight}

Did the effect come to the NPC in a fight: the one that is going on, or the one a save was made in

### void recover_after_fight() {#method-recover-after-fight}

It left its fight alive (a wipe, a leash, nobody left to fight): it goes back to how it was before the fight, so the next pull starts clean (a health phase of a boss does not fire at once). Its health and every pool that starts full are full and a pool that starts empty (rage) is empty; the effects of the fight are gone (what came during it, and what an enemy put on it before), what it always has comes back (passives, its types, its gear); its threat is cleared. A shield an effect gave is left to that effect. A mount or vehicle that is ridden keeps its wounds. The toolkit has no setting for this: an NPC that leaves its fight alive always recovers

### void process_interaction( entity: Entity ) {#method-process-interaction}

Runs the primary interaction of the NPC for an entity.

### void show_interact_prompt() {#method-show-interact-prompt}

Shows the prompt above the NPC.

### void hide_interact_prompt() {#method-hide-interact-prompt}

Hides the prompt above the NPC.

### Dictionary get_animation_tags() {#method-get-animation-tags}

Override to get animation tags from NPCDefinition instead of equipment NPCs don't have real equipment, so they define their animation tags directly

### Dictionary to_save_data() {#method-to-save-data}

Standardized save method (calls parent's to_save_data)

### int run_loot_rules( trigger: LootRule.Trigger, receiver: Entity = null ) {#method-run-loot-rules}

Its loot when it dies: what the object it stands in for holds comes with it

### void face_home( yaw: float ) {#method-face-home}

Turns it, now and whenever it is back at its home

### bool is_going_home() {#method-is-going-home}

Gave up a chase and is on its way back to where its fight began: nothing hurts it and nobody pulls it until it is there (see Leash)

### void start_fight_with( who: Entity ) {#method-start-fight-with}

Goes for someone, as when they came too near

### void leave_world() {#method-leave-world}

Is gone at once, alive: out of its fight, no loot and no experience

### void build_outside( system_hub: GameHost.SystemHub ) {#method-build-outside}

Builds it (its body, stats, bag, abilities) without letting it into the game. let_in does that

### void let_in( registry: ObjectRegistry ) {#method-let-in}

Into the game: from here on it is like any NPC that is spawned

### void set_active_state( system_hub: GameHost.SystemHub, active: bool ) {#method-set-active-state}

Switched off (an event, its encounter) an NPC leaves its fight before it goes, as any other way of leaving does

### void leave_fight( system_hub: GameHost.SystemHub ) {#method-leave-fight}

Out of its fight, alive: the combat manager, the fight and the encounter group are told, the party and the others of the fight let it go as their target, and its threat is cleared. No death, so no experience and no loot. The last enemy that leaves ends the fight

### void from_save_data( save_data: Dictionary, system_hub: GameHost.SystemHub ) {#method-from-save-data}

Standardized load method (calls parent's from_save_data)

