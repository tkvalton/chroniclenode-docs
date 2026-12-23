// Written by scripts/scan-classes.mjs from the addon: the classes of the Shared systems system.
export const groups = [
  {
    "text": "Requirements",
    "slug": "requirements",
    "classes": [
      {
        "name": "Requirement",
        "base": "Resource",
        "file": "data_classes/requirements/requirement.gd"
      },
      {
        "name": "RequirementAbilityRank",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_ability_rank.gd"
      },
      {
        "name": "RequirementChecker",
        "base": "RefCounted",
        "file": "runtime_classes/utility/requirement_checker.gd"
      },
      {
        "name": "RequirementEquipmentSlot",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_equipment_slot.gd"
      },
      {
        "name": "RequirementFaction",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_faction.gd"
      },
      {
        "name": "RequirementKnowsAbility",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_knows_ability.gd"
      },
      {
        "name": "RequirementKnowsRecipe",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_knows_recipe.gd"
      },
      {
        "name": "RequirementLevel",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_level.gd"
      },
      {
        "name": "RequirementPlayerClassDefinition",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_player_class.gd"
      },
      {
        "name": "RequirementProfession",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_profession.gd"
      },
      {
        "name": "RequirementProficiency",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_proficiency.gd"
      },
      {
        "name": "RequirementResponseSeen",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_response_seen.gd"
      },
      {
        "name": "RequirementSkillNode",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_skill_node.gd"
      },
      {
        "name": "RequirementSkillTier",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_skill_tier.gd"
      },
      {
        "name": "RequirementSkillTreePoints",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_skill_tree_points.gd"
      },
      {
        "name": "RequirementSpecialization",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_specialization.gd"
      },
      {
        "name": "RequirementStat",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_stat.gd"
      },
      {
        "name": "RequirementWeapon",
        "base": "Requirement",
        "file": "data_classes/requirements/types/requirement_weapon.gd"
      }
    ]
  },
  {
    "text": "Rewards",
    "slug": "rewards",
    "classes": [
      {
        "name": "AbilityRankReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/ability_rank_reward.gd"
      },
      {
        "name": "AbilityReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/ability_reward.gd"
      },
      {
        "name": "CraftingRecipeReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/crafting_recipe_reward.gd"
      },
      {
        "name": "CraftingSkillPointReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/crafting_skill_point_reward.gd"
      },
      {
        "name": "CurrencyReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/currency_reward.gd"
      },
      {
        "name": "EquipmentSlotUnlockReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/equipment_slot_unlock_reward.gd"
      },
      {
        "name": "ExperienceReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/experience_reward.gd"
      },
      {
        "name": "FactionReputationReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/faction_reputation_reward.gd"
      },
      {
        "name": "FactionStandingReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/faction_standing_reward.gd"
      },
      {
        "name": "InventorySizeReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/inventory_size_reward.gd"
      },
      {
        "name": "ItemReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/item_reward.gd"
      },
      {
        "name": "LevelReward",
        "base": "Resource",
        "file": "data_classes/rewards/level_reward.gd"
      },
      {
        "name": "ProfessionReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/profession_reward.gd"
      },
      {
        "name": "ProficiencyReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/proficiency_reward.gd"
      },
      {
        "name": "Reward",
        "base": "Resource",
        "file": "data_classes/rewards/reward.gd"
      },
      {
        "name": "SkillPointReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/skill_point_reward.gd"
      },
      {
        "name": "SkillTierReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/skill_tier_reward.gd"
      },
      {
        "name": "SkillTreeReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/skill_tree_reward.gd"
      },
      {
        "name": "SpecializationReward",
        "base": "Reward",
        "file": "data_classes/rewards/types/specialization_reward.gd"
      }
    ]
  },
  {
    "text": "Conditions: base classes",
    "slug": "condition-bases",
    "classes": [
      {
        "name": "Condition",
        "base": "Resource",
        "file": "data_classes/conditions/condition.gd"
      },
      {
        "name": "EncounterCondition",
        "base": "Condition",
        "file": "data_classes/conditions/encounter_condition.gd"
      },
      {
        "name": "EntityCondition",
        "base": "Condition",
        "file": "data_classes/conditions/entity_condition.gd"
      }
    ]
  },
  {
    "text": "Conditions: entity",
    "slug": "entity-conditions",
    "classes": [
      {
        "name": "AbilityCooldownReadyCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/ability_cooldown_ready_condition.gd"
      },
      {
        "name": "AlliesInRangeCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/allies_in_range_condition.gd"
      },
      {
        "name": "AlliesInRangeHealthCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/allies_in_range_health_condition.gd"
      },
      {
        "name": "AlliesInRangeWithEffectCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/allies_in_range_with_effect_condition.gd"
      },
      {
        "name": "CastingStateCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/casting_state_condition.gd"
      },
      {
        "name": "CombatStateCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/combat_state_condition.gd"
      },
      {
        "name": "EncounterDurationCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/encounter_duration_condition.gd"
      },
      {
        "name": "EncounterFactionBalanceCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/encounter_faction_balance_condition.gd"
      },
      {
        "name": "EnemiesInRangeCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/enemies_in_range_condition.gd"
      },
      {
        "name": "EnemiesInRangeHealthCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/enemies_in_range_health_condition.gd"
      },
      {
        "name": "EnemiesInRangeWithEffectCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/enemies_in_range_with_effect_condition.gd"
      },
      {
        "name": "EntitiesInRangeHealthCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/entities_in_range_health_condition.gd"
      },
      {
        "name": "EntitiesInRangeWithEffectCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/entities_in_range_with_effect_task_condition.gd"
      },
      {
        "name": "EntityDistanceToEntityCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/entity_distance_to_entity_condition.gd"
      },
      {
        "name": "EntityDistanceToInteractableCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/entity_distance_to_interactable_condition.gd"
      },
      {
        "name": "EntityHasTagCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/entity_has_tag_condition.gd"
      },
      {
        "name": "EquippedWeaponTypeCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/equipped_weapon_type_condition.gd"
      },
      {
        "name": "HasCurrencyCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/has_currency_condition.gd"
      },
      {
        "name": "HasEffectCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/has_effect_condition.gd"
      },
      {
        "name": "HasEquippedCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/has_equipped_condition.gd"
      },
      {
        "name": "HasItemCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/has_item_condition.gd"
      },
      {
        "name": "HasLetterCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/has_letter_condition.gd"
      },
      {
        "name": "HasTargetCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/has_target_condition.gd"
      },
      {
        "name": "HealthPercentCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/health_percent_condition.gd"
      },
      {
        "name": "IsAliveCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/is_alive_condition.gd"
      },
      {
        "name": "IsLevelCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/is_level_condition.gd"
      },
      {
        "name": "IsPlayerClassCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/is_player_class.gd"
      },
      {
        "name": "MetadataCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/metadata_condition.gd"
      },
      {
        "name": "MovementStateCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/movement_state_condition.gd"
      },
      {
        "name": "ProficiencyCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/proficiency_condition.gd"
      },
      {
        "name": "TargetDistanceBetweenCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/target_distance_between_condition.gd"
      },
      {
        "name": "TargetDistanceCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/target_distance_condition.gd"
      },
      {
        "name": "TargetIsPlayerCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/target_is_player_condition.gd"
      },
      {
        "name": "TimeOfDayCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/time_of_day_condition.gd"
      },
      {
        "name": "WearingArmorClassCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/wearing_armor_class_condition.gd"
      },
      {
        "name": "WorldPositionDistanceBetweenCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/world_position_distance_between_condition.gd"
      },
      {
        "name": "WorldPositionDistanceCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/entity/world_position_distance_condition.gd"
      }
    ]
  },
  {
    "text": "Conditions: encounter",
    "slug": "encounter-conditions",
    "classes": [
      {
        "name": "CombatDurationCondition",
        "base": "EncounterCondition",
        "file": "data_classes/conditions/encounter/combat_duration_condition.gd"
      },
      {
        "name": "DistanceFromPositionCondition",
        "base": "EncounterCondition",
        "file": "data_classes/conditions/encounter/distance_from_position.gd"
      },
      {
        "name": "EncounterActiveStateCondition",
        "base": "EncounterCondition",
        "file": "data_classes/conditions/encounter/encounter_active_state_condition.gd"
      },
      {
        "name": "EncounterCombatStateCondition",
        "base": "EncounterCondition",
        "file": "data_classes/conditions/encounter/encounter_combat_state_condition.gd"
      },
      {
        "name": "EncounterEntityCountCondition",
        "base": "EncounterCondition",
        "file": "data_classes/conditions/encounter/encounter_entity_count_condition.gd"
      },
      {
        "name": "GroupHealthPercentageCondition",
        "base": "EncounterCondition",
        "file": "data_classes/conditions/encounter/group_health_percentage_condition.gd"
      },
      {
        "name": "GroupMembersAliveCondition",
        "base": "EncounterCondition",
        "file": "data_classes/conditions/encounter/group_members_alive_condition.gd"
      },
      {
        "name": "PlayersInAreaCondition",
        "base": "EncounterCondition",
        "file": "data_classes/conditions/encounter/players_in_area_condition.gd"
      }
    ]
  },
  {
    "text": "Conditions: events",
    "slug": "event-conditions",
    "classes": [
      {
        "name": "LocalVariableBoolCondition",
        "base": "Condition",
        "file": "data_classes/conditions/event/local_variable_bool_condition.gd"
      },
      {
        "name": "LocalVariableFloatCondition",
        "base": "Condition",
        "file": "data_classes/conditions/event/local_variable_float_condition.gd"
      },
      {
        "name": "LocalVariableIntCondition",
        "base": "Condition",
        "file": "data_classes/conditions/event/local_variable_int_condition.gd"
      },
      {
        "name": "LocalVariableStringCondition",
        "base": "Condition",
        "file": "data_classes/conditions/event/local_variable_string_condition.gd"
      }
    ]
  },
  {
    "text": "Conditions: general",
    "slug": "general-conditions",
    "classes": [
      {
        "name": "ChestContainsItemCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/chest_contains_item_condition.gd"
      },
      {
        "name": "DoorStateCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/door_state_condition.gd"
      },
      {
        "name": "EventActiveEntityCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/event_active_combat_condition.gd"
      },
      {
        "name": "EventCompletedEntityCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/event_completed_condition.gd"
      },
      {
        "name": "GameTimeCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/game_time_task_condition.gd"
      },
      {
        "name": "GlobalVariableCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/global_variable_condition.gd"
      },
      {
        "name": "GroundWeatherCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/ground_weather_condition.gd"
      },
      {
        "name": "InteractableHealthCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/interactable_destructible_health_condition.gd"
      },
      {
        "name": "MapDiscoveredCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/map_discovered_condition.gd"
      },
      {
        "name": "OrCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/or_condition.gd"
      },
      {
        "name": "PartyIncludesClassCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/party_includes_class_condition.gd"
      },
      {
        "name": "PartySizeCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/party_size_condition.gd"
      },
      {
        "name": "PlayerInZoneCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/player_in_zone_condition.gd"
      },
      {
        "name": "PlayerTriggerAreaPresenceCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/player_trigger_area_presence_condition.gd"
      },
      {
        "name": "QuestActiveEntityCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/general/quest_active_condition.gd"
      },
      {
        "name": "QuestCompletedEntityCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/general/quest_completed_condition.gd"
      },
      {
        "name": "RandomChanceCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/general/random_chance_condition.gd"
      },
      {
        "name": "ShelteredCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/sheltered_condition.gd"
      },
      {
        "name": "SwitchStateCondition",
        "base": "EntityCondition",
        "file": "data_classes/conditions/general/switch_state_condition.gd"
      },
      {
        "name": "TimeScaleCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/time_scale_condition.gd"
      },
      {
        "name": "TravelCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/travel_condition.gd"
      },
      {
        "name": "TriggerAreaPresenceCondition",
        "base": "Condition",
        "file": "data_classes/conditions/general/trigger_area_entity_presence_condition.gd"
      }
    ]
  },
  {
    "text": "Conditions: spawner",
    "slug": "spawner-conditions",
    "classes": [
      {
        "name": "SpawnerActiveCondition",
        "base": "Condition",
        "file": "data_classes/conditions/spawner/spawner_active_condition.gd"
      },
      {
        "name": "SpawnerAliveCountCondition",
        "base": "Condition",
        "file": "data_classes/conditions/spawner/spawner_alive_count_condition.gd"
      }
    ]
  },
  {
    "text": "Groups",
    "slug": "groups",
    "classes": [
      {
        "name": "GroupDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/groups/group_definition.gd"
      }
    ]
  },
  {
    "text": "Text tokens",
    "slug": "text-tokens",
    "classes": [
      {
        "name": "EffectTextUtil",
        "base": "RefCounted",
        "file": "runtime_classes/utility/effect_text_util.gd"
      },
      {
        "name": "TextTokens",
        "base": "RefCounted",
        "file": "runtime_classes/utility/text_tokens.gd"
      }
    ]
  },
  {
    "text": "Random numbers",
    "slug": "random-numbers",
    "classes": [
      {
        "name": "RandomStream",
        "base": "RandomNumberGenerator",
        "file": "runtime_classes/utility/random_stream.gd"
      }
    ]
  },
  {
    "text": "Random styles",
    "slug": "random-styles",
    "classes": [
      {
        "name": "BellCurveValue",
        "base": "ValueStyle",
        "file": "data_classes/random_styles/value/bell_curve_value.gd"
      },
      {
        "name": "ChanceStyle",
        "base": "RandomStyle",
        "file": "data_classes/random_styles/chance_style.gd"
      },
      {
        "name": "DiceValue",
        "base": "ValueStyle",
        "file": "data_classes/random_styles/value/dice_value.gd"
      },
      {
        "name": "EvenCirclePlacement",
        "base": "PlacementStyle",
        "file": "data_classes/random_styles/placement/even_circle_placement.gd"
      },
      {
        "name": "FlatRangeValue",
        "base": "ValueStyle",
        "file": "data_classes/random_styles/value/flat_range_value.gd"
      },
      {
        "name": "IndependentChance",
        "base": "ChanceStyle",
        "file": "data_classes/random_styles/chance/independent_chance.gd"
      },
      {
        "name": "NoRepeatPick",
        "base": "PickStyle",
        "file": "data_classes/random_styles/pick/no_repeat_pick.gd"
      },
      {
        "name": "OffSoundVariation",
        "base": "SoundVariation",
        "file": "data_classes/random_styles/sound/off_sound_variation.gd"
      },
      {
        "name": "PickStyle",
        "base": "RandomStyle",
        "file": "data_classes/random_styles/pick_style.gd"
      },
      {
        "name": "PityTimerChance",
        "base": "ChanceStyle",
        "file": "data_classes/random_styles/chance/pity_timer_chance.gd"
      },
      {
        "name": "PlacementStyle",
        "base": "RandomStyle",
        "file": "data_classes/random_styles/placement_style.gd"
      },
      {
        "name": "PoissonDiskPlacement",
        "base": "PlacementStyle",
        "file": "data_classes/random_styles/placement/poisson_disk_placement.gd"
      },
      {
        "name": "RandomStyle",
        "base": "DatabaseResource",
        "file": "data_classes/random_styles/random_style.gd"
      },
      {
        "name": "RandomStyles",
        "base": "RefCounted",
        "file": "data_classes/random_styles/random_styles.gd"
      },
      {
        "name": "RandomStyleStates",
        "base": "RefCounted",
        "file": "data_classes/random_styles/random_style_states.gd"
      },
      {
        "name": "ShuffleBagPick",
        "base": "PickStyle",
        "file": "data_classes/random_styles/pick/shuffle_bag_pick.gd"
      },
      {
        "name": "SoftHardPityChance",
        "base": "ChanceStyle",
        "file": "data_classes/random_styles/chance/soft_hard_pity_chance.gd"
      },
      {
        "name": "SoundVariation",
        "base": "RandomStyle",
        "file": "data_classes/random_styles/sound_variation.gd"
      },
      {
        "name": "StreakBreakerChance",
        "base": "ChanceStyle",
        "file": "data_classes/random_styles/chance/streak_breaker_chance.gd"
      },
      {
        "name": "TruePrdChance",
        "base": "ChanceStyle",
        "file": "data_classes/random_styles/chance/true_prd_chance.gd"
      },
      {
        "name": "UniformPick",
        "base": "PickStyle",
        "file": "data_classes/random_styles/pick/uniform_pick.gd"
      },
      {
        "name": "ValueStyle",
        "base": "RandomStyle",
        "file": "data_classes/random_styles/value_style.gd"
      },
      {
        "name": "WeightedPick",
        "base": "PickStyle",
        "file": "data_classes/random_styles/pick/weighted_pick.gd"
      }
    ]
  },
  {
    "text": "Time styles",
    "slug": "time-styles",
    "classes": [
      {
        "name": "TimeStyle",
        "base": "DatabaseResource",
        "file": "data_classes/time_styles/time_style.gd"
      },
      {
        "name": "TimeStyles",
        "base": "RefCounted",
        "file": "data_classes/time_styles/time_styles.gd"
      }
    ]
  },
  {
    "text": "Formulas",
    "slug": "formulas",
    "classes": [
      {
        "name": "CalculationFormula",
        "base": "Resource",
        "file": "data_classes/stats/formulas/calculation_formula.gd"
      },
      {
        "name": "FlatCalculationFormula",
        "base": "CalculationFormula",
        "file": "data_classes/stats/formulas/flat_calculation_formula.gd"
      },
      {
        "name": "HyperbolicCalculationFormula",
        "base": "CalculationFormula",
        "file": "data_classes/stats/formulas/hyperbolic_calculation_formula.gd"
      },
      {
        "name": "LinearCalculationFormula",
        "base": "CalculationFormula",
        "file": "data_classes/stats/formulas/linear_calculation_formula.gd"
      }
    ]
  },
  {
    "text": "Pipeline, context and level scaling",
    "slug": "formula-support",
    "classes": [
      {
        "name": "FormulaContext",
        "base": "RefCounted",
        "file": "data_classes/stats/formula_context.gd"
      },
      {
        "name": "FormulaPipeline",
        "base": "RefCounted",
        "file": "data_classes/stats/formulas/formula_pipeline.gd"
      },
      {
        "name": "LevelScaling",
        "base": "Resource",
        "file": "data_classes/stats/formulas/level_scaling.gd"
      }
    ]
  },
  {
    "text": "Diminishing returns",
    "slug": "diminishing-returns",
    "classes": [
      {
        "name": "DiminishingReturns",
        "base": "Resource",
        "file": "data_classes/stats/diminishing_returns/diminishing_returns.gd"
      },
      {
        "name": "DrawnCurveDiminishingReturns",
        "base": "DiminishingReturns",
        "file": "data_classes/stats/diminishing_returns/drawn_curve_diminishing_returns.gd"
      },
      {
        "name": "SoftCapDiminishingReturns",
        "base": "DiminishingReturns",
        "file": "data_classes/stats/diminishing_returns/soft_cap_diminishing_returns.gd"
      }
    ]
  }
]
