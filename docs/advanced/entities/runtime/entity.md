<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Entity

**Inherits:** [CharacterBody3D](https://docs.godotengine.org/en/stable/classes/class_characterbody3d.html)

**Inherited by:** [NPC](/advanced/entities/runtime/npc), [Pet](/advanced/entities/runtime/pet), [Player](/advanced/entities/runtime/player)

Entity is the base class for all characters and creatures in the game world. It provides core functionality for movement, combat, stats management, and interaction with the game's systems. This class serves as the foundation for both player-controlled characters and AI-driven entities.

## Properties

| | | |
|---|---|---|
| `UniqueEntityData` | [unique_data](#prop-unique-data) |  |
| `EntityDefinition` | [definition](#prop-definition) |  |

## Variables

| | | |
|---|---|---|
| `float` | [jump_velocity](#var-jump-velocity) | `4.5` |
| `bool` | [is_initialized](#var-is-initialized) | `false` |
| `String` | [display_name](#var-display-name) |  |
| `Variant` | [target](#var-target) |  |
| `int` | [spawn_level_override](#var-spawn-level-override) | `0` |
| `int` | [current_level](#var-current-level) | `0` |
| `AbilityInstance` | [casting_ability](#var-casting-ability) | `null` |
| `CastState` | [cast_state](#var-cast-state) |  |
| `FactionDefinition` | [faction](#var-faction) |  |
| `Entity` | [last_damage_source](#var-last-damage-source) | `null` |
| `Dictionary` | [meta_data](#var-meta-data) | `{}` |
| `bool` | [is_active](#var-is-active) | `false` |
| `bool` | [is_dead](#var-is-dead) | `false` |
| `bool` | [currently_moving](#var-currently-moving) | `false` |
| `bool` | [in_combat](#var-in-combat) | `false` |
| `CombatSession` | [current_encounter](#var-current-encounter) | `null` |
| `EffectInstance` | [active_movement_effect](#var-active-movement-effect) | `null` |
| `bool` | [immobile](#var-immobile) | `false` |
| `bool` | [cast_immobile](#var-cast-immobile) | `false` |
| `AbilityRun` | [standing_run](#var-standing-run) | `null` |
| `bool` | [is_falling](#var-is-falling) | `false` |
| `bool` | [is_crouched](#var-is-crouched) | `false` |
| `bool` | [is_swimming](#var-is-swimming) |  |
| `bool` | [is_walking](#var-is-walking) | `false` |
| `bool` | [is_flying](#var-is-flying) |  |
| `bool` | [is_climbing](#var-is-climbing) | `false` |
| `bool` | [fleeing](#var-fleeing) | `false` |
| `bool` | [incapactiated](#var-incapactiated) | `false` |
| `bool` | [disoriented](#var-disoriented) | `false` |
| `bool` | [is_stealthed](#var-is-stealthed) | `false` |
| `GameplayConfig.LODLevel` | [lod_level](#var-lod-level) | `GameplayConfig.LODLevel.HIGH_DETAIL` |
| `GameplayConfig.FogState` | [fog_state](#var-fog-state) | `GameplayConfig.FogState.VISIBLE` |
| `bool` | [is_current_player](#var-is-current-player) | `false` |
| `bool` | [controlled_remotely](#var-controlled-remotely) | `false` |
| `bool` | [shown_only](#var-shown-only) | `false` |
| `bool` | [is_fog_hidden](#var-is-fog-hidden) | `false` |
| `EntityComponentRegistry` | [components](#var-components) |  |
| `CollisionShape3D` | [entity_collision](#var-entity-collision) |  |
| `MapMarkerType` | [map_marker_type](#var-map-marker-type) | `MapMarkerType.ENTITY` |
| `StringName` | [map_icon_override](#var-map-icon-override) | `&""` |
| `Nameplate` | [nameplate](#var-nameplate) |  |
| `Marker3D` | [nameplate_marker](#var-nameplate-marker) |  |
| `ChronoManager` | [chrono_manager](#var-chrono-manager) |  |
| `WorldContainer` | [world_container](#var-world-container) |  |
| `int` | [spawn_id](#var-spawn-id) | `0` |
| `bool` | [ground_locked](#var-ground-locked) | `false` |
| `float` | [ground_locked_seconds](#var-ground-locked-seconds) | `0.0` |
| `float` | [seconds_stationary](#var-seconds-stationary) | `0.0` |
| `float` | [seconds_moving](#var-seconds-moving) | `0.0` |
| `Array[Entity]` | [temporarily_hostile_to](#var-temporarily-hostile-to) | `[]` |
| `Array[int]` | [runtime_entity_tags](#var-runtime-entity-tags) | `[]` |
| `Array[int]` | [suppressed_entity_tags](#var-suppressed-entity-tags) | `[]` |
| `Array[MovementClaim]` | [movement_claims](#var-movement-claims) | `[]` |
| `FlightControl` | [flight](#var-flight) | `null` |
| `FallDamage` | [fall](#var-fall) | `null` |
| `MovementClaim.Mode` | [movement_mode](#var-movement-mode) |  |
| `MountSession` | [mount_session](#var-mount-session) | `null` |
| `Array[MountSession]` | [ridden_sessions](#var-ridden-sessions) | `[]` |
| `Array[MountSession]` | [crew_sessions](#var-crew-sessions) | `[]` |
| `bool` | [mount_hijackable](#var-mount-hijackable) | `false` |
| `bool` | [mount_hijackable_ready](#var-mount-hijackable-ready) | `false` |
| `FactionDefinition` | [faction_before_mount](#var-faction-before-mount) | `null` |
| `Dictionary` | [pending_mount_state](#var-pending-mount-state) | `{}` |
| `bool` | [breath_exempt](#var-breath-exempt) | `false` |
| `bool` | [leaves_footprints](#var-leaves-footprints) | `true` |
| `float` | [breath](#var-breath) | `-1.0` |
| `AimProvider` | [aim_provider](#var-aim-provider) | `null` |
| `StandingRest` | [standing_rest](#var-standing-rest) | `null` |
| `Array` | [loot_rolled](#var-loot-rolled) | `[]` |
| `bool` | [is_corpse_put_back](#var-is-corpse-put-back) | `false` |
| `MovementLooks` | [movement_looks](#var-movement-looks) | `null` |
| `Variant` | [save_position_override](#var-save-position-override) | `null` |

## Methods

| | |
|---|---|
| `bool` | [is_loading_save_data](#method-is-loading-save-data)() |
| `bool` | [is_controlled_by_human](#method-is-controlled-by-human)() |
| `bool` | [is_shown_only](#method-is-shown-only)() |
| `bool` | [only_shown](#method-only-shown)( `unit: Variant` ) *static* |
| `int` | [get_unique_id](#method-get-unique-id)() |
| `void` | [initialize_entity](#method-initialize-entity)( `system_hub: GameHost.SystemHub` ) |
| `void` | [set_crouching](#method-set-crouching)( `wanted: bool` ) |
| `bool` | [has_room_to_stand](#method-has-room-to-stand)() |
| `void` | [fit_body_to_crouch](#method-fit-body-to-crouch)() |
| `void` | [update_movement_tracking](#method-update-movement-tracking)( `delta: float` ) |
| `bool` | [is_moving](#method-is-moving)() |
| `void` | [turn_by](#method-turn-by)( `delta_yaw: float` ) |
| `bool` | [request_facing_yaw](#method-request-facing-yaw)( `yaw: float, speed: int = FaceTargetSpeed.INSTANT` ) |
| `void` | [begin_direct_facing](#method-begin-direct-facing)( `block_auto_face: bool` ) |
| `void` | [end_direct_facing](#method-end-direct-facing)() |
| `bool` | [is_auto_facing_blocked](#method-is-auto-facing-blocked)() |
| `bool` | [is_turning](#method-is-turning)() |
| `bool` | [is_turn_in_progress](#method-is-turn-in-progress)() |
| `float` | [get_target_facing_yaw](#method-get-target-facing-yaw)() |
| `void` | [stop_turning](#method-stop-turning)() |
| `void` | [apply_facing_yaw](#method-apply-facing-yaw)( `yaw: float` ) |
| `void` | [apply_velocity_facing_yaw](#method-apply-velocity-facing-yaw)( `yaw: float` ) |
| `bool` | [is_switched_off](#method-is-switched-off)() |
| `void` | [set_active_state](#method-set-active-state)( `system_hub: GameHost.SystemHub, active: bool` ) |
| `void` | [resume_behavior_system](#method-resume-behavior-system)() |
| `void` | [pause_behavior_system](#method-pause-behavior-system)() |
| `GameplayConfig.LODLevel` | [get_lod_level](#method-get-lod-level)() |
| `bool` | [is_high_detail](#method-is-high-detail)() |
| `bool` | [is_lod_culled](#method-is-lod-culled)() |
| `GameplayConfig.FogState` | [get_fog_state](#method-get-fog-state)() |
| `bool` | [is_fog_visible](#method-is-fog-visible)() |
| `bool` | [is_in_explored_fog](#method-is-in-explored-fog)() |
| `bool` | [is_in_shroud](#method-is-in-shroud)() |
| `int` | [get_current_level](#method-get-current-level)() |
| `int` | [get_max_level](#method-get-max-level)() |
| `void` | [set_entity_level](#method-set-entity-level)( `new_level: int` ) |
| `void` | [level_up](#method-level-up)() |
| `float` | [get_stat](#method-get-stat)( `stat_id: int` ) |
| `bool` | [has_stat](#method-has-stat)( `stat_id: int` ) |
| `Array[int]` | [get_stat_ids_in_group](#method-get-stat-ids-in-group)( `group_id: int` ) |
| `bool` | [add_stat_bonus](#method-add-stat-bonus)( `stat_id: int, amount: float` ) |
| `bool` | [add_stat_multiplier](#method-add-stat-multiplier)( `stat_id: int, amount: float` ) |
| `bool` | [set_stat_multiplier](#method-set-stat-multiplier)( `stat_id: int, multiplier: float` ) |
| `bool` | [is_hostile_to](#method-is-hostile-to)( `other: Variant` ) |
| `bool` | [is_friendly_to](#method-is-friendly-to)( `other: Variant` ) |
| `bool` | [are_friends](#method-are-friends)( `a: Variant, b: Variant` ) *static* |
| `bool` | [is_neutral_to](#method-is-neutral-to)( `other: Variant` ) |
| `bool` | [can_attack](#method-can-attack)( `other: Variant` ) |
| `void` | [make_hostile_to](#method-make-hostile-to)( `other: Entity` ) |
| `void` | [end_temporary_hostility](#method-end-temporary-hostility)() |
| `Array[int]` | [get_entity_tags](#method-get-entity-tags)() |
| `Array[int]` | [get_ui_tag_ids](#method-get-ui-tag-ids)() |
| `Array[UITagDefinition]` | [get_ui_tags](#method-get-ui-tags)() |
| `bool` | [has_ui_tag](#method-has-ui-tag)( `tag: Variant` ) |
| `int` | [get_proficiency_level](#method-get-proficiency-level)( `proficiency_id: int` ) |
| `int` | [get_spoken_language_id](#method-get-spoken-language-id)() |
| `bool` | [has_entity_tag](#method-has-entity-tag)( `tag_id: int` ) |
| `void` | [add_entity_tag](#method-add-entity-tag)( `tag_id: int` ) |
| `void` | [remove_entity_tag](#method-remove-entity-tag)( `tag_id: int` ) |
| `void` | [sync_type_effects](#method-sync-type-effects)( `renew: bool = false` ) |
| `void` | [restore_lasting_effects](#method-restore-lasting-effects)() |
| `Dictionary` | [entity_tags_to_save](#method-entity-tags-to-save)() |
| `void` | [entity_tags_from_save](#method-entity-tags-from-save)( `data: Dictionary` ) |
| `float` | [modify_gain](#method-modify-gain)( `channel: String, amount: float` ) |
| `int` | [modify_gain_int](#method-modify-gain-int)( `channel: String, amount: int, probabilistic: bool = false` ) |
| `bool` | [set_stat_base](#method-set-stat-base)( `stat_id: int, value: float` ) |
| `void` | [set_custom_gravity](#method-set-custom-gravity)( `new_gravity: float` ) |
| `void` | [reset_custom_gravity](#method-reset-custom-gravity)() |
| `float` | [get_custom_gravity](#method-get-custom-gravity)() |
| `float` | [get_weapon_damage](#method-get-weapon-damage)() |
| `float` | [roll_weapon_damage](#method-roll-weapon-damage)() |
| `bool` | [has_weapon_equipped](#method-has-weapon-equipped)() |
| `int` | [get_equipped_weapon_damage_type](#method-get-equipped-weapon-damage-type)() |
| `bool` | [has_weapon_with_damage_type](#method-has-weapon-with-damage-type)( `damage_type: int` ) |
| `float` | [get_current_health](#method-get-current-health)() |
| `float` | [get_max_health](#method-get-max-health)() |
| `float` | [get_health_percentage](#method-get-health-percentage)() |
| `bool` | [is_health_below](#method-is-health-below)( `threshold: float` ) |
| `bool` | [is_health_above](#method-is-health-above)( `threshold: float` ) |
| `float` | [get_pool_current](#method-get-pool-current)( `pool_id: int` ) |
| `float` | [get_pool_max](#method-get-pool-max)( `pool_id: int` ) |
| `float` | [get_pool_percentage](#method-get-pool-percentage)( `pool_id: int` ) |
| `Dictionary` | [can_afford_resource](#method-can-afford-resource)( `pool_id: int, amount: float` ) |
| `bool` | [has_pool](#method-has-pool)( `pool_id: int` ) |
| `bool` | [is_master_pool](#method-is-master-pool)( `pool_id: int` ) |
| `PoolInstance` | [get_master_pool](#method-get-master-pool)() |
| `float` | [add_pool_value](#method-add-pool-value)( `pool_id: int, amount: float` ) |
| `bool` | [remove_pool_value](#method-remove-pool-value)( `pool_id: int, amount: float` ) |
| `bool` | [is_resource_pool](#method-is-resource-pool)( `pool_id: int` ) |
| `Array[int]` | [get_resource_pool_ids](#method-get-resource-pool-ids)() |
| `AbilityInstance` | [get_ability_by_id](#method-get-ability-by-id)( `ability_id: int` ) |
| `bool` | [has_ability_by_id](#method-has-ability-by-id)( `ability_id: int` ) |
| `AbilityInstance` | [get_basic_attack](#method-get-basic-attack)() |
| `Array[AbilityInstance]` | [get_active_abilities](#method-get-active-abilities)() |
| `Array[AbilityInstance]` | [get_passive_abilities](#method-get-passive-abilities)() |
| `bool` | [add_ability](#method-add-ability)( `ability: AbilityInstance` ) |
| `bool` | [swap_basic_attack](#method-swap-basic-attack)( `ability: AbilityInstance` ) |
| `bool` | [remove_basic_attack](#method-remove-basic-attack)() |
| `bool` | [remove_ability_by_id](#method-remove-ability-by-id)( `ability_id: int` ) |
| `bool` | [move_to_position](#method-move-to-position)( `target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [move_keep_facing](#method-move-keep-facing)( `target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [backpedal_to](#method-backpedal-to)( `target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [strafe_to](#method-strafe-to)( `target_pos: Vector3, strafe_direction: int, should_walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [follow_target](#method-follow-target)( `target_to_follow: Node3D, min_distance: float = 2.0, should_walk: bool = false` ) |
| `bool` | [move_to_position_sync](#method-move-to-position-sync)( `target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [move_keep_facing_sync](#method-move-keep-facing-sync)( `target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [backpedal_to_sync](#method-backpedal-to-sync)( `target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0` ) |
| `bool` | [strafe_to_sync](#method-strafe-to-sync)( `target_pos: Vector3, strafe_direction: int, should_walk: bool = false, min_distance: float = -1.0` ) |
| `void` | [stop_moving](#method-stop-moving)() |
| `bool` | [is_on_ground](#method-is-on-ground)() |
| `float` | [get_step_lift](#method-get-step-lift)() |
| `void` | [jump](#method-jump)() |
| `bool` | [is_free_moving](#method-is-free-moving)() |
| `MovementClaim` | [get_active_movement_claim](#method-get-active-movement-claim)() |
| `void` | [add_movement_claim](#method-add-movement-claim)( `claim: MovementClaim` ) |
| `bool` | [remove_movement_claim](#method-remove-movement-claim)( `source: Object` ) |
| `MovementClaim` | [get_movement_claim_of](#method-get-movement-claim-of)( `source: Object` ) |
| `void` | [announce_movement_mode](#method-announce-movement-mode)() |
| `Vector3` | [get_flow_velocity](#method-get-flow-velocity)() |
| `float` | [get_movement_speed_multiplier](#method-get-movement-speed-multiplier)() |
| `void` | [suspend_movement_claims](#method-suspend-movement-claims)( `seconds: float` ) |
| `void` | [leap_out_of_water](#method-leap-out-of-water)() |
| `bool` | [is_mounted](#method-is-mounted)() |
| `bool` | [is_ridden](#method-is-ridden)() |
| `bool` | [is_carried_by_mount](#method-is-carried-by-mount)() |
| `Entity` | [get_mount](#method-get-mount)() |
| `Entity` | [get_rider](#method-get-rider)() |
| `Array[Entity]` | [get_riders](#method-get-riders)() |
| `bool` | [is_seat_taken](#method-is-seat-taken)( `seat_index: int` ) |
| `int` | [get_free_seat_index](#method-get-free-seat-index)( `seat_count: int` ) |
| `MountSession` | [start_mount](#method-start-mount)( `definition: MountDefinition, mount_entity: Entity = null, drive_logic: DriveLogic = null, seat_index: int = -1, force: bool = false` ) |
| `bool` | [dismount](#method-dismount)( `reason: String = ""` ) |
| `bool` | [uses_breath](#method-uses-breath)() |
| `bool` | [is_breath_exempt](#method-is-breath-exempt)() |
| `void` | [hold_breath_exempt](#method-hold-breath-exempt)( `hold: bool` ) |
| `float` | [get_breath_maximum](#method-get-breath-maximum)() |
| `float` | [get_breath](#method-get-breath)() |
| `bool` | [is_drowning](#method-is-drowning)() |
| `void` | [set_submerged](#method-set-submerged)( `value: bool` ) |
| `void` | [restore_breath](#method-restore-breath)() |
| `int` | [get_navigation_domain](#method-get-navigation-domain)() |
| `GameHost.SystemHub` | [get_system_hub](#method-get-system-hub)() |
| `void` | [show_breath](#method-show-breath)( `seconds: float, drowning: bool = false` ) |
| `void` | [entity_face_direction](#method-entity-face-direction)( `look_at_direction: Vector3, speed: int = FaceTargetSpeed.INSTANT` ) |
| `void` | [entity_look_at_object](#method-entity-look-at-object)( `object: Node3D, speed: int = FaceTargetSpeed.INSTANT` ) |
| `void` | [set_approach_distance](#method-set-approach-distance)( `distance: float` ) |
| `MovementState` | [get_movement_state](#method-get-movement-state)() |
| `void` | [change_movement_state](#method-change-movement-state)( `state_name: MovementStateComponent.MovementStateName` ) |
| `Dictionary` | [get_aim](#method-get-aim)( `max_range: float = 0.0` ) |
| `void` | [request_action_state_change](#method-request-action-state-change)( `state_name: ModularCombatScript.ActionStateName, data: Dictionary = {}` ) |
| `void` | [set_stealth_prevention](#method-set-stealth-prevention)( `prevent: bool` ) |
| `bool` | [is_stealth_prevented](#method-is-stealth-prevented)() |
| `bool` | [is_immobile](#method-is-immobile)() |
| `LocalTime` | [local_time](#method-local-time)() |
| `float` | [get_time_factor](#method-get-time-factor)( `channel: int = LocalTime.Channel.MOVEMENT` ) |
| `bool` | [is_time_stopped](#method-is-time-stopped)( `channel: int = LocalTime.Channel.MOVEMENT` ) |
| `void` | [set_time_source](#method-set-time-source)( `key: StringName, factor: float, channels: int = LocalTime.ALL_CHANNELS` ) |
| `void` | [remove_time_source](#method-remove-time-source)( `key: StringName` ) |
| `Timer` | [track_local_timer](#method-track-local-timer)( `timer: Timer, channel: int = LocalTime.Channel.ACTIONS` ) |
| `bool` | [local_move_and_slide](#method-local-move-and-slide)() |
| `float` | [get_locomotion_speed_ratio](#method-get-locomotion-speed-ratio)() |
| `bool` | [locomotion_follows_speed](#method-locomotion-follows-speed)() *static* |
| `void` | [cast_interrupted](#method-cast-interrupted)() |
| `void` | [stop_cast](#method-stop-cast)( `why: CastState.End = CastState.End.CANCELLED` ) |
| `void` | [note_cast_end](#method-note-cast-end)( `ability: AbilityInstance, why: CastState.End` ) |
| `void` | [hold_cast](#method-hold-cast)( `ability: AbilityInstance` ) |
| `void` | [begin_standing](#method-begin-standing)( `state: CastState` ) |
| `void` | [end_standing](#method-end-standing)( `why: CastState.End` ) |
| `void` | [set_target](#method-set-target)( `new_target: Variant` ) |
| `void` | [enter_combat](#method-enter-combat)( `target_entity: Entity = null` ) |
| `void` | [exit_combat](#method-exit-combat)() |
| `void` | [change_combat_state](#method-change-combat-state)( `value: bool` ) |
| `void` | [show_combat_state](#method-show-combat-state)( `value: bool` ) |
| `void` | [set_encounter](#method-set-encounter)( `encounter: CombatSession` ) |
| `void` | [leave_encounter](#method-leave-encounter)() |
| `Node3D` | [get_attachment_point_node](#method-get-attachment-point-node)( `location: VFXSelection.VfxLocation` ) |
| `DamageResult` | [take_damage](#method-take-damage)( `result: DamageResult` ) |
| `HealingResult` | [take_healing](#method-take-healing)( `result: HealingResult` ) |
| `bool` | [can_apply_school_effect](#method-can-apply-school-effect)( `school_id: int, source_entity: Variant = null, effect: EffectInstance = null` ) |
| `void` | [show_hit_dealt](#method-show-hit-dealt)( `result: DamageResult` ) |
| `void` | [show_hit_received](#method-show-hit-received)( `result: DamageResult` ) |
| `String` | [get_weapon_animation_tag](#method-get-weapon-animation-tag)() |
| `EffectInstance` | [get_effect](#method-get-effect)( `effect_id: int` ) |
| `EffectInstance` | [get_effect_from_caller](#method-get-effect-from-caller)( `effect_id: int, originator: Entity` ) |
| `void` | [reduce_effect_stacks](#method-reduce-effect-stacks)( `effect_instance: EffectInstance, stacks_to_remove: int` ) |
| `Array[EffectInstance]` | [get_active_effects_by_type](#method-get-active-effects-by-type)( `effect_type: String` ) |
| `Array[EffectInstance]` | [get_all_active_effects](#method-get-all-active-effects)() |
| `void` | [remove_all_effects](#method-remove-all-effects)() |
| `Dictionary` | [apply_status_effect](#method-apply-status-effect)( `status_effect: int, base_duration: float, source_entity: Variant = null, effect: EffectInstance = null` ) |
| `bool` | [is_immune_to_status_effect](#method-is-immune-to-status-effect)( `status_effect_id: int` ) |
| `bool` | [is_immune_to_damage_type](#method-is-immune-to-damage-type)( `damage_type: int` ) |
| `bool` | [is_immune_to_school_type](#method-is-immune-to-school-type)( `school_id: int` ) |
| `bool` | [activate_immunity](#method-activate-immunity)( `immunity_id: int, duration: float = -1.0, permanent: bool = false` ) |
| `bool` | [deactivate_immunity](#method-deactivate-immunity)( `immunity_id: int` ) |
| `bool` | [is_incapacitated](#method-is-incapacitated)() |
| `bool` | [is_silenced](#method-is-silenced)() |
| `bool` | [is_rooted](#method-is-rooted)() |
| `bool` | [is_crippled](#method-is-crippled)() |
| `bool` | [is_blinded](#method-is-blinded)() |
| `bool` | [is_fleeing](#method-is-fleeing)() |
| `bool` | [is_disoriented](#method-is-disoriented)() |
| `bool` | [is_disarmed](#method-is-disarmed)() |
| `Dictionary` | [get_status_effect_summary](#method-get-status-effect-summary)() |
| `Array[String]` | [get_active_status_effects](#method-get-active-status-effects)() |
| `bool` | [has_any_cc_effects](#method-has-any-cc-effects)() |
| `bool` | [has_movement_impairing_effects](#method-has-movement-impairing-effects)() |
| `bool` | [has_ability_blocking_effects](#method-has-ability-blocking-effects)() |
| `bool` | [can_use_weapon_abilities](#method-can-use-weapon-abilities)() |
| `InventoryComponent` | [get_inventory](#method-get-inventory)() |
| `bool` | [has_inventory](#method-has-inventory)() |
| `int` | [count_item](#method-count-item)( `item_id: int` ) |
| `bool` | [equip_item](#method-equip-item)( `item_instance: ItemInstance, forced: bool = false` ) |
| `bool` | [equip_item_to_slot](#method-equip-item-to-slot)( `item_instance: ItemInstance, slot_data: EquipmentSlotInstance, forced: bool = false` ) |
| `ItemInstance` | [unequip_slot](#method-unequip-slot)( `slot_data: EquipmentSlotInstance` ) |
| `bool` | [unequip_item](#method-unequip-item)( `item_instance: ItemInstance` ) |
| `bool` | [equip_item_instance](#method-equip-item-instance)( `item_instance: ItemInstance` ) |
| `bool` | [unequip_item_instance](#method-unequip-item-instance)( `item_instance: ItemInstance` ) |
| `Array[ItemInstance]` | [get_equipped_items](#method-get-equipped-items)() |
| `void` | [clear_all_equipment](#method-clear-all-equipment)() |
| `Array[EquipmentSlotInstance]` | [get_equipment_slots_by_definition](#method-get-equipment-slots-by-definition)( `slot_def: EquipmentSlotDefinition` ) |
| `bool` | [has_item_equipped_in_slot_definition](#method-has-item-equipped-in-slot-definition)( `slot_def: EquipmentSlotDefinition` ) |
| `ItemInstance` | [get_equipped_item_from_slot_definition](#method-get-equipped-item-from-slot-definition)( `slot_def: EquipmentSlotDefinition` ) |
| `Array[ItemInstance]` | [get_all_equipped_items_from_slot_definition](#method-get-all-equipped-items-from-slot-definition)( `slot_def: EquipmentSlotDefinition` ) |
| `ItemInstance` | [get_equipped_weapon_from_slot](#method-get-equipped-weapon-from-slot)( `slot_def: EquipmentSlotDefinition` ) |
| `Array[ItemInstance]` | [get_equipped_weapons](#method-get-equipped-weapons)() |
| `bool` | [has_any_weapon_equipped](#method-has-any-weapon-equipped)() |
| `bool` | [has_weapon_equipped_in_slot](#method-has-weapon-equipped-in-slot)( `slot_def: EquipmentSlotDefinition` ) |
| `void` | [sync_animation_state](#method-sync-animation-state)() |
| `Dictionary` | [get_animation_tags](#method-get-animation-tags)() |
| `String` | [get_stance_tag](#method-get-stance-tag)() |
| `String` | [get_attack_tag](#method-get-attack-tag)() |
| `Array[LootRule]` | [get_loot_rules](#method-get-loot-rules)() |
| `int` | [run_loot_rules](#method-run-loot-rules)( `trigger: LootRule.Trigger, receiver: Entity = null` ) |
| `bool` | [has_pending_loot](#method-has-pending-loot)() |
| `void` | [entity_death](#method-entity-death)( `announce: bool = true` ) |
| `void` | [finish_waiting_death](#method-finish-waiting-death)() |
| `void` | [show_death](#method-show-death)() |
| `void` | [show_life](#method-show-life)() |
| `void` | [resurrect](#method-resurrect)( `health_to_come: float = 0.0` ) |
| `void` | [set_pointer_over](#method-set-pointer-over)( `over: bool` ) |
| `void` | [set_current_target_hover](#method-set-current-target-hover)() |
| `void` | [set_current_target_on](#method-set-current-target-on)() |
| `void` | [set_current_target_off](#method-set-current-target-off)() |
| `void` | [set_map_marker_icon](#method-set-map-marker-icon)( `type: Entity.MapMarkerType` ) |
| `StringName` | [get_map_icon_id](#method-get-map-icon-id)() |
| `void` | [set_map_icon_override](#method-set-map-icon-override)( `icon_id: StringName` ) |
| `bool` | [is_hostile_to_player](#method-is-hostile-to-player)() |
| `String` | [get_footstep_swim_override](#method-get-footstep-swim-override)() |
| `String` | [get_footstep_surface_override](#method-get-footstep-surface-override)() |
| `String` | [get_current_surface_type](#method-get-current-surface-type)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary, system_hub: GameHost.SystemHub` ) |

## Signals

### damage_incoming( amount: float, damage_type: int, source: Variant, effect: EffectInstance ) {#signal-damage-incoming}

Damage signals - forwarded from StatsComponent

### damage_taken( amount: float, damage_type: int, source: Variant, effect: EffectInstance ) {#signal-damage-taken}

Emitted when the entity loses health to damage: how much, the damage type, who or what dealt it and the effect.

### health_changed( new_health: float ) {#signal-health-changed}

Emitted when the health of the entity changes, with the new health.

### damage_absorbed( pool_id: int, amount: float, damage_type: int, source: Variant, effect: EffectInstance ) {#signal-damage-absorbed}

Emitted when a pool other than health (a shield) absorbs damage: the pool, the amount, the damage type, the source and the effect.

### healing_received( pool_id: int, amount: float, healing_source: Variant, effect: EffectInstance ) {#signal-healing-received}

Healing signals - forwarded from StatsComponent

### hit_dealt( result: DamageResult ) {#signal-hit-dealt}

Resolved hits and heals: ONE signal each carrying the typed result (see DamageResult / HealingResult). The result holds the outcome (hit, avoided, immune ...), every amount, and the trigger records (dodge, block, crit). Combat feedback, proc effects and event triggers all read these.

### hit_received( result: DamageResult ) {#signal-hit-received}

Emitted with the full result of a hit the entity received (see DamageResult).

### heal_dealt( result: HealingResult ) {#signal-heal-dealt}

Emitted with the result of a heal the entity gave to someone.

### heal_received( result: HealingResult ) {#signal-heal-received}

Emitted with the result of a heal the entity received.

### landed( fall_height: float ) {#signal-landed}

Death signal - forwarded from StatsComponent via mediator Emitted when the entity has just died, before its effects are removed: death procs (and a resurrection) run on it. died follows The entity came down from a fall: how far it fell (meters)

### dying( entity: Entity ) {#signal-dying}

The entity is dying (its health reached 0)

### died( entity: Entity ) {#signal-died}

Emitted when the entity dies.

### revived( entity: Entity ) {#signal-revived}

The entity came back to life, by a resurrection or a respawn (resurrected is only for the effect). Its health may be set right after

### faction_changed( entity: Entity ) {#signal-faction-changed}

The faction of the entity changed (a charm, an event, a vehicle that is taken over)

### hostility_changed( entity: Entity, other: Entity, hostile: bool ) {#signal-hostility-changed}

This entity and `other` became enemies for now, or stopped being it (make_hostile_to). Emitted on both

### stealth_changed( entity: Entity, stealthed: bool ) {#signal-stealth-changed}

The entity went into stealth or came out of it

### mount_changed( entity: Entity, mounted: bool ) {#signal-mount-changed}

The entity got on a mount or a vehicle, or got off. Told when that is done (at the end of the frame)

### corpse_restored( entity: Entity ) {#signal-corpse-restored}

A saved corpse was put back on load: its death is not announced again (died would count a kill, ask the party for a respawn ...), only what shows a corpse listens

### combat_shown( entity: Entity, in_combat: bool ) {#signal-combat-shown}

Emitted when an entity that is only shown here (is_shown_only) enters or leaves combat: for what shows it. The rules listen to combat_state_changed, which such an entity never emits

### damage_reflected( attacker: Variant, amount: float, effect: EffectInstance ) {#signal-damage-reflected}

The damage reflection of this entity hit an attacker (the attacker, the damage, the effect) and the damage reflection of someone else hit this entity (the bearer, the damage, the effect)

### reflected_damage_taken( bearer: Variant, amount: float, effect: EffectInstance ) {#signal-reflected-damage-taken}

Emitted when the entity takes damage that was reflected back by a target.

### resource_changed( pool_id: int, new_value: float ) {#signal-resource-changed}

Emitted when a resource (mana, rage) of the entity changes: which pool, and what it holds now.

### pool_added( pool_instance: PoolInstance, pool_type: String ) {#signal-pool-added}

Emitted when a pool is added to the entity (a health or a resource pool).

### pool_removed( pool_id: int, pool_type: String ) {#signal-pool-removed}

Emitted when a pool is removed from the entity.

### stat_changed( stat_id: int, old_value: float, new_value: float ) {#signal-stat-changed}

Stat signals - forwarded from StatsComponent

### target_changed( new_target: Variant ) {#signal-target-changed}

Targeting signal - Entity-level emission

### effect_gained( effect_instance: EffectInstance ) {#signal-effect-gained}

Effect signals - forwarded from EffectsComponent

### effect_updated( effect_instance: EffectInstance ) {#signal-effect-updated}

Emitted when an effect on the entity changes (a new stack, a refreshed duration).

### effect_lost( effect_instance: EffectInstance ) {#signal-effect-lost}

Emitted when an effect on the entity ends or is removed.

### immunity_activated( immunity_id: int, duration: float, immunity_type: ImmunityDefinition.ImmunityType, protected_targets: Array[int] ) {#signal-immunity-activated}

Immunity signals - forwarded from ImmunityComponent via StatsComponent

### immunity_deactivated( immunity_id: int, immunity_type: ImmunityDefinition.ImmunityType, protected_targets: Array[int] ) {#signal-immunity-deactivated}

Emitted when a temporary immunity of the entity ends: the immunity, its type and what it protected against.

### global_cooldown_started() {#signal-global-cooldown-started}

Emitted when the global cooldown of the entity starts.

### global_cooldown_ended() {#signal-global-cooldown-ended}

Emitted when the global cooldown of the entity ends.

### pet_gained( pet: Pet ) {#signal-pet-gained}

Pet signals - forwarded from PetManagerComponent

### pet_lost( pet: Pet ) {#signal-pet-lost}

Emitted when a pet of the entity is lost (dies or is dismissed).

### equipment_changed( item: ItemInstance, item_slot: EquipmentSlotDefinition, equipped: bool ) {#signal-equipment-changed}

Equipment signal - forwarded from EquipmentComponent

### item_received( item_instance: ItemInstance, slot_index: int ) {#signal-item-received}

Inventory change signals - forwarded from InventoryComponent

### item_removed( item_instance: ItemInstance, quantity: int ) {#signal-item-removed}

Emitted when items leave the bag of the entity: the item and how many.

### attack_made( effect: EffectInstance, target: Variant ) {#signal-attack-made}

The entity attacked a target with a damage effect. Also when the hit was dodged or the target is immune (it breaks stealth): what was dealt is in hit_dealt

### heal_cast( effect: EffectInstance, target: Variant ) {#signal-heal-cast}

Emitted when the entity casts a heal on a target.

### resurrection_cast( target: Variant, healing_applied: float, effect: EffectInstance ) {#signal-resurrection-cast}

Emitted on the caster of a resurrection (the revived entity, the health it came back with)

### resurrected( resurrector: Variant, healing_applied: float, effect: EffectInstance ) {#signal-resurrected}

Emitted on the entity that was brought back to life (who revived it, the health it came back with)

### stat_active_state_changed( target: Variant, stat_ids: Array, is_active: bool ) {#signal-stat-active-state-changed}

Emitted on the entity whose stats a SetStatActiveState effect switched on or off (the stats, the new state)

### damage_redirected_away( guardian: Variant, amount: float, effect: EffectInstance ) {#signal-damage-redirected-away}

Damage redirection (a guardian takes hits for someone): on the protected entity, on the guardian, and on the attacker

### damage_redirected_to_self( protected: Variant, attacker: Variant, amount: float, effect: EffectInstance ) {#signal-damage-redirected-to-self}

Emitted when damage meant for another entity is redirected to this one (a guardian ability).

### damage_was_redirected( protected: Variant, guardian: Variant, amount: float, effect: EffectInstance ) {#signal-damage-was-redirected}

Emitted when damage that would hit this entity is redirected to its guardian.

### ability_cast( ability: AbilityInstance, target: Variant ) {#signal-ability-cast}

Emitted when the entity casts an ability on a target.

### basic_attack_cast() {#signal-basic-attack-cast}

Emitted when the entity uses its basic attack.

### cast_started( ability: AbilityInstance ) {#signal-cast-started}

Emitted when the entity starts casting an ability that takes time.

### cast_ended() {#signal-cast-ended}

Emitted when the entity stops casting, finished or not: once for each cast.

### cast_state_changed( state: CastState ) {#signal-cast-state-changed}

What the entity casts, channels or stands for (cast_state) began, is held at full draw, or ended (CastState.phase, CastState.end)

### interrupted() {#signal-interrupted}

Emitted when the cast of the entity is interrupted.

### activity_started( label: String, timer: Timer ) {#signal-activity-started}

The entity is busy with something that takes time and shows a progress bar (using an object): the timer runs it. The cast bars show it

### activity_ended( completed: bool ) {#signal-activity-ended}

The activity ended: it was finished (true) or canceled (false)

### gathered_from( node: InteractableObject ) {#signal-gathered-from}

The entity gathered from a gathering node

### leveled_up( entity: Entity ) {#signal-leveled-up}

Level progression signals - Player-specific

### level_changed( entity: Entity, old_level: int, new_level: int ) {#signal-level-changed}

Emitted on every change of the level, up or down, also by a load or a level set outright (leveled_up is only for a level gained)

### pointer_over_changed( target: Variant, over: bool ) {#signal-pointer-over-changed}

Emitted when the pointer starts or stops being over this (its body or its nameplate): what the entity tooltip follows

### experience_changed( player: Player, experience: int, experience_requirement: int ) {#signal-experience-changed}

Emitted when the experience of a player changes: the player, the experience and what the next level needs.

### interacted() {#signal-interacted}

Interaction signal - Entity-level emission

### was_interacted_with( by: Entity ) {#signal-was-interacted-with}

Somebody interacted with this entity (an NPC that is talked to): the entity that did it. (interacted is the one of the entity that interacts)

### combat_state_changed( entity: Entity, in_combat: bool ) {#signal-combat-state-changed}

Combat state signal - Entity-level emission (routed TO mediator for component coordination)

### selection_changed( is_current: bool, is_selected: bool ) {#signal-selection-changed}

Selection state signal - Entity-level emission for UI/camera systems

### item_used( item_instance: ItemInstance ) {#signal-item-used}

Item usage signals - emitted directly from ItemInstance

### item_consumed( item_instance: ItemInstance, amount: int ) {#signal-item-consumed}

Emitted when the entity uses up items (a potion): the item and how many.

### item_depleted( item_instance: ItemInstance ) {#signal-item-depleted}

Emitted when the last item of a stack is used up.

### map_marker_changed( entity: Entity ) {#signal-map-marker-changed}

Emitted when what the entity's map marker shows may have changed: its mark, its Map icon, its death or life, the fog. The map markers (EntityMarkerSource) listen to it

### ground_lock_changed( locked: bool ) {#signal-ground-lock-changed}

Emitted when the entity is frozen because there is no solid ground under it, or let go again.

### movement_mode_changed( old_mode: MovementClaim.Mode, new_mode: MovementClaim.Mode ) {#signal-movement-mode-changed}

Emitted when the way the entity moves changes (it enters water, leaves it, starts flying ...)

### breath_changed( current: float, maximum: float ) {#signal-breath-changed}

Emitted when the breath changes (seconds left, seconds in all). Only while the entity holds its breath or recovers it

### drowning_changed( is_drowning: bool ) {#signal-drowning-changed}

Emitted when the breath runs out (the entity starts to drown) and when it is back (it stops)

### local_time_changed( channel: int, factor: float ) {#signal-local-time-changed}

A factor of the entity's own time changed (LocalTime.Channel; 0 = stopped, 1 = normal, above 1 faster)

## Enumerations

### enum MapMarkerType {#enum-mapmarkertype}

The kinds of mark an entity can have on the maps, set by code (the quest system marks a quest target): the map markers (EntityMarkerSource) turn each into an icon of the map icon catalog. ENTITY = the entity's own icon (its Map icon, its tag, its rank, its faction).

- **ENTITY** = `0`
- **QUEST_NPC** = `1`
- **QUEST_GIVER** = `2`
- **TREASURE** = `3`
- **INTERACTABLE_RESOURCE** = `4`
- **INTERACTABLE_QUEST** = `5`
- **RABBITHOLE** = `6`

### enum FaceTargetSpeed {#enum-facetargetspeed}

How fast the entity turns to look at something: instantly, or smoothly at one of the speeds.

- **SLOW** = `0`
- **AVERAGE** = `1`
- **FAST** = `2`
- **INSTANT** = `3`

### enum TurnSource {#enum-turnsource}

What is turning the entity: its own navigation (it faces where it walks) or direct input (the mouse look of a player).

- **NAVIGATION** = `0`
- **DIRECT_INPUT** = `1`

## Constants

- `float` **HEAVY_HIT_SHARE** = `0.25` - A hit that takes this share of the entity's health at once is a heavy hit (the voice call Hit, heavy)
- `float` **GROUND_CHECK_INTERVAL** = `0.25` - How often the ground under the entity is looked at (seconds).
- `float` **MOVING_SPEED_THRESHOLD** = `0.1` - Horizontal speed (units per second) above which the entity counts as moving
- `float` **LOCOMOTION_SPEED_MIN** = `0.5` - The walk and run animations follow the movement speed between these (Gameplay Config &gt; Locomotion: a 50% slow plays them at half speed)
- `float` **LOCOMOTION_SPEED_MAX** = `1.5`
- `int` **ANIMATION_FOOTSTEP_GRACE_MSEC** = `2000` - Seconds an animation call keeps the footsteps made from movement quiet (the animations make their own)
- `float` **LANDING_MIN_AIR_SECONDS** = `0.25` - Seconds in the air before a landing is heard (a step off a curb, or the drop at the spawn, makes no sound)
- `float` **JUMP_MIN_UP_SPEED** = `1.0` - Upward speed (units per second) at which leaving the ground counts as a jump
- `String` **SWIM_SURFACE** = `"water"` - The kind of ground a swimmer's strokes sound like when the water does not say (the folder of the swim sounds)
- `float` **STEP_HOLD_SECONDS** = `0.2`

## Property descriptions

### UniqueEntityData unique_data {#prop-unique-data}

The record of this entity in the world (a placed NPC): its overrides, position and spawn settings. Empty for an entity that is not placed.

### EntityDefinition definition {#prop-definition}

What kind of entity this is: the NPC, the character or the interactable definition it was made from.

## Variable descriptions

### float jump_velocity = 4.5 {#var-jump-velocity}

Jump velocity applied when jump() is called

### bool is_initialized = false {#var-is-initialized}

True once initialize_entity has run and the entity has its components.

### String display_name {#var-display-name}

The name shown above the entity and in the interface. The name of the entity. An entity that was **named by hand** keeps that name (the character a player made, which is a name the player typed and is never translated). Any other entity shows the name of its placed NPC or of its definition **when the name is asked for**, so it is in the language of the player and follows a change of language

### Variant target {#var-target}

The entity or object this entity has targeted now (null when none, also when it was taken out of the world without dying: a freed one raises an error in every `is`, `as` and typed variable).

### int spawn_level_override = 0 {#var-spawn-level-override}

The level of the entity. Changing it recomputes the growth of its stats and pools. The level a spawner gave this NPC when it made it (0 = the level of its definition or its placed NPC). It is read when the NPC starts and keeps the level from then on.

### int current_level = 0 {#var-current-level}

*No description yet.*

### AbilityInstance casting_ability = null {#var-casting-ability}

The ability the entity is casting now (null when it is not casting).

### CastState cast_state {#var-cast-state}

What the entity casts now, since when, how long and at whom: a cast, a channel, or a step of an ability that has it stand and wait. Null: nothing. `cast_state_changed` tells when it changes

### FactionDefinition faction {#var-faction}

The faction of the entity. It decides who it attacks and who it helps.

### Entity last_damage_source = null {#var-last-damage-source}

The last entity that damaged this entity. When it dies: its killer, the one whose hit it died of (null when that was not an entity's hit, or the death was not a hit). The killer gets the on-kill reactions; the loot goes to the one it acts for (a pet's or a summoned object's owner)

### Dictionary meta_data =  {#var-meta-data}

Free-form values behavior tasks and conditions read and write (the Set Metadata task, the Metadata condition); saved with the entity

### bool is_active = false {#var-is-active}

True while the entity is active in the world (an inactive one is hidden and does nothing).

### bool is_dead = false {#var-is-dead}

True when the entity is dead.

### bool currently_moving = false {#var-currently-moving}

True while the entity is moving.

### bool in_combat = false {#var-in-combat}

True while the entity is in combat.

### CombatSession current_encounter = null {#var-current-encounter}

The combat session the entity takes part in (null outside combat).

### EffectInstance active_movement_effect = null {#var-active-movement-effect}

The movement effect (a charge, a leap) that is moving the entity now, if any.

### bool immobile = false {#var-immobile}

True when something holds the entity still (it cannot move or turn on its own).

### bool cast_immobile = false {#var-cast-immobile}

True while the entity is casting an ability that does not let it move.

### AbilityRun standing_run = null {#var-standing-run}

A step of an ability that has the entity stand and wait (AbilityRun); null when none

### bool is_falling = false {#var-is-falling}

True while the entity is in the air.

### bool is_crouched = false {#var-is-crouched}

True while the entity is crouched: its body is lower (Gameplay Config &gt; Crouch Height). Whoever plays it asks with `set_crouching`, which leaves it down where it cannot stand up; to set this is to put it up or down whatever is there

### bool is_swimming {#var-is-swimming}

True while the entity moves freely in 3D (swimming or flying): it uses the swim animations. Set by what the entity is in (a movement volume), see `add_movement_claim`.

### bool is_walking = false {#var-is-walking}

True while the entity walks (instead of running).

### bool is_flying {#var-is-flying}

True while the entity is flying (nothing pulls it down).

### bool is_climbing = false {#var-is-climbing}

True while the entity is climbing a ladder.

### bool fleeing = false {#var-fleeing}

True while the entity runs away (afraid).

### bool incapactiated = false {#var-incapactiated}

True while the entity is incapacitated (stunned or asleep): it cannot act.

### bool disoriented = false {#var-disoriented}

True while the entity is disoriented (it moves in a random direction).

### bool is_stealthed = false {#var-is-stealthed}

True while the entity is hidden from others. Setting it tells the rig and the nameplate.

### GameplayConfig.LODLevel lod_level = GameplayConfig.LODLevel.HIGH_DETAIL {#var-lod-level}

Current LOD level - managed by ObjectRegistry during batch optimization

### GameplayConfig.FogState fog_state = GameplayConfig.FogState.VISIBLE {#var-fog-state}

Current fog state - managed by FogOfWarSystem

### bool is_current_player = false {#var-is-current-player}

Whether this Player is the character this machine shows and its keys control (the screen, the camera, the UI). Gameplay asks is_controlled_by_human instead: in a co-op game the other players' characters are controlled by a person too

### bool controlled_remotely = false {#var-controlled-remotely}

A person on another machine controls this character (a co-op session sets it; always false in a single-player game). See is_controlled_by_human

### bool shown_only = false {#var-shown-only}

Another machine decides what happens to this character, and this one only shows it (G6 of the multiplayer plan; always false in single player and on a host). See is_shown_only. A guest sets SystemHub.shows_only instead, which counts for everything in its world

### bool is_fog_hidden = false {#var-is-fog-hidden}

Whether this entity is currently hidden due to fog

### EntityComponentRegistry components {#var-components}

The components of the entity (stats, abilities, effects, inventory, equipment, rig, states ...), made when it is initialized.

### CollisionShape3D entity_collision {#var-entity-collision}

The collision shape of the body of the entity.

### MapMarkerType map_marker_type = MapMarkerType.ENTITY {#var-map-marker-type}

The kind of mark the entity has on the maps (set_map_marker_icon): ENTITY = its own icon

### StringName map_icon_override = &amp;"" {#var-map-icon-override}

The Map icon given by the spawner that made the entity (an id of the map icon catalog; empty = none): between the placed NPC's and the definition's (see get_map_icon_id)

### Nameplate nameplate {#var-nameplate}

Nameplate - delegated to EntityComponentRegistry for centralized lifecycle management

### Marker3D nameplate_marker {#var-nameplate-marker}

Nameplate marker - delegated to EntityComponentRegistry

### ChronoManager chrono_manager {#var-chrono-manager}

SystemRefs

### WorldContainer world_container {#var-world-container}

TODO: it's just 1 method, we should be able to get data from collision

### int spawn_id = 0 {#var-spawn-id}

The id the object registry gave this entity when it was spawned (ObjectRegistry.get_spawned finds it by it): one id for everything spawned, the same on every machine of a game several players share. 0 for a placed entity (it is known by the id of its record) and before it is registered

### bool ground_locked = false {#var-ground-locked}

True while there is no solid ground under the entity (the terrain makes the ground solid only round the players): it stands still and does not fall. See Gameplay Config &gt; NPC LOD System &gt; Terrain Range.

### float ground_locked_seconds = 0.0 {#var-ground-locked-seconds}

How long it has been frozen (seconds), for whatever works out where it would be by now (a later system).

### float seconds_stationary = 0.0 {#var-seconds-stationary}

How long the entity has been standing still, in seconds (0 while it moves). For the Movement State condition

### float seconds_moving = 0.0 {#var-seconds-moving}

How long the entity has been moving without stopping, in seconds (0 while it stands still)

### Array[Entity] temporarily_hostile_to = [] {#var-temporarily-hostile-to}

Entities this one is hostile to for now, whatever its faction says (see make_hostile_to)

### Array[int] runtime_entity_tags = [] {#var-runtime-entity-tags}

Tags added or removed while the game runs (an effect that makes a target Undead); the definition's tags are separate

### Array[int] suppressed_entity_tags = [] {#var-suppressed-entity-tags}

Tags removed while the game runs even though the definition has them

### Array[MovementClaim] movement_claims = [] {#var-movement-claims}

What is asking something of the movement of the entity (see MovementClaim)

### FlightControl flight = null {#var-flight}

What limits its flight (a ceiling, a place where nobody may fly). Null until it flies for the first time

### FallDamage fall = null {#var-fall}

Counts how deep it falls, when falling hurts (Gameplay Config &gt; Falling). Null until then

### MovementClaim.Mode movement_mode {#var-movement-mode}

How the entity moves now: on the ground, swimming or flying

### MountSession mount_session = null {#var-mount-session}

The ride this entity is in as a rider. Null when it is not riding

### Array[MountSession] ridden_sessions = [] {#var-ridden-sessions}

The rides on this entity when it is a mount or a vehicle: one for each rider that sits on it

### Array[MountSession] crew_sessions = [] {#var-crew-sessions}

The seats of this entity that an AI crew acts for while nobody sits in them (see MountCrew)

### bool mount_hijackable = false {#var-mount-hijackable}

A vehicle that is hostile to a character can be boarded by it and taken over (see MountDefinition.hijackable, which sets the first value). An event or an effect changes it

### bool mount_hijackable_ready = false {#var-mount-hijackable-ready}

True once the Mount of this entity has given its starting value to `mount_hijackable` (so a loaded value is not overwritten)

### FactionDefinition faction_before_mount = null {#var-faction-before-mount}

The faction this entity had before the rider of its first seat gave it theirs (null when it has its own). The rider of seat 0 commands the vehicle: while it sits the vehicle is of its faction

### Dictionary pending_mount_state =  {#var-pending-mount-state}

What a save says about the ride of this entity as a rider, kept until the mounts are put back together (see MountSaves)

### bool breath_exempt = false {#var-breath-exempt}

An entity that never needs to hold its breath (a water creature: set it from a script). A WaterBreathingEffect holds it for a while instead, see hold_breath_exempt

### bool leaves_footprints = true {#var-leaves-footprints}

Does this entity leave footprints where the ground takes them (turn it off for a ghost, a spirit, something that floats)

### float breath = -1.0 {#var-breath}

Seconds of breath left. -1 = full (the breath is not worked out until it is needed)

### AimProvider aim_provider = null {#var-aim-provider}

Where this entity is aiming (see AimProvider). The controller of the player in control sets a CameraAimProvider; null = aim at the target

### StandingRest standing_rest = null {#var-standing-rest}

The rest of an NPC that stands still (Gameplay Config &gt; NPC LOD System &gt; Standing NPCs rest). Null until it is asked for the first time, and for a Player

### Array loot_rolled = [] {#var-loot-rolled}

The numbers of the loot rules that have rolled (a rule on Initialize or First Access rolls once). Saved with the NPC

### bool is_corpse_put_back = false {#var-is-corpse-put-back}

True while a load puts the entity back as a corpse: it lies at once and makes no sound

### MovementLooks movement_looks = null {#var-movement-looks}

The node that plays the movement VFX of this character (footprints, trail, jump), when it has any (MovementLooks.refresh)

### Variant save_position_override = null {#var-save-position-override}

Where a save puts this entity instead of where it is now (null = where it is). Set while something carries it through a place it cannot stand in (FastTravel: a ride of the travel network)

## Method descriptions

### bool is_loading_save_data() {#method-is-loading-save-data}

Is the entity being put back from a save right now? What changes then (its health, its gear, its level) did not just happen: nothing reacts to it

### bool is_controlled_by_human() {#method-is-controlled-by-human}

Is this character controlled by a person: the one this machine controls, or (in co-op) another player's? A party member that is not is an AI companion: it follows, fights by itself and lets go of a drawn shot at full draw. False for anything that is not a Player

### bool is_shown_only() {#method-is-shown-only}

Is this character only shown here: another machine has its rules? Then nothing here takes its health, heals it, refills its pools, puts an effect on it, kills it, starts its fights or thinks for it. What the other machine tells is shown by the functions that only show: `show_pool` of its stats, CombatManager.show_damage, show_healing, show_effect and hide_effect, and show_death, show_life, show_combat_state and show_breath here

### bool only_shown( unit: Variant ) {#method-only-shown}

is_shown_only for anything that can be hit or carry an effect (an entity, an object of the world; false for a position or nothing)

### int get_unique_id() {#method-get-unique-id}

The id of the unique record of the entity (its place in the world), or -1 when it has none.

### void initialize_entity( system_hub: GameHost.SystemHub ) {#method-initialize-entity}

Builds the entity from its definition: resolves its template, makes its components, faction, abilities, bag and equipment, and sets it up. Called once when the entity is made.

### void set_crouching( wanted: bool ) {#method-set-crouching}

Crouches, or stands up again. Under a low roof it stays down, and stands as soon as there is room

### bool has_room_to_stand() {#method-has-room-to-stand}

Is there room over a crouched entity for the body as it stands?

### void fit_body_to_crouch() {#method-fit-body-to-crouch}

Makes the body that collides as high as the entity is now; the feet stay where they are

### void update_movement_tracking( delta: float ) {#method-update-movement-tracking}

Counts how long the entity has been moving or standing still (called every physics frame)

### bool is_moving() {#method-is-moving}

True while the entity moves on the ground plane faster than MOVING_SPEED_THRESHOLD (falling alone is not moving)

### void turn_by( delta_yaw: float ) {#method-turn-by}

Direct turn for player mouse-look: applies `delta_yaw` (radians) immediately and re-bases `target_rotation` on the result, so the physics-step smoothing above has nothing left to "correct". The controller must be the only thing integrating mouse-look yaw (the camera reads `rotation.y`, it never writes it). NPCs and navigation keep using `target_rotation` / `current_turning` via NavigationController.command_look_at.

### bool request_facing_yaw( yaw: float, speed: int = FaceTargetSpeed.INSTANT ) {#method-request-facing-yaw}

Smooth/instant automatic facing (navigation, abilities, behavior tasks, effects). This is the single entry point NavigationController.command_look_at and entity_face_direction go through. Returns false if a mouse-look lease is blocking automatic facing. NPCs never take a lease, so for them this behaves exactly as the old inline code did.

### void begin_direct_facing( block_auto_face: bool ) {#method-begin-direct-facing}

Mouse-look lease, held by the controller for the duration of an RMB look. block_auto_face = true:  automatic facing (see request_facing_yaw and is_auto_facing_blocked) is ignored while held. block_auto_face = false: automatic facing still works, and turn_by() yields until that turn completes. Only the player's controller should call this.

### void end_direct_facing() {#method-end-direct-facing}

Ends the mouse look: the entity turns on its own again.

### bool is_auto_facing_blocked() {#method-is-auto-facing-blocked}

True while a mouse-look lease is ignoring automatic facing. Systems that rotate the entity directly (NavigationController velocity facing) check this before writing rotation.

### bool is_turning() {#method-is-turning}

True while the entity is turning: an automatic turn in progress, or a mouse-look turn within the last FacingMath.DIRECT_TURN_HOLD_MSEC. Movement-state transitions use this (not current_turning) so turn-in-place does not flap between mouse events and physics ticks.

### bool is_turn_in_progress() {#method-is-turn-in-progress}

True while a smooth turn is still being applied (set by request_facing_yaw / turn_by, cleared when the turn reaches its target or stop_turning is called). Unlike is_turning it has no hold.

### float get_target_facing_yaw() {#method-get-target-facing-yaw}

The yaw the current smooth turn is heading for (equals rotation.y when not turning)

### void stop_turning() {#method-stop-turning}

Ends any smooth turn in progress (the entity stays where it is facing now)

### void apply_facing_yaw( yaw: float ) {#method-apply-facing-yaw}

Sets the facing directly and keeps the turn target in sync, without starting a turn. For controllers that already smooth the rotation themselves (e.g. lock-on turning every frame).

### void apply_velocity_facing_yaw( yaw: float ) {#method-apply-velocity-facing-yaw}

Sets the facing to follow the direction of travel (NavigationController velocity facing). The caller does the smoothing; this marks navigation as the turn source and leaves any turn target alone.

### bool is_switched_off() {#method-is-switched-off}

An NPC that takes no part in a fight: it is switched off (an event, its encounter), or gave up a chase and is on its way home (Leash)

### void set_active_state( system_hub: GameHost.SystemHub, active: bool ) {#method-set-active-state}

Makes the entity active or inactive. An inactive entity is hidden, does not think and is not saved as alive.

### void resume_behavior_system() {#method-resume-behavior-system}

Resume the behavior system using the new architecture

### void pause_behavior_system() {#method-pause-behavior-system}

Pause the behavior system using the new architecture

### GameplayConfig.LODLevel get_lod_level() {#method-get-lod-level}

Get current LOD level

### bool is_high_detail() {#method-is-high-detail}

Check if entity is at high detail LOD

### bool is_lod_culled() {#method-is-lod-culled}

Check if entity is culled (no updates)

### GameplayConfig.FogState get_fog_state() {#method-get-fog-state}

Get current fog state

### bool is_fog_visible() {#method-is-fog-visible}

Check if entity is currently visible (not hidden by fog)

### bool is_in_explored_fog() {#method-is-in-explored-fog}

Check if entity is in explored fog (seen before but not currently visible)

### bool is_in_shroud() {#method-is-in-shroud}

Check if entity is in shroud (never seen)

### int get_current_level() {#method-get-current-level}

Get current level

### int get_max_level() {#method-get-max-level}

Get maximum level

### void set_entity_level( new_level: int ) {#method-set-entity-level}

Set entity level and apply rewards

### void level_up() {#method-level-up}

Level up a specific player

### float get_stat( stat_id: int ) {#method-get-stat}

The current value of a stat, with every bonus and multiplier.

### bool has_stat( stat_id: int ) {#method-has-stat}

Does the entity have this stat?

### Array[int] get_stat_ids_in_group( group_id: int ) {#method-get-stat-ids-in-group}

The ids of the stats the entity has in a stat group.

### bool add_stat_bonus( stat_id: int, amount: float ) {#method-add-stat-bonus}

Adds a flat amount to a stat (a negative amount takes away). False when the stat does not exist.

### bool add_stat_multiplier( stat_id: int, amount: float ) {#method-add-stat-multiplier}

Adds to the multiplier of a stat (the percent change is added to what is there).

### bool set_stat_multiplier( stat_id: int, multiplier: float ) {#method-set-stat-multiplier}

Sets the multiplier of a stat as a percent (100 = no change).

### bool is_hostile_to( other: Variant ) {#method-is-hostile-to}

Is `other` an enemy of this entity: its faction is hostile to the other's, or the two are temporarily hostile

### bool is_friendly_to( other: Variant ) {#method-is-friendly-to}

Is `other` a friend of this entity: the factions are friendly and the two are not enemies for now (make_hostile_to; later a duel between two players). Every "is this an ally" check (heals, buffs, friendly fire, targets, threat) asks this or are_friends, not the factions alone

### bool are_friends( a: Variant, b: Variant ) {#method-are-friends}

Are `a` and `b` friends: both have a faction, the factions are friendly, and neither is temporarily hostile to the other, nor are the ones they act for (a pet or a trap acts for its summoner: CombatManager.owner_of_summon). Takes entities and anything else with a faction (an object of the world, a trap); anything without one is nobody's friend

### bool is_neutral_to( other: Variant ) {#method-is-neutral-to}

Neither friend nor foe: the factions are neutral to each other and there is no temporary hostility

### bool can_attack( other: Variant ) {#method-can-attack}

Can this entity attack `other` on purpose (aiming an ability or clicking): enemies, and neutrals and scenery for the player. Friends never

### void make_hostile_to( other: Entity ) {#method-make-hostile-to}

From now on this entity and `other` are enemies, until one of them leaves combat (or dies)

### void end_temporary_hostility() {#method-end-temporary-hostility}

Ends every temporary hostility this entity is part of (it left combat or died)

### Array[int] get_entity_tags() {#method-get-entity-tags}

The type tags of this entity (EntityTagDefinition ids): its definition's, plus the ones added at runtime, minus the removed

### Array[int] get_ui_tag_ids() {#method-get-ui-tag-ids}

The ids of the entity tags of this entity: its definition's, plus the ones of its placed NPC, minus the ones the placed NPC takes away

### Array[UITagDefinition] get_ui_tags() {#method-get-ui-tags}

The entity tags of this entity (what the interface reads to show it: Boss, Elite, Rare ...)

### bool has_ui_tag( tag: Variant ) {#method-has-ui-tag}

Does the entity have this entity tag? By the key of the tag ("boss") or its id

### int get_proficiency_level( proficiency_id: int ) {#method-get-proficiency-level}

The level of a proficiency (swords, heavy armor, lockpicking). Only players train proficiencies; any other entity has the starting level of the proficiency. Player overrides this. Conditions and requirements ask this, and a UI can too

### int get_spoken_language_id() {#method-get-spoken-language-id}

The language this entity speaks (the id of a language proficiency), 0 = none. An NPC speaks the language of its definition

### bool has_entity_tag( tag_id: int ) {#method-has-entity-tag}

Does the entity have this entity type tag? A tag of the definition counts unless it was taken away at run time.

### void add_entity_tag( tag_id: int ) {#method-add-entity-tag}

Gives the entity a tag at run time (it stays in the save).

### void remove_entity_tag( tag_id: int ) {#method-remove-entity-tag}

Takes a tag away at run time, even one the definition gives.

### void sync_type_effects( renew: bool = false ) {#method-sync-type-effects}

Puts the effects of the types the entity has on it, and takes off the ones of the types it no longer has. Called when the entity is made and when a type is added or taken away. `renew`: a type that was there already gives the permanent effects again that it lost (restore_lasting_effects); what it did once, or for a time, is not done again

### void restore_lasting_effects() {#method-restore-lasting-effects}

Puts the effects back that the entity always has and that a load or a death took off: those of its passive abilities, of its types and of its worn gear (its effects, gems, enchants, set and armor class bonuses; not of a piece that is switched off or broken). The ones that still run stay as they are, so it can be called at any time and never gives an effect twice

### Dictionary entity_tags_to_save() {#method-entity-tags-to-save}

The tags added or removed while playing (the definition's own tags come back from the definition)

### void entity_tags_from_save( data: Dictionary ) {#method-entity-tags-from-save}

Restores the tags added and taken away at run time from a save.

### float modify_gain( channel: String, amount: float ) {#method-modify-gain}

What this entity gains on a gain channel (see GainChannels): experience, currency, loot, threat ...

### int modify_gain_int( channel: String, amount: int, probabilistic: bool = false ) {#method-modify-gain-int}

modify_gain for whole numbers; `probabilistic` turns a fraction into a chance of one more

### bool set_stat_base( stat_id: int, value: float ) {#method-set-stat-base}

Sets the base value of a stat (what the value is before bonuses).

### void set_custom_gravity( new_gravity: float ) {#method-set-custom-gravity}

Gives the entity a gravity of its own (a floating creature, a slow fall).

### void reset_custom_gravity() {#method-reset-custom-gravity}

Gives the entity the gravity of the project again.

### float get_custom_gravity() {#method-get-custom-gravity}

The gravity of the entity: its own when set, else the project's.

### float get_weapon_damage() {#method-get-weapon-damage}

The weapon damage stat of the entity (what its weapon or its body hits for).

### float roll_weapon_damage() {#method-roll-weapon-damage}

Rolls the weapon damage within its variance: the damage of one swing.

### bool has_weapon_equipped() {#method-has-weapon-equipped}

Does the entity have weapon damage above zero?

### int get_equipped_weapon_damage_type() {#method-get-equipped-weapon-damage-type}

Get the damage type from the first equipped weapon, or empty string if none

### bool has_weapon_with_damage_type( damage_type: int ) {#method-has-weapon-with-damage-type}

Check if any equipped weapon deals a specific damage type

### float get_current_health() {#method-get-current-health}

The current health (the current value of the master pool).

### float get_max_health() {#method-get-max-health}

The maximum health (the maximum of the master pool).

### float get_health_percentage() {#method-get-health-percentage}

The health as a percentage of the maximum.

### bool is_health_below( threshold: float ) {#method-is-health-below}

Is the health percentage below the threshold?

### bool is_health_above( threshold: float ) {#method-is-health-above}

Is the health percentage above the threshold?

### float get_pool_current( pool_id: int ) {#method-get-pool-current}

The current value of a pool.

### float get_pool_max( pool_id: int ) {#method-get-pool-max}

The maximum value of a pool.

### float get_pool_percentage( pool_id: int ) {#method-get-pool-percentage}

The value of a pool as a percentage of its maximum.

### Dictionary can_afford_resource( pool_id: int, amount: float ) {#method-can-afford-resource}

Can the entity pay this amount from the pool? The answer says whether it can and, when it cannot, why.

### bool has_pool( pool_id: int ) {#method-has-pool}

Does the entity have this pool?

### bool is_master_pool( pool_id: int ) {#method-is-master-pool}

Is this the master pool of the entity (the one whose emptying kills it)?

### PoolInstance get_master_pool() {#method-get-master-pool}

The master pool of the entity (health).

### float add_pool_value( pool_id: int, amount: float ) {#method-add-pool-value}

Adds an amount to a pool, up to its maximum. Gives back what was added.

### bool remove_pool_value( pool_id: int, amount: float ) {#method-remove-pool-value}

Takes an amount from a pool. False when the entity has no such pool.

### bool is_resource_pool( pool_id: int ) {#method-is-resource-pool}

Is the pool a resource pool (mana, rage) and not a health pool?

### Array[int] get_resource_pool_ids() {#method-get-resource-pool-ids}

The ids of the resource pools of the entity.

### AbilityInstance get_ability_by_id( ability_id: int ) {#method-get-ability-by-id}

The ability instance of the entity with this ability id, or null.

### bool has_ability_by_id( ability_id: int ) {#method-has-ability-by-id}

Does the entity know this ability?

### AbilityInstance get_basic_attack() {#method-get-basic-attack}

The basic attack of the entity.

### Array[AbilityInstance] get_active_abilities() {#method-get-active-abilities}

The active abilities of the entity.

### Array[AbilityInstance] get_passive_abilities() {#method-get-passive-abilities}

The passive abilities of the entity.

### bool add_ability( ability: AbilityInstance ) {#method-add-ability}

Gives the entity an ability instance (an active or a passive one).

### bool swap_basic_attack( ability: AbilityInstance ) {#method-swap-basic-attack}

Replaces the basic attack of the entity.

### bool remove_basic_attack() {#method-remove-basic-attack}

Takes the basic attack away.

### bool remove_ability_by_id( ability_id: int ) {#method-remove-ability-by-id}

Takes an ability away by its id.

### bool move_to_position( target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0 ) {#method-move-to-position}

Moves the entity to a position and waits until it gets there (true) or the path fails (false). Stops a cast first. A minimum distance stops it short.

### bool move_keep_facing( target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0 ) {#method-move-keep-facing}

Moves to a position without turning to the direction of the movement.

### bool backpedal_to( target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0 ) {#method-backpedal-to}

Moves to a position walking backward, facing the same way.

### bool strafe_to( target_pos: Vector3, strafe_direction: int, should_walk: bool = false, min_distance: float = -1.0 ) {#method-strafe-to}

Moves to a position sideways (left or right), facing the same way.

### bool follow_target( target_to_follow: Node3D, min_distance: float = 2.0, should_walk: bool = false ) {#method-follow-target}

Follows a node at a distance until it is told to stop.

### bool move_to_position_sync( target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0 ) {#method-move-to-position-sync}

Synchronous movement to position (no await) - for behavior tasks

### bool move_keep_facing_sync( target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0 ) {#method-move-keep-facing-sync}

Synchronous movement keeping facing direction - for behavior tasks

### bool backpedal_to_sync( target_pos: Vector3, should_walk: bool = false, min_distance: float = -1.0 ) {#method-backpedal-to-sync}

Synchronous backpedal movement - for behavior tasks

### bool strafe_to_sync( target_pos: Vector3, strafe_direction: int, should_walk: bool = false, min_distance: float = -1.0 ) {#method-strafe-to-sync}

Synchronous strafe movement - for behavior tasks

### void stop_moving() {#method-stop-moving}

Stops the movement of the entity.

### bool is_on_ground() {#method-is-on-ground}

Does it stand or walk on the ground? is_on_floor(), and also on its way over the edge of a step, up or down (StepClimb), where the edge under it is no floor

### float get_step_lift() {#method-get-step-lift}

How far the camera stays behind while the entity takes a step (meters): it follows smoothly

### void jump() {#method-jump}

Performs a jump if the entity is on the floor Uses the exported jump_velocity value

### bool is_free_moving() {#method-is-free-moving}

Is the entity moving freely in 3D (swimming or flying)? Gravity does not pull it and it can go up and down

### MovementClaim get_active_movement_claim() {#method-get-active-movement-claim}

The claim that decides how the entity moves now: the one with the highest mode (the later of two equal ones), or null when it is on its own. A short suspension (a leap out of the water) ignores every claim

### void add_movement_claim( claim: MovementClaim ) {#method-add-movement-claim}

Makes something a claim on the movement of the entity (a second claim of the same source replaces the first)

### bool remove_movement_claim( source: Object ) {#method-remove-movement-claim}

Takes the claim of a source away. True when it had one

### MovementClaim get_movement_claim_of( source: Object ) {#method-get-movement-claim-of}

The claim a source has on this entity, or null

### void announce_movement_mode() {#method-announce-movement-mode}

The way it moves may have changed though no claim did (a flight that is stopped, see FlightControl)

### Vector3 get_flow_velocity() {#method-get-flow-velocity}

How fast the water or the wind carries the entity now: the flows of all its claims added (a river and a gust). Nothing during a leap out of the water

### float get_movement_speed_multiplier() {#method-get-movement-speed-multiplier}

What the movement is multiplied by now (wading is slower, swimming too): 1 when nothing asks for it

### void suspend_movement_claims( seconds: float ) {#method-suspend-movement-claims}

Ignores every movement claim for a moment (the leap out of the water must not be pulled back in at once). Game time: in slow motion the moment stretches with the leap

### void leap_out_of_water() {#method-leap-out-of-water}

Swimming up at the surface and jumping: the entity leaps out of the water. Only where the claim allows it and the entity is near the surface

### bool is_mounted() {#method-is-mounted}

Is this entity riding something?

### bool is_ridden() {#method-is-ridden}

Is something riding this entity (it is a mount or a vehicle with a rider)?

### bool is_carried_by_mount() {#method-is-carried-by-mount}

Is this entity carried by a creature or a vehicle (it does not move by itself)? False for a rider on a mount that is only a model

### Entity get_mount() {#method-get-mount}

The creature or vehicle this entity rides, or null

### Entity get_rider() {#method-get-rider}

The rider of the seat that steers this mount (or the first rider when no seat steers), or null

### Array[Entity] get_riders() {#method-get-riders}

Everybody who rides this entity

### bool is_seat_taken( seat_index: int ) {#method-is-seat-taken}

Does somebody sit on this seat of the mount (0 is the first)?

### int get_free_seat_index( seat_count: int ) {#method-get-free-seat-index}

The first free seat of a mount that has `seat_count` seats, or -1 when it is full

### MountSession start_mount( definition: MountDefinition, mount_entity: Entity = null, drive_logic: DriveLogic = null, seat_index: int = -1, force: bool = false ) {#method-start-mount}

Gets on a mount. Without a mount entity the mount is a model and a speed (the Mount effect); with one, the entity sits on a seat of it (the first that is free, or the one you give) and, on a seat that steers, the player steers it (see MountSession). A DriveLogic of your own steers it instead of the one of the definition. A vehicle that is hostile to this entity and not hijackable refuses it, unless `force` is true. Returns the ride, or null when it cannot be done

### bool dismount( reason: String = "" ) {#method-dismount}

Gets off the mount. False when this entity is not riding

### bool uses_breath() {#method-uses-breath}

Does this entity hold its breath where a volume asks for it? The Gameplay Config says who (nobody, the players, everyone); an exempt entity never does

### bool is_breath_exempt() {#method-is-breath-exempt}

Does the entity breathe where there is no air: it is exempt for good (breath_exempt), or an effect holds it

### void hold_breath_exempt( hold: bool ) {#method-hold-breath-exempt}

A WaterBreathingEffect takes (true) or gives back (false) the exemption. Taking it saves an entity that is drowning: its breath is full at once

### float get_breath_maximum() {#method-get-breath-maximum}

The seconds of breath the entity has in all (the Gameplay Config)

### float get_breath() {#method-get-breath}

The seconds of breath left

### bool is_drowning() {#method-is-drowning}

True while the breath is run out and the drowning effect is on the entity

### void set_submerged( value: bool ) {#method-set-submerged}

Tells the entity it is under water (or needs air) this frame: a movement volume calls it every physics frame it applies. When it stops, the breath comes back

### void restore_breath() {#method-restore-breath}

Gives the breath back at once (a potion, a breath of air): nothing is left of the drowning

### int get_navigation_domain() {#method-get-navigation-domain}

Where this entity can go (EntityDefinition.NavigationDomain): the party members are always amphibious, an NPC goes by its definition

### GameHost.SystemHub get_system_hub() {#method-get-system-hub}

The hub of the game systems this entity was made with (or null before it was made)

### void show_breath( seconds: float, drowning: bool = false ) {#method-show-breath}

Shows the breath of an entity that is only shown here: the seconds left, and whether it drowns. The drowning effect itself comes like any other effect

### void entity_face_direction( look_at_direction: Vector3, speed: int = FaceTargetSpeed.INSTANT ) {#method-entity-face-direction}

Turns the entity to a direction, at a speed (instantly by default).

### void entity_look_at_object( object: Node3D, speed: int = FaceTargetSpeed.INSTANT ) {#method-entity-look-at-object}

Turns the entity to look at a node, at a speed (instantly by default).

### void set_approach_distance( distance: float ) {#method-set-approach-distance}

Sets how close the entity gets to its target before it stops moving.

### MovementState get_movement_state() {#method-get-movement-state}

The movement state of the entity now (idle, moving, falling, climbing ...).

### void change_movement_state( state_name: MovementStateComponent.MovementStateName ) {#method-change-movement-state}

Puts the entity in a movement state.

### Dictionary get_aim( max_range: float = 0.0 ) {#method-get-aim}

Where the entity aims now (a ray to a point or an entity), through its aim provider, up to a maximum range (0 = the ability's own).

### void request_action_state_change( state_name: ModularCombatScript.ActionStateName, data: Dictionary = &#123;&#125; ) {#method-request-action-state-change}

Asks the combat script of the entity to go to an action state (attack, flee, dead ...) with data. A dead entity only accepts the dead state.

### void set_stealth_prevention( prevent: bool ) {#method-set-stealth-prevention}

Stops the entity from being stealthed (true) or lets it again (false). It counts: two reasons need two releases.

### bool is_stealth_prevented() {#method-is-stealth-prevented}

Does something stop the entity from being stealthed now?

### bool is_immobile() {#method-is-immobile}

Can the entity not move now: held, casting in place, rooted, or its own time stopped (a time zone or a Time Dilation at 0)?

### LocalTime local_time() {#method-local-time}

The entity's own time: the sources that slow or speed it up (the Time Dilation effect, a time zone, your own) and the factor of each channel. Made on first use

### float get_time_factor( channel: int = LocalTime.Channel.MOVEMENT ) {#method-get-time-factor}

How fast a channel of the entity's own time runs (LocalTime.Channel): 1 normal, 0 stopped, up to LocalTime.MAX_FACTOR faster. On top of the global time scale

### bool is_time_stopped( channel: int = LocalTime.Channel.MOVEMENT ) {#method-is-time-stopped}

Is a channel of the entity's own time stopped? (Movement: it cannot move, turn or jump; actions: it cannot attack, cast or use anything, a cast waits)

### void set_time_source( key: StringName, factor: float, channels: int = LocalTime.ALL_CHANNELS ) {#method-set-time-source}

Changes the entity's own time: a key and a factor (0..LocalTime.MAX_FACTOR) for some channels (all by default). Several are blended by LocalTimeBlend (the slowest slow times the fastest haste); the same key replaces its source

### void remove_time_source( key: StringName ) {#method-remove-time-source}

Takes a source of the entity's own time away

### Timer track_local_timer( timer: Timer, channel: int = LocalTime.Channel.ACTIONS ) {#method-track-local-timer}

Counts a timer in a channel of the entity's own time (LocalTime.track_timer). Gives the timer back

### bool local_move_and_slide() {#method-local-move-and-slide}

move_and_slide in the entity's own time: the step is as long as the movement factor says (the velocity stays what the entity asked for). No step at 0, and most steps are left out while an NPC stands still and may rest (StandingRest)

### float get_locomotion_speed_ratio() {#method-get-locomotion-speed-ratio}

How fast the walk and run animations play for the movement speed (Gameplay Config &gt; Locomotion): the Movement Speed stat against what it is without bonuses and multipliers, times the speed multiplier of the ground it is on (wading), kept between LOCOMOTION_SPEED_MIN and _MAX. 1 when the option is off

### bool locomotion_follows_speed() {#method-locomotion-follows-speed}

Do the walk and run animations follow the movement speed? (Gameplay Config &gt; Locomotion; on when the config does not say)

### void cast_interrupted() {#method-cast-interrupted}

Interrupts the cast of the entity.

### void stop_cast( why: CastState.End = CastState.End.CANCELLED ) {#method-stop-cast}

Stops the cast of the entity. `why` is what its state says of the end (CastState.End)

### void note_cast_end( ability: AbilityInstance, why: CastState.End ) {#method-note-cast-end}

The cast of this ability is about to end like this (the use strategies say it; the first word counts). Ending it is `casting_ability = null`

### void hold_cast( ability: AbilityInstance ) {#method-hold-cast}

The drawn shot is at full draw and waits for the key

### void begin_standing( state: CastState ) {#method-begin-standing}

A step of an ability has the entity stand and wait (AbilityRun)

### void end_standing( why: CastState.End ) {#method-end-standing}

*No description yet.*

### void set_target( new_target: Variant ) {#method-set-target}

Targets an entity or object (or nothing). The marks and the target frame follow.

### void enter_combat( target_entity: Entity = null ) {#method-enter-combat}

Puts the entity in combat, against a target when it has one. A dead entity cannot.

### void exit_combat() {#method-exit-combat}

The fight is over for the entity: a neutral that was attacked is neutral again.

### void change_combat_state( value: bool ) {#method-change-combat-state}

Sets whether the entity is in combat and tells the components.

### void show_combat_state( value: bool ) {#method-show-combat-state}

Shows an entity that is only shown here in combat, or out of it: the battle cry, the weapon drawn or put away, the outline and the stance. No fight starts or ends here, and nobody is pulled

### void set_encounter( encounter: CombatSession ) {#method-set-encounter}

Set the current encounter and notify all combat reactions

### void leave_encounter() {#method-leave-encounter}

Remove entity from current encounter

### Node3D get_attachment_point_node( location: VFXSelection.VfxLocation ) {#method-get-attachment-point-node}

The node of the model where a visual effect attaches (a hand, the head, the feet).

### DamageResult take_damage( result: DamageResult ) {#method-take-damage}

Completes the DamageResult for a hit on this entity (see StatsComponent.take_damage). Returns null if it aborted

### HealingResult take_healing( result: HealingResult ) {#method-take-healing}

Completes the HealingResult for a heal on this entity (see StatsComponent.take_healing). Returns null if it aborted

### bool can_apply_school_effect( school_id: int, source_entity: Variant = null, effect: EffectInstance = null ) {#method-can-apply-school-effect}

Can an effect of this school land on the entity (it is not immune and not locked)?

### void show_hit_dealt( result: DamageResult ) {#method-show-hit-dealt}

Shows a hit this entity dealt: the triggers it fired (a critical strike ...) make their voice and animation here and their sound at the target

### void show_hit_received( result: DamageResult ) {#method-show-hit-received}

Shows a hit on this entity: the flinch, the dodge or the block, and the voice. It changes nothing

### String get_weapon_animation_tag() {#method-get-weapon-animation-tag}

The animation tag of the weapon in hand (the attack tag of its weapon class, or of the NPC), "unarmed" without one

### EffectInstance get_effect( effect_id: int ) {#method-get-effect}

The effect of the entity with this effect id, or null.

### EffectInstance get_effect_from_caller( effect_id: int, originator: Entity ) {#method-get-effect-from-caller}

The effect with this id that this originator put on the entity, or null.

### void reduce_effect_stacks( effect_instance: EffectInstance, stacks_to_remove: int ) {#method-reduce-effect-stacks}

Takes stacks off an effect (the effect ends when none is left).

### Array[EffectInstance] get_active_effects_by_type( effect_type: String ) {#method-get-active-effects-by-type}

The active effects of one effect type (the class name of the type).

### Array[EffectInstance] get_all_active_effects() {#method-get-all-active-effects}

A copy of the list of the active effects of the entity.

### void remove_all_effects() {#method-remove-all-effects}

Removes every effect from the entity.

### Dictionary apply_status_effect( status_effect: int, base_duration: float, source_entity: Variant = null, effect: EffectInstance = null ) {#method-apply-status-effect}

Asks the stat system whether a status lands and for how long (immunity, tenacity, diminishing returns): &#123;can_apply, effective_duration, ...&#125;

### bool is_immune_to_status_effect( status_effect_id: int ) {#method-is-immune-to-status-effect}

Is the entity immune to this status effect?

### bool is_immune_to_damage_type( damage_type: int ) {#method-is-immune-to-damage-type}

Is the entity immune to this damage type?

### bool is_immune_to_school_type( school_id: int ) {#method-is-immune-to-school-type}

Is the entity immune to this school?

### bool activate_immunity( immunity_id: int, duration: float = -1.0, permanent: bool = false ) {#method-activate-immunity}

Turns an immunity on, for a duration in seconds (0 or less: 10 seconds), or until it is turned off when it is `permanent`.

### bool deactivate_immunity( immunity_id: int ) {#method-deactivate-immunity}

Turns an immunity off.

### bool is_incapacitated() {#method-is-incapacitated}

Crowd control is answered by the status types the effects component counts as active (see StatusEffect)

### bool is_silenced() {#method-is-silenced}

Is the entity silenced (it cannot cast)?

### bool is_rooted() {#method-is-rooted}

Is the entity rooted (held, rooted or incapacitated)?

### bool is_crippled() {#method-is-crippled}

Is the entity crippled?

### bool is_blinded() {#method-is-blinded}

Is the entity blinded?

### bool is_fleeing() {#method-is-fleeing}

Is the entity under a flee effect?

### bool is_disoriented() {#method-is-disoriented}

Is the entity disoriented?

### bool is_disarmed() {#method-is-disarmed}

Is the entity disarmed (it cannot use its weapon)?

### Dictionary get_status_effect_summary() {#method-get-status-effect-summary}

A summary of the status effects on the entity.

### Array[String] get_active_status_effects() {#method-get-active-status-effects}

The names of the status types active on the entity.

### bool has_any_cc_effects() {#method-has-any-cc-effects}

Is the entity under any crowd control?

### bool has_movement_impairing_effects() {#method-has-movement-impairing-effects}

Does an effect or a hold keep the entity from moving freely?

### bool has_ability_blocking_effects() {#method-has-ability-blocking-effects}

Does an effect keep the entity from using abilities?

### bool can_use_weapon_abilities() {#method-can-use-weapon-abilities}

Can the entity use abilities that need a weapon (it is neither disarmed nor incapacitated)?

### InventoryComponent get_inventory() {#method-get-inventory}

The inventory component of the entity.

### bool has_inventory() {#method-has-inventory}

Does the entity have an inventory?

### int count_item( item_id: int ) {#method-count-item}

How many of an item (by definition id) the entity carries in its inventory

### bool equip_item( item_instance: ItemInstance, forced: bool = false ) {#method-equip-item}

Equips an item in a fitting slot. Forced skips the requirements.

### bool equip_item_to_slot( item_instance: ItemInstance, slot_data: EquipmentSlotInstance, forced: bool = false ) {#method-equip-item-to-slot}

Equips an item in a given slot.

### ItemInstance unequip_slot( slot_data: EquipmentSlotInstance ) {#method-unequip-slot}

Takes the item out of a slot and gives it back.

### bool unequip_item( item_instance: ItemInstance ) {#method-unequip-item}

Takes an equipped item off.

### bool equip_item_instance( item_instance: ItemInstance ) {#method-equip-item-instance}

The names the behavior tasks use for the same two actions

### bool unequip_item_instance( item_instance: ItemInstance ) {#method-unequip-item-instance}

The same as unequip_item.

### Array[ItemInstance] get_equipped_items() {#method-get-equipped-items}

Every item the entity wears.

### void clear_all_equipment() {#method-clear-all-equipment}

Takes everything off.

### Array[EquipmentSlotInstance] get_equipment_slots_by_definition( slot_def: EquipmentSlotDefinition ) {#method-get-equipment-slots-by-definition}

The slots of a slot definition (an entity can have several slots of one kind).

### bool has_item_equipped_in_slot_definition( slot_def: EquipmentSlotDefinition ) {#method-has-item-equipped-in-slot-definition}

Is something worn in a slot of this definition?

### ItemInstance get_equipped_item_from_slot_definition( slot_def: EquipmentSlotDefinition ) {#method-get-equipped-item-from-slot-definition}

The item worn in the first slot of this definition, or null.

### Array[ItemInstance] get_all_equipped_items_from_slot_definition( slot_def: EquipmentSlotDefinition ) {#method-get-all-equipped-items-from-slot-definition}

Every item worn in the slots of this definition.

### ItemInstance get_equipped_weapon_from_slot( slot_def: EquipmentSlotDefinition ) {#method-get-equipped-weapon-from-slot}

The weapon worn in the slot, or null when the item is not a weapon.

### Array[ItemInstance] get_equipped_weapons() {#method-get-equipped-weapons}

Every weapon the entity wears.

### bool has_any_weapon_equipped() {#method-has-any-weapon-equipped}

Does the entity wear a weapon?

### bool has_weapon_equipped_in_slot( slot_def: EquipmentSlotDefinition ) {#method-has-weapon-equipped-in-slot}

Is a weapon worn in this slot?

### void sync_animation_state() {#method-sync-animation-state}

Synchronize animation state with current entity configuration Call this after equipment changes (Player) or on initialization (NPC)

### Dictionary get_animation_tags() {#method-get-animation-tags}

Virtual method to get animation tags for this entity Override in subclasses (NPC, Player) to provide appropriate source Returns a Dictionary with keys: attack_tag, stance_tag, aim_tag, reload_tag, is_ranged Returns empty dictionary if no tags available (will use defaults)

### String get_stance_tag() {#method-get-stance-tag}

Get the stance tag for combat idle animations Virtual method - override in subclasses for different sources

### String get_attack_tag() {#method-get-attack-tag}

Get the attack tag for weapon animations Virtual method - override in subclasses for different sources

### Array[LootRule] get_loot_rules() {#method-get-loot-rules}

The loot rules of the entity: the ones of its placed record when it has them, else the ones of its NPC definition. Empty for anything but an NPC.

### int run_loot_rules( trigger: LootRule.Trigger, receiver: Entity = null ) {#method-run-loot-rules}

Rolls the loot rules of a trigger into the inventory of this NPC (see LootDispatcher). `receiver` is whoever gets the loot: it changes the amount and the quality by its loot gains and can give the item level. Returns how many rules rolled. Players and pets have no loot rules

### bool has_pending_loot() {#method-has-pending-loot}

Is there a loot rule of this NPC that rolls the first time its inventory is opened (a pocket picked, a body looted) and has not rolled yet?

### void entity_death( announce: bool = true ) {#method-entity-death}

The order: dying (a death proc may still save it); its fight, its cast and its effects end; when it dies of a hit, that hit is told to the end; then its loot is ready and died is sent. is_dead is true from the start of this, so what a listener of the hit does (a mark on the corpse, a hit-stop) stays `announce` false puts a saved corpse back (loading): the entity becomes a corpse but nobody is told it died An entity that is only shown here does not die by itself: see show_death

### void finish_waiting_death() {#method-finish-waiting-death}

The hit it dies of is told: now its death is (CombatManager.apply_damage)

### void show_death() {#method-show-death}

Shows the death of an entity that is only shown here: it falls, its effects and its marks go. Nothing follows from it here: no killer, loot, experience, lost items, respawn or event

### void show_life() {#method-show-life}

Shows an entity that is only shown here alive again (a revive, a respawn). Its health and its effects come on their own

### void resurrect( health_to_come: float = 0.0 ) {#method-resurrect}

Brings the dead entity back to life (at full health) and restores its state. `health_to_come`: the health whoever brings it back gives it right after this. A passive that looks at the health when it comes back sees that, not none (nobody is told of it: the health itself comes from the one who gives it)

### void set_pointer_over( over: bool ) {#method-set-pointer-over}

The pointer went over this or left it. Several things can hold it (the body and the nameplate): the signal is emitted when it goes from nothing holding it to something

### void set_current_target_hover() {#method-set-current-target-hover}

Shows the hover mark on the entity (the mouse is over it).

### void set_current_target_on() {#method-set-current-target-on}

Shows the target mark on the entity, in the color of its relation to the player.

### void set_current_target_off() {#method-set-current-target-off}

Takes the target marks off the entity.

### void set_map_marker_icon( type: Entity.MapMarkerType ) {#method-set-map-marker-icon}

Sets the kind of mark the entity has on the maps (a quest target, a quest giver ...; ENTITY = its own icon). The map markers (EntityMarkerSource) pick the icon: see docs World &gt; World map &gt; Markers.

### StringName get_map_icon_id() {#method-get-map-icon-id}

The Map icon chosen for this entity (an id of the map icon catalog; empty = none): the placed NPC's, else the one of the spawner that made it, else the definition's

### void set_map_icon_override( icon_id: StringName ) {#method-set-map-icon-override}

Gives the entity a Map icon of the spawner that made it (empty = none)

### bool is_hostile_to_player() {#method-is-hostile-to-player}

Is the entity hostile to the player: its faction is, or it is for now (it was attacked)? What the color of its map marker follows

### String get_footstep_swim_override() {#method-get-footstep-swim-override}

What the water sounds like to a swimmer, when a movement volume it swims in says so (Footstep Swim): the kind of ground, or "" when nothing says

### String get_footstep_surface_override() {#method-get-footstep-surface-override}

What the ground sounds like where the entity is, when a movement volume it is in says so (a shallow water, a mud, see the Sound group of the volume): the kind of ground, or "" when nothing says. The volume with the highest priority wins, of two equal ones the later. Nothing during a leap out of the water.

### String get_current_surface_type() {#method-get-current-surface-type}

The kind of ground under the entity (for footsteps), from the terrain of the current world. "" while there is no world (during a change of world)

### Dictionary to_save_data() {#method-to-save-data}

The state of the entity for a save (a dead entity saves a short record).

### void from_save_data( save_data: Dictionary, system_hub: GameHost.SystemHub ) {#method-from-save-data}

Restores the entity from a save: position, health, effects, abilities, bag and equipment.

