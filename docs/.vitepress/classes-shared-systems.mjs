// Written by scripts/scan-classes.mjs from the addon: the classes of the Shared systems system.
export const groups = [
  {
    "text": "Requirements",
    "slug": "requirements",
    "classes": [
      {
        "name": "Requirement",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\requirement.gd",
        "file": "data_classes/requirements/requirement.gd"
      },
      {
        "name": "RequirementAbilityRank",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_ability_rank.gd",
        "file": "data_classes/requirements/types/requirement_ability_rank.gd"
      },
      {
        "name": "RequirementChecker",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\utility\\requirement_checker.gd",
        "file": "runtime_classes/utility/requirement_checker.gd"
      },
      {
        "name": "RequirementEquipmentSlot",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_equipment_slot.gd",
        "file": "data_classes/requirements/types/requirement_equipment_slot.gd"
      },
      {
        "name": "RequirementFaction",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_faction.gd",
        "file": "data_classes/requirements/types/requirement_faction.gd"
      },
      {
        "name": "RequirementKnowsAbility",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_knows_ability.gd",
        "file": "data_classes/requirements/types/requirement_knows_ability.gd"
      },
      {
        "name": "RequirementKnowsRecipe",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_knows_recipe.gd",
        "file": "data_classes/requirements/types/requirement_knows_recipe.gd"
      },
      {
        "name": "RequirementLevel",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_level.gd",
        "file": "data_classes/requirements/types/requirement_level.gd"
      },
      {
        "name": "RequirementPlayerClassDefinition",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_player_class.gd",
        "file": "data_classes/requirements/types/requirement_player_class.gd"
      },
      {
        "name": "RequirementProfession",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_profession.gd",
        "file": "data_classes/requirements/types/requirement_profession.gd"
      },
      {
        "name": "RequirementProficiency",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_proficiency.gd",
        "file": "data_classes/requirements/types/requirement_proficiency.gd"
      },
      {
        "name": "RequirementResponseSeen",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_response_seen.gd",
        "file": "data_classes/requirements/types/requirement_response_seen.gd"
      },
      {
        "name": "RequirementSkillNode",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_skill_node.gd",
        "file": "data_classes/requirements/types/requirement_skill_node.gd"
      },
      {
        "name": "RequirementSkillTier",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_skill_tier.gd",
        "file": "data_classes/requirements/types/requirement_skill_tier.gd"
      },
      {
        "name": "RequirementSkillTreePoints",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_skill_tree_points.gd",
        "file": "data_classes/requirements/types/requirement_skill_tree_points.gd"
      },
      {
        "name": "RequirementSpecialization",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_specialization.gd",
        "file": "data_classes/requirements/types/requirement_specialization.gd"
      },
      {
        "name": "RequirementStat",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_stat.gd",
        "file": "data_classes/requirements/types/requirement_stat.gd"
      },
      {
        "name": "RequirementWeapon",
        "base": "Requirement",
        "path": "addons\\chroniclenode\\data_classes\\requirements\\types\\requirement_weapon.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\ability_rank_reward.gd",
        "file": "data_classes/rewards/types/ability_rank_reward.gd"
      },
      {
        "name": "AbilityReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\ability_reward.gd",
        "file": "data_classes/rewards/types/ability_reward.gd"
      },
      {
        "name": "CraftingRecipeReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\crafting_recipe_reward.gd",
        "file": "data_classes/rewards/types/crafting_recipe_reward.gd"
      },
      {
        "name": "CraftingSkillPointReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\crafting_skill_point_reward.gd",
        "file": "data_classes/rewards/types/crafting_skill_point_reward.gd"
      },
      {
        "name": "CurrencyReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\currency_reward.gd",
        "file": "data_classes/rewards/types/currency_reward.gd"
      },
      {
        "name": "EquipmentSlotUnlockReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\equipment_slot_unlock_reward.gd",
        "file": "data_classes/rewards/types/equipment_slot_unlock_reward.gd"
      },
      {
        "name": "ExperienceReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\experience_reward.gd",
        "file": "data_classes/rewards/types/experience_reward.gd"
      },
      {
        "name": "FactionReputationReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\faction_reputation_reward.gd",
        "file": "data_classes/rewards/types/faction_reputation_reward.gd"
      },
      {
        "name": "FactionStandingReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\faction_standing_reward.gd",
        "file": "data_classes/rewards/types/faction_standing_reward.gd"
      },
      {
        "name": "InventorySizeReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\inventory_size_reward.gd",
        "file": "data_classes/rewards/types/inventory_size_reward.gd"
      },
      {
        "name": "ItemReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\item_reward.gd",
        "file": "data_classes/rewards/types/item_reward.gd"
      },
      {
        "name": "LevelReward",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\level_reward.gd",
        "file": "data_classes/rewards/level_reward.gd"
      },
      {
        "name": "ProfessionReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\profession_reward.gd",
        "file": "data_classes/rewards/types/profession_reward.gd"
      },
      {
        "name": "ProficiencyReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\proficiency_reward.gd",
        "file": "data_classes/rewards/types/proficiency_reward.gd"
      },
      {
        "name": "Reward",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\reward.gd",
        "file": "data_classes/rewards/reward.gd"
      },
      {
        "name": "SkillPointReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\skill_point_reward.gd",
        "file": "data_classes/rewards/types/skill_point_reward.gd"
      },
      {
        "name": "SkillTierReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\skill_tier_reward.gd",
        "file": "data_classes/rewards/types/skill_tier_reward.gd"
      },
      {
        "name": "SkillTreeReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\skill_tree_reward.gd",
        "file": "data_classes/rewards/types/skill_tree_reward.gd"
      },
      {
        "name": "SpecializationReward",
        "base": "Reward",
        "path": "addons\\chroniclenode\\data_classes\\rewards\\types\\specialization_reward.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\conditions\\condition.gd",
        "file": "data_classes/conditions/condition.gd"
      },
      {
        "name": "EncounterCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter_condition.gd",
        "file": "data_classes/conditions/encounter_condition.gd"
      },
      {
        "name": "EntityCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity_condition.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\ability_cooldown_ready_condition.gd",
        "file": "data_classes/conditions/entity/ability_cooldown_ready_condition.gd"
      },
      {
        "name": "AlliesInRangeCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\allies_in_range_condition.gd",
        "file": "data_classes/conditions/entity/allies_in_range_condition.gd"
      },
      {
        "name": "AlliesInRangeHealthCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\allies_in_range_health_condition.gd",
        "file": "data_classes/conditions/entity/allies_in_range_health_condition.gd"
      },
      {
        "name": "AlliesInRangeWithEffectCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\allies_in_range_with_effect_condition.gd",
        "file": "data_classes/conditions/entity/allies_in_range_with_effect_condition.gd"
      },
      {
        "name": "CastingStateCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\casting_state_condition.gd",
        "file": "data_classes/conditions/entity/casting_state_condition.gd"
      },
      {
        "name": "CombatStateCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\combat_state_condition.gd",
        "file": "data_classes/conditions/entity/combat_state_condition.gd"
      },
      {
        "name": "EncounterDurationCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\encounter_duration_condition.gd",
        "file": "data_classes/conditions/entity/encounter_duration_condition.gd"
      },
      {
        "name": "EncounterFactionBalanceCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\encounter_faction_balance_condition.gd",
        "file": "data_classes/conditions/entity/encounter_faction_balance_condition.gd"
      },
      {
        "name": "EnemiesInRangeCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\enemies_in_range_condition.gd",
        "file": "data_classes/conditions/entity/enemies_in_range_condition.gd"
      },
      {
        "name": "EnemiesInRangeHealthCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\enemies_in_range_health_condition.gd",
        "file": "data_classes/conditions/entity/enemies_in_range_health_condition.gd"
      },
      {
        "name": "EnemiesInRangeWithEffectCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\enemies_in_range_with_effect_condition.gd",
        "file": "data_classes/conditions/entity/enemies_in_range_with_effect_condition.gd"
      },
      {
        "name": "EntitiesInRangeHealthCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\entities_in_range_health_condition.gd",
        "file": "data_classes/conditions/entity/entities_in_range_health_condition.gd"
      },
      {
        "name": "EntitiesInRangeWithEffectCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\entities_in_range_with_effect_task_condition.gd",
        "file": "data_classes/conditions/entity/entities_in_range_with_effect_task_condition.gd"
      },
      {
        "name": "EntityDistanceToEntityCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\entity_distance_to_entity_condition.gd",
        "file": "data_classes/conditions/entity/entity_distance_to_entity_condition.gd"
      },
      {
        "name": "EntityDistanceToInteractableCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\entity_distance_to_interactable_condition.gd",
        "file": "data_classes/conditions/entity/entity_distance_to_interactable_condition.gd"
      },
      {
        "name": "EntityHasTagCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\entity_has_tag_condition.gd",
        "file": "data_classes/conditions/entity/entity_has_tag_condition.gd"
      },
      {
        "name": "EquippedWeaponTypeCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\equipped_weapon_type_condition.gd",
        "file": "data_classes/conditions/entity/equipped_weapon_type_condition.gd"
      },
      {
        "name": "HasCurrencyCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\has_currency_condition.gd",
        "file": "data_classes/conditions/entity/has_currency_condition.gd"
      },
      {
        "name": "HasEffectCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\has_effect_condition.gd",
        "file": "data_classes/conditions/entity/has_effect_condition.gd"
      },
      {
        "name": "HasEquippedCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\has_equipped_condition.gd",
        "file": "data_classes/conditions/entity/has_equipped_condition.gd"
      },
      {
        "name": "HasItemCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\has_item_condition.gd",
        "file": "data_classes/conditions/entity/has_item_condition.gd"
      },
      {
        "name": "HasTargetCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\has_target_condition.gd",
        "file": "data_classes/conditions/entity/has_target_condition.gd"
      },
      {
        "name": "HealthPercentCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\health_percent_condition.gd",
        "file": "data_classes/conditions/entity/health_percent_condition.gd"
      },
      {
        "name": "IsAliveCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\is_alive_condition.gd",
        "file": "data_classes/conditions/entity/is_alive_condition.gd"
      },
      {
        "name": "IsLevelCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\is_level_condition.gd",
        "file": "data_classes/conditions/entity/is_level_condition.gd"
      },
      {
        "name": "IsPlayerClassCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\is_player_class.gd",
        "file": "data_classes/conditions/entity/is_player_class.gd"
      },
      {
        "name": "MetadataCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\metadata_condition.gd",
        "file": "data_classes/conditions/entity/metadata_condition.gd"
      },
      {
        "name": "MovementStateCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\movement_state_condition.gd",
        "file": "data_classes/conditions/entity/movement_state_condition.gd"
      },
      {
        "name": "ProficiencyCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\proficiency_condition.gd",
        "file": "data_classes/conditions/entity/proficiency_condition.gd"
      },
      {
        "name": "TargetDistanceBetweenCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\target_distance_between_condition.gd",
        "file": "data_classes/conditions/entity/target_distance_between_condition.gd"
      },
      {
        "name": "TargetDistanceCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\target_distance_condition.gd",
        "file": "data_classes/conditions/entity/target_distance_condition.gd"
      },
      {
        "name": "TargetIsPlayerCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\target_is_player_condition.gd",
        "file": "data_classes/conditions/entity/target_is_player_condition.gd"
      },
      {
        "name": "TimeOfDayCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\time_of_day_condition.gd",
        "file": "data_classes/conditions/entity/time_of_day_condition.gd"
      },
      {
        "name": "WearingArmorClassCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\wearing_armor_class_condition.gd",
        "file": "data_classes/conditions/entity/wearing_armor_class_condition.gd"
      },
      {
        "name": "WorldPositionDistanceBetweenCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\world_position_distance_between_condition.gd",
        "file": "data_classes/conditions/entity/world_position_distance_between_condition.gd"
      },
      {
        "name": "WorldPositionDistanceCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\entity\\world_position_distance_condition.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter\\combat_duration_condition.gd",
        "file": "data_classes/conditions/encounter/combat_duration_condition.gd"
      },
      {
        "name": "DistanceFromPositionCondition",
        "base": "EncounterCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter\\distance_from_position.gd",
        "file": "data_classes/conditions/encounter/distance_from_position.gd"
      },
      {
        "name": "EncounterActiveStateCondition",
        "base": "EncounterCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter\\encounter_active_state_condition.gd",
        "file": "data_classes/conditions/encounter/encounter_active_state_condition.gd"
      },
      {
        "name": "EncounterCombatStateCondition",
        "base": "EncounterCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter\\encounter_combat_state_condition.gd",
        "file": "data_classes/conditions/encounter/encounter_combat_state_condition.gd"
      },
      {
        "name": "EncounterEntityCountCondition",
        "base": "EncounterCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter\\encounter_entity_count_condition.gd",
        "file": "data_classes/conditions/encounter/encounter_entity_count_condition.gd"
      },
      {
        "name": "GroupHealthPercentageCondition",
        "base": "EncounterCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter\\group_health_percentage_condition.gd",
        "file": "data_classes/conditions/encounter/group_health_percentage_condition.gd"
      },
      {
        "name": "GroupMembersAliveCondition",
        "base": "EncounterCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter\\group_members_alive_condition.gd",
        "file": "data_classes/conditions/encounter/group_members_alive_condition.gd"
      },
      {
        "name": "PlayersInAreaCondition",
        "base": "EncounterCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\encounter\\players_in_area_condition.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\conditions\\event\\local_variable_bool_condition.gd",
        "file": "data_classes/conditions/event/local_variable_bool_condition.gd"
      },
      {
        "name": "LocalVariableFloatCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\event\\local_variable_float_condition.gd",
        "file": "data_classes/conditions/event/local_variable_float_condition.gd"
      },
      {
        "name": "LocalVariableIntCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\event\\local_variable_int_condition.gd",
        "file": "data_classes/conditions/event/local_variable_int_condition.gd"
      },
      {
        "name": "LocalVariableStringCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\event\\local_variable_string_condition.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\chest_contains_item_condition.gd",
        "file": "data_classes/conditions/general/chest_contains_item_condition.gd"
      },
      {
        "name": "DoorStateCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\door_state_condition.gd",
        "file": "data_classes/conditions/general/door_state_condition.gd"
      },
      {
        "name": "EventActiveEntityCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\event_active_combat_condition.gd",
        "file": "data_classes/conditions/general/event_active_combat_condition.gd"
      },
      {
        "name": "EventCompletedEntityCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\event_completed_condition.gd",
        "file": "data_classes/conditions/general/event_completed_condition.gd"
      },
      {
        "name": "GameTimeCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\game_time_task_condition.gd",
        "file": "data_classes/conditions/general/game_time_task_condition.gd"
      },
      {
        "name": "GlobalVariableCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\global_variable_condition.gd",
        "file": "data_classes/conditions/general/global_variable_condition.gd"
      },
      {
        "name": "GroundWeatherCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\ground_weather_condition.gd",
        "file": "data_classes/conditions/general/ground_weather_condition.gd"
      },
      {
        "name": "InteractableHealthCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\interactable_destructible_health_condition.gd",
        "file": "data_classes/conditions/general/interactable_destructible_health_condition.gd"
      },
      {
        "name": "MapDiscoveredCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\map_discovered_condition.gd",
        "file": "data_classes/conditions/general/map_discovered_condition.gd"
      },
      {
        "name": "OrCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\or_condition.gd",
        "file": "data_classes/conditions/general/or_condition.gd"
      },
      {
        "name": "PartyIncludesClassCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\party_includes_class_condition.gd",
        "file": "data_classes/conditions/general/party_includes_class_condition.gd"
      },
      {
        "name": "PartySizeCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\party_size_condition.gd",
        "file": "data_classes/conditions/general/party_size_condition.gd"
      },
      {
        "name": "PlayerInZoneCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\player_in_zone_condition.gd",
        "file": "data_classes/conditions/general/player_in_zone_condition.gd"
      },
      {
        "name": "PlayerTriggerAreaPresenceCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\player_trigger_area_presence_condition.gd",
        "file": "data_classes/conditions/general/player_trigger_area_presence_condition.gd"
      },
      {
        "name": "QuestActiveEntityCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\quest_active_condition.gd",
        "file": "data_classes/conditions/general/quest_active_condition.gd"
      },
      {
        "name": "QuestCompletedEntityCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\quest_completed_condition.gd",
        "file": "data_classes/conditions/general/quest_completed_condition.gd"
      },
      {
        "name": "RandomChanceCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\random_chance_condition.gd",
        "file": "data_classes/conditions/general/random_chance_condition.gd"
      },
      {
        "name": "ShelteredCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\sheltered_condition.gd",
        "file": "data_classes/conditions/general/sheltered_condition.gd"
      },
      {
        "name": "SwitchStateCondition",
        "base": "EntityCondition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\switch_state_condition.gd",
        "file": "data_classes/conditions/general/switch_state_condition.gd"
      },
      {
        "name": "TimeScaleCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\time_scale_condition.gd",
        "file": "data_classes/conditions/general/time_scale_condition.gd"
      },
      {
        "name": "TravelCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\travel_condition.gd",
        "file": "data_classes/conditions/general/travel_condition.gd"
      },
      {
        "name": "TriggerAreaPresenceCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\general\\trigger_area_entity_presence_condition.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\conditions\\spawner\\spawner_active_condition.gd",
        "file": "data_classes/conditions/spawner/spawner_active_condition.gd"
      },
      {
        "name": "SpawnerAliveCountCondition",
        "base": "Condition",
        "path": "addons\\chroniclenode\\data_classes\\conditions\\spawner\\spawner_alive_count_condition.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\groups\\group_definition.gd",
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
        "path": "addons\\chroniclenode\\runtime_classes\\utility\\effect_text_util.gd",
        "file": "runtime_classes/utility/effect_text_util.gd"
      },
      {
        "name": "TextTokens",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\utility\\text_tokens.gd",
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
        "path": "addons\\chroniclenode\\runtime_classes\\utility\\random_stream.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\value\\bell_curve_value.gd",
        "file": "data_classes/random_styles/value/bell_curve_value.gd"
      },
      {
        "name": "ChanceStyle",
        "base": "RandomStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\chance_style.gd",
        "file": "data_classes/random_styles/chance_style.gd"
      },
      {
        "name": "DiceValue",
        "base": "ValueStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\value\\dice_value.gd",
        "file": "data_classes/random_styles/value/dice_value.gd"
      },
      {
        "name": "EvenCirclePlacement",
        "base": "PlacementStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\placement\\even_circle_placement.gd",
        "file": "data_classes/random_styles/placement/even_circle_placement.gd"
      },
      {
        "name": "FlatRangeValue",
        "base": "ValueStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\value\\flat_range_value.gd",
        "file": "data_classes/random_styles/value/flat_range_value.gd"
      },
      {
        "name": "IndependentChance",
        "base": "ChanceStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\chance\\independent_chance.gd",
        "file": "data_classes/random_styles/chance/independent_chance.gd"
      },
      {
        "name": "NoRepeatPick",
        "base": "PickStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\pick\\no_repeat_pick.gd",
        "file": "data_classes/random_styles/pick/no_repeat_pick.gd"
      },
      {
        "name": "OffSoundVariation",
        "base": "SoundVariation",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\sound\\off_sound_variation.gd",
        "file": "data_classes/random_styles/sound/off_sound_variation.gd"
      },
      {
        "name": "PickStyle",
        "base": "RandomStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\pick_style.gd",
        "file": "data_classes/random_styles/pick_style.gd"
      },
      {
        "name": "PityTimerChance",
        "base": "ChanceStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\chance\\pity_timer_chance.gd",
        "file": "data_classes/random_styles/chance/pity_timer_chance.gd"
      },
      {
        "name": "PlacementStyle",
        "base": "RandomStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\placement_style.gd",
        "file": "data_classes/random_styles/placement_style.gd"
      },
      {
        "name": "PoissonDiskPlacement",
        "base": "PlacementStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\placement\\poisson_disk_placement.gd",
        "file": "data_classes/random_styles/placement/poisson_disk_placement.gd"
      },
      {
        "name": "RandomStyle",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\random_style.gd",
        "file": "data_classes/random_styles/random_style.gd"
      },
      {
        "name": "RandomStyles",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\random_styles.gd",
        "file": "data_classes/random_styles/random_styles.gd"
      },
      {
        "name": "RandomStyleStates",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\random_style_states.gd",
        "file": "data_classes/random_styles/random_style_states.gd"
      },
      {
        "name": "ShuffleBagPick",
        "base": "PickStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\pick\\shuffle_bag_pick.gd",
        "file": "data_classes/random_styles/pick/shuffle_bag_pick.gd"
      },
      {
        "name": "SoftHardPityChance",
        "base": "ChanceStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\chance\\soft_hard_pity_chance.gd",
        "file": "data_classes/random_styles/chance/soft_hard_pity_chance.gd"
      },
      {
        "name": "SoundVariation",
        "base": "RandomStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\sound_variation.gd",
        "file": "data_classes/random_styles/sound_variation.gd"
      },
      {
        "name": "StreakBreakerChance",
        "base": "ChanceStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\chance\\streak_breaker_chance.gd",
        "file": "data_classes/random_styles/chance/streak_breaker_chance.gd"
      },
      {
        "name": "TruePrdChance",
        "base": "ChanceStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\chance\\true_prd_chance.gd",
        "file": "data_classes/random_styles/chance/true_prd_chance.gd"
      },
      {
        "name": "UniformPick",
        "base": "PickStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\pick\\uniform_pick.gd",
        "file": "data_classes/random_styles/pick/uniform_pick.gd"
      },
      {
        "name": "ValueStyle",
        "base": "RandomStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\value_style.gd",
        "file": "data_classes/random_styles/value_style.gd"
      },
      {
        "name": "WeightedPick",
        "base": "PickStyle",
        "path": "addons\\chroniclenode\\data_classes\\random_styles\\pick\\weighted_pick.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\time_styles\\time_style.gd",
        "file": "data_classes/time_styles/time_style.gd"
      },
      {
        "name": "TimeStyles",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\time_styles\\time_styles.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\stats\\formulas\\calculation_formula.gd",
        "file": "data_classes/stats/formulas/calculation_formula.gd"
      },
      {
        "name": "FlatCalculationFormula",
        "base": "CalculationFormula",
        "path": "addons\\chroniclenode\\data_classes\\stats\\formulas\\flat_calculation_formula.gd",
        "file": "data_classes/stats/formulas/flat_calculation_formula.gd"
      },
      {
        "name": "HyperbolicCalculationFormula",
        "base": "CalculationFormula",
        "path": "addons\\chroniclenode\\data_classes\\stats\\formulas\\hyperbolic_calculation_formula.gd",
        "file": "data_classes/stats/formulas/hyperbolic_calculation_formula.gd"
      },
      {
        "name": "LinearCalculationFormula",
        "base": "CalculationFormula",
        "path": "addons\\chroniclenode\\data_classes\\stats\\formulas\\linear_calculation_formula.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\stats\\formula_context.gd",
        "file": "data_classes/stats/formula_context.gd"
      },
      {
        "name": "FormulaPipeline",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\stats\\formulas\\formula_pipeline.gd",
        "file": "data_classes/stats/formulas/formula_pipeline.gd"
      },
      {
        "name": "LevelScaling",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\stats\\formulas\\level_scaling.gd",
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
        "path": "addons\\chroniclenode\\data_classes\\stats\\diminishing_returns\\diminishing_returns.gd",
        "file": "data_classes/stats/diminishing_returns/diminishing_returns.gd"
      },
      {
        "name": "DrawnCurveDiminishingReturns",
        "base": "DiminishingReturns",
        "path": "addons\\chroniclenode\\data_classes\\stats\\diminishing_returns\\drawn_curve_diminishing_returns.gd",
        "file": "data_classes/stats/diminishing_returns/drawn_curve_diminishing_returns.gd"
      },
      {
        "name": "SoftCapDiminishingReturns",
        "base": "DiminishingReturns",
        "path": "addons\\chroniclenode\\data_classes\\stats\\diminishing_returns\\soft_cap_diminishing_returns.gd",
        "file": "data_classes/stats/diminishing_returns/soft_cap_diminishing_returns.gd"
      }
    ]
  }
]
