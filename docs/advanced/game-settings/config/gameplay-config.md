<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# GameplayConfig

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Configuration for gameplay rules and mechanics

## Properties

| | | |
|---|---|---|
| `int` | [max_active_quests](#prop-max-active-quests) | `20` |
| `bool` | [quest_markers_enabled](#prop-quest-markers-enabled) | `true` |
| `QuestGiverVFXSet` | [quest_giver_vfx](#prop-quest-giver-vfx) |  |
| `QuestFailureRule` | [default_quest_failure](#prop-default-quest-failure) | `QuestFailureRule.RETRY` |
| `float` | [quest_game_over_delay](#prop-quest-game-over-delay) | `3.0` |
| `bool` | [allow_quest_abandon](#prop-allow-quest-abandon) | `true` |
| `bool` | [show_quest_levels](#prop-show-quest-levels) | `true` |
| `int` | [quest_level_trivial_gap](#prop-quest-level-trivial-gap) | `5` |
| `int` | [quest_level_easy_gap](#prop-quest-level-easy-gap) | `2` |
| `int` | [quest_level_hard_gap](#prop-quest-level-hard-gap) | `3` |
| `int` | [quest_level_deadly_gap](#prop-quest-level-deadly-gap) | `6` |
| `bool` | [auto_track_quest_objectives](#prop-auto-track-quest-objectives) | `true` |
| `bool` | [footsteps_from_movement](#prop-footsteps-from-movement) | `true` |
| `float` | [footstep_stride_walk](#prop-footstep-stride-walk) | `0.8` |
| `float` | [footstep_stride_run](#prop-footstep-stride-run) | `1.5` |
| `bool` | [footprints_enabled](#prop-footprints-enabled) | `true` |
| `int` | [footprint_limit](#prop-footprint-limit) | `96` |
| `float` | [footprint_view_distance](#prop-footprint-view-distance) | `40.0` |
| `float` | [footstep_swim_interval](#prop-footstep-swim-interval) | `1.3` |
| `bool` | [locomotion_follows_speed](#prop-locomotion-follows-speed) | `true` |
| `float` | [step_height](#prop-step-height) | `0.35` |
| `float` | [crouch_height](#prop-crouch-height) | `0.65` |
| `PauseStyle` | [pause_style](#prop-pause-style) | `PauseStyle.FULL_PAUSE` |
| `TimeStyle` | [pause_slow_style](#prop-pause-slow-style) |  |
| `bool` | [pause_menu_music_keep_running](#prop-pause-menu-music-keep-running) | `false` |
| `SaveWhileRunning` | [save_while_running](#prop-save-while-running) | `SaveWhileRunning.OUT_OF_COMBAT` |
| `bool` | [pause_stops_time](#prop-pause-stops-time) | `true` |
| `bool` | [story_slows_time](#prop-story-slows-time) | `true` |
| `bool` | [gameplay_slows_time](#prop-gameplay-slows-time) | `true` |
| `bool` | [hit_stop_slows_time](#prop-hit-stop-slows-time) | `true` |
| `bool` | [interface_slows_time](#prop-interface-slows-time) | `true` |
| `bool` | [local_time_effects](#prop-local-time-effects) | `true` |
| `PickStyle` | [voiceline_pick_style](#prop-voiceline-pick-style) |  |
| `SoundVariation` | [sound_variation_footsteps](#prop-sound-variation-footsteps) |  |
| `SoundVariation` | [sound_variation_voices](#prop-sound-variation-voices) |  |
| `SoundVariation` | [sound_variation_impacts](#prop-sound-variation-impacts) |  |
| `SoundVariation` | [sound_variation_effects](#prop-sound-variation-effects) |  |
| `SoundVariation` | [sound_variation_world](#prop-sound-variation-world) |  |
| `SoundVariation` | [sound_variation_interface](#prop-sound-variation-interface) |  |
| `bool` | [developer_commands](#prop-developer-commands) | `false` |
| `bool` | [load_spawns_ahead](#prop-load-spawns-ahead) | `true` |
| `bool` | [fog_of_war_enabled](#prop-fog-of-war-enabled) | `true` |
| `int` | [fog_layers](#prop-fog-layers) | `2` |
| `bool` | [fog_persist_exploration](#prop-fog-persist-exploration) | `true` |
| `Color` | [fog_shroud_color](#prop-fog-shroud-color) | `Color(0.0, 0.0, 0.0, 1.0)` |
| `Color` | [fog_explored_color](#prop-fog-explored-color) | `Color(0.0, 0.0, 0.0, 0.6)` |
| `FogEdgeQuality` | [fog_edge_quality](#prop-fog-edge-quality) | `FogEdgeQuality.MEDIUM` |
| `float` | [fog_edge_softness](#prop-fog-edge-softness) | `0.3` |
| `float` | [fog_blur_radius](#prop-fog-blur-radius) | `1.0` |
| `int` | [fog_pixels_per_unit](#prop-fog-pixels-per-unit) | `4` |
| `float` | [fog_update_interval](#prop-fog-update-interval) | `0.1` |
| `FogEntityHideMode` | [fog_entity_hide_mode](#prop-fog-entity-hide-mode) | `FogEntityHideMode.RIG_HIDE` |
| `float` | [fog_fade_duration](#prop-fog-fade-duration) | `0.3` |
| `bool` | [fog_keep_collision_active](#prop-fog-keep-collision-active) | `true` |
| `bool` | [fog_hide_nameplates](#prop-fog-hide-nameplates) | `true` |
| `bool` | [fog_hide_map_markers](#prop-fog-hide-map-markers) | `true` |
| `bool` | [map_discovery_enabled](#prop-map-discovery-enabled) | `false` |
| `bool` | [map_discovery_account_wide](#prop-map-discovery-account-wide) | `false` |
| `bool` | [discover_zones_on_enter](#prop-discover-zones-on-enter) | `true` |
| `int` | [zone_discovery_xp](#prop-zone-discovery-xp) | `0` |
| `bool` | [discovery_notice](#prop-discovery-notice) | `true` |
| `bool` | [map_fog_enabled](#prop-map-fog-enabled) | `false` |
| `float` | [map_fog_cell](#prop-map-fog-cell) | `4.0` |
| `float` | [map_fog_reveal_radius](#prop-map-fog-reveal-radius) | `40.0` |
| `Color` | [map_fog_color](#prop-map-fog-color) | `Color(0.04, 0.04, 0.06, 0.85)` |
| `bool` | [map_fog_hides_creatures](#prop-map-fog-hides-creatures) | `true` |
| `bool` | [map_fog_hides_services](#prop-map-fog-hides-services) | `true` |
| `bool` | [map_fog_hides_gathering](#prop-map-fog-hides-gathering) | `true` |
| `bool` | [map_fog_hides_loot](#prop-map-fog-hides-loot) | `true` |
| `float` | [marker_found_radius](#prop-marker-found-radius) | `30.0` |
| `int` | [marker_discovery_xp](#prop-marker-discovery-xp) | `0` |
| `int` | [viewpoint_xp](#prop-viewpoint-xp) | `0` |
| `bool` | [show_discovery_counters](#prop-show-discovery-counters) | `true` |
| `ObjectiveMarkers` | [objective_markers](#prop-objective-markers) | `ObjectiveMarkers.TRACKED_QUESTS` |
| `bool` | [objective_areas](#prop-objective-areas) | `true` |
| `float` | [objective_area_radius](#prop-objective-area-radius) | `30.0` |
| `bool` | [super_tracking_enabled](#prop-super-tracking-enabled) | `true` |
| `bool` | [auto_super_track](#prop-auto-super-track) | `true` |
| `bool` | [waypoints_enabled](#prop-waypoints-enabled) | `true` |
| `int` | [waypoint_limit](#prop-waypoint-limit) | `5` |
| `bool` | [waypoint_remove_on_arrival](#prop-waypoint-remove-on-arrival) | `true` |
| `float` | [waypoint_arrival_radius](#prop-waypoint-arrival-radius) | `6.0` |
| `bool` | [route_enabled](#prop-route-enabled) | `true` |
| `RouteNoPath` | [route_no_path](#prop-route-no-path) | `RouteNoPath.STRAIGHT_LINE` |
| `float` | [route_interval](#prop-route-interval) | `1.0` |
| `float` | [route_move_threshold](#prop-route-move-threshold) | `8.0` |
| `String` | [tracked_beam_vfx](#prop-tracked-beam-vfx) | `""` |
| `float` | [beam_hide_distance](#prop-beam-hide-distance) | `15.0` |
| `bool` | [screen_markers_enabled](#prop-screen-markers-enabled) | `true` |
| `bool` | [compass_enabled](#prop-compass-enabled) | `false` |
| `PackedStringArray` | [compass_kinds](#prop-compass-kinds) | `PackedStringArray(["quest", "waypoint", "entrance"])` |
| `float` | [compass_range](#prop-compass-range) | `200.0` |
| `float` | [compass_field](#prop-compass-field) | `180.0` |
| `bool` | [free_travel_enabled](#prop-free-travel-enabled) | `false` |
| `bool` | [free_travel_to_zones](#prop-free-travel-to-zones) | `false` |
| `TravelStart` | [free_travel_start](#prop-free-travel-start) | `TravelStart.ANYWHERE` |
| `int` | [free_travel_currency_id](#prop-free-travel-currency-id) | `0` |
| `int` | [free_travel_cost](#prop-free-travel-cost) | `0` |
| `float` | [free_travel_cost_per_km](#prop-free-travel-cost-per-km) | `0.0` |
| `float` | [free_travel_cooldown](#prop-free-travel-cooldown) | `0.0` |
| `float` | [free_travel_minutes_per_km](#prop-free-travel-minutes-per-km) | `10.0` |
| `bool` | [travel_network_enabled](#prop-travel-network-enabled) | `false` |
| `bool` | [travel_multi_stop](#prop-travel-multi-stop) | `true` |
| `TravelPick` | [travel_pick](#prop-travel-pick) | `TravelPick.FASTEST` |
| `bool` | [travel_rides](#prop-travel-rides) | `true` |
| `float` | [travel_point_radius](#prop-travel-point-radius) | `10.0` |
| `bool` | [travel_blocked_in_combat](#prop-travel-blocked-in-combat) | `true` |
| `bool` | [travel_blocked_indoors](#prop-travel-blocked-indoors) | `false` |
| `bool` | [travel_blocked_mounted](#prop-travel-blocked-mounted) | `false` |
| `bool` | [travel_advances_clock](#prop-travel-advances-clock) | `false` |
| `float` | [travel_fade_seconds](#prop-travel-fade-seconds) | `0.4` |
| `bool` | [travel_notice](#prop-travel-notice) | `true` |
| `bool` | [map_names_avoid_markers](#prop-map-names-avoid-markers) | `true` |
| `bool` | [map_names_inside_zones](#prop-map-names-inside-zones) | `false` |
| `float` | [map_names_size_by_area](#prop-map-names-size-by-area) | `1.0` |
| `float` | [map_names_tilt](#prop-map-names-tilt) | `0.0` |
| `Font` | [map_names_font](#prop-map-names-font) | `null` |
| `int` | [map_names_font_size](#prop-map-names-font-size) | `0` |
| `Color` | [map_names_color](#prop-map-names-color) | `Color(1.0, 1.0, 1.0, 0.92)` |
| `int` | [map_names_letter_spacing](#prop-map-names-letter-spacing) | `0` |
| `bool` | [map_names_uppercase](#prop-map-names-uppercase) | `false` |
| `bool` | [map_zoom_enabled](#prop-map-zoom-enabled) | `true` |
| `float` | [map_zoom_most](#prop-map-zoom-most) | `8.0` |
| `float` | [map_cursor_speed](#prop-map-cursor-speed) | `700.0` |
| `float` | [map_cursor_snap_distance](#prop-map-cursor-snap-distance) | `28.0` |
| `MapStyle` | [map_style](#prop-map-style) | `null` |
| `bool` | [map_clock](#prop-map-clock) | `false` |
| `bool` | [map_night_shade](#prop-map-night-shade) | `false` |
| `bool` | [map_weather_icons](#prop-map-weather-icons) | `false` |
| `bool` | [map_territory](#prop-map-territory) | `false` |
| `bool` | [map_territory_faction_colors](#prop-map-territory-faction-colors) | `false` |
| `bool` | [map_level_ranges](#prop-map-level-ranges) | `false` |
| `BreathUsers` | [breath_users](#prop-breath-users) | `BreathUsers.PLAYERS` |
| `float` | [breath_duration](#prop-breath-duration) | `20.0` |
| `float` | [breath_recovery_speed](#prop-breath-recovery-speed) | `4.0` |
| `int` | [drowning_effect_id](#prop-drowning-effect-id) | `0` |
| `FlyKey` | [fly_key](#prop-fly-key) | `FlyKey.NONE` |
| `BreathUsers` | [flight_energy_users](#prop-flight-energy-users) | `BreathUsers.NOBODY` |
| `float` | [flight_energy_duration](#prop-flight-energy-duration) | `60.0` |
| `float` | [flight_energy_recovery_speed](#prop-flight-energy-recovery-speed) | `3.0` |
| `float` | [flight_energy_restart](#prop-flight-energy-restart) | `0.25` |
| `BreathUsers` | [fall_damage_users](#prop-fall-damage-users) | `BreathUsers.NOBODY` |
| `float` | [fall_damage_safe_height](#prop-fall-damage-safe-height) | `6.0` |
| `float` | [fall_damage_per_meter](#prop-fall-damage-per-meter) | `0.05` |
| `bool` | [fall_damage_after_flight](#prop-fall-damage-after-flight) | `false` |
| `MailAccess` | [mail_access](#prop-mail-access) | `MailAccess.AT_A_MAILBOX` |
| `bool` | [mail_blocked_rewards](#prop-mail-blocked-rewards) | `false` |
| `bool` | [item_weight_enabled](#prop-item-weight-enabled) | `false` |
| `bool` | [dropped_items_enabled](#prop-dropped-items-enabled) | `true` |
| `int` | [npc_loot_delivery](#prop-npc-loot-delivery) | `0` |
| `int` | [object_loot_delivery](#prop-object-loot-delivery) | `0` |
| `DroppedItemsVisualSytle` | [dropped_items_visual_style](#prop-dropped-items-visual-style) | `DroppedItemsVisualSytle.MESH` |
| `DroppedItemsPhysics` | [dropped_items_physics](#prop-dropped-items-physics) | `DroppedItemsPhysics.SETTLE_THEN_FREEZE` |
| `bool` | [dropped_items_pickup_walk_over](#prop-dropped-items-pickup-walk-over) | `true` |
| `bool` | [dropped_items_pickup_interact](#prop-dropped-items-pickup-interact) | `true` |
| `bool` | [dropped_items_pickup_mouse_over](#prop-dropped-items-pickup-mouse-over) | `false` |
| `bool` | [dropped_items_pickup_look_at](#prop-dropped-items-pickup-look-at) | `false` |
| `float` | [dropped_items_walk_over_radius](#prop-dropped-items-walk-over-radius) | `1.2` |
| `float` | [dropped_items_mouse_range](#prop-dropped-items-mouse-range) | `5.0` |
| `float` | [dropped_items_pickup_delay](#prop-dropped-items-pickup-delay) | `1.0` |
| `float` | [dropped_items_lifetime](#prop-dropped-items-lifetime) | `0.0` |
| `DroppedItemsLabelMode` | [dropped_items_label_mode](#prop-dropped-items-label-mode) | `DroppedItemsLabelMode.HOVER_AND_TARGET` |
| `float` | [dropped_items_scatter_radius](#prop-dropped-items-scatter-radius) | `1.0` |
| `PlacementStyle` | [dropped_items_placement_style](#prop-dropped-items-placement-style) |  |
| `int` | [dropped_items_max_in_world](#prop-dropped-items-max-in-world) | `0` |
| `bool` | [droped_items_saved_to_map](#prop-droped-items-saved-to-map) | `true` |
| `PackedScene` | [dropped_items_scene](#prop-dropped-items-scene) |  |
| `DurabilityMode` | [durability_mode](#prop-durability-mode) | `DurabilityMode.OFF` |
| `float` | [durability_loss_per_hit](#prop-durability-loss-per-hit) | `1.0` |
| `float` | [durability_loss_chance](#prop-durability-loss-chance) | `1.0` |
| `ChanceStyle` | [durability_loss_chance_style](#prop-durability-loss-chance-style) |  |
| `bool` | [durability_one_piece_per_hit](#prop-durability-one-piece-per-hit) | `false` |
| `BrokenBehavior` | [durability_broken_behavior](#prop-durability-broken-behavior) | `BrokenBehavior.NO_EFFECT` |
| `float` | [durability_repair_cost_multiplier](#prop-durability-repair-cost-multiplier) | `0.25` |
| `bool` | [switch_off_unmet_gear](#prop-switch-off-unmet-gear) | `false` |
| `int` | [vendor_buy_back_places](#prop-vendor-buy-back-places) | `12` |
| `InventoryStyle` | [character_inventory_style](#prop-character-inventory-style) | `InventoryStyle.new()` |
| `InventoryStyle` | [container_inventory_style](#prop-container-inventory-style) | `InventoryStyle.new()` |
| `CalculationFormula` | [item_budget_formula](#prop-item-budget-formula) |  |
| `LootLevelSource.Source` | [default_npc_loot_level](#prop-default-npc-loot-level) | `LootLevelSource.Source.HOLDER` |
| `LootLevelSource.Source` | [default_object_loot_level](#prop-default-object-loot-level) | `LootLevelSource.Source.PARTY` |
| `LootGains.From` | [loot_gains_from](#prop-loot-gains-from) | `LootGains.From.RECEIVER` |
| `int` | [fallback_item_level](#prop-fallback-item-level) | `1` |
| `bool` | [allow_manual_save](#prop-allow-manual-save) | `true` |
| `bool` | [allow_save_during_combat](#prop-allow-save-during-combat) | `false` |
| `int` | [max_save_slots](#prop-max-save-slots) | `10` |
| `bool` | [quick_save_enabled](#prop-quick-save-enabled) | `false` |
| `bool` | [save_pictures](#prop-save-pictures) | `false` |
| `int` | [save_picture_width](#prop-save-picture-width) | `320` |
| `bool` | [save_on_area_transition](#prop-save-on-area-transition) | `true` |
| `bool` | [autosave_on_close](#prop-autosave-on-close) | `true` |
| `int` | [autosaves_kept](#prop-autosaves-kept) | `3` |
| `String` | [save_directory](#prop-save-directory) | `"user://saves/"` |
| `bool` | [save_compressed](#prop-save-compressed) | `false` |
| `bool` | [save_checked](#prop-save-checked) | `false` |
| `String` | [save_check_key](#prop-save-check-key) | `""` |
| `Texture2D` | [hitbox_outline_texture](#prop-hitbox-outline-texture) | `null` |
| `Texture2D` | [selection_marker_texture](#prop-selection-marker-texture) | `null` |
| `Texture2D` | [target_marker_texture](#prop-target-marker-texture) | `null` |
| `Material` | [hover_outline_material](#prop-hover-outline-material) | `null` |
| `Material` | [selection_outline_material](#prop-selection-outline-material) | `null` |
| `Texture2D` | [max_distance_circle_marker](#prop-max-distance-circle-marker) | `null` |
| `Material` | [attack_ribbon_material](#prop-attack-ribbon-material) | `null` |
| `Color` | [telegraph_enemy_color](#prop-telegraph-enemy-color) | `Color(1.0, 0.0, 0.0)` |
| `Color` | [telegraph_friendly_color](#prop-telegraph-friendly-color) | `Color(0.2, 0.85, 0.35)` |
| `Color` | [telegraph_own_color](#prop-telegraph-own-color) | `Color(0.25, 0.6, 1.0)` |
| `float` | [telegraph_brightness](#prop-telegraph-brightness) | `0.3` |
| `Material` | [path_material](#prop-path-material) | `null` |
| `Texture2D` | [destination_material](#prop-destination-material) | `null` |
| `Array[Resource]` | [ability_target_textures](#prop-ability-target-textures) | `[]` |
| `int` | [max_party_size](#prop-max-party-size) | `4` |
| `bool` | [reserve_experience_enabled](#prop-reserve-experience-enabled) | `true` |
| `float` | [reserve_experience_percentage](#prop-reserve-experience-percentage) | `0.5` |
| `PartyExperienceRule` | [party_experience_rule](#prop-party-experience-rule) | `PartyExperienceRule.NEARBY` |
| `float` | [party_experience_range](#prop-party-experience-range) | `60.0` |
| `int` | [max_reserve_companions](#prop-max-reserve-companions) | `6` |
| `InventorySharing` | [inventory_sharing](#prop-inventory-sharing) | `InventorySharing.PER_CHARACTER` |
| `int` | [shared_bag_slots](#prop-shared-bag-slots) | `40` |
| `ProfessionsScope` | [professions_scope](#prop-professions-scope) | `ProfessionsScope.PARTY` |
| `bool` | [allow_character_switching](#prop-allow-character-switching) | `true` |
| `bool` | [allow_switching_in_combat](#prop-allow-switching-in-combat) | `true` |
| `bool` | [has_main_character](#prop-has-main-character) | `true` |
| `float` | [companion_follow_distance](#prop-companion-follow-distance) | `3.0` |
| `float` | [companion_assist_range](#prop-companion-assist-range) | `25.0` |
| `bool` | [companions_use_abilities](#prop-companions-use-abilities) | `true` |
| `bool` | [use_character_creation_ui](#prop-use-character-creation-ui) | `true` |
| `Array[CharacterDefinition]` | [starting_party_composition](#prop-starting-party-composition) | `[]` |
| `int` | [starting_map_id](#prop-starting-map-id) | `5754345` |
| `int` | [max_level](#prop-max-level) | `50` |
| `Dictionary` | [experience_per_level](#prop-experience-per-level) | `{}` |
| `KillExperienceMode` | [kill_experience_mode](#prop-kill-experience-mode) | `KillExperienceMode.FIXED` |
| `bool` | [kill_experience_falloff](#prop-kill-experience-falloff) | `false` |
| `NpcScalingMode` | [npc_level_scaling](#prop-npc-level-scaling) | `NpcScalingMode.OFF` |
| `ScalingReference` | [scaling_reference](#prop-scaling-reference) | `ScalingReference.PARTY_AVERAGE` |
| `int` | [scale_up_within_levels](#prop-scale-up-within-levels) | `3` |
| `int` | [scale_down_within_levels](#prop-scale-down-within-levels) | `3` |
| `bool` | [rescale_npcs_on_respawn](#prop-rescale-npcs-on-respawn) | `true` |
| `bool` | [rescale_npcs_on_party_change](#prop-rescale-npcs-on-party-change) | `true` |
| `int` | [default_npc_growth_profile_id](#prop-default-npc-growth-profile-id) | `GrowthProfile.ID_DEFAULT` |
| `int` | [action_bar_slot_count](#prop-action-bar-slot-count) | `30` |
| `ActionBarArrangement` | [action_bar_arrangement](#prop-action-bar-arrangement) | `ActionBarArrangement.FREE` |
| `bool` | [action_bar_auto_fill](#prop-action-bar-auto-fill) | `false` |
| `PlayerBasicAttack` | [player_basic_attack](#prop-player-basic-attack) | `PlayerBasicAttack.AUTO_ATTACK` |
| `float` | [look_drag_threshold](#prop-look-drag-threshold) | `10.0` |
| `bool` | [log_input_routing](#prop-log-input-routing) | `false` |
| `ControllerLogic` | [player_controller_logic](#prop-player-controller-logic) | `null` |
| `bool` | [turn_character_while_aiming](#prop-turn-character-while-aiming) | `false` |
| `CameraLogic` | [camera_logic](#prop-camera-logic) | `null` |
| `CombatStyle` | [combat_style](#prop-combat-style) | `CombatStyle.REAL_TIME` |
| `bool` | [draw_weapons_in_combat](#prop-draw-weapons-in-combat) | `false` |
| `DeathBehavior` | [death_behavior](#prop-death-behavior) | `DeathBehavior.RESPAWN_CHECKPOINT` |
| `Array[DeathCurrencyLoss]` | [death_currency_losses](#prop-death-currency-losses) | `[]` |
| `float` | [death_experience_penalty](#prop-death-experience-penalty) | `0.0` |
| `CoopDeathRule` | [coop_death_rule](#prop-coop-death-rule) | `CoopDeathRule.RESPAWN_ALONE` |
| `DeathItemLoss` | [death_item_loss](#prop-death-item-loss) | `DeathItemLoss.KEEP` |
| `DeathItemLoss` | [death_equipment_loss](#prop-death-equipment-loss) | `DeathItemLoss.KEEP` |
| `float` | [death_item_loss_chance](#prop-death-item-loss-chance) | `1.0` |
| `ChanceStyle` | [death_item_loss_chance_style](#prop-death-item-loss-chance-style) |  |
| `float` | [death_durability_loss](#prop-death-durability-loss) | `0.0` |
| `bool` | [use_threat_system](#prop-use-threat-system) | `true` |
| `float` | [heal_threat_multiplier](#prop-heal-threat-multiplier) | `0.5` |
| `float` | [damage_threat_multiplier](#prop-damage-threat-multiplier) | `1.0` |
| `float` | [threat_switch_percent](#prop-threat-switch-percent) | `100.0` |
| `float` | [leash_distance](#prop-leash-distance) | `40.0` |
| `DamageResult.DamageBasis` | [threat_basis](#prop-threat-basis) | `DamageResult.DamageBasis.AFTER_TAKEN` |
| `DamageResult.DamageBasis` | [leech_basis](#prop-leech-basis) | `DamageResult.DamageBasis.HEALTH_ONLY` |
| `DamageResult.DamageBasis` | [reflect_basis](#prop-reflect-basis) | `DamageResult.DamageBasis.HEALTH_ONLY` |
| `int` | [max_reflect_chain](#prop-max-reflect-chain) | `1` |
| `int` | [max_effect_depth](#prop-max-effect-depth) | `16` |
| `bool` | [zero_damage_counts_as_hit](#prop-zero-damage-counts-as-hit) | `true` |
| `float` | [minimum_damage](#prop-minimum-damage) | `0.0` |
| `bool` | [round_damage](#prop-round-damage) | `false` |
| `ValueStyle` | [weapon_damage_style](#prop-weapon-damage-style) |  |
| `CapacityRule` | [capacity_change_rule](#prop-capacity-change-rule) | `CapacityRule.KEEP_PERCENTAGE` |
| `CapacityRule` | [level_up_capacity_rule](#prop-level-up-capacity-rule) | `CapacityRule.ADD_GAIN` |
| `CombatEvent.Detail` | [combat_log_detail](#prop-combat-log-detail) | `CombatEvent.Detail.NORMAL` |
| `CombatLogKeep` | [combat_log_keep](#prop-combat-log-keep) | `CombatLogKeep.DISCARD` |
| `int` | [combat_log_keep_fights](#prop-combat-log-keep-fights) | `5` |
| `int` | [combat_log_events_per_fight](#prop-combat-log-events-per-fight) | `2000` |
| `bool` | [use_hit_system](#prop-use-hit-system) | `false` |
| `float` | [melee_range](#prop-melee-range) | `5.0` |
| `float` | [base_melee_hit_chance](#prop-base-melee-hit-chance) | `0.95` |
| `float` | [base_ranged_hit_chance](#prop-base-ranged-hit-chance) | `0.95` |
| `float` | [minimum_hit_chance](#prop-minimum-hit-chance) | `0.05` |
| `float` | [maximum_hit_chance](#prop-maximum-hit-chance) | `1.0` |
| `ChanceStyle` | [hit_chance_style](#prop-hit-chance-style) |  |
| `LevelGapMode` | [level_gap_mode](#prop-level-gap-mode) | `LevelGapMode.NONE` |
| `bool` | [glancing_hits_enabled](#prop-glancing-hits-enabled) | `false` |
| `float` | [glancing_chance](#prop-glancing-chance) | `0.3` |
| `ChanceStyle` | [glancing_chance_style](#prop-glancing-chance-style) |  |
| `float` | [glancing_reduction](#prop-glancing-reduction) | `40.0` |
| `bool` | [glancing_other_effects_apply](#prop-glancing-other-effects-apply) | `true` |
| `bool` | [hit_stop_enabled](#prop-hit-stop-enabled) | `true` |
| `HitStopHits` | [hit_stop_whose_hits](#prop-hit-stop-whose-hits) | `HitStopHits.PLAYER_HITS_AND_HURTS` |
| `float` | [hit_stop_camera_radius](#prop-hit-stop-camera-radius) | `30.0` |
| `HitStopWhere` | [hit_stop_where](#prop-hit-stop-where) | `HitStopWhere.WHOLE_WORLD` |
| `float` | [hit_stop_min_gap](#prop-hit-stop-min-gap) | `0.15` |
| `bool` | [hit_stop_on_kill](#prop-hit-stop-on-kill) | `true` |
| `TimeStyle` | [hit_stop_kill_style](#prop-hit-stop-kill-style) |  |
| `bool` | [hit_stop_on_heavy_hit](#prop-hit-stop-on-heavy-hit) | `true` |
| `float` | [hit_stop_heavy_percent](#prop-hit-stop-heavy-percent) | `25.0` |
| `TimeStyle` | [hit_stop_heavy_style](#prop-hit-stop-heavy-style) |  |
| `bool` | [hit_stop_on_player_hurt](#prop-hit-stop-on-player-hurt) | `true` |
| `TimeStyle` | [hit_stop_player_hurt_style](#prop-hit-stop-player-hurt-style) |  |
| `AudioPreloadMode` | [audio_preload_mode](#prop-audio-preload-mode) | `AudioPreloadMode.BACKGROUND` |
| `float` | [audio_default_fade_seconds](#prop-audio-default-fade-seconds) | `3.0` |
| `float` | [audio_combat_fade_seconds](#prop-audio-combat-fade-seconds) | `1.5` |
| `float` | [audio_combat_music_end_delay](#prop-audio-combat-music-end-delay) | `4.0` |
| `SoundSource` | [main_menu_music](#prop-main-menu-music) |  |
| `SoundSource` | [character_creation_music](#prop-character-creation-music) |  |
| `SoundSource` | [loading_screen_music](#prop-loading-screen-music) |  |
| `SoundSource` | [pause_menu_music](#prop-pause-menu-music) |  |
| `bool` | [npc_lod_enabled](#prop-npc-lod-enabled) | `true` |
| `bool` | [lod_follows_view_distance](#prop-lod-follows-view-distance) | `false` |
| `float` | [lod_distance_high](#prop-lod-distance-high) | `30.0` |
| `float` | [lod_distance_medium](#prop-lod-distance-medium) | `100.0` |
| `float` | [lod_distance_low](#prop-lod-distance-low) | `250.0` |
| `float` | [lod_distance_minimal](#prop-lod-distance-minimal) | `400.0` |
| `FarAnimations` | [lod_far_animations](#prop-lod-far-animations) | `FarAnimations.PLAY` |
| `bool` | [lod_rest_standing](#prop-lod-rest-standing) | `false` |
| `bool` | [lod_lock_outside_terrain](#prop-lod-lock-outside-terrain) | `true` |
| `float` | [lod_interval_high](#prop-lod-interval-high) | `0.1` |
| `float` | [lod_interval_medium](#prop-lod-interval-medium) | `0.5` |
| `float` | [lod_interval_low](#prop-lod-interval-low) | `1.0` |
| `float` | [lod_interval_minimal](#prop-lod-interval-minimal) | `2.0` |
| `float` | [lod_optimization_interval](#prop-lod-optimization-interval) | `1.0` |
| `int` | [lod_controllers_per_batch](#prop-lod-controllers-per-batch) | `10` |

## Methods

| | |
|---|---|
| `float` | [get_fog_edge_threshold](#method-get-fog-edge-threshold)() |
| `float` | [get_fog_edge_range](#method-get-fog-edge-range)() |
| `float` | [get_lod_distance](#method-get-lod-distance)( `level: LODLevel` ) |
| `float` | [get_lod_interval](#method-get-lod-interval)( `level: LODLevel` ) |
| `Array[String]` | [get_lod_terrain_warnings](#method-get-lod-terrain-warnings)( `solid_radius: float = ChronicleTerrain.DEFAULT_COLLISION_RADIUS` ) |
| `LODLevel` | [calculate_lod_level](#method-calculate-lod-level)( `distance: float` ) |
| `bool` | [main_character_exists](#method-main-character-exists)() |
| `float` | [get_kill_experience](#method-get-kill-experience)( `npc_level: int, fixed_worth: int = 0` ) |
| `float` | [get_kill_experience_falloff_factor](#method-get-kill-experience-falloff-factor)( `levels_below: int` ) |
| `float` | [get_item_budget](#method-get-item-budget)( `item_level: int` ) |
| `int` | [get_scaled_npc_level](#method-get-scaled-npc-level)( `base_level: int, reference_level: int, rank_types: Array = []` ) |
| `int` | [get_experience_for_level](#method-get-experience-for-level)( `level: int` ) |
| `int` | [get_total_experience_for_level](#method-get-total-experience-for-level)( `level: int` ) |
| `void` | [set_experience_for_level](#method-set-experience-for-level)( `level: int, xp: int` ) |
| `void` | [reset_experience_to_defaults](#method-reset-experience-to-defaults)() |
| `bool` | [has_custom_experience](#method-has-custom-experience)( `level: int` ) |
| `GameplayConfig` | [create_default](#method-create-default)() *static* |
| `Dictionary` | [style_state](#method-style-state)( `style_property: StringName, user: Variant` ) |
| `Dictionary` | [get_style_default](#method-get-style-default)( `property: StringName` ) |
| `TimeStyle` | [get_time_style](#method-get-time-style)( `property: StringName` ) |
| `TimeStyle` | [get_default_time_style](#method-get-default-time-style)( `property: StringName` ) |
| `GameplayConfig` | [get_config](#method-get-config)() *static* |
| `Array[String]` | [get_input_setup_warnings](#method-get-input-setup-warnings)() |

## Enumerations

### enum KillExperienceMode {#enum-killexperiencemode}

How much experience a defeated NPC gives

- **FIXED** = `0` - Each NPC says: its Experience worth (the amount does not change with its level)
- **PER_LEVEL_TABLE** = `1` - A table: the experience of an NPC of each level
- **FORMULA** = `2` - A formula (a curve) that gets the level of the NPC and returns the experience

### enum NpcScalingMode {#enum-npcscalingmode}

Whether the levels of NPCs follow the level of the player

- **OFF** = `0` - NPCs keep the level of their definition
- **SCALE_UP** = `1` - NPCs weaker than the player are raised toward the player's level
- **SCALE_DOWN** = `2` - NPCs stronger than the player are lowered toward the player's level
- **BOTH** = `3` - Both

### enum ScalingReference {#enum-scalingreference}

Whose level the NPCs scale to

- **PARTY_AVERAGE** = `0` - The average level of the party (rounded)
- **PARTY_HIGHEST** = `1` - The highest level in the party
- **CURRENT_PLAYER** = `2` - The character the player controls (single player: with several people playing it is the first one)
- **PARTY_LOWEST** = `3` - The lowest level in the party

### enum DroppedItemsVisualSytle {#enum-droppeditemsvisualsytle}

What a dropped item looks like: its model, or a flat picture of its icon that always faces the camera.

- **MESH** = `0`
- **SPRITE** = `1`

### enum DroppedItemsPhysics {#enum-droppeditemsphysics}

What physics does to a dropped item. Place on ground: it is put on the ground under where it is dropped and stays still. Settle then freeze: it is thrown, falls and bounces, and is frozen once it comes to rest. Always simulated: it stays a physics body for as long as it lies there.

- **PLACE_ON_GROUND** = `0`
- **SETTLE_THEN_FREEZE** = `1`
- **ALWAYS_SIMULATED** = `2`

### enum DroppedItemsLabelMode {#enum-droppeditemslabelmode}

When the name of a dropped item is shown above it: never, only when it is hovered, looked at or the interact target, or always.

- **NEVER** = `0`
- **HOVER_AND_TARGET** = `1`
- **ALWAYS** = `2`

### enum CombatStyle {#enum-combatstyle}

The options of combat style: real time, turn based.

- **REAL_TIME** = `0`
- **TURN_BASED** = `1`

### enum InventorySharing {#enum-inventorysharing}

What the members of the party share

- **PER_CHARACTER** = `0` - Every character has a bag and money of their own
- **SHARED_CURRENCY** = `1` - One purse for the whole party; every character keeps their own bag
- **SHARED_CURRENCY_AND_BAG** = `2` - One purse and one bag for the whole party (equipment stays on the character)

### enum ProfessionsScope {#enum-professionsscope}

Who owns the professions

- **PARTY** = `0` - The whole party shares one set of professions, recipes and levels
- **CHARACTER** = `1` - Every character has professions, recipes and levels of their own

### enum ActionBarArrangement {#enum-actionbararrangement}

Who arranges the action bar

- **FREE** = `0` - The player drags abilities and items on and off the slots (the plan of a class and the effects can lock slots)
- **FIXED** = `1` - The player cannot change any slot: only the plan of the class, effects and events fill the bar

### enum PlayerBasicAttack {#enum-playerbasicattack}

What the built-in basic attack of the player (and of the party members) is

- **AUTO_ATTACK** = `0` - The basic attack of the weapon: an auto attack when the player clicks an enemy or holds the attack button
- **OFF** = `1` - There is no built-in basic attack: the first slot of the action bar is an ordinary slot, and the attacks are whatever the game puts on the slots

### enum DeathBehavior {#enum-deathbehavior}

The options of death behavior: game over, respawn checkpoint, permadeath.

- **GAME_OVER** = `0`
- **RESPAWN_CHECKPOINT** = `1`
- **PERMADEATH** = `2`

### enum CombatLogKeep {#enum-combatlogkeep}

What happens to the record of a fight when it ends (combat_log_keep)

- **DISCARD** = `0`
- **LAST_FIGHTS** = `1`
- **PLAY_SESSION** = `2`

### enum QuestFailureRule {#enum-questfailurerule}

What a failed quest means by default (a quest can say otherwise itself)

- **FINAL** = `0`
- **RETRY** = `1`

### enum QuestLevelDifficulty {#enum-questleveldifficulty}

How hard a quest is for a player, by the quest's level against the player's

- **TRIVIAL** = `0`
- **EASY** = `1`
- **NORMAL** = `2`
- **HARD** = `3`
- **DEADLY** = `4`

### enum LevelGapMode {#enum-levelgapmode}

What happens to the current value of a pool when its maximum changes How the difference in level between the attacker and the target changes the chance to hit (Hit Rules)

- **NONE** = `0` - Levels do not matter
- **PER_LEVEL** = `1` - A number of points for every level the target is above the attacker, and optionally for every level it is below
- **TABLE** = `2` - A table: the change in chance for each size of the gap
- **FORMULA** = `3` - A formula that gets the gap (and can read both levels) and returns the change in chance

### enum PauseStyle {#enum-pausestyle}

What the in-game menu (Esc) does to time (Time)

- **FULL_PAUSE** = `0` - The world stops while the menu is open
- **SLOW** = `1` - The world goes on slowly, at the slow pause style
- **KEEP_RUNNING** = `2` - The world goes on as if no menu were open (an online game, a Souls game)

### enum SaveWhileRunning {#enum-savewhilerunning}

When the player may save while the in-game menu is open over a running world (Time)

- **NEVER** = `0` - Not at all
- **OUT_OF_COMBAT** = `1` - While nobody of the party is in combat
- **ALWAYS** = `2` - Also in a fight

### enum HitStopHits {#enum-hitstophits}

Whose hits make a hit-stop (Hit-stop)

- **PLAYER_HITS** = `0` - Only the hits of the character the player controls: its kills, its heavy hits and its own trigger tags (critical strike)
- **PLAYER_HITS_AND_HURTS** = `1` - Those, the heavy hits it takes, and its own parry, block or dodge. Not the trigger tags of others (an NPC's critical strike)
- **NEAR_CAMERA** = `2` - Any hit and any trigger tag within the camera radius, whoever deals it

### enum HitStopWhere {#enum-hitstopwhere}

What a hit-stop freezes (Hit-stop)

- **WHOLE_WORLD** = `0` - The whole game, for a moment (the global time scale)
- **ONLY_THE_FIGHTERS** = `1` - Only the attacker and the target (their local time): the world goes on
- **ONLY_THE_LOOK** = `2` - Only what this screen shows of the attacker and the target (their pose and their effects): nothing of the game changes. The one for online games

### enum CapacityRule {#enum-capacityrule}

The options of capacity rule: keep percentage, add gain, keep current, full restore.

- **KEEP_PERCENTAGE** = `0` - Current stays the same share of the maximum (equipping +50 health at 60/100 gives 90/150; unequipping undoes it)
- **ADD_GAIN** = `1` - A gained maximum is added to the current value (60/100 + 50 = 110/150); a lost maximum only caps it
- **KEEP_CURRENT** = `2` - Current is untouched unless it exceeds the new maximum
- **FULL_RESTORE** = `3` - A gained maximum fills the pool

### enum LODLevel {#enum-lodlevel}

LOD levels for NPC behavior optimization (distance-based)

- **HIGH_DETAIL** = `0` - Full behavior, close to player
- **MEDIUM_DETAIL** = `1` - Reduced updates, medium distance
- **LOW_DETAIL** = `2` - Basic behavior only, far distance
- **MINIMAL_DETAIL** = `3` - Very basic updates, very far
- **CULLED** = `4` - Paused behavior, extremely far

### enum FarAnimations {#enum-faranimations}

What the animations of NPCs at the farthest detail (beyond the MINIMAL distance) do

- **PLAY** = `0` - They play on
- **STOP_UNSEEN** = `1` - They stop while no camera sees the NPC
- **STOP** = `2` - They stop, also in view: the NPC stands still in its pose

### enum FogState {#enum-fogstate}

Fog visibility states (fog-based)

- **VISIBLE** = `0` - In player vision range - fully visible
- **EXPLORED** = `1` - Previously seen but not in vision - grayed/hidden
- **SHROUDED** = `2` - Never seen - completely hidden

### enum FogEntityHideMode {#enum-fogentityhidemode}

How entities are hidden when in fog

- **RIG_HIDE** = `0` - Hide the rig node (fast, keeps collision)
- **SHADER_FADE** = `1` - Animate transparency (smooth, more expensive)
- **FULL_HIDE** = `2` - Hide entire entity (may affect collision)

### enum FogEdgeQuality {#enum-fogedgequality}

Fog edge quality - controls smoothness of fog boundaries

- **SHARP** = `0` - No smoothing - pixelated edges (fastest)
- **LOW** = `1` - Basic smoothing - slight blur
- **MEDIUM** = `2` - Moderate smoothing - balanced
- **HIGH** = `3` - High quality smoothing - smooth edges
- **ULTRA** = `4` - Maximum quality - very smooth (most expensive)

### enum ObjectiveMarkers {#enum-objectivemarkers}

Which quest objectives are on the maps (World map M4): none, the objectives of the quests the player tracks, or of every quest running

- **OFF** = `0`
- **TRACKED_QUESTS** = `1`
- **ALL_ACTIVE** = `2`

### enum RouteNoPath {#enum-routenopath}

What a route does when no walkable path is found (no navigation baked, the target off the navigation): a straight line to the target, or nothing

- **STRAIGHT_LINE** = `0`
- **NOTHING** = `1`

### enum TravelPick {#enum-travelpick}

Which trip the travel network picks when several lead to the same place (World map M5)

- **FASTEST** = `0`
- **CHEAPEST** = `1`
- **FEWEST_STOPS** = `2`

### enum TravelStart {#enum-travelstart}

Where free travel may start

- **ANYWHERE** = `0`
- **AT_TRAVEL_POINT** = `1`

### enum BreathUsers {#enum-breathusers}

Who has to hold its breath where a movement volume asks for it (under water): nobody (breath is off), only the players, or everyone

- **NOBODY** = `0`
- **PLAYERS** = `1`
- **EVERYONE** = `2`

### enum FlyKey {#enum-flykey}

How a player starts and ends a flight (a Flight effect, a flying mount): it flies as long as the flight lasts, a key (the input action `fly`) switches between flying and walking, or it flies while the key is held

- **NONE** = `0`
- **TOGGLE** = `1`
- **HOLD** = `2`

### enum MailAccess {#enum-mailaccess}

Where a player can read letters: at a mailbox only (a Show UI Panel interaction that opens the panel `mailbox`), or anywhere (the panel key, the unread mark)

- **AT_A_MAILBOX** = `0`
- **ANYWHERE** = `1`

### enum PartyExperienceRule {#enum-partyexperiencerule}

Who in the party gets the experience of a defeated NPC: everyone, the members near it, or the members who fought it (in the fight with it, or their pet killed it).

- **EVERYONE** = `0`
- **NEARBY** = `1`
- **FOUGHT** = `2`

### enum DurabilityMode {#enum-durabilitymode}

Whether equipment wears out: off, or it loses durability when its owner deals and takes damage.

- **OFF** = `0`
- **ON_HITS** = `1`

### enum BrokenBehavior {#enum-brokenbehavior}

What happens to a piece of equipment that reaches 0 durability: it stops giving anything until repaired, it is taken off into the bag, or it is destroyed.

- **NO_EFFECT** = `0`
- **UNEQUIP** = `1`
- **DESTROY** = `2`

### enum DeathItemLoss {#enum-deathitemloss}

What happens to the items of a player who dies: they are kept, dropped on the ground around the body, or destroyed.

- **KEEP** = `0`
- **DROP** = `1`
- **DESTROY** = `2`

### enum CoopDeathRule {#enum-coopdeathrule}

In co-op, what a member who falls does while others still stand: respawn alone, or wait for a revive.

- **RESPAWN_ALONE** = `0`
- **WAIT_FOR_REVIVE** = `1`

### enum AudioPreloadMode {#enum-audiopreloadmode}

How the tracks of a world are loaded. Background: the world asks for every track its zones, weather, encounters and events can play when it starts, and the game goes on while they load. Wait: the loading screen waits until they are all loaded (more memory used at the start, no pause later)

- **BACKGROUND** = `0`
- **WAIT** = `1`

## Constants

- `const` **CONFIG_PATH** = `"res://src/data/config_data/gameplay_config.tres"` - The file the settings are saved in.
- `float` **DEFAULT_BUDGET_PER_LEVEL** = `20.0` - The budget per item level when the project has no formula of its own
- `Dictionary` **TIME_STYLE_DEFAULTS** = `{` - The shipped time style a style of this config uses when it is none: the Slow pause style (General &gt; Time) and each hit-stop (Combat &gt; Hit-stop)
- `Dictionary` **SETTING_DESCRIPTIONS** = `{` - Dictionary of setting descriptions for tooltips and help text

## Property descriptions

*Quests*

### int max_active_quests = 20 {#prop-max-active-quests}

Maximum active quests allowed

### bool quest_markers_enabled = true {#prop-quest-markers-enabled}

Show quest markers on map/minimap

### QuestGiverVFXSet quest_giver_vfx {#prop-quest-giver-vfx}

Loops over every quest giver for the state of its quests (a quest is available, is running, is ready to hand in). An NPC can have its own. None = nothing is shown

### QuestFailureRule default_quest_failure = QuestFailureRule.RETRY {#prop-default-quest-failure}

What happens to a quest that fails when the quest does not say (FINAL: it is over; RETRY: it can be taken again)

### float quest_game_over_delay = 3.0 {#prop-quest-game-over-delay}

Seconds between failing a quest that ends the game and the game over, so the player sees the quest fail first (0 = at once)

### bool allow_quest_abandon = true {#prop-allow-quest-abandon}

Players may give up a quest they are on (a quest can say otherwise itself)

### bool show_quest_levels = true {#prop-show-quest-levels}

Show the level of a quest next to its name (quests without a level never show one)

### int quest_level_trivial_gap = 5 {#prop-quest-level-trivial-gap}

Player levels above the quest's level from which the quest is trivial

### int quest_level_easy_gap = 2 {#prop-quest-level-easy-gap}

Player levels above the quest's level from which the quest is easy

### int quest_level_hard_gap = 3 {#prop-quest-level-hard-gap}

Quest levels above the player's level from which the quest is hard

### int quest_level_deadly_gap = 6 {#prop-quest-level-deadly-gap}

Quest levels above the player's level from which the quest is deadly

### bool auto_track_quest_objectives = true {#prop-auto-track-quest-objectives}

Quest objectives tracked automatically

*Footsteps*

### bool footsteps_from_movement = true {#prop-footsteps-from-movement}

Make the footstep, jump and landing sounds from the movement of the entities (a footstep every stride of ground walked). Turn it off if your animations call for the sounds themselves (a method track on the walk and run animations calling `_on_animation_walk_footstep_emit` and `_on_animation_run_footstep_emit` of the animation player). An animation that does so silences this for itself anyway

### float footstep_stride_walk = 0.8 {#prop-footstep-stride-walk}

The distance in meters between two footsteps while walking (or crouching)

### float footstep_stride_run = 1.5 {#prop-footstep-stride-run}

The distance in meters between two footsteps while running

### bool footprints_enabled = true {#prop-footprints-enabled}

The feet leave footprints on ground that takes them (sand, mud, snow ...: the terrain textures and the weather say which), and the Ground Mark effect and scripts can put marks on the ground

### int footprint_limit = 96 {#prop-footprint-limit}

The most marks (footprints, tracks, scorches ...) there can be on the ground at once: the oldest is used again

### float footprint_view_distance = 40.0 {#prop-footprint-view-distance}

How far from the camera the marks on the ground are drawn, in meters

### float footstep_swim_interval = 1.3 {#prop-footstep-swim-interval}

The time in seconds between two swim sounds (a stroke) while swimming and moving

*Locomotion*

### bool locomotion_follows_speed = true {#prop-locomotion-follows-speed}

The walk and run animations play at the movement speed: a slowed entity walks slower and a hasted one faster, so the feet slide less. Kept between 0.5x and 1.5x (beyond that the feet slide again); swimming and flying keep their own speed. Off: the walk plays at its own speed whatever the speed. A local time (a Time Dilation, a time zone, slower or faster) changes the walk either way

### float step_height = 0.35 {#prop-step-height}

The highest step a character walks up without a jump, in meters: stairs and curbs, for the player and for NPCs. Walls, steep slopes and other characters are never climbed. 0 = none (a round body still rolls over about 11 cm). Mounts have a step height of their own (their drive logic)

### float crouch_height = 0.65 {#prop-crouch-height}

How high the body of a crouching character is, as a part of its height (0.65 = 1.17 m of 1.8 m): it passes under what is higher, and shots over it miss. It cannot stand up where there is no room, and stands as soon as there is. 1 = crouching does not make it lower

*Time*

### PauseStyle pause_style = PauseStyle.FULL_PAUSE {#prop-pause-style}

What the in-game menu does to time. Full pause: the world stops. Slow: it goes on at the slow pause style. Keep running: it goes on as if no menu were open. The character takes no input while the menu is open in all three, so in the last two it stands still and can be hit; when it dies the menu closes. The switches below come first: Full pause with Pause stops time off, and Slow with Interface slows time off, keep the world running

### TimeStyle pause_slow_style {#prop-pause-slow-style}

How slow time goes while the menu is open, for the Slow pause style: a preset of Types &amp; Groups &gt; Time Styles or a style of its own. None = the shipped preset Menu slow

### bool pause_menu_music_keep_running = false {#prop-pause-menu-music-keep-running}

Keep running: the pause menu's music plays. Off: the game's music goes on under the menu (the world, and perhaps a fight, go on under it). Full pause and Slow always play it. While it plays, the music duck of a time style is lifted

### SaveWhileRunning save_while_running = SaveWhileRunning.OUT_OF_COMBAT {#prop-save-while-running}

When the player may save from the menu while the world runs under it (a pause style of Slow or Keep running, or Full pause with Pause stops time off). Never, only out of combat, or always. A menu that stops time never stands in the way of a save

### bool pause_stops_time = true {#prop-pause-stops-time}

The pause menu in its Full pause style, and the windows and popups with Time while open on Stop, stop the world (Pause requests of the time scale). Off: they open over a running world (gameplay input is still off while they are open). The global kinds below change the time of the whole game: turn them off for an online game, where one player cannot stop or slow everyone's world. Local time works online

### bool story_slows_time = true {#prop-story-slows-time}

Events and cutscenes may slow or stop the whole game (Story requests: the Time Scale event action, Try it of Types &amp; Groups &gt; Time Styles). Off: they run as if time were normal

### bool gameplay_slows_time = true {#prop-gameplay-slows-time}

Effects may slow the whole game (Gameplay requests: the Time Scale effect, bullet time). Off: they do nothing

### bool hit_stop_slows_time = true {#prop-hit-stop-slows-time}

Hit-stops may freeze the whole game for a moment (Hit-stop requests: Combat &gt; Hit-stop with Where on Whole world). Off: none of those; a hit-stop of Only the fighters follows Local time effects instead, and one of Only the look changes no time, so no switch here turns it off

### bool interface_slows_time = true {#prop-interface-slows-time}

Windows and popups with Time while open on Slow, and the menu in its Slow pause style, may slow the whole game (Interface requests). Off: they open over a world that runs at its normal speed

### bool local_time_effects = true {#prop-local-time-effects}

The local time effects: Time Dilation (the own time of one entity, slower, stopped or faster), Time Zone (a place where time runs at another speed) and the hit-stops of Only the fighters (Combat &gt; Hit-stop). Time Dilation and Time Zone change only what they touch, so they work in an online game; a hit-stop of Only the fighters does not (online, a hit-stop is only a look on the screen of the player who landed the hit: Where on Only the look, multiplayer choice C4). Off: they change no one's time (a Time Zone still plays as an area: its look and child effects; those hit-stops do not happen)

*Voices*

### PickStyle voiceline_pick_style {#prop-voiceline-pick-style}

How a random voiceline of a character is picked (a voiceline played without a file name): none = any line, each time on its own; No repeats = never the last one. Each speaker keeps its own, per character

*Sound variation*

### SoundVariation sound_variation_footsteps {#prop-sound-variation-footsteps}

Footsteps and motion: how the footsteps (and the other motion sounds) vary each play (pitch, volume, which file, copies at once). Default = the Footstep preset (±6 % pitch, ±2 dB, No repeats). A list of the library or a sound can have its own (see docs/systems/sound-variation.md)

### SoundVariation sound_variation_voices {#prop-sound-variation-voices}

Entity voices: the barks and calls of the entities (hit, pain, death, attack, the voice sound of an ability); never the voice lines of dialogue. Default = the Voice preset (±2 % pitch, ±1 dB, No repeats)

### SoundVariation sound_variation_impacts {#prop-sound-variation-impacts}

Impacts: the sounds of hits (the impact sounds of the library). Default = the Impact preset (±8 % pitch, ±2 dB, No repeats, 3 at once)

### SoundVariation sound_variation_effects {#prop-sound-variation-effects}

Effects and abilities: the cast, casting, shoot and status effect sounds. Default = the Subtle preset (±3 % pitch, ±1 dB, No repeats)

### SoundVariation sound_variation_world {#prop-sound-variation-world}

World: the environmental and interactable sounds (doors, chests, switches, traps), spawns, loops and any category of your own. Default = the Subtle preset

### SoundVariation sound_variation_interface {#prop-sound-variation-interface}

Interface: the sounds of the menus, buttons and windows. Default = Off (each sound exactly as it is)

*Developer*

### bool developer_commands = false {#prop-developer-commands}

The developer commands of the chat box (/give, /xp, /level, /money, /addtime, /settime, /quest). Turn them off for a release

*Loading*

### bool load_spawns_ahead = true {#prop-load-spawns-ahead}

What the spawners of a world can make and its NPCs, encounters and local events can call in (NPCs, objects, items) is read while the world loads, on a thread: the loading takes no longer. Off: each is read when the first of its kind appears, and the game may stand still for a moment (0.05 to 0.15 s for an NPC with new meshes). It costs the memory of the kinds that never appear

*Fog of War*

### bool fog_of_war_enabled = true {#prop-fog-of-war-enabled}

Enable fog of war system

### int fog_layers = 2 {#prop-fog-layers}

Number of fog layers (1 = just shroud, 2 = shroud + explored fog)

### bool fog_persist_exploration = true {#prop-fog-persist-exploration}

Persist explored areas between sessions

### Color fog_shroud_color = Color(0.0, 0.0, 0.0, 1.0) {#prop-fog-shroud-color}

Shroud color (unexplored areas) - RGB used, alpha controls intensity

### Color fog_explored_color = Color(0.0, 0.0, 0.0, 0.6) {#prop-fog-explored-color}

Fog color (explored but not visible) - RGB used, alpha controls intensity

### FogEdgeQuality fog_edge_quality = FogEdgeQuality.MEDIUM {#prop-fog-edge-quality}

Edge quality - higher = smoother edges but more expensive

### float fog_edge_softness = 0.3 {#prop-fog-edge-softness}

Edge softness - how gradual the fog edge transition is (0.0 = sharp, 1.0 = very soft)

### float fog_blur_radius = 1.0 {#prop-fog-blur-radius}

Blur radius - controls fog edge smoothness (0.5 = sharp, 3.0 = very blurred)

### int fog_pixels_per_unit = 4 {#prop-fog-pixels-per-unit}

Fog texture resolution (pixels per world unit) - higher = sharper but more memory

### float fog_update_interval = 0.1 {#prop-fog-update-interval}

Fog update interval (seconds) - how often vision circles update position

### FogEntityHideMode fog_entity_hide_mode = FogEntityHideMode.RIG_HIDE {#prop-fog-entity-hide-mode}

How entities are hidden when in fog

### float fog_fade_duration = 0.3 {#prop-fog-fade-duration}

Fade duration when entering/exiting fog (for SHADER_FADE mode)

### bool fog_keep_collision_active = true {#prop-fog-keep-collision-active}

Keep collision active when hidden in fog

### bool fog_hide_nameplates = true {#prop-fog-hide-nameplates}

Hide nameplates when entity is in fog

### bool fog_hide_map_markers = true {#prop-fog-hide-map-markers}

Hide map markers when entity is in fog

*Map Discovery*

### bool map_discovery_enabled = false {#prop-map-discovery-enabled}

Map discovery: the places of the maps start unknown and the player discovers them (zones, the map fog, placed markers, viewpoints, map items, events). Off = everything on the maps is known, as without it. A world can say its own (Worlds &gt; Map Preview &gt; Discovery). See docs: World &gt; World map &gt; Discovery

### bool map_discovery_account_wide = false {#prop-map-discovery-account-wide}

What is discovered is shared by every character of the player (a file of its own, user://map_discovery.json) instead of each character's own (saved with the character)

### bool discover_zones_on_enter = true {#prop-discover-zones-on-enter}

Entering a zone discovers it

### int zone_discovery_xp = 0 {#prop-zone-discovery-xp}

The experience the party gets for discovering a zone by entering it (0 = none). A zone can give its own (Worlds &gt; Zones &gt; Discovery XP)

### bool discovery_notice = true {#prop-discovery-notice}

Show a message ("Discovered: Goldshire") when the party discovers a place

### bool map_fog_enabled = false {#prop-map-fog-enabled}

The map fog: the world map and the mini map are dark where the party has not walked yet, and walking clears it (only with map discovery on). A world can say its own

### float map_fog_cell = 4.0 {#prop-map-fog-cell}

The side of a cell of the map fog (meters): smaller = finer edges and more memory (a 1024 m world at 4 m is 256 x 256 bytes). A large world gets larger cells (at most 1024 a side)

### float map_fog_reveal_radius = 40.0 {#prop-map-fog-reveal-radius}

How far round each member of the party walking clears the map fog (meters)

### Color map_fog_color = Color(0.04, 0.04, 0.06, 0.85) {#prop-map-fog-color}

The color of the map fog over the maps (its alpha: how dark)

### bool map_fog_hides_creatures = true {#prop-map-fog-hides-creatures}

Creatures in the map fog are not drawn on the maps

### bool map_fog_hides_services = true {#prop-map-fog-hides-services}

Services (shops, trainers, inns) in the map fog are not drawn

### bool map_fog_hides_gathering = true {#prop-map-fog-hides-gathering}

Gathering nodes in the map fog are not drawn

### bool map_fog_hides_loot = true {#prop-map-fog-hides-loot}

Loot in the map fog is not drawn

### float marker_found_radius = 30.0 {#prop-marker-found-radius}

A placed marker (Discovery: Found) is found when a member of the party walks this close (meters; 0 = only viewpoints, map items and events find it). A marker can say its own

### int marker_discovery_xp = 0 {#prop-marker-discovery-xp}

The experience for finding a placed marker by walking (0 = none). A marker can give its own

### int viewpoint_xp = 0 {#prop-viewpoint-xp}

The experience for reaching a viewpoint (0 = none). A viewpoint can give its own

### bool show_discovery_counters = true {#prop-show-discovery-counters}

Show how much of the map shown is discovered on the world map ("Discovered 4/7")

*Map Quests and Routes*

### ObjectiveMarkers objective_markers = ObjectiveMarkers.TRACKED_QUESTS {#prop-objective-markers}

The objectives of quests on the world map and the mini map: where each one is (the NPC, the object, the spawners' areas, the zone, or the place set in the Quests editor). See docs: World &gt; World map &gt; Quests and routes

### bool objective_areas = true {#prop-objective-areas}

Draw the area of an objective (a circle, or the zone shaded on the world map) round its marker

### float objective_area_radius = 30.0 {#prop-objective-area-radius}

The radius of the area of a spawner that has no shape of its own (a painted spawner: the circle round the spawner; meters)

### bool super_tracking_enabled = true {#prop-super-tracking-enabled}

Super-tracking: the player picks one objective, waypoint or marker to follow (the quest tracker, the quest log, a right click on the world map): it stands out on the maps and drives the route, the compass and the beam. Off: a right click on the world map tracks markers as before (an arrow each)

### bool auto_super_track = true {#prop-auto-super-track}

A quest that is given is followed at once when nothing is (its first objective that has a place), and when the followed objective is done the next one of the quest (then its hand-in)

### bool waypoints_enabled = true {#prop-waypoints-enabled}

The player can put waypoints on the maps (a right click on the world map or the mini map): drawn on the maps, the compass and the screen

### int waypoint_limit = 5 {#prop-waypoint-limit}

The most waypoints at once (a new one takes the place of the oldest)

### bool waypoint_remove_on_arrival = true {#prop-waypoint-remove-on-arrival}

A waypoint is taken off when the player reaches it

### float waypoint_arrival_radius = 6.0 {#prop-waypoint-arrival-radius}

How close the player has to come to reach a waypoint (meters)

### bool route_enabled = true {#prop-route-enabled}

A route along the walkable ground to the followed target (the navigation of the world), drawn on the world map and the mini map, with its length

### RouteNoPath route_no_path = RouteNoPath.STRAIGHT_LINE {#prop-route-no-path}

When no walkable path is found: a straight line, or no route

### float route_interval = 1.0 {#prop-route-interval}

How often the route may be worked out again (real seconds; it is only worked out again when the player or the target moved far enough, or the target changed)

### float route_move_threshold = 8.0 {#prop-route-move-threshold}

How far the player or the target has to move before the route is worked out again (meters)

### String tracked_beam_vfx = "" {#prop-tracked-beam-vfx}

A beam at the followed target: an effect of the VFX library (a Loop effect, the folder src/data/vfx/loop), none by default. The toolkit makes no beam of its own

### float beam_hide_distance = 15.0 {#prop-beam-hide-distance}

The beam is hidden when the player is this close to the target (meters; 0 = always shown)

### bool screen_markers_enabled = true {#prop-screen-markers-enabled}

The followed target and the waypoints are shown on the screen where they are in the world: an icon with the distance (an arrow on the edge of the screen while the target is off it)

### bool compass_enabled = false {#prop-compass-enabled}

A compass bar at the top of the screen: the directions, the followed target with its distance, the waypoints and the markers near the player of the kinds below

### PackedStringArray compass_kinds = PackedStringArray(["quest", "waypoint", "entrance"]) {#prop-compass-kinds}

The kinds of marker the compass shows near the player (the followed target and the waypoints always show). The player's map filters and what the player knows (map discovery) apply

### float compass_range = 200.0 {#prop-compass-range}

How far round the player the compass shows markers (meters)

### float compass_field = 180.0 {#prop-compass-field}

How much of the circle the compass bar shows (degrees: 180 = what is in front, from left to right)

*Fast Travel*

### bool free_travel_enabled = false {#prop-free-travel-enabled}

Free travel (World map M5): from the world map (its Travel button) the party goes at once to any travel point it knows (TravelPoint nodes; with map discovery on, the points it has discovered). Off by default. See docs: World &gt; World map &gt; Fast travel

### bool free_travel_to_zones = false {#prop-free-travel-to-zones}

Free travel can also go to a zone the party has discovered (it arrives at a travel point in the zone, else at the middle of the zone on the walkable ground)

### TravelStart free_travel_start = TravelStart.ANYWHERE {#prop-free-travel-start}

Where free travel may start: anywhere, or only standing at a travel point (Travel point radius)

### int free_travel_currency_id = 0 {#prop-free-travel-currency-id}

The currency a free trip costs (0 = free of charge)

### int free_travel_cost = 0 {#prop-free-travel-cost}

What a free trip costs (in the currency above)

### float free_travel_cost_per_km = 0.0 {#prop-free-travel-cost-per-km}

What a free trip costs more for each kilometer of a straight line (rounded up; a trip to another world costs the amount above only)

### float free_travel_cooldown = 0.0 {#prop-free-travel-cooldown}

Seconds of play before the party can travel freely again (0 = none). The travel network has no wait

### float free_travel_minutes_per_km = 10.0 {#prop-free-travel-minutes-per-km}

The game minutes a free trip takes for each kilometer (with Travel advances clock; a trip to another world takes 60)

### bool travel_network_enabled = false {#prop-travel-network-enabled}

The travel network: travel points joined by routes (Worlds editor &gt; Travel), each with a cost, a travel time and an optional ride. The party travels only from a travel point it stands at, along routes it knows. Off by default

### bool travel_multi_stop = true {#prop-travel-multi-stop}

A trip over the network may go over several routes (A to B to C); off: only a route straight from where the party stands

### TravelPick travel_pick = TravelPick.FASTEST {#prop-travel-pick}

The trip the network picks when several lead to the same point: the fastest (travel time), the cheapest, or the one with the fewest stops

### bool travel_rides = true {#prop-travel-rides}

A route with a ride plays it (the party carried along the route's path); off: every trip is a fade

### float travel_point_radius = 10.0 {#prop-travel-point-radius}

How close the party stands to a travel point to travel from it (meters)

### bool travel_blocked_in_combat = true {#prop-travel-blocked-in-combat}

No travel while the party is in combat

### bool travel_blocked_indoors = false {#prop-travel-blocked-indoors}

No travel from inside an interior (a building, a cave)

### bool travel_blocked_mounted = false {#prop-travel-blocked-mounted}

No travel while mounted; off: the party gets off its mounts and travels

### bool travel_advances_clock = false {#prop-travel-advances-clock}

A trip moves the clock of the game on by its travel time (the minutes of a route; free trips by the kilometer)

### float travel_fade_seconds = 0.4 {#prop-travel-fade-seconds}

The real seconds the screen takes to go dark, and again to come back (a trip in the same world)

### bool travel_notice = true {#prop-travel-notice}

Show a message ("Traveled to Goldshire") when the party arrives

*Map Look*

### bool map_names_avoid_markers = true {#prop-map-names-avoid-markers}

The names of zones (and the map labels that may move) keep clear of the markers and of each other on the world map; when nothing is free a name covers as little of the markers as it can, and is left out when it would cover another name. Off: names stand in the middle of their zone, under the markers. See docs: World &gt; World map &gt; Labels

### bool map_names_inside_zones = false {#prop-map-names-inside-zones}

A zone's name stands where the zone is widest (the place farthest from its border): never in the bay of a zone shaped like a C. Off: in the middle of its ground

### float map_names_size_by_area = 1.0 {#prop-map-names-size-by-area}

How many times bigger the name of the biggest zone on the map is than the name of a very small one (1 = all the same size)

### float map_names_tilt = 0.0 {#prop-map-names-tilt}

Names follow the long way of a long zone, tilted at most this many degrees (0 = always level)

### Font map_names_font = null {#prop-map-names-font}

The font of the names of zones on the world map (empty = the interface's font). Characters it does not have (another language) are drawn in the interface's font. Also the font of map labels that set none

### int map_names_font_size = 0 {#prop-map-names-font-size}

The size of the names of zones (pixels; 0 = a little bigger than the text of the interface)

### Color map_names_color = Color(1.0, 1.0, 1.0, 0.92) {#prop-map-names-color}

The color of the names of zones (a zone only heard of is faded, the one under the mouse is lit)

### int map_names_letter_spacing = 0 {#prop-map-names-letter-spacing}

More room between the letters of the names of zones (pixels)

### bool map_names_uppercase = false {#prop-map-names-uppercase}

The names of zones are written in capitals

### bool map_zoom_enabled = true {#prop-map-zoom-enabled}

The player can zoom in on the open map (mouse wheel, gamepad triggers) and move it (drag, gamepad right stick), never past its edge. Zooming never opens another map: a click goes in, Back goes out

### float map_zoom_most = 8.0 {#prop-map-zoom-most}

How many times closer than the whole open map the player can zoom in

### float map_cursor_speed = 700.0 {#prop-map-cursor-speed}

How fast the gamepad cursor of the world map crosses the map (pixels a second with the stick pushed all the way)

### float map_cursor_snap_distance = 28.0 {#prop-map-cursor-snap-distance}

How near a marker the gamepad cursor has to stop to be drawn onto it (pixels; the player can turn it off)

### MapStyle map_style = null {#prop-map-style}

The look of the picture of the world map (a MapStyle: parchment, painted, contour lines, sepia, darker edges; not set = the picture as it was taken). A world can have its own (Worlds editor &gt; Map Preview &gt; Map look); a picture you drew yourself is left alone unless the style says so. The mini map is never styled. See docs: World &gt; World map &gt; Picture styles

### bool map_clock = false {#prop-map-clock}

A clock in the header of the world map: the time of the game (off: none)

### bool map_night_shade = false {#prop-map-night-shade}

The world map darkens at night (faded in round the sunrise and sunset of the Sun config in use). The player can turn it off (Settings &gt; UI &gt; Maps, or the Overlays list of the window)

### bool map_weather_icons = false {#prop-map-weather-icons}

The icon of the weather of each zone beside its name on the world map (the Map icon of the Weather config; a weather without one, or one not decided yet, has none). The player can turn it off

### bool map_territory = false {#prop-map-territory}

Each zone held by a faction (Worlds editor &gt; Zones &gt; Held by; an event can change it) is shaded on the world map in the color of what the faction is to the player, with a pattern of its own: friendly dots, neutral level lines, a hostile grid. The player can turn it off

### bool map_territory_faction_colors = false {#prop-map-territory-faction-colors}

The territory in each faction's own color (the Faction's color, shaded only, no pattern) instead of the color of what it is to the player

### bool map_level_ranges = false {#prop-map-level-ranges}

"Lv 10-15" under the name of each zone that has levels (Worlds editor &gt; Zones &gt; Levels), colored by how hard it is for the player. Never shown while NPC Level Scaling is on. The player can turn it off

*Breath*

### BreathUsers breath_users = BreathUsers.PLAYERS {#prop-breath-users}

Who has to hold its breath under water (see Movement Volumes). Nobody: swimming is free

### float breath_duration = 20.0 {#prop-breath-duration}

How many seconds an entity can hold its breath

### float breath_recovery_speed = 4.0 {#prop-breath-recovery-speed}

How fast the breath comes back above the surface compared with how fast it runs out (4 = four times as fast)

### int drowning_effect_id = 0 {#prop-drowning-effect-id}

The effect that is on an entity while it has no breath left (damage over time: it drowns). It is taken off when the breath comes back. 0 = nothing happens

*Flying*

### FlyKey fly_key = FlyKey.NONE {#prop-fly-key}

None: a player flies as long as a Flight effect is on it or it rides a flying mount. Toggle: the key `fly` takes off and lands. Hold: it flies while the key is held

### BreathUsers flight_energy_users = BreathUsers.NOBODY {#prop-flight-energy-users}

Who uses up energy by flying: nobody (flying is free), only the players and what they ride, or everyone

### float flight_energy_duration = 60.0 {#prop-flight-energy-duration}

How many seconds one can fly with full energy

### float flight_energy_recovery_speed = 3.0 {#prop-flight-energy-recovery-speed}

How fast the energy comes back on the ground compared with how fast it runs out (3 = three times as fast)

### float flight_energy_restart = 0.25 {#prop-flight-energy-restart}

What share of the energy has to be back before one can fly again after it ran out

*Falling*

### BreathUsers fall_damage_users = BreathUsers.NOBODY {#prop-fall-damage-users}

Who is hurt by a deep fall: nobody, only the players, or everyone

### float fall_damage_safe_height = 6.0 {#prop-fall-damage-safe-height}

A fall up to this many meters does nothing

### float fall_damage_per_meter = 0.05 {#prop-fall-damage-per-meter}

The share of the full health each meter above that takes (0.05 = 5 %; 20 meters more are deadly)

### bool fall_damage_after_flight = false {#prop-fall-damage-after-flight}

Falling hurts after a flight that ended in the air too (the effect ran out, the rider got off). Off: such a fall does nothing

*Mail*

### MailAccess mail_access = MailAccess.AT_A_MAILBOX {#prop-mail-access}

Where a player can read their letters: only at a mailbox, or anywhere

### bool mail_blocked_rewards = false {#prop-mail-blocked-rewards}

A reward that does not fit in the bag comes by mail instead of waiting for room (quests, conversations, events, crafting, trainers). Off: it waits and is given when there is room

*Older switches*

### bool item_weight_enabled = false {#prop-item-weight-enabled}

(older switch: weight is a rule of the inventory styles below now, this one is not read)

*Dropped Items*

### bool dropped_items_enabled = true {#prop-dropped-items-enabled}

Items can lie in the world: the player can drop them, loot and events can leave them on the ground

### int npc_loot_delivery = 0 {#prop-npc-loot-delivery}

Where the loot of NPCs goes when its rule says "project default": into the body (looted through a window) or on the ground as dropped items (needs the switch above). A rule can say otherwise

### int object_loot_delivery = 0 {#prop-object-loot-delivery}

The same for the loot of objects that are destroyed (a crate, a barrel)

### DroppedItemsVisualSytle dropped_items_visual_style = DroppedItemsVisualSytle.MESH {#prop-dropped-items-visual-style}

What a dropped item looks like: the model of the item, or a flat picture of its icon

### DroppedItemsPhysics dropped_items_physics = DroppedItemsPhysics.SETTLE_THEN_FREEZE {#prop-dropped-items-physics}

What physics does to a dropped item (see the options)

### bool dropped_items_pickup_walk_over = true {#prop-dropped-items-pickup-walk-over}

Picking up by walking over the item

### bool dropped_items_pickup_interact = true {#prop-dropped-items-pickup-interact}

Picking up with the interact key when the item is near

### bool dropped_items_pickup_mouse_over = false {#prop-dropped-items-pickup-mouse-over}

Picking up by clicking the item with the mouse (within the mouse range)

### bool dropped_items_pickup_look_at = false {#prop-dropped-items-pickup-look-at}

Picking up what the crosshair is on with the interact key (first person controllers), within the mouse range

### float dropped_items_walk_over_radius = 1.2 {#prop-dropped-items-walk-over-radius}

How close a character must come to pick an item up by walking over it

### float dropped_items_mouse_range = 5.0 {#prop-dropped-items-mouse-range}

How far away an item can be and still be picked up with the mouse or by looking at it

### float dropped_items_pickup_delay = 1.0 {#prop-dropped-items-pickup-delay}

Seconds after an item lands before it can be picked up (so an item that is dropped is not taken straight back)

### float dropped_items_lifetime = 0.0 {#prop-dropped-items-lifetime}

Seconds an item lies in the world before it disappears (0 = for ever)

### DroppedItemsLabelMode dropped_items_label_mode = DroppedItemsLabelMode.HOVER_AND_TARGET {#prop-dropped-items-label-mode}

When the name of a dropped item is shown above it

### float dropped_items_scatter_radius = 1.0 {#prop-dropped-items-scatter-radius}

How far from where they come from several dropped items are scattered

### PlacementStyle dropped_items_placement_style {#prop-dropped-items-placement-style}

How the items of one drop are spread in that circle: none = a ring round where they come from; Even circle = anywhere in it; Poisson-disk spacing = kept a distance apart

### int dropped_items_max_in_world = 0 {#prop-dropped-items-max-in-world}

The most dropped items in the world at once (0 = no limit). When it is passed the oldest one disappears

### bool droped_items_saved_to_map = true {#prop-droped-items-saved-to-map}

Are dropped items kept in the save and when the player leaves a world and comes back

### PackedScene dropped_items_scene {#prop-dropped-items-scene}

The scene a dropped item is made from (empty = the one of the toolkit). It must have a DroppedItem script on its root: copy the toolkit scene and change how it looks

*Durability*

### DurabilityMode durability_mode = DurabilityMode.OFF {#prop-durability-mode}

Off: nothing wears. On hits: the weapons of a character lose durability when it deals damage, the rest of its equipment when it takes damage. The numbers are on the equipment slots (Equipment Definitions &gt; Equipment Slots)

### float durability_loss_per_hit = 1.0 {#prop-durability-loss-per-hit}

How much durability a piece loses in a hit (multiplied by the loss multiplier of its slot)

### float durability_loss_chance = 1.0 {#prop-durability-loss-chance}

The chance that a piece wears in a hit (1 = every hit)

### ChanceStyle durability_loss_chance_style {#prop-durability-loss-chance-style}

How the durability loss chance is rolled: none = each piece in each hit on its own (as before); a pity timer = a long run of hits without wear raises the chance. Each character keeps its own state

### bool durability_one_piece_per_hit = false {#prop-durability-one-piece-per-hit}

When a character takes damage only one random piece of its equipment wears, not all of them

### BrokenBehavior durability_broken_behavior = BrokenBehavior.NO_EFFECT {#prop-durability-broken-behavior}

What a piece of equipment that reaches 0 durability does

### float durability_repair_cost_multiplier = 0.25 {#prop-durability-repair-cost-multiplier}

What a vendor charges to repair: the vendor value of the item times the share that is missing times this

*Equipment Requirements*

### bool switch_off_unmet_gear = false {#prop-switch-off-unmet-gear}

On: a worn item whose requirements its wearer no longer meets (an update raised them, or a level, stat, faction standing, proficiency, skill or recipe was lost) is switched off. It stays worn and keeps its look but gives nothing: no stats or effects, no set or armor class count, no enchants or gems, no abilities, no basic attack. It is shown in red with the reason, and switches on again as soon as the wearer meets the requirements. Checked only when something its requirements ask about changes, and once at the end of a load. Players only. Off: worn gear always gives what it gives. Equipping an item still needs its requirements either way

*Vendors*

### int vendor_buy_back_places = 12 {#prop-vendor-buy-back-places}

How many things a vendor keeps for each character who sold to it, to be bought back at the price that was paid (the oldest falls out; 0 = no buying back). The lists last as long as the game runs: they are not in the save

*Inventory Styles*

### InventoryStyle character_inventory_style = InventoryStyle.new() {#prop-character-inventory-style}

The rules of the bag of the characters (players and companions): how items take space, the weight and what happens above the limit. The default is a list of slots from the Bag Slots stat and no weight

### InventoryStyle container_inventory_style = InventoryStyle.new() {#prop-container-inventory-style}

The rules of containers: chests, bodies and other objects (a container can have its own). In slots mode a container's own Max slots is its number of slots

*Item Generation*

### CalculationFormula item_budget_formula {#prop-item-budget-formula}

Turns the item level into the stat budget of a generated item (see ItemBudget): "Linear 20" gives 20 points of budget at level 1, 400 at level 20. A curve (hyperbolic, a soft cap) makes the high levels give less and less extra. Empty = Linear 20

### LootLevelSource.Source default_npc_loot_level = LootLevelSource.Source.HOLDER {#prop-default-npc-loot-level}

Where the item level of generated loot comes from when neither the loot table nor the rule of an NPC says (Holder = the level of the NPC)

### LootLevelSource.Source default_object_loot_level = LootLevelSource.Source.PARTY {#prop-default-object-loot-level}

The same for chests, crates and other objects (an object has no level of its own, so Holder falls back to the party)

### LootGains.From loot_gains_from = LootGains.From.RECEIVER {#prop-loot-gains-from}

Whose loot gains count (loot quantity, magic find, and the item level when it comes from the receiver) when the loot rule does not say: the one who gets the loot (the killer, the one who opens it), the party's average or its highest

### int fallback_item_level = 1 {#prop-fallback-item-level}

The item level used when a source cannot give one (no party yet, no world level)

*Player Saves*

### bool allow_manual_save = true {#prop-allow-manual-save}

The player can save from the menu (off: only the autosaves keep the game)

### bool allow_save_during_combat = false {#prop-allow-save-during-combat}

The player can save during a fight, also when the menu stops time (off: Save is gray in a fight; an autosave waits until the fight ends)

### int max_save_slots = 10 {#prop-max-save-slots}

How many saves of their own the player can keep for each character (0 = no limit). Saving over one of them is always allowed; autosaves do not count

### bool quick_save_enabled = false {#prop-quick-save-enabled}

Quick save and quick load with a key (the input actions quick_save and quick_load; F5 and F9 when the project has no such actions). One quick save per character, saved over each time. It follows the rules of the player's saves (Allow Manual Save, Allow Save During Combat)

### bool save_pictures = false {#prop-save-pictures}

Each save keeps a small picture of the game (the save menu shows it). A picture of a save made from the menu is the game as it was when the menu opened

### int save_picture_width = 320 {#prop-save-picture-width}

How wide the picture of a save is, in pixels (its height follows the shape of the window)

*Autosaves*

### bool save_on_area_transition = true {#prop-save-on-area-transition}

Autosave when the party arrives in another map

### bool autosave_on_close = true {#prop-autosave-on-close}

Autosave when the player closes the window during a game

### int autosaves_kept = 3 {#prop-autosaves-kept}

How many autosaves each character keeps: a new one takes the place of the oldest (at least 1)

*Save Files*

### String save_directory = "user://saves/" {#prop-save-directory}

The folder the saves go in (a user:// path; empty = user://saves). Steam Cloud and other syncs keep this one folder

### bool save_compressed = false {#prop-save-compressed}

Saves are written compressed: much smaller files, not readable as text. Saves of either kind load

### bool save_checked = false {#prop-save-checked}

Saves carry a check value, and a save whose check value does not match (changed outside the game, or with none) is refused. It notices edits; it cannot stop a determined player, since the game itself holds the key

### String save_check_key = "" {#prop-save-check-key}

The secret text the check value is made with. Empty: one made from the project's name. Changing it makes the saves made before refuse to load

*Rig Markers*

### Texture2D hitbox_outline_texture = null {#prop-hitbox-outline-texture}

Texture displayed for entity hitbox outlines

### Texture2D selection_marker_texture = null {#prop-selection-marker-texture}

Texture displayed for entity selection markers

### Texture2D target_marker_texture = null {#prop-target-marker-texture}

Texture displayed for entity target markers

*Outline Materials*

### Material hover_outline_material = null {#prop-hover-outline-material}

Outline material when hovering over entities

### Material selection_outline_material = null {#prop-selection-outline-material}

Outline material for selected entities

*Targeting Visuals*

### Texture2D max_distance_circle_marker = null {#prop-max-distance-circle-marker}

Maximum distance circle marker for ability range

### Material attack_ribbon_material = null {#prop-attack-ribbon-material}

Line of sight ribbon material from user to mouse

*Telegraphs*

### Color telegraph_enemy_color = Color(1.0, 0.0, 0.0) {#prop-telegraph-enemy-color}

The color of a telegraph (the shape on the ground that shows where an attack is about to land) of anyone who is not a friend of the player who looks. A telegraph that has a color of its own keeps it

### Color telegraph_friendly_color = Color(0.2, 0.85, 0.35) {#prop-telegraph-friendly-color}

The color of a telegraph of a friend: a party member, a friendly NPC

### Color telegraph_own_color = Color(0.25, 0.6, 1.0) {#prop-telegraph-own-color}

The color of a telegraph of the character the player controls, their pets and what they summoned

### float telegraph_brightness = 0.3 {#prop-telegraph-brightness}

How strongly telegraphs glow. High values wash out the colors of characters in front of a big one. A telegraph that has a brightness of its own keeps it

*Tactical View Visuals*

### Material path_material = null {#prop-path-material}

Path line material

### Texture2D destination_material = null {#prop-destination-material}

Destination Marker Material

*Target Textures*

### Array[Resource] ability_target_textures = [] {#prop-ability-target-textures}

Array of available textures/markers for ability targeting

*Party Management*

### int max_party_size = 4 {#prop-max-party-size}

Maximum party size

### bool reserve_experience_enabled = true {#prop-reserve-experience-enabled}

Reserve party members gain reduced experience

### float reserve_experience_percentage = 0.5 {#prop-reserve-experience-percentage}

Experience percentage for reserve members (0.0 - 1.0)

### PartyExperienceRule party_experience_rule = PartyExperienceRule.NEARBY {#prop-party-experience-rule}

Who in the party gets the experience of a defeated NPC: Everyone (wherever they are), Nearby (within the range below of the NPC, the default), or Fought (only the members in the fight with it). The members waiting in the reserve get their share as before. Experience that is not for a kill (a zone found) goes to everyone

### float party_experience_range = 60.0 {#prop-party-experience-range}

Nearby: how far (in meters) from the defeated NPC a member still gets its experience

### int max_reserve_companions = 6 {#prop-max-reserve-companions}

How many recruited companions can wait in reserve besides the active party (0 = no reserve: a recruit with a full party is turned down)

### InventorySharing inventory_sharing = InventorySharing.PER_CHARACTER {#prop-inventory-sharing}

What the party members share: nothing (every character has a bag and a purse of their own), one purse, or one purse and one bag. Equipment always belongs to the character. Choose it before the game starts: a save made with another choice is not converted

### int shared_bag_slots = 40 {#prop-shared-bag-slots}

The number of slots of the shared bag (when the party shares the bag)

### ProfessionsScope professions_scope = ProfessionsScope.PARTY {#prop-professions-scope}

Who owns the professions (craft schools): the whole party shares one set of professions, recipes and levels, or every character has a set of their own. Choose it before the game starts: a save made with the other choice is not converted

### bool allow_character_switching = true {#prop-allow-character-switching}

The player may take over any living party member(off: the first member of the party is the only one the player controls, the others are companions)

### bool allow_switching_in_combat = true {#prop-allow-switching-in-combat}

The player may switch characters while the party is in combat

### bool has_main_character = true {#prop-has-main-character}

The first member of the party is the main character: it cannot wait in the reserve and its death ends the game (game over and permadeath). Off: there is no main character, any member can be put in the reserve, and the game ends only when the whole party is down. Needs Allow character switching: without it the first member is the only one the player controls, so it is always the main character

### float companion_follow_distance = 3.0 {#prop-companion-follow-distance}

How far (in meters) a companion stays behind the member the player controls (each further companion stands a little farther back)

### float companion_assist_range = 25.0 {#prop-companion-assist-range}

How far from a fighting party member (in meters) a companion joins the fight

### bool companions_use_abilities = true {#prop-companions-use-abilities}

Companions use their abilities in a fight (off: a companion only uses its basic attack)

*New Game Rules*

### bool use_character_creation_ui = true {#prop-use-character-creation-ui}

Use character creation/selection UI at game start

### Array[CharacterDefinition] starting_party_composition = [] {#prop-starting-party-composition}

Starting party composition (array of CharacterDefinitions)

### int starting_map_id = 5754345 {#prop-starting-map-id}

Starting map/scene ID

*Leveling*

### int max_level = 50 {#prop-max-level}

Maximum level players can reach

### Dictionary experience_per_level =  {#prop-experience-per-level}

Experience required for each level (level -&gt; xp_required) Key is level number (e.g., 2 for level 2), value is XP needed

*Kill Experience*

### KillExperienceMode kill_experience_mode = KillExperienceMode.FIXED {#prop-kill-experience-mode}

How much experience a defeated NPC gives: its own Experience worth, a table by its level, or a formula of its level. The result is multiplied by the experience multiplier of the NPC (definition and placed NPC) and of its entity types (elite, boss ...)

### bool kill_experience_falloff = false {#prop-kill-experience-falloff}

Falloff: an NPC under the level of the party gives less experience. Off: an NPC gives the same however weak it is next to the party

*NPC Level Scaling*

### NpcScalingMode npc_level_scaling = NpcScalingMode.OFF {#prop-npc-level-scaling}

Do NPCs follow the level of the player? Off: an NPC has the level of its definition (or placed NPC). Scale up: weak NPCs are raised. Scale down: strong NPCs are lowered. Both: both

### ScalingReference scaling_reference = ScalingReference.PARTY_AVERAGE {#prop-scaling-reference}

Whose level the NPCs follow

### int scale_up_within_levels = 3 {#prop-scale-up-within-levels}

Scale up: an NPC lower than this many levels under the player is raised to exactly this many levels under. 3: a level 4 NPC meeting a level 13 player becomes level 10; a level 12 NPC stays (0 = raised to the player's level)

### int scale_down_within_levels = 3 {#prop-scale-down-within-levels}

Scale down: an NPC higher than this many levels over the player is lowered to exactly this many levels over. 3: a level 22 NPC meeting a level 13 player becomes level 16 (0 = lowered to the player's level)

### bool rescale_npcs_on_respawn = true {#prop-rescale-npcs-on-respawn}

A NPC that respawns takes the level the party needs now, not the one it had when it was made

### bool rescale_npcs_on_party_change = true {#prop-rescale-npcs-on-party-change}

NPCs that are alive take the new level when the party levels up, a member joins or leaves or the player switches character (an NPC in a fight waits for the fight to end)

### int default_npc_growth_profile_id = GrowthProfile.ID_DEFAULT {#prop-default-npc-growth-profile-id}

The growth profile every NPC starts with (a GrowthProfile id; Entity Stats, Growth Profiles). It closes the chain of every NPC: a stat or pool that the NPC's own overrides and its own profile say nothing about grows as this profile says, then as its own definition says. 0 = none

*Action Bar*

### int action_bar_slot_count = 30 {#prop-action-bar-slot-count}

How many slots the action bar of a character has (the interface decides how many it shows and in what layout). Every slot has an input action `action_slot_keybind_N` in the Input Map: the first 30 get keys by default (1-0, Shift and Ctrl), the others are made without keys for you to bind (a mouse button, a gamepad button)

### ActionBarArrangement action_bar_arrangement = ActionBarArrangement.FREE {#prop-action-bar-arrangement}

Who arranges the action bar: the player (free), or nobody but the plan of the class, the effects and the events (fixed)

### bool action_bar_auto_fill = false {#prop-action-bar-auto-fill}

A newly learned ability goes to the first free slot that nothing is planned for (off: it waits in the spellbook until the player drags it)

### PlayerBasicAttack player_basic_attack = PlayerBasicAttack.AUTO_ATTACK {#prop-player-basic-attack}

The built-in basic attack of the player and the companions. Off: there is none, slot 1 is a slot like any other (put the basic attack of your game there, and bind the slot to a mouse button if you like). Not for NPCs: they keep theirs. With a point-and-click controller, Off means that clicking an enemy only selects it

*Input*

### float look_drag_threshold = 10.0 {#prop-look-drag-threshold}

Pixels the mouse must movewhile a button is held before a drag gesture starts (e.g. left-button free-look, or right-click that only looks when dragged). A release before that counts as a plain click.

### bool log_input_routing = false {#prop-log-input-routing}

Print one line per mouse click saying whether it reached the world or was consumed by UI (and which Control consumed it). Handy for tracking down mouse_filter problems.

*Controller*

### ControllerLogic player_controller_logic = null {#prop-player-controller-logic}

How the player moves and acts: the type (WASD with mouse, point and click for one character or for a party) and its settings. The logic is kept in this config: change it here and the game uses it. Keys and mouse buttons are in the Input Map; the camera that goes with it is on the Camera tab

### bool turn_character_while_aiming = false {#prop-turn-character-while-aiming}

Off (the default): aiming an ability or an item never turns the character; the marker still turns to the pointer. On: the character turns to the pointer while it aims (not while it casts, is stunned or dead, rides, or a mouse look holds its facing). Either way an aimed area goes the way the marker shows: this setting only decides whether the character is seen to turn

*Camera*

### CameraLogic camera_logic = null {#prop-camera-logic}

How the camera follows and looks: the type (third person, top-down focused or free) and its settings. Not every camera works with every controller: the warnings under the settings say so

*Combat*

### CombatStyle combat_style = CombatStyle.REAL_TIME {#prop-combat-style}

Combat system style (real-time or turn-based)

### bool draw_weapons_in_combat = false {#prop-draw-weapons-in-combat}

Creatures draw their weapon when a fight starts and put it away when it ends: the unsheathe and sheathe clips of the weapon's Weapon Profile play (a weapon with none is simply in hand). Off: nobody draws or puts away

*Death &amp; Revival*

### DeathBehavior death_behavior = DeathBehavior.RESPAWN_CHECKPOINT {#prop-death-behavior}

What happens when the player dies

### Array[DeathCurrencyLoss] death_currency_losses = [] {#prop-death-currency-losses}

The money a player loses on death: a list of rules, each for one currency (or all of them): a percentage, an amount, or set to a value. Nothing when empty

### float death_experience_penalty = 0.0 {#prop-death-experience-penalty}

Experience penalty on death (percentage lost, 0.0 - 1.0)

### CoopDeathRule coop_death_rule = CoopDeathRule.RESPAWN_ALONE {#prop-coop-death-rule}

Co-op only (two people or more in the party; a single-player game is not changed). Respawn alone: the one who falls is offered the respawn at once (Respawn checkpoint). Wait for a revive: they stay down until someone revives them, and are offered the respawn only when the whole party has fallen. In co-op the death of one person never ends the game: with Game over and Permadeath only the whole party falling does

### DeathItemLoss death_item_loss = DeathItemLoss.KEEP {#prop-death-item-loss}

What happens to the items in the bag of a player who dies: kept, dropped on the ground around the body (see Dropped Items), or destroyed. Key items are never lost

### DeathItemLoss death_equipment_loss = DeathItemLoss.KEEP {#prop-death-equipment-loss}

What happens to the equipment a player who dies wears: kept, taken off and dropped around the body, or destroyed. Key items are never lost

### float death_item_loss_chance = 1.0 {#prop-death-item-loss-chance}

What share of the stacks in the bag, and of the pieces of equipment, is lost on death (100 % = all of them)

### ChanceStyle death_item_loss_chance_style {#prop-death-item-loss-chance-style}

How the death item loss chance is rolled for each stack and piece: none = each on its own (as before); a streak breaker = no death without a loss for too long. Each character keeps its own state

### float death_durability_loss = 0.0 {#prop-death-durability-loss}

The share of its maximum durability that every worn piece loses when the player dies (0 = none, 25 % = a quarter). Needs durability on

*Threat*

### bool use_threat_system = true {#prop-use-threat-system}

On: enemies attack whoever has made the most threat (damage, healing, taunts). Off: enemies attack the nearest of the entities that are fighting them, and the numbers below do nothing (a Taunt effect still forces a target). Turn it off for a game with no tank and healer roles

### float heal_threat_multiplier = 0.5 {#prop-heal-threat-multiplier}

Healing makes threat on the enemies fighting the healed entity: this share of the healing done (0 = healing makes no threat), split between those enemies. A heal effect can set its own

### float damage_threat_multiplier = 1.0 {#prop-damage-threat-multiplier}

Damage makes threat on the target: this multiplier on the number of the hit chosen below (1 = as much threat as damage, 0 = damage makes no threat). A damage effect has its own threat multiplier on top of this

### float threat_switch_percent = 100.0 {#prop-threat-switch-percent}

An enemy leaves its target for someone else when they have more than this percentage of its target's threat. 100: as soon as they have more. 110: only when they have over a tenth more, so it does not turn back and forth between two who are close. A taunt always works

### float leash_distance = 40.0 {#prop-leash-distance}

How far an enemy follows, in meters from the place where it joined the fight (not from its target). Farther than that it gives up: it walks back, cannot be hurt or pulled on its way, and is healthy again. It also gives up a target it cannot get to for 10 seconds. 0: enemies never give up. A combat script can have its own distance

*Damage Results*

### DamageResult.DamageBasis threat_basis = DamageResult.DamageBasis.AFTER_TAKEN {#prop-threat-basis}

Which number of a hit makes the target's threat: the effect's own number, after the attacker's modifiers, after the defender's modifiers (shields included) or only what reached health. Effects can override it

### DamageResult.DamageBasis leech_basis = DamageResult.DamageBasis.HEALTH_ONLY {#prop-leech-basis}

Which number of a hit life leech is taken from. Effects and stat effects can override it

### DamageResult.DamageBasis reflect_basis = DamageResult.DamageBasis.HEALTH_ONLY {#prop-reflect-basis}

Which number of a hit a damage reflection is taken from. Effects and stat effects can override it

### int max_reflect_chain = 1 {#prop-max-reflect-chain}

How many reactions deep a hit may be and still be reflected. 1: a normal hit is reflected, a reflection is never reflected again. Higher values let two reflecting entities reflect each other that many times

### int max_effect_depth = 16 {#prop-max-effect-depth}

How many effects may start inside each other (a proc that applies an effect that procs ...). Past it the effect is refused with a warning, so a loop of effects cannot freeze the game. Normal chains are 3 to 5 deep

### bool zero_damage_counts_as_hit = true {#prop-zero-damage-counts-as-hit}

A hit that modifiers reduced to 0 (armor, block ...) still counts as a hit: it triggers on-hit effects and procs and shows "0". Off: it counts as nothing happening

### float minimum_damage = 0.0 {#prop-minimum-damage}

Smallest damage a hit that lands can end with (0 = armor can reduce a hit to nothing)

### bool round_damage = false {#prop-round-damage}

Round the final damage a target takes to whole numbers

### ValueStyle weapon_damage_style {#prop-weapon-damage-style}

How a weapon hit's damage spreads between the weapon's least and most damage: none = every amount as likely (as before); Bell curve = mostly the middle; Dice. Each entity keeps its own state

*Pools*

### CapacityRule capacity_change_rule = CapacityRule.KEEP_PERCENTAGE {#prop-capacity-change-rule}

What happens to a pool's current value when its maximum changes from equipment, buffs or stats. Keeping the percentage means equipping and unequipping a +max item cannot be used to heal

### CapacityRule level_up_capacity_rule = CapacityRule.ADD_GAIN {#prop-level-up-capacity-rule}

What happens to the current value of a pool whose maximum grows because the entity leveled up (stat growth, see the stat editor's Level Growth). Add the gain: the level-up health is available at once

*Combat Log*

### CombatEvent.Detail combat_log_detail = CombatEvent.Detail.NORMAL {#prop-combat-log-detail}

How much of a fight is recorded: Off, Critical (deaths, critical hits, kills), Normal (damage, healing, avoids, casts, effects gained and lost), Detailed (every effect, pool, cooldown and target change) or Debug (also movement and the decisions of the AI, for designing a fight). What a viewer shows is chosen by the viewer; this is what the game records at all

### CombatLogKeep combat_log_keep = CombatLogKeep.DISCARD {#prop-combat-log-keep}

What happens to the record of a fight when it ends. Discard: it is thrown away and a summary line stays in the chat. Keep the last fights: the last N are kept (for a combat report). Keep the play session: every fight until the game is closed

### int combat_log_keep_fights = 5 {#prop-combat-log-keep-fights}

For "keep the last fights": how many fights

### int combat_log_events_per_fight = 2000 {#prop-combat-log-events-per-fight}

The most events one fight records (the oldest are dropped past it), so a long fight cannot grow without end

*Hit Rules*

### bool use_hit_system = false {#prop-use-hit-system}

Do attacks have to hit? Off (default): no attack ever misses, whatever the abilities and stats say. On: an ability that can miss makes a hit roll against every enemy it reaches, once per use. Each ability can opt out (Hit rule: Always hits) or in (Can miss). See the Gameplay Config page of the documentation for the whole roll

### float melee_range = 5.0 {#prop-melee-range}

An ability with Attack style: Automatic is melee when its range is at most this many meters, ranged beyond that

### float base_melee_hit_chance = 0.95 {#prop-base-melee-hit-chance}

The chance to hit (0 to 1) of a melee attack before the stats, the level gap and the limits are applied. 0.95 = a flat 5 % chance to miss

### float base_ranged_hit_chance = 0.95 {#prop-base-ranged-hit-chance}

The same for ranged attacks

### float minimum_hit_chance = 0.05 {#prop-minimum-hit-chance}

The chance to hit never goes below this (0 to 1): a target is never untouchable. 0 = it can be impossible to hit

### float maximum_hit_chance = 1.0 {#prop-maximum-hit-chance}

The chance to hit never goes above this (0 to 1): 0.95 = even the most accurate attacker misses one time in twenty. 1 = no limit

### ChanceStyle hit_chance_style {#prop-hit-chance-style}

How the hit roll is made: none = each roll on its own (as before); a pity timer or True PRD = fewer long runs of misses. Each attacker keeps its own state

### LevelGapMode level_gap_mode = LevelGapMode.NONE {#prop-level-gap-mode}

How the levels of the two entities change the chance to hit. The settings of the mode you choose appear below it

### bool glancing_hits_enabled = false {#prop-glancing-hits-enabled}

When a hit roll fails, a share of the failures become glancing hits instead of misses: the attack lands, but weaker

### float glancing_chance = 0.3 {#prop-glancing-chance}

The share (0 to 1) of the failed hit rolls that become glancing hits. 0.3 = three failures in ten are glancing, seven are misses

### ChanceStyle glancing_chance_style {#prop-glancing-chance-style}

How the glancing roll is made (on the failed hit rolls): none = each roll on its own. Each attacker keeps its own state

### float glancing_reduction = 40.0 {#prop-glancing-reduction}

How much a glancing hit is weaker (percent): its damage and healing are reduced by this much. 40 = it does 60 % of the damage and heals 60 % of the healing

### bool glancing_other_effects_apply = true {#prop-glancing-other-effects-apply}

Do the other effects of a glancing hit (statuses, buffs, debuffs) still apply? Off: only its damage and healing happen

*Hit-stop*

### bool hit_stop_enabled = true {#prop-hit-stop-enabled}

A hit freezes the game (or the two fighters, or only their look) for a moment, so it feels heavy: the trigger tags with a Hit-stop (Entity Stats &gt; Trigger Tags: a critical strike), the damage effects with a Hit-stop of their own (a slam), kills, heavy hits and when the player is hurt badly. Off: no hit-stops at all. The ticks of a damage over time (also the hits a ticking effect gives through its child effects) and reflected damage never make one

### HitStopHits hit_stop_whose_hits = HitStopHits.PLAYER_HITS_AND_HURTS {#prop-hit-stop-whose-hits}

Whose hits count: only the player's hits, the player's hits and hurts (also a heavy hit the player takes, and the player's own parry, block or dodge), or any hit near the camera. With the first two a trigger tag counts only when it is the player's own: an NPC's critical strike on the player, or an NPC that parries, makes none by its tag

### float hit_stop_camera_radius = 30.0 {#prop-hit-stop-camera-radius}

For any hit near the camera: the meters from the camera within which the attacker or the target counts as near (with Only the fighters: the meters from the nearest member of the party; Only the look measures from the camera, as it is a look of this screen)

### HitStopWhere hit_stop_where = HitStopWhere.WHOLE_WORLD {#prop-hit-stop-where}

What freezes. Whole world: the whole game. Only the fighters: the attacker and the target (they stop moving and animating, and so do the effects on them) while the world goes on; their buffs and cooldowns keep running. Only the look: only what this screen shows of the attacker and the target stands still (their pose and the effects on them), for the style's hold; they go on moving, casting and fighting as if there were no hit-stop, and then the pose glides back to the true one. Whole world and Only the fighters change the game for everyone, so they are for single-player games. Only the look is the one for online games: there a hit-stop is only a look on the screen of the player who landed the hit (multiplayer choice C4). A trigger tag or a damage effect can say otherwise for itself

### float hit_stop_min_gap = 0.15 {#prop-hit-stop-min-gap}

The least seconds between the end of a hit-stop and the next one (play time), so a fast fight does not stutter. With Only the fighters and Only the look it counts for each fighter on its own

### bool hit_stop_on_kill = true {#prop-hit-stop-on-kill}

A hit that kills its target (not the player) makes a hit-stop

### TimeStyle hit_stop_kill_style {#prop-hit-stop-kill-style}

How slow and how long on a kill: a preset of Types &amp; Groups &gt; Time Styles or a style of its own. None = the shipped preset Kill

### bool hit_stop_on_heavy_hit = true {#prop-hit-stop-on-heavy-hit}

A hit that takes a large share of the target's health (the percent below) makes a hit-stop

### float hit_stop_heavy_percent = 25.0 {#prop-hit-stop-heavy-percent}

The percent of the target's maximum health a hit must take to be heavy. It also says what hurt badly means for the player

### TimeStyle hit_stop_heavy_style {#prop-hit-stop-heavy-style}

How slow and how long on a heavy hit. None = the shipped preset Hit-stop heavy

### bool hit_stop_on_player_hurt = true {#prop-hit-stop-on-player-hurt}

A hit that takes that share of the player's own health makes a hit-stop (needs Whose hits on the player's hits and hurts, or near the camera)

### TimeStyle hit_stop_player_hurt_style {#prop-hit-stop-player-hurt-style}

How slow and how long when the player is hurt badly. None = the shipped preset Hit-stop heavy

*Music and ambience*

### AudioPreloadMode audio_preload_mode = AudioPreloadMode.BACKGROUND {#prop-audio-preload-mode}

*No description yet.*

### float audio_default_fade_seconds = 3.0 {#prop-audio-default-fade-seconds}

The seconds a new music or ambience takes to fade in when its source does not say (a zone, a weather, an event)

### float audio_combat_fade_seconds = 1.5 {#prop-audio-combat-fade-seconds}

The seconds the combat music takes to come in when a fight starts, and the music to come back when it ends

### float audio_combat_music_end_delay = 4.0 {#prop-audio-combat-music-end-delay}

The seconds after the last fight of the party before the combat music ends (so a short break in the fight does not cut it)

*Menu music*

### SoundSource main_menu_music {#prop-main-menu-music}

The music of the main menu: a track with its options, or a Music Album (Audio &gt; Music Albums). None: the main menu is silent

### SoundSource character_creation_music {#prop-character-creation-music}

The music of character creation. None: silent

### SoundSource loading_screen_music {#prop-loading-screen-music}

The music of the loading screen. None: silent

### SoundSource pause_menu_music {#prop-pause-menu-music}

The music of the pause menu. It plays over the game while the game is paused and the music of the game comes back when the game goes on. None: the music of the game goes on

*NPC LOD System*

### bool npc_lod_enabled = true {#prop-npc-lod-enabled}

Enable LOD system for NPCs

*LOD Distance Thresholds*

### bool lod_follows_view_distance = false {#prop-lod-follows-view-distance}

Do the distances below follow the View distance setting of the player (Game Settings &gt; Quality)? Off: the AI of NPCs gets simpler at the same distances for every player, so the game plays the same on every computer. On: a player who halves the view distance halves these distances too (cheaper, but NPCs far away behave simpler for them)

### float lod_distance_high = 30.0 {#prop-lod-distance-high}

Distance for HIGH detail (full updates)

### float lod_distance_medium = 100.0 {#prop-lod-distance-medium}

Distance for MEDIUM detail (reduced updates)

### float lod_distance_low = 250.0 {#prop-lod-distance-low}

Distance for LOW detail (basic updates)

### float lod_distance_minimal = 400.0 {#prop-lod-distance-minimal}

Distance for MINIMAL detail (rare updates)

*LOD Animations*

### FarAnimations lod_far_animations = FarAnimations.PLAY {#prop-lod-far-animations}

What the animations of NPCs beyond the MINIMAL distance do (each costs a little every frame, also behind the camera). Stop unseen: they stop while no camera sees the NPC; the sounds of its animations stop with them, so do not use it with a MINIMAL distance within earshot. Stop: they stop in view as well, and the NPC stands still in its pose. An NPC that fights or is dead always plays them, and one that comes back is in the pose it would have had

*LOD Standing*

### bool lod_rest_standing = false {#prop-lod-rest-standing}

NPCs who stand still on firm ground move their body only in every 6th physics step (about 0.1 ms each and step: worth it with many people standing about). They wake at once when anything moves them. Never the player, party members, a mount with a rider or an NPC in a fight, and never on a floor that can move. What may be seen: something that pushes them without a velocity of their own is noticed up to 0.1 s later

*Terrain Range*

### bool lod_lock_outside_terrain = true {#prop-lod-lock-outside-terrain}

Entities that are not players stand still (no movement, no physics) wherever the terrain has ground it has not made solid: the terrain makes the ground solid only within its Collision radius of the players (96 m by default), so beyond it they would fall through the ground. They move again as soon as the ground is solid there. Only for maps with a ChronicleTerrain: a map without one is not affected. What they would have done meanwhile is not worked out (a later system will predict where they would be)

*LOD Update Intervals*

### float lod_interval_high = 0.1 {#prop-lod-interval-high}

Update interval for HIGH detail (seconds)

### float lod_interval_medium = 0.5 {#prop-lod-interval-medium}

Update interval for MEDIUM detail

### float lod_interval_low = 1.0 {#prop-lod-interval-low}

Update interval for LOW detail

### float lod_interval_minimal = 2.0 {#prop-lod-interval-minimal}

Update interval for MINIMAL detail

*LOD Batch Processing*

### float lod_optimization_interval = 1.0 {#prop-lod-optimization-interval}

How often to check LOD levels (seconds)

### int lod_controllers_per_batch = 10 {#prop-lod-controllers-per-batch}

How many controllers to process per batch

## Method descriptions

### float get_fog_edge_threshold() {#method-get-fog-edge-threshold}

Get the smoothstep threshold based on edge quality

### float get_fog_edge_range() {#method-get-fog-edge-range}

Get the smoothstep range based on edge softness

### float get_lod_distance( level: LODLevel ) {#method-get-lod-distance}

Get LOD distance threshold for a given level

### float get_lod_interval( level: LODLevel ) {#method-get-lod-interval}

Get update interval for a given LOD level

### Array[String] get_lod_terrain_warnings( solid_radius: float = ChronicleTerrain.DEFAULT_COLLISION_RADIUS ) {#method-get-lod-terrain-warnings}

What the NPC LOD distances mean next to the ground the terrain makes solid (solid_radius: the Collision radius of the terrain, 96 m by default). Empty = nothing to say.

### LODLevel calculate_lod_level( distance: float ) {#method-calculate-lod-level}

Calculate LOD level from distance

### bool main_character_exists() {#method-main-character-exists}

Is there a main character (the first member of the party)? Never when the player cannot switch characters

### float get_kill_experience( npc_level: int, fixed_worth: int = 0 ) {#method-get-kill-experience}

The experience an NPC of this level gives by the settings (before the multipliers). fixed_worth is the Experience worth of the NPC itself

### float get_kill_experience_falloff_factor( levels_below: int ) {#method-get-kill-experience-falloff-factor}

The share of the experience that is kept for an NPC this many levels under the reference level (1 = all of it)

### float get_item_budget( item_level: int ) {#method-get-item-budget}

The stat budget of an item of this item level, before the slot, item and quality multipliers (see ItemBudget). Linear 20 per level when the formula is empty

### int get_scaled_npc_level( base_level: int, reference_level: int, rank_types: Array = [] ) {#method-get-scaled-npc-level}

The level an NPC takes by the scaling settings. reference_level is the level it scales to (0 = no party yet: no scaling). rank_types are the entity types (EntityTagDefinition) of the NPC

### int get_experience_for_level( level: int ) {#method-get-experience-for-level}

Get experience required to reach a specific level

### int get_total_experience_for_level( level: int ) {#method-get-total-experience-for-level}

Get total experience needed from level 1 to reach target level

### void set_experience_for_level( level: int, xp: int ) {#method-set-experience-for-level}

Set custom experience for a specific level

### void reset_experience_to_defaults() {#method-reset-experience-to-defaults}

Clear custom experience and use default formula

### bool has_custom_experience( level: int ) {#method-has-custom-experience}

Check if experience is customized for a level

### GameplayConfig create_default() {#method-create-default}

The config of a project that has none yet: the third person camera with WASD and the mouse

### Dictionary style_state( style_property: StringName, user: Variant ) {#method-style-state}

The state of a user (an attacker, an entity, a weapon) for the style of a property of this config (&#123;&#125; when the property holds no style)

### Dictionary get_style_default( property: StringName ) {#method-get-style-default}

What a style field of this config does with no style, for the editor's Default item: a sound variation row and a time style use their shipped preset (&#123;&#125; for the others)

### TimeStyle get_time_style( property: StringName ) {#method-get-time-style}

The time style a property of this config uses: its own, else the shipped preset it stands for (null for a property with none)

### TimeStyle get_default_time_style( property: StringName ) {#method-get-default-time-style}

The time style a property uses with no style of its own (TimeStyleField starts an own style from it)

### GameplayConfig get_config() {#method-get-config}

*No description yet.*

### Array[String] get_input_setup_warnings() {#method-get-input-setup-warnings}

Problems with the chosen camera + controller pairing (empty = fine). Shown under the pickers in the config editor and printed once when the game starts. A pairing is never blocked: the InputManager resolves conflicts the same way (the controller's claim wins), these messages just explain what will be ignored.

