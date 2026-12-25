// Written by scripts/scan-classes.mjs from the addon: the classes of the Editor system.
export const groups = [
  {
    "text": "Editor base",
    "slug": "base",
    "classes": [
      {
        "name": "EditorFileList",
        "base": "VBoxContainer",
        "file": "editor_components/editors/editor_files_list.gd"
      },
      {
        "name": "GameEditorMainView",
        "base": "PanelContainer",
        "file": "editor_components/main/game_editor_main.gd"
      },
      {
        "name": "MainToolbar",
        "base": "HFlowContainer",
        "file": "editor_components/main/main_toolbar.gd"
      },
      {
        "name": "ResourceEditor",
        "base": "Control",
        "file": "editor_components/editors/resource_editor.gd"
      }
    ]
  },
  {
    "text": "Ability and effect editors",
    "slug": "abilities",
    "classes": [
      {
        "name": "AbilityBranches",
        "base": "RefCounted",
        "file": "editor_components/editors/abilities/ability_page/ability_branches.gd"
      },
      {
        "name": "AbilityBranchForm",
        "base": "VBoxContainer",
        "file": "editor_components/editors/abilities/ability_page/ability_branch_form.gd"
      },
      {
        "name": "AbilityEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/abilities/ability_editor.gd"
      },
      {
        "name": "AbilityEffectForm",
        "base": "VBoxContainer",
        "file": "editor_components/editors/abilities/ability_page/ability_effect_form.gd"
      },
      {
        "name": "AbilityOutline",
        "base": "VBoxContainer",
        "file": "editor_components/editors/abilities/ability_page/ability_outline.gd"
      },
      {
        "name": "AbilityStepForm",
        "base": "VBoxContainer",
        "file": "editor_components/editors/abilities/ability_page/ability_step_form.gd"
      },
      {
        "name": "CompositeEffectProperties",
        "base": "EffectPropertiesBase",
        "file": "editor_components/editors/abilities/effect_properties/composite_effect_properties.gd"
      },
      {
        "name": "ConnectionCreationDialog",
        "base": "AcceptDialog",
        "file": "editor_components/editors/abilities/skill_tree/connection_creation_dialog.gd"
      },
      {
        "name": "EffectDynamicPropertyPanel",
        "base": "VBoxContainer",
        "file": "editor_components/editors/abilities/effect_properties/effect_dynamic_property_panel.gd"
      },
      {
        "name": "EffectEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/abilities/effect_editor.gd"
      },
      {
        "name": "EffectPropertiesBase",
        "base": "Control",
        "file": "editor_components/editors/abilities/effect_properties/effect_properties.gd"
      },
      {
        "name": "EffectsTreeEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/abilities/effect_tree/effects_tree_editor.gd"
      },
      {
        "name": "SkillConnectionPropertiesEditor",
        "base": "ScrollContainer",
        "file": "editor_components/editors/abilities/skill_tree/skill_connection_properties_editor.gd"
      },
      {
        "name": "SkillNodeManager",
        "base": "RefCounted",
        "file": "editor_components/editors/abilities/skill_tree/skill_node_manager.gd"
      },
      {
        "name": "SkillNodePropertiesEditor",
        "base": "ScrollContainer",
        "file": "editor_components/editors/abilities/skill_tree/skill_node_properties_editor.gd"
      },
      {
        "name": "SkillNodeVisual",
        "base": "Control",
        "file": "editor_components/editors/abilities/skill_tree/skill_node_editor_visual.gd"
      },
      {
        "name": "SkillPointPoolsManagerDialog",
        "base": "AcceptDialog",
        "file": "editor_components/editors/abilities/skill_tree/skill_point_pools_manager_dialog.gd"
      },
      {
        "name": "SkillTreeCanvas",
        "base": "Control",
        "file": "editor_components/editors/abilities/skill_tree/skill_tree_canvas.gd"
      },
      {
        "name": "SkillTreeEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/abilities/skill_tree_editor.gd"
      },
      {
        "name": "TargetStrategyDynamicPanel",
        "base": "VBoxContainer",
        "file": "editor_components/editors/abilities/ability_properties/target_strategy_properties.gd"
      },
      {
        "name": "ToggleGroupsResource",
        "base": "Resource",
        "file": "editor_components/editors/abilities/ability_properties/toggle_groups_resource.gd"
      },
      {
        "name": "UseStrategyDynamicPanel",
        "base": "VBoxContainer",
        "file": "editor_components/editors/abilities/ability_properties/use_strategy_properties.gd"
      }
    ]
  },
  {
    "text": "Asset editors",
    "slug": "assets",
    "classes": [
      {
        "name": "AnimationDatabaseEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/animation_database_editor.gd"
      },
      {
        "name": "AnimationFolderContextMenu",
        "base": "PopupMenu",
        "file": "editor_components/editors/assets/animation/animation_folder_context_menu.gd"
      },
      {
        "name": "AnimationPackageTree",
        "base": "Tree",
        "file": "editor_components/editors/assets/animation/animation_package_tree_manager.gd"
      },
      {
        "name": "AssetPreviewHeader",
        "base": "PanelContainer",
        "file": "editor_components/editors/assets/asset_preview_header.gd"
      },
      {
        "name": "AudioDatabaseEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/audio_database_editor.gd"
      },
      {
        "name": "BuildSizeEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/build_size_editor.gd"
      },
      {
        "name": "CorePackageEditor",
        "base": "ScrollContainer",
        "file": "editor_components/editors/assets/animation/core_package_editor.gd"
      },
      {
        "name": "FoliageEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/foliage_editor.gd"
      },
      {
        "name": "IconDatabaseEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/icon_database_editor.gd"
      },
      {
        "name": "ImportProfilesPanel",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/import_profiles_panel.gd"
      },
      {
        "name": "InteractableScenesEditor",
        "base": "SceneListEditor",
        "file": "editor_components/editors/assets/interactable_scenes_editor.gd"
      },
      {
        "name": "MeshDatabaseEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/mesh_database_editor.gd"
      },
      {
        "name": "SceneListEditor",
        "base": "HSplitContainer",
        "file": "editor_components/editors/assets/scene_list_editor.gd"
      },
      {
        "name": "ScenePointsTools",
        "base": "HSplitContainer",
        "file": "editor_components/editors/assets/scene_points_tools.gd"
      },
      {
        "name": "SkeletonsEditor",
        "base": "SceneListEditor",
        "file": "editor_components/editors/assets/skeletons_editor.gd"
      },
      {
        "name": "TextureStreamingPanel",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/texture_streaming_panel.gd"
      },
      {
        "name": "VFXDatabaseEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/vfx_database_editor.gd"
      },
      {
        "name": "WeaponMeshTools",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/weapon_mesh_tools.gd"
      },
      {
        "name": "WeaponProfileEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/assets/weapon_profile_editor.gd"
      },
      {
        "name": "WorldAssetsEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/assets/world_assets_editor.gd"
      }
    ]
  },
  {
    "text": "Behavior editors",
    "slug": "behavior",
    "classes": [
      {
        "name": "BaseAttackLogicEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/behavior/behavior_trees/attack_logic_editor.gd"
      },
      {
        "name": "CombatActionParts",
        "base": "Node",
        "file": "editor_components/editors/behavior/behavior_trees/combat_action_parts.gd"
      },
      {
        "name": "CombatPhaseEditor",
        "base": "PanelContainer",
        "file": "editor_components/editors/behavior/combat_phase_editor.gd"
      },
      {
        "name": "CombatReactionEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/behavior/behavior_trees/combat_reaction_editor.gd"
      },
      {
        "name": "ConversationChatGraphNode",
        "base": "GraphNode",
        "file": "editor_components/editors/behavior/conversations/conversation_chat_graph_node.gd"
      },
      {
        "name": "ConversationDiceRollGraphNode",
        "base": "GraphNode",
        "file": "editor_components/editors/behavior/conversations/conversation_dice_roll_graph_node.gd"
      },
      {
        "name": "ConversationEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/behavior/conversation_editor.gd"
      },
      {
        "name": "ConversationGraphEditor",
        "base": "GraphEdit",
        "file": "editor_components/editors/behavior/conversations/conversation_graph_editor.gd"
      },
      {
        "name": "ConversationResponseGraphNode",
        "base": "GraphNode",
        "file": "editor_components/editors/behavior/conversations/conversation_response_graph_node.gd"
      },
      {
        "name": "ConversationStartGraphNode",
        "base": "GraphNode",
        "file": "editor_components/editors/behavior/conversations/conversation_start_graph_node.gd"
      },
      {
        "name": "FactionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/behavior/faction_editor.gd"
      },
      {
        "name": "ModularBehaviorScriptEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/behavior/modular_behavior_script_editor.gd"
      },
      {
        "name": "ModularCombatScriptEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/behavior/modualr_combat_script_editor.gd"
      },
      {
        "name": "PriorityAttackLogicEditor",
        "base": "BaseAttackLogicEditor",
        "file": "editor_components/editors/behavior/behavior_trees/priority_attack_logic_editor.gd"
      },
      {
        "name": "ReactionsTree",
        "base": "Tree",
        "file": "editor_components/editors/behavior/behavior_trees/schedule_reactions_tree.gd"
      },
      {
        "name": "RequirementGraphNode",
        "base": "GraphNode",
        "file": "editor_components/editors/behavior/conversations/requirement_graph_node.gd"
      },
      {
        "name": "SchedulesTree",
        "base": "Tree",
        "file": "editor_components/editors/behavior/behavior_trees/schedule_tree.gd"
      },
      {
        "name": "TacticalAttackLogicEditor",
        "base": "BaseAttackLogicEditor",
        "file": "editor_components/editors/behavior/behavior_trees/tactical_attack_logic_editor.gd"
      },
      {
        "name": "TasksTree",
        "base": "Tree",
        "file": "editor_components/editors/behavior/behavior_trees/tasks_tree.gd"
      },
      {
        "name": "TimelineAttackLogicEditor",
        "base": "BaseAttackLogicEditor",
        "file": "editor_components/editors/behavior/behavior_trees/timeline_attack_logic_editor.gd"
      }
    ]
  },
  {
    "text": "Entity editors",
    "slug": "entities",
    "classes": [
      {
        "name": "ActionBarLayoutFields",
        "base": "VBoxContainer",
        "file": "editor_components/editors/entities/action_bar_layout_fields.gd"
      },
      {
        "name": "CharacterEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/entities/character_editor.gd"
      },
      {
        "name": "EmotesEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/entities/emotes_editor.gd"
      },
      {
        "name": "EntityAbilitiesEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/entities/property_editors/abilities_component_editor.gd"
      },
      {
        "name": "InteractableDefinitionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/entities/interactable_editor.gd"
      },
      {
        "name": "InteractionEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/interactions/interactions_editor.gd"
      },
      {
        "name": "MountEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/entities/mount_editor.gd"
      },
      {
        "name": "NpcEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/entities/npc_editor.gd"
      },
      {
        "name": "PlayerClassEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/entities/player_class_editor.gd"
      },
      {
        "name": "PlayerClassLevelRewardEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/entities/property_editors/level_reward_editor.gd"
      },
      {
        "name": "SkillTreeListEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/entities/property_editors/skill_tree_list_editor.gd"
      },
      {
        "name": "StarterEquipmentEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/entities/property_editors/starter_equipment_editor.gd"
      },
      {
        "name": "StatsDataEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/entities/property_editors/stats_data_editor.gd"
      },
      {
        "name": "TemplateSection",
        "base": "VBoxContainer",
        "file": "editor_components/editors/entities/property_editors/template_section.gd"
      }
    ]
  },
  {
    "text": "Equipment definition editors",
    "slug": "equipment-definitions",
    "classes": [
      {
        "name": "ArmorClassDefinitionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/equipment_definitions/armor_class_editor.gd"
      },
      {
        "name": "EquipmentSlotDefinitionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/equipment_definitions/equipment_slot_editor.gd"
      },
      {
        "name": "EquipmentTypeDefinitionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/equipment_definitions/equipment_type_editor.gd"
      },
      {
        "name": "QualityEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/equipment_definitions/quality_editor.gd"
      },
      {
        "name": "SetBonusDefinitionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/equipment_definitions/set_bonus_editor.gd"
      },
      {
        "name": "SocketDefinitionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/equipment_definitions/socket_editor.gd"
      },
      {
        "name": "WeaponClassDefinitionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/equipment_definitions/weapon_class_editor.gd"
      },
      {
        "name": "WeaponTypeProperties",
        "base": "VBoxContainer",
        "file": "editor_components/editors/equipment_definitions/weapon_type_properties.gd"
      }
    ]
  },
  {
    "text": "Event and quest editors",
    "slug": "events",
    "classes": [
      {
        "name": "EventEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/events/events_editor.gd"
      },
      {
        "name": "EventTreeBuilder",
        "base": "TreeBuilder",
        "file": "editor_components/editors/events/tree_builders/event_tree_builder.gd"
      },
      {
        "name": "GlobalVariablesEditor",
        "base": "MarginContainer",
        "file": "editor_components/editors/events/global_variables_editor.gd"
      },
      {
        "name": "LettersEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/events/letters_editor.gd"
      },
      {
        "name": "LetterTreeBuilder",
        "base": "TreeBuilder",
        "file": "editor_components/editors/events/tree_builders/letter_tree_builder.gd"
      },
      {
        "name": "QuestEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/events/quests_editor.gd"
      },
      {
        "name": "QuestLineEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/events/questline_editor.gd"
      },
      {
        "name": "QuestLineTreeBuilder",
        "base": "TreeBuilder",
        "file": "editor_components/editors/events/tree_builders/questline_tree_builder.gd"
      },
      {
        "name": "QuestTreeBuilder",
        "base": "TreeBuilder",
        "file": "editor_components/editors/events/tree_builders/quest_tree_builder.gd"
      },
      {
        "name": "TreeBuilder",
        "base": "MarginContainer",
        "file": "editor_components/editors/events/tree_builders/tree_builder.gd"
      },
      {
        "name": "TreeBuilderUtils",
        "base": "RefCounted",
        "file": "editor_components/editors/events/tree_builders/tree_builder_utility.gd"
      }
    ]
  },
  {
    "text": "Item editors",
    "slug": "items",
    "classes": [
      {
        "name": "AffixesEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/items/affixes_editor.gd"
      },
      {
        "name": "CraftingRecipeEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/items/crafting_recipe_editor.gd"
      },
      {
        "name": "CraftSchoolEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/items/craft_school_editor.gd"
      },
      {
        "name": "CurrencyDefinitionEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/items/currency_definition_editor.gd"
      },
      {
        "name": "EquipmentGenerationFields",
        "base": "VBoxContainer",
        "file": "editor_components/editors/items/item_properties/equipment_generation_fields.gd"
      },
      {
        "name": "InventoryStyleEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/items/inventory_style_editor.gd"
      },
      {
        "name": "ItemConsumableEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_consumable_editor.gd"
      },
      {
        "name": "ItemEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/items/item_editor.gd"
      },
      {
        "name": "ItemEnchantScrollEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_enchant_scroll_editor.gd"
      },
      {
        "name": "ItemEquipmentEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_equipment_editor.gd"
      },
      {
        "name": "ItemEquipmentMeshEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_equipment_mesh_editor.gd"
      },
      {
        "name": "ItemMaterialEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_material_editor.gd"
      },
      {
        "name": "ItemOnUseEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_on_use_editor.gd"
      },
      {
        "name": "ItemQuestEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_quest_editor.gd"
      },
      {
        "name": "ItemReadableEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_readable_editor.gd"
      },
      {
        "name": "ItemSocketableEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_socketable_editor.gd"
      },
      {
        "name": "ItemWeaponEditor",
        "base": "Control",
        "file": "editor_components/editors/items/item_properties/item_weapon_editor.gd"
      },
      {
        "name": "LootLevelSourceFields",
        "base": "RefCounted",
        "file": "editor_components/editors/items/loot_level_source_fields.gd"
      },
      {
        "name": "LootRulesFields",
        "base": "VBoxContainer",
        "file": "editor_components/editors/items/loot_rules_fields.gd"
      },
      {
        "name": "LootTableEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/items/loot_table_editor.gd"
      },
      {
        "name": "LootTableInlineFields",
        "base": "VBoxContainer",
        "file": "editor_components/editors/items/loot_table_inline_fields.gd"
      },
      {
        "name": "SkillFields",
        "base": "RefCounted",
        "file": "editor_components/editors/items/skill_fields.gd"
      },
      {
        "name": "TrainerEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/items/trainer_editor.gd"
      },
      {
        "name": "VendorEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/items/vendor_editor.gd"
      }
    ]
  },
  {
    "text": "Settings editors",
    "slug": "settings",
    "classes": [
      {
        "name": "CharacterCreationConfigEditor",
        "base": "ConfigEditor",
        "file": "editor_components/editors/settings/character_creation_config_editor.gd"
      },
      {
        "name": "ChatEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/chat_editor.gd"
      },
      {
        "name": "CollisionLayerEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/collision_layer_editor.gd"
      },
      {
        "name": "ConfigEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/config_editor.gd"
      },
      {
        "name": "DeathCurrencyLossEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/death_currency_loss_editor.gd"
      },
      {
        "name": "GameplayConfigEditor",
        "base": "ConfigEditor",
        "file": "editor_components/editors/settings/gameplay_config_editor.gd"
      },
      {
        "name": "InterfaceOverviewPanel",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/interface_overview_panel.gd"
      },
      {
        "name": "ItemBudgetEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/item_budget_editor.gd"
      },
      {
        "name": "KillExperienceEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/kill_experience_editor.gd"
      },
      {
        "name": "KillFalloffEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/kill_falloff_editor.gd"
      },
      {
        "name": "LevelGapEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/level_gap_editor.gd"
      },
      {
        "name": "LocalizationEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/localization_editor.gd"
      },
      {
        "name": "LogicSettingsControl",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/logic_settings_control.gd"
      },
      {
        "name": "MapIconsPanel",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/map_icons_panel.gd"
      },
      {
        "name": "SettingsEditor",
        "base": "ConfigEditor",
        "file": "editor_components/editors/settings/settings_editor.gd"
      },
      {
        "name": "SettingsSection",
        "base": "RefCounted",
        "file": "editor_components/editors/settings/settings_section.gd"
      },
      {
        "name": "TerrainConfigEditor",
        "base": "ConfigEditor",
        "file": "editor_components/editors/settings/terrain_config_editor.gd"
      },
      {
        "name": "TerrainLevelsEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/terrain_levels_editor.gd"
      },
      {
        "name": "UISettingsEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/settings/ui_settings_editor.gd"
      }
    ]
  },
  {
    "text": "Stat editors",
    "slug": "stats",
    "classes": [
      {
        "name": "CalculationList",
        "base": "VBoxContainer",
        "file": "editor_components/editors/stats/stats_properties/calculation_list.gd"
      },
      {
        "name": "CalculationsEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/stats/calculations_editor.gd"
      },
      {
        "name": "FormulaGraph",
        "base": "Control",
        "file": "editor_components/editors/stats/stats_properties/formula_graph.gd"
      },
      {
        "name": "GrowthEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/stats/stats_properties/growth_editor.gd"
      },
      {
        "name": "GrowthOverridesEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/stats/stats_properties/growth_overrides_editor.gd"
      },
      {
        "name": "GrowthProfilePicker",
        "base": "OptionButton",
        "file": "editor_components/editors/stats/stats_properties/growth_profile_picker.gd"
      },
      {
        "name": "GrowthProfilesEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/stats/growth_profiles_editor.gd"
      },
      {
        "name": "ImmunityDefinitionsEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/stats/immunity_editor.gd"
      },
      {
        "name": "PoolStatsEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/stats/pool_stats_editor.gd"
      },
      {
        "name": "ProficienciesEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/stats/proficiencies_editor.gd"
      },
      {
        "name": "StatClassScanner",
        "base": "RefCounted",
        "file": "editor_components/editors/stats/stats_properties/stat_class_scanner.gd"
      },
      {
        "name": "StatEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/stats/stat_editor.gd"
      },
      {
        "name": "StatEffectPropertyEditor",
        "base": "PanelContainer",
        "file": "editor_components/editors/stats/stats_properties/stat_effect_property_editor.gd"
      },
      {
        "name": "StatGroupsEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/stats/stat_groups_editor.gd"
      },
      {
        "name": "StatPropertyFields",
        "base": "RefCounted",
        "file": "editor_components/editors/stats/stats_properties/stat_property_fields.gd"
      },
      {
        "name": "StatusEffectsEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/stats/status_effects_editor.gd"
      },
      {
        "name": "TriggerTagsEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/stats/trigger_tags_editor.gd"
      }
    ]
  },
  {
    "text": "World editors",
    "slug": "world",
    "classes": [
      {
        "name": "AlbumTrackForm",
        "base": "ConfigForm",
        "file": "editor_components/editors/world/album_track_form.gd"
      },
      {
        "name": "ConfigEditorBase",
        "base": "ResourceEditor",
        "file": "editor_components/editors/world/config_editor_base.gd"
      },
      {
        "name": "ConfigForm",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/config_form.gd"
      },
      {
        "name": "CustomMapCheck",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/custom_map_check.gd"
      },
      {
        "name": "DetileSlider",
        "base": "HBoxContainer",
        "file": "editor_components/editors/world/detile_slider.gd"
      },
      {
        "name": "EnvironmentConfigEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/world/environment_config_editor.gd"
      },
      {
        "name": "MapStyleEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/map_style_editor.gd"
      },
      {
        "name": "ResourceListEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/config_editors/resource_list_editor.gd"
      },
      {
        "name": "ShelterWeatherSoundForm",
        "base": "ConfigForm",
        "file": "editor_components/editors/world/shelter_weather_sound_form.gd"
      },
      {
        "name": "SkyConfigEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/world/sky_config_editor.gd"
      },
      {
        "name": "SoundAlbumEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/world/sound_album_editor.gd"
      },
      {
        "name": "SpawnTablesEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/world/spawn_tables_editor.gd"
      },
      {
        "name": "SunConfigEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/world/sun_config_editor.gd"
      },
      {
        "name": "TerrainDetilePreview",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/terrain_detile_preview.gd"
      },
      {
        "name": "TerrainTextureEditor",
        "base": "ResourceEditor",
        "file": "editor_components/editors/world/terrain_texture_editor.gd"
      },
      {
        "name": "TimeConfigEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/world/time_config_editor.gd"
      },
      {
        "name": "UniquesDatabaseEditor",
        "base": "Control",
        "file": "editor_components/editors/world/uniques_database_editor.gd"
      },
      {
        "name": "WeatherEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/world/weather_editor.gd"
      },
      {
        "name": "WeatherEffectEntryForm",
        "base": "ConfigForm",
        "file": "editor_components/editors/world/weather_effect_entry_form.gd"
      },
      {
        "name": "WeatherPreview",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/weather_preview.gd"
      },
      {
        "name": "WeatherTableEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/world/weather_table_editor.gd"
      },
      {
        "name": "WeatherTableEntryForm",
        "base": "ConfigForm",
        "file": "editor_components/editors/world/weather_table_entry_form.gd"
      },
      {
        "name": "WorldDatabaseEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/world_database_editor.gd"
      },
      {
        "name": "WorldFlyingSection",
        "base": "FoldableContainer",
        "file": "editor_components/editors/world/world_flying_section.gd"
      },
      {
        "name": "WorldGroundSection",
        "base": "FoldableContainer",
        "file": "editor_components/editors/world/world_ground_section.gd"
      },
      {
        "name": "WorldMapDiscoverySection",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/world_map_discovery_section.gd"
      },
      {
        "name": "WorldMapLabelsSection",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/world_map_labels_section.gd"
      },
      {
        "name": "WorldMapMarkersSection",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/world_map_markers_section.gd"
      },
      {
        "name": "WorldMapStyleSection",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/world_map_style_section.gd"
      },
      {
        "name": "WorldTravelSection",
        "base": "VBoxContainer",
        "file": "editor_components/editors/world/world_travel_section.gd"
      },
      {
        "name": "WorldZonesSection",
        "base": "FoldableContainer",
        "file": "editor_components/editors/world/world_zones_section.gd"
      }
    ]
  },
  {
    "text": "Audio editors",
    "slug": "audio",
    "classes": [
      {
        "name": "DynamicMusicEditor",
        "base": "ConfigEditorBase",
        "file": "editor_components/editors/audio/dynamic_music_editor.gd"
      },
      {
        "name": "DynamicMusicPreview",
        "base": "VBoxContainer",
        "file": "editor_components/editors/audio/dynamic_music_preview.gd"
      },
      {
        "name": "EntityVoiceEditor",
        "base": "VBoxContainer",
        "file": "editor_components/editors/audio/entity_voice_editor.gd"
      },
      {
        "name": "MusicChoiceForm",
        "base": "ConfigForm",
        "file": "editor_components/editors/audio/music_choice_form.gd"
      },
      {
        "name": "MusicLayerForm",
        "base": "ConfigForm",
        "file": "editor_components/editors/audio/music_layer_form.gd"
      },
      {
        "name": "MusicPartForm",
        "base": "MusicChoiceForm",
        "file": "editor_components/editors/audio/music_part_form.gd"
      },
      {
        "name": "MusicStateForm",
        "base": "MusicChoiceForm",
        "file": "editor_components/editors/audio/music_state_form.gd"
      },
      {
        "name": "MusicStingerForm",
        "base": "ConfigForm",
        "file": "editor_components/editors/audio/music_stinger_form.gd"
      },
      {
        "name": "MusicTransitionForm",
        "base": "MusicChoiceForm",
        "file": "editor_components/editors/audio/music_transition_form.gd"
      }
    ]
  },
  {
    "text": "Viewport tools",
    "slug": "viewport-tools",
    "classes": [
      {
        "name": "AudioProfileBox",
        "base": "VBoxContainer",
        "file": "editor_components/3d_scene_tools/audio_profile_box.gd"
      },
      {
        "name": "AxisHandles",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/axis_handles.gd"
      },
      {
        "name": "BehaviorCheck",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/behavior/behavior_check.gd"
      },
      {
        "name": "BehaviorEditing",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/behavior/behavior_editing.gd"
      },
      {
        "name": "BehaviorGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "file": "editor_components/3d_scene_tools/behavior/behavior_gizmo.gd"
      },
      {
        "name": "BehaviorPanel",
        "base": "VBoxContainer",
        "file": "editor_components/3d_scene_tools/behavior/behavior_panel.gd"
      },
      {
        "name": "BehaviorRoute",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/behavior/behavior_route.gd"
      },
      {
        "name": "BehaviorTemplates",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/behavior/behavior_templates.gd"
      },
      {
        "name": "BehaviorTimeStrip",
        "base": "Control",
        "file": "editor_components/3d_scene_tools/behavior/behavior_time_strip.gd"
      },
      {
        "name": "BehaviorTool",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/behavior/behavior_tool.gd"
      },
      {
        "name": "ConditionIdInspectorPlugin",
        "base": "EditorInspectorPlugin",
        "file": "editor_components/inspector_plugins/condition_id_inspector_plugin.gd"
      },
      {
        "name": "EntityDataPropertyEditor",
        "base": "EditorProperty",
        "file": "editor_components/inspector_plugins/entity_data_property_editor.gd"
      },
      {
        "name": "EnvironmentBar",
        "base": "PanelContainer",
        "file": "editor_components/3d_scene_tools/environment_bar.gd"
      },
      {
        "name": "EnvironmentTool",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/environment_tool.gd"
      },
      {
        "name": "IdCatalogPropertyEditor",
        "base": "EditorProperty",
        "file": "editor_components/inspector_plugins/id_catalog_property_editor.gd"
      },
      {
        "name": "LocalBranchTree",
        "base": "EventTreeBuilder",
        "file": "editor_components/3d_scene_tools/local_events/local_branch_tree.gd"
      },
      {
        "name": "LocalEventCheck",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/local_events/local_event_check.gd"
      },
      {
        "name": "LocalEventEditing",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/local_events/local_event_editing.gd"
      },
      {
        "name": "LocalEventGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "file": "editor_components/3d_scene_tools/local_events/local_event_gizmo.gd"
      },
      {
        "name": "LocalEventPalette",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/local_events/local_event_palette.gd"
      },
      {
        "name": "LocalEventPanel",
        "base": "VBoxContainer",
        "file": "editor_components/3d_scene_tools/local_events/local_event_panel.gd"
      },
      {
        "name": "LocalEventTool",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/local_events/local_event_tool.gd"
      },
      {
        "name": "ModularEquipmentTypeTagPropertyEditor",
        "base": "EditorProperty",
        "file": "editor_components/inspector_plugins/modular_equipment_type_tag_property_editor.gd"
      },
      {
        "name": "MovementPresetBar",
        "base": "HBoxContainer",
        "file": "editor_components/3d_scene_tools/movement_preset_bar.gd"
      },
      {
        "name": "MovementVolumeGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "file": "editor_components/3d_scene_tools/movement_volume_gizmo.gd"
      },
      {
        "name": "PlacedPickGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "file": "editor_components/3d_scene_tools/placed_pick_gizmo.gd"
      },
      {
        "name": "RandomStyleInspectorPlugin",
        "base": "EditorInspectorPlugin",
        "file": "editor_components/inspector_plugins/random_style_inspector_plugin.gd"
      },
      {
        "name": "RiverEditBar",
        "base": "PanelContainer",
        "file": "editor_components/3d_scene_tools/river_edit_bar.gd"
      },
      {
        "name": "RiverEditing",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/river_editing.gd"
      },
      {
        "name": "RiverGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "file": "editor_components/3d_scene_tools/river_gizmo.gd"
      },
      {
        "name": "RiverTool",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/river_tool.gd"
      },
      {
        "name": "SFXSelectionPropertyEditor",
        "base": "EditorProperty",
        "file": "editor_components/inspector_plugins/sfx_selection_property_editor.gd"
      },
      {
        "name": "ShaderParameterBox",
        "base": "VBoxContainer",
        "file": "editor_components/3d_scene_tools/shader_parameter_box.gd"
      },
      {
        "name": "TimeStyleInspectorPlugin",
        "base": "EditorInspectorPlugin",
        "file": "editor_components/inspector_plugins/time_style_inspector_plugin.gd"
      },
      {
        "name": "UniqueObjectInspectorPlugin",
        "base": "EditorInspectorPlugin",
        "file": "editor_components/inspector_plugins/unique_object_inspector_plugin.gd"
      },
      {
        "name": "VolumeShapeGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "file": "editor_components/3d_scene_tools/volume_shape_gizmo.gd"
      },
      {
        "name": "WorldTestLauncher",
        "base": "RefCounted",
        "file": "editor_components/3d_scene_tools/world_test_launcher.gd"
      }
    ]
  },
  {
    "text": "Catalogs",
    "slug": "catalogs",
    "classes": [
      {
        "name": "GridCatalog",
        "base": "ConfirmationDialog",
        "file": "editor_components/catalogs/grid_catalog.gd"
      },
      {
        "name": "IconCatalog",
        "base": "GridCatalog",
        "file": "editor_components/catalogs/icon_catalog.gd"
      },
      {
        "name": "IconWidget",
        "base": "Control",
        "file": "editor_components/catalogs/icon_widget.gd"
      },
      {
        "name": "ListCatalog",
        "base": "ConfirmationDialog",
        "file": "editor_components/catalogs/list_catalog.gd"
      },
      {
        "name": "MeshCatalog",
        "base": "GridCatalog",
        "file": "editor_components/catalogs/mesh_catalog.gd"
      },
      {
        "name": "ObjectWidget",
        "base": "Control",
        "file": "editor_components/catalogs/object_widget.gd"
      }
    ]
  },
  {
    "text": "Dialogs",
    "slug": "dialogs",
    "classes": [
      {
        "name": "AnimationSelectionDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/animation_dialogs/animation_selection_dialog.gd"
      },
      {
        "name": "ArrayParameterPopup",
        "base": "ParameterPopupBase",
        "file": "editor_components/dialogs/parameters_popups/parameter_array_popup.gd"
      },
      {
        "name": "BBCodeTextEditor",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/bbcode_text_editor/bbcode_text_editor.gd"
      },
      {
        "name": "BehaviorTemplateDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/behavior_template_dialog.gd"
      },
      {
        "name": "BoolParameterPopup",
        "base": "ParameterPopupBase",
        "file": "editor_components/dialogs/parameters_popups/parameter_bool_popup.gd"
      },
      {
        "name": "ConditionalEditDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/conditional_edit_dialog.gd"
      },
      {
        "name": "CreateEntityDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/create_resource_dialogs/create_entity_dialog.gd"
      },
      {
        "name": "CreateResourceDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/create_resource_dialogs/create_resource_dialog.gd"
      },
      {
        "name": "CurrencySelectionDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/currency_selection_dialog.gd"
      },
      {
        "name": "EffectTypeSelectionDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/create_resource_dialogs/effect_type_selection_dialog.gd"
      },
      {
        "name": "EncounterActionEditDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/encounter_action_edit_dialog.gd"
      },
      {
        "name": "EncounterConditionEditDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/encounter_condition_edit_dialog.gd"
      },
      {
        "name": "EncounterReactionEditDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/encounter_reaction_edit_dialog.gd"
      },
      {
        "name": "EventTypeSelectionDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/event_dialogs/event_type_selection_dialog.gd"
      },
      {
        "name": "EventTypeSelector",
        "base": "VBoxContainer",
        "file": "editor_components/dialogs/event_dialogs/event_type_selector.gd"
      },
      {
        "name": "FloatParameterPopup",
        "base": "ParameterPopupBase",
        "file": "editor_components/dialogs/parameters_popups/parameter_float_popup.gd"
      },
      {
        "name": "InteractionSelectionDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/interaction_selection_dialog.gd"
      },
      {
        "name": "IntParameterPopup",
        "base": "ParameterPopupBase",
        "file": "editor_components/dialogs/parameters_popups/parameter_int_popup.gd"
      },
      {
        "name": "LootEntryConfigDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/loot_entry_dialog/loot_entry_config_dialog.gd"
      },
      {
        "name": "NewScheduleDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/new_schedule_dialog.gd"
      },
      {
        "name": "OptionsParameterPopup",
        "base": "ParameterPopupBase",
        "file": "editor_components/dialogs/parameters_popups/parameter_options_popup.gd"
      },
      {
        "name": "ParameterPopupBase",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/parameters_popups/parameter_popup_base.gd"
      },
      {
        "name": "QuestObjectiveConfigurationPopup",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/event_dialogs/quest_objective_selection_popup.gd"
      },
      {
        "name": "QuestSelectionDialog",
        "base": "Window",
        "file": "editor_components/dialogs/event_dialogs/quest_selection_popup.gd"
      },
      {
        "name": "ReputationLevelDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/reputation_level_dialog.gd"
      },
      {
        "name": "ResponseStatePopup",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/response_state_dialog.gd"
      },
      {
        "name": "SaveTemplateDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/save_template_dialog.gd"
      },
      {
        "name": "ScheduleEditDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/schedule_edit_dialog.gd"
      },
      {
        "name": "SetBonusSelectionDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/set_bonus_selection_dialog.gd"
      },
      {
        "name": "SFXSelectionDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/sfx_dialogs/sfx_selection_dialog.gd"
      },
      {
        "name": "ShapeConfigDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/shape_dialogs/shape_config_dialog.gd"
      },
      {
        "name": "SocketSelectionDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/socket_selection_dialog.gd"
      },
      {
        "name": "StringParameterPopup",
        "base": "ParameterPopupBase",
        "file": "editor_components/dialogs/parameters_popups/parameter_string_popup.gd"
      },
      {
        "name": "TrackSelectionDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/audio_dialogs/track_selection_dialog.gd"
      },
      {
        "name": "UnifiedResourceDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/unified_resource_dialog.gd"
      },
      {
        "name": "VariablePopup",
        "base": "Window",
        "file": "editor_components/dialogs/event_dialogs/variable_popup.gd"
      },
      {
        "name": "Vector2ParameterPopup",
        "base": "ParameterPopupBase",
        "file": "editor_components/dialogs/parameters_popups/parameter_vector2_popup.gd"
      },
      {
        "name": "Vector3ParameterPopup",
        "base": "ParameterPopupBase",
        "file": "editor_components/dialogs/parameters_popups/parameter_vector3_popup.gd"
      },
      {
        "name": "VendorItemSlotDialog",
        "base": "AcceptDialog",
        "file": "editor_components/dialogs/vendor_item_slot_dialog.gd"
      },
      {
        "name": "VFXSelectionBeamProperties",
        "base": "VFXSelectionPropertyPanel",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_beam_property_panel.gd"
      },
      {
        "name": "VFXSelectionDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_dialog.gd"
      },
      {
        "name": "VFXSelectionEnchantProperties",
        "base": "VFXSelectionPropertyPanel",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_enchant_property_panel.gd"
      },
      {
        "name": "VFXSelectionLoopProperties",
        "base": "VFXSelectionPropertyPanel",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_loop_property_panel.gd"
      },
      {
        "name": "VFXSelectionMaterialProperties",
        "base": "VFXSelectionPropertyPanel",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_material_property_panel.gd"
      },
      {
        "name": "VFXSelectionOneShotProperties",
        "base": "VFXSelectionPropertyPanel",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_one_shot_property_panel.gd"
      },
      {
        "name": "VFXSelectionPathProperties",
        "base": "VFXSelectionPropertyPanel",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_path_property_panel.gd"
      },
      {
        "name": "VFXSelectionPropertyPanel",
        "base": "VBoxContainer",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_property_panel.gd"
      },
      {
        "name": "VFXSelectionTelegraphProperties",
        "base": "VFXSelectionPropertyPanel",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_telegraph_property_panel.gd"
      },
      {
        "name": "VFXSelectionTransformationProperties",
        "base": "VFXSelectionPropertyPanel",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_transformation_property_panel.gd"
      },
      {
        "name": "ZonePickerButton",
        "base": "Button",
        "file": "editor_components/dialogs/zone_dialogs/zone_picker_button.gd"
      },
      {
        "name": "ZoneSelectionDialog",
        "base": "ConfirmationDialog",
        "file": "editor_components/dialogs/zone_dialogs/zone_selection_dialog.gd"
      }
    ]
  },
  {
    "text": "Property controls",
    "slug": "factory",
    "classes": [
      {
        "name": "AssetViewport3D",
        "base": "VBoxContainer",
        "file": "editor_components/controls/asset_viewport_3d.gd"
      },
      {
        "name": "AxisGizmo3D",
        "base": "Node3D",
        "file": "editor_components/controls/axis_gizmo_3d.gd"
      },
      {
        "name": "BBCodeTextControl",
        "base": "VBoxContainer",
        "file": "editor_components/factory/bbcode_text_control.gd"
      },
      {
        "name": "ColorField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/color_field.gd"
      },
      {
        "name": "ConfigField",
        "base": "HBoxContainer",
        "file": "editor_components/controls/config_fields/config_field.gd"
      },
      {
        "name": "CurveEditorControl",
        "base": "VBoxContainer",
        "file": "editor_components/curve_editor/curve_editor_control.gd"
      },
      {
        "name": "DatabaseArrayControl",
        "base": "VBoxContainer",
        "file": "editor_components/factory/database_array_control.gd"
      },
      {
        "name": "DatabaseIdField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/database_id_field.gd"
      },
      {
        "name": "DatabaseOptionButton",
        "base": "OptionButton",
        "file": "editor_components/factory/database_option_button.gd"
      },
      {
        "name": "DatabaseResourceButton",
        "base": "HBoxContainer",
        "file": "editor_components/factory/database_resource_button.gd"
      },
      {
        "name": "DynamicDictionaryEditor",
        "base": "VBoxContainer",
        "file": "editor_components/factory/dynamic_dictionary_editor.gd"
      },
      {
        "name": "ExperiencePerLevelEditor",
        "base": "VBoxContainer",
        "file": "editor_components/factory/experiance_per_level_editor.gd"
      },
      {
        "name": "FilePathField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/file_path_field.gd"
      },
      {
        "name": "HeldSelectionField",
        "base": "HBoxContainer",
        "file": "editor_components/controls/held_selection_field.gd"
      },
      {
        "name": "IdMultiSelect",
        "base": "VBoxContainer",
        "file": "editor_components/controls/id_multi_select.gd"
      },
      {
        "name": "IdPickField",
        "base": "HBoxContainer",
        "file": "editor_components/controls/id_pick_field.gd"
      },
      {
        "name": "InteractionFields",
        "base": "RefCounted",
        "file": "editor_components/controls/interaction_fields.gd"
      },
      {
        "name": "MapIconPicker",
        "base": "HBoxContainer",
        "file": "editor_components/controls/map_icon_picker.gd"
      },
      {
        "name": "MeshRotationField",
        "base": "VBoxContainer",
        "file": "editor_components/controls/config_fields/mesh_rotation_field.gd"
      },
      {
        "name": "MovementVFXFields",
        "base": "FoldableContainer",
        "file": "editor_components/controls/movement_vfx_fields.gd"
      },
      {
        "name": "NamePickerField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/name_picker_field.gd"
      },
      {
        "name": "NeverMovesFields",
        "base": "VBoxContainer",
        "file": "editor_components/controls/never_moves_fields.gd"
      },
      {
        "name": "NumberField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/number_field.gd"
      },
      {
        "name": "OptionField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/option_field.gd"
      },
      {
        "name": "PagesEditor",
        "base": "VBoxContainer",
        "file": "editor_components/controls/pages_editor.gd"
      },
      {
        "name": "PartPickField",
        "base": "HBoxContainer",
        "file": "editor_components/controls/part_pick_field.gd"
      },
      {
        "name": "PathListField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/path_list_field.gd"
      },
      {
        "name": "PropertyFactory",
        "base": "RefCounted",
        "file": "editor_components/factory/property_factory.gd"
      },
      {
        "name": "PropertyUIFactory",
        "base": "RefCounted",
        "file": "editor_components/factory/property_control_node_factory.gd"
      },
      {
        "name": "QuestGiverVFXFields",
        "base": "FoldableContainer",
        "file": "editor_components/controls/quest_giver_vfx_fields.gd"
      },
      {
        "name": "RandomStyleField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/random_style_field.gd"
      },
      {
        "name": "ResourceField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/resource_field.gd"
      },
      {
        "name": "ResourceFields",
        "base": "VBoxContainer",
        "file": "editor_components/controls/resource_fields.gd"
      },
      {
        "name": "SoundSourceField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/sound_source_field.gd"
      },
      {
        "name": "SpeechLineField",
        "base": "VBoxContainer",
        "file": "editor_components/controls/speech_line_field.gd"
      },
      {
        "name": "SpeechLineWindow",
        "base": "AcceptDialog",
        "file": "editor_components/controls/speech_line_window.gd"
      },
      {
        "name": "SpinDrag",
        "base": "RefCounted",
        "file": "editor_components/factory/spin_drag.gd"
      },
      {
        "name": "TelegraphNote",
        "base": "Label",
        "file": "editor_components/controls/telegraph_note.gd"
      },
      {
        "name": "TextField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/text_field.gd"
      },
      {
        "name": "TimeStyleField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/time_style_field.gd"
      },
      {
        "name": "ToggleField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/toggle_field.gd"
      },
      {
        "name": "Vector2Control",
        "base": "HBoxContainer",
        "file": "editor_components/factory/vector_2_control.gd"
      },
      {
        "name": "Vector3Control",
        "base": "HBoxContainer",
        "file": "editor_components/factory/vector_3_control.gd"
      },
      {
        "name": "Vector3Field",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/vector3_field.gd"
      },
      {
        "name": "VfxNameField",
        "base": "ConfigField",
        "file": "editor_components/controls/config_fields/vfx_name_field.gd"
      },
      {
        "name": "VFXPreview",
        "base": "VBoxContainer",
        "file": "editor_components/controls/vfx_preview.gd"
      }
    ]
  },
  {
    "text": "Managers and utilities",
    "slug": "tools",
    "classes": [
      {
        "name": "AbilityRecipe",
        "base": "RefCounted",
        "file": "editor_components/utility/recipes/ability_recipe.gd"
      },
      {
        "name": "AnimationPropertyMapper",
        "base": "RefCounted",
        "file": "editor_components/utility/animation_property_mapper.gd"
      },
      {
        "name": "BeamRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/beam_recipe.gd"
      },
      {
        "name": "BoltBurstRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/bolt_burst_recipe.gd"
      },
      {
        "name": "BossStrikesRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/boss_strikes_recipe.gd"
      },
      {
        "name": "BuildSizeReport",
        "base": "RefCounted",
        "file": "editor_components/utility/build_size_report.gd"
      },
      {
        "name": "ChanceField",
        "base": "RefCounted",
        "file": "editor_components/utility/chance_field.gd"
      },
      {
        "name": "ChargeRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/charge_recipe.gd"
      },
      {
        "name": "ComboRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/combo_recipe.gd"
      },
      {
        "name": "DatabaseFileActions",
        "base": "RefCounted",
        "file": "editor_components/utility/database_file_actions.gd"
      },
      {
        "name": "DefinitionParts",
        "base": "RefCounted",
        "file": "editor_components/utility/definition_parts.gd"
      },
      {
        "name": "DialogManager",
        "base": "Node",
        "file": "editor_components/managers/dialog_manager.gd"
      },
      {
        "name": "DocComments",
        "base": "RefCounted",
        "file": "editor_components/utility/doc_comments.gd"
      },
      {
        "name": "DocsLinks",
        "base": "RefCounted",
        "file": "editor_components/utility/docs_links.gd"
      },
      {
        "name": "EditorMessages",
        "base": "RefCounted",
        "file": "editor_components/utility/editor_messages.gd"
      },
      {
        "name": "EditorNavigation",
        "base": "RefCounted",
        "file": "editor_components/utility/editor_navigation.gd"
      },
      {
        "name": "EditorThemeManager",
        "base": "RefCounted",
        "file": "editor_components/managers/ui_theme_manager.gd"
      },
      {
        "name": "EffectAdding",
        "base": "RefCounted",
        "file": "editor_components/utility/effect_adding.gd"
      },
      {
        "name": "EffectSentence",
        "base": "RefCounted",
        "file": "editor_components/utility/effect_sentence.gd"
      },
      {
        "name": "EffectSentenceLabel",
        "base": "Label",
        "file": "editor_components/utility/effect_sentence_label.gd"
      },
      {
        "name": "EffectSummary",
        "base": "RefCounted",
        "file": "editor_components/utility/effect_summary.gd"
      },
      {
        "name": "EffectTraps",
        "base": "RefCounted",
        "file": "editor_components/utility/effect_traps.gd"
      },
      {
        "name": "EffectTypeInfo",
        "base": "RefCounted",
        "file": "editor_components/utility/effect_type_info.gd"
      },
      {
        "name": "EffectUsers",
        "base": "RefCounted",
        "file": "editor_components/utility/effect_users.gd"
      },
      {
        "name": "EffectUtil",
        "base": "RefCounted",
        "file": "editor_components/utility/effects_editor_util.gd"
      },
      {
        "name": "EffectWarnings",
        "base": "RefCounted",
        "file": "editor_components/utility/effect_warnings.gd"
      },
      {
        "name": "EnumOptions",
        "base": "RefCounted",
        "file": "editor_components/utility/enum_options.gd"
      },
      {
        "name": "EventTypeManager",
        "base": "RefCounted",
        "file": "editor_components/managers/event_type_manager.gd"
      },
      {
        "name": "GroundAreaRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/ground_area_recipe.gd"
      },
      {
        "name": "ImportProfileContextMenu",
        "base": "EditorContextMenuPlugin",
        "file": "editor_components/utility/import_profile_context_menu.gd"
      },
      {
        "name": "ImportProfilePlan",
        "base": "RefCounted",
        "file": "editor_components/utility/import_profile_plan.gd"
      },
      {
        "name": "InteractablePoints",
        "base": "ScenePoints",
        "file": "editor_components/utility/interactable_points.gd"
      },
      {
        "name": "InteractableSceneCreator",
        "base": "RefCounted",
        "file": "editor_components/utility/interactable_scene_creator.gd"
      },
      {
        "name": "KeepBox",
        "base": "RefCounted",
        "file": "editor_components/utility/keep_box.gd"
      },
      {
        "name": "LeapSlamRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/leap_slam_recipe.gd"
      },
      {
        "name": "LongNames",
        "base": "RefCounted",
        "file": "editor_components/utility/long_names.gd"
      },
      {
        "name": "ParamFields",
        "base": "RefCounted",
        "file": "editor_components/utility/param_fields.gd"
      },
      {
        "name": "PlacedThings",
        "base": "RefCounted",
        "file": "editor_components/utility/placed_things.gd"
      },
      {
        "name": "PopupLibrary",
        "base": "RefCounted",
        "file": "editor_components/utility/popup_library.gd"
      },
      {
        "name": "ProjectileRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/projectile_recipe.gd"
      },
      {
        "name": "ProjectSetupUtility",
        "base": "RefCounted",
        "file": "editor_components/utility/project_setup_utility.gd"
      },
      {
        "name": "PropertyRowHelp",
        "base": "RefCounted",
        "file": "editor_components/utility/property_row_help.gd"
      },
      {
        "name": "PropertySelectorRegistry",
        "base": "RefCounted",
        "file": "editor_components/utility/property_selector_registry.gd"
      },
      {
        "name": "QuietLine",
        "base": "PanelContainer",
        "file": "editor_components/utility/quiet_line.gd"
      },
      {
        "name": "RangeHint",
        "base": "RefCounted",
        "file": "editor_components/utility/range_hint.gd"
      },
      {
        "name": "RecordMentions",
        "base": "RefCounted",
        "file": "editor_components/utility/record_mentions.gd"
      },
      {
        "name": "ResourceHistory",
        "base": "RefCounted",
        "file": "editor_components/utility/resource_history.gd"
      },
      {
        "name": "ResourceManager",
        "base": "RefCounted",
        "file": "editor_components/managers/resource_manager.gd"
      },
      {
        "name": "ResourcePropertyForm",
        "base": "RefCounted",
        "file": "editor_components/utility/resource_property_form.gd"
      },
      {
        "name": "RPGShapeUtility",
        "base": "RefCounted",
        "file": "editor_components/utility/rpg_shape_utils.gd"
      },
      {
        "name": "SaveSoon",
        "base": "Node",
        "file": "editor_components/utility/save_soon.gd"
      },
      {
        "name": "ScenePoints",
        "base": "RefCounted",
        "file": "editor_components/utility/scene_points.gd"
      },
      {
        "name": "ShareSlider",
        "base": "Control",
        "file": "editor_components/utility/share_slider.gd"
      },
      {
        "name": "SkeletonPoints",
        "base": "ScenePoints",
        "file": "editor_components/utility/skeleton_points.gd"
      },
      {
        "name": "SkeletonSceneConverter",
        "base": "RefCounted",
        "file": "editor_components/utility/skeleton_scene_converter.gd"
      },
      {
        "name": "StackingBurstRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/stacking_burst_recipe.gd"
      },
      {
        "name": "StanceRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/stance_recipe.gd"
      },
      {
        "name": "StandingFields",
        "base": "RefCounted",
        "file": "editor_components/utility/standing_fields.gd"
      },
      {
        "name": "SummonRecipe",
        "base": "AbilityRecipe",
        "file": "editor_components/utility/recipes/summon_recipe.gd"
      },
      {
        "name": "TerrainSourceImports",
        "base": "RefCounted",
        "file": "editor_components/utility/terrain_source_imports.gd"
      },
      {
        "name": "TextureStreamingScan",
        "base": "RefCounted",
        "file": "editor_components/utility/texture_streaming_scan.gd"
      },
      {
        "name": "TimeStyleDebugger",
        "base": "EditorDebuggerPlugin",
        "file": "editor_components/utility/time_style_debugger.gd"
      },
      {
        "name": "ToolbarIcons",
        "base": "RefCounted",
        "file": "editor_components/utility/toolbar_icons.gd"
      },
      {
        "name": "TypeChange",
        "base": "RefCounted",
        "file": "editor_components/utility/type_change.gd"
      },
      {
        "name": "UndoKeys",
        "base": "RefCounted",
        "file": "editor_components/utility/undo_keys.gd"
      },
      {
        "name": "UsedAssets",
        "base": "RefCounted",
        "file": "editor_components/utility/used_assets.gd"
      },
      {
        "name": "WarningsStrip",
        "base": "VBoxContainer",
        "file": "editor_components/utility/warnings_strip.gd"
      },
      {
        "name": "WorldSceneValidator",
        "base": "RefCounted",
        "file": "editor_components/utility/world_scene_validator.gd"
      }
    ]
  }
]
