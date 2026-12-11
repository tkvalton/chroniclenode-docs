// Written by scripts/scan-classes.mjs from the addon: the classes of the Editor system.
export const groups = [
  {
    "text": "Editor base",
    "slug": "base",
    "classes": [
      {
        "name": "EditorFileList",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\editor_files_list.gd",
        "file": "editor_components/editors/editor_files_list.gd"
      },
      {
        "name": "GameEditorMainView",
        "base": "PanelContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\main\\game_editor_main.gd",
        "file": "editor_components/main/game_editor_main.gd"
      },
      {
        "name": "MainToolbar",
        "base": "HBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\main\\main_toolbar.gd",
        "file": "editor_components/main/main_toolbar.gd"
      },
      {
        "name": "ResourceEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\resource_editor.gd",
        "file": "editor_components/editors/resource_editor.gd"
      }
    ]
  },
  {
    "text": "Ability and effect editors",
    "slug": "abilities",
    "classes": [
      {
        "name": "AbilityEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\ability_editor.gd",
        "file": "editor_components/editors/abilities/ability_editor.gd"
      },
      {
        "name": "ComboStepsEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\ability_properties\\combo_steps_editor.gd",
        "file": "editor_components/editors/abilities/ability_properties/combo_steps_editor.gd"
      },
      {
        "name": "CompositeEffectProperties",
        "base": "EffectPropertiesBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\effect_properties\\composite_effect_properties.gd",
        "file": "editor_components/editors/abilities/effect_properties/composite_effect_properties.gd"
      },
      {
        "name": "ConnectionCreationDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\skill_tree\\connection_creation_dialog.gd",
        "file": "editor_components/editors/abilities/skill_tree/connection_creation_dialog.gd"
      },
      {
        "name": "EffectDynamicPropertyPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\effect_properties\\effect_dynamic_property_panel.gd",
        "file": "editor_components/editors/abilities/effect_properties/effect_dynamic_property_panel.gd"
      },
      {
        "name": "EffectEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\effect_editor.gd",
        "file": "editor_components/editors/abilities/effect_editor.gd"
      },
      {
        "name": "EffectPropertiesBase",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\effect_properties\\effect_properties.gd",
        "file": "editor_components/editors/abilities/effect_properties/effect_properties.gd"
      },
      {
        "name": "EffectsTreeEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\effect_tree\\effects_tree_editor.gd",
        "file": "editor_components/editors/abilities/effect_tree/effects_tree_editor.gd"
      },
      {
        "name": "SkillConnectionPropertiesEditor",
        "base": "ScrollContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\skill_tree\\skill_connection_properties_editor.gd",
        "file": "editor_components/editors/abilities/skill_tree/skill_connection_properties_editor.gd"
      },
      {
        "name": "SkillNodeManager",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\skill_tree\\skill_node_manager.gd",
        "file": "editor_components/editors/abilities/skill_tree/skill_node_manager.gd"
      },
      {
        "name": "SkillNodePropertiesEditor",
        "base": "ScrollContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\skill_tree\\skill_node_properties_editor.gd",
        "file": "editor_components/editors/abilities/skill_tree/skill_node_properties_editor.gd"
      },
      {
        "name": "SkillNodeVisual",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\skill_tree\\skill_node_editor_visual.gd",
        "file": "editor_components/editors/abilities/skill_tree/skill_node_editor_visual.gd"
      },
      {
        "name": "SkillPointPoolsManagerDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\skill_tree\\skill_point_pools_manager_dialog.gd",
        "file": "editor_components/editors/abilities/skill_tree/skill_point_pools_manager_dialog.gd"
      },
      {
        "name": "SkillTreeCanvas",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\skill_tree\\skill_tree_canvas.gd",
        "file": "editor_components/editors/abilities/skill_tree/skill_tree_canvas.gd"
      },
      {
        "name": "SkillTreeEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\skill_tree_editor.gd",
        "file": "editor_components/editors/abilities/skill_tree_editor.gd"
      },
      {
        "name": "TargetStrategyDynamicPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\ability_properties\\target_strategy_properties.gd",
        "file": "editor_components/editors/abilities/ability_properties/target_strategy_properties.gd"
      },
      {
        "name": "TierEffectsEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\ability_properties\\tier_effects_editor.gd",
        "file": "editor_components/editors/abilities/ability_properties/tier_effects_editor.gd"
      },
      {
        "name": "ToggleGroupsResource",
        "base": "Resource",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\ability_properties\\toggle_groups_resource.gd",
        "file": "editor_components/editors/abilities/ability_properties/toggle_groups_resource.gd"
      },
      {
        "name": "UseStrategyDynamicPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\abilities\\ability_properties\\use_strategy_properties.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\animation_database_editor.gd",
        "file": "editor_components/editors/assets/animation_database_editor.gd"
      },
      {
        "name": "AnimationFolderContextMenu",
        "base": "PopupMenu",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\animation\\animation_folder_context_menu.gd",
        "file": "editor_components/editors/assets/animation/animation_folder_context_menu.gd"
      },
      {
        "name": "AnimationPackageTree",
        "base": "Tree",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\animation\\animation_package_tree_manager.gd",
        "file": "editor_components/editors/assets/animation/animation_package_tree_manager.gd"
      },
      {
        "name": "AssetPreviewHeader",
        "base": "PanelContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\asset_preview_header.gd",
        "file": "editor_components/editors/assets/asset_preview_header.gd"
      },
      {
        "name": "AudioDatabaseEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\audio_database_editor.gd",
        "file": "editor_components/editors/assets/audio_database_editor.gd"
      },
      {
        "name": "BuildSizeEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\build_size_editor.gd",
        "file": "editor_components/editors/assets/build_size_editor.gd"
      },
      {
        "name": "CorePackageEditor",
        "base": "ScrollContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\animation\\core_package_editor.gd",
        "file": "editor_components/editors/assets/animation/core_package_editor.gd"
      },
      {
        "name": "FoliageEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\foliage_editor.gd",
        "file": "editor_components/editors/assets/foliage_editor.gd"
      },
      {
        "name": "IconDatabaseEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\icon_database_editor.gd",
        "file": "editor_components/editors/assets/icon_database_editor.gd"
      },
      {
        "name": "InteractableScenesEditor",
        "base": "SceneListEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\interactable_scenes_editor.gd",
        "file": "editor_components/editors/assets/interactable_scenes_editor.gd"
      },
      {
        "name": "MeshDatabaseEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\mesh_database_editor.gd",
        "file": "editor_components/editors/assets/mesh_database_editor.gd"
      },
      {
        "name": "SceneListEditor",
        "base": "HSplitContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\scene_list_editor.gd",
        "file": "editor_components/editors/assets/scene_list_editor.gd"
      },
      {
        "name": "ScenePointsTools",
        "base": "HSplitContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\scene_points_tools.gd",
        "file": "editor_components/editors/assets/scene_points_tools.gd"
      },
      {
        "name": "SkeletonsEditor",
        "base": "SceneListEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\skeletons_editor.gd",
        "file": "editor_components/editors/assets/skeletons_editor.gd"
      },
      {
        "name": "TextureStreamingPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\texture_streaming_panel.gd",
        "file": "editor_components/editors/assets/texture_streaming_panel.gd"
      },
      {
        "name": "VFXDatabaseEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\vfx_database_editor.gd",
        "file": "editor_components/editors/assets/vfx_database_editor.gd"
      },
      {
        "name": "WeaponMeshTools",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\weapon_mesh_tools.gd",
        "file": "editor_components/editors/assets/weapon_mesh_tools.gd"
      },
      {
        "name": "WeaponProfileEditor",
        "base": "ConfigEditorBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\weapon_profile_editor.gd",
        "file": "editor_components/editors/assets/weapon_profile_editor.gd"
      },
      {
        "name": "WorldAssetsEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\assets\\world_assets_editor.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\behavior_trees\\attack_logic_editor.gd",
        "file": "editor_components/editors/behavior/behavior_trees/attack_logic_editor.gd"
      },
      {
        "name": "CombatPhaseEditor",
        "base": "PanelContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\combat_phase_editor.gd",
        "file": "editor_components/editors/behavior/combat_phase_editor.gd"
      },
      {
        "name": "CombatReactionEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\behavior_trees\\combat_reaction_editor.gd",
        "file": "editor_components/editors/behavior/behavior_trees/combat_reaction_editor.gd"
      },
      {
        "name": "ConversationChatGraphNode",
        "base": "GraphNode",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\conversations\\conversation_chat_graph_node.gd",
        "file": "editor_components/editors/behavior/conversations/conversation_chat_graph_node.gd"
      },
      {
        "name": "ConversationDiceRollGraphNode",
        "base": "GraphNode",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\conversations\\conversation_dice_roll_graph_node.gd",
        "file": "editor_components/editors/behavior/conversations/conversation_dice_roll_graph_node.gd"
      },
      {
        "name": "ConversationEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\conversation_editor.gd",
        "file": "editor_components/editors/behavior/conversation_editor.gd"
      },
      {
        "name": "ConversationGraphEditor",
        "base": "GraphEdit",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\conversations\\conversation_graph_editor.gd",
        "file": "editor_components/editors/behavior/conversations/conversation_graph_editor.gd"
      },
      {
        "name": "ConversationResponseGraphNode",
        "base": "GraphNode",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\conversations\\conversation_response_graph_node.gd",
        "file": "editor_components/editors/behavior/conversations/conversation_response_graph_node.gd"
      },
      {
        "name": "ConversationStartGraphNode",
        "base": "GraphNode",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\conversations\\conversation_start_graph_node.gd",
        "file": "editor_components/editors/behavior/conversations/conversation_start_graph_node.gd"
      },
      {
        "name": "FactionEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\faction_editor.gd",
        "file": "editor_components/editors/behavior/faction_editor.gd"
      },
      {
        "name": "ModularBehaviorScriptEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\modular_behavior_script_editor.gd",
        "file": "editor_components/editors/behavior/modular_behavior_script_editor.gd"
      },
      {
        "name": "ModularCombatScriptEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\modualr_combat_script_editor.gd",
        "file": "editor_components/editors/behavior/modualr_combat_script_editor.gd"
      },
      {
        "name": "PriorityAttackLogicEditor",
        "base": "BaseAttackLogicEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\behavior_trees\\priority_attack_logic_editor.gd",
        "file": "editor_components/editors/behavior/behavior_trees/priority_attack_logic_editor.gd"
      },
      {
        "name": "ReactionsTree",
        "base": "Tree",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\behavior_trees\\schedule_reactions_tree.gd",
        "file": "editor_components/editors/behavior/behavior_trees/schedule_reactions_tree.gd"
      },
      {
        "name": "RequirementGraphNode",
        "base": "GraphNode",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\conversations\\requirement_graph_node.gd",
        "file": "editor_components/editors/behavior/conversations/requirement_graph_node.gd"
      },
      {
        "name": "SchedulesTree",
        "base": "Tree",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\behavior_trees\\schedule_tree.gd",
        "file": "editor_components/editors/behavior/behavior_trees/schedule_tree.gd"
      },
      {
        "name": "TacticalAttackLogicEditor",
        "base": "BaseAttackLogicEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\behavior_trees\\tactical_attack_logic_editor.gd",
        "file": "editor_components/editors/behavior/behavior_trees/tactical_attack_logic_editor.gd"
      },
      {
        "name": "TasksTree",
        "base": "Tree",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\behavior_trees\\tasks_tree.gd",
        "file": "editor_components/editors/behavior/behavior_trees/tasks_tree.gd"
      },
      {
        "name": "TimelineAttackLogicEditor",
        "base": "BaseAttackLogicEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\behavior\\behavior_trees\\timeline_attack_logic_editor.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\action_bar_layout_fields.gd",
        "file": "editor_components/editors/entities/action_bar_layout_fields.gd"
      },
      {
        "name": "CharacterEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\character_editor.gd",
        "file": "editor_components/editors/entities/character_editor.gd"
      },
      {
        "name": "EmotesEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\emotes_editor.gd",
        "file": "editor_components/editors/entities/emotes_editor.gd"
      },
      {
        "name": "EntityAbilitiesEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\property_editors\\abilities_component_editor.gd",
        "file": "editor_components/editors/entities/property_editors/abilities_component_editor.gd"
      },
      {
        "name": "InteractableDefinitionEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\interactable_editor.gd",
        "file": "editor_components/editors/entities/interactable_editor.gd"
      },
      {
        "name": "InteractionEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\interactions\\interactions_editor.gd",
        "file": "editor_components/editors/interactions/interactions_editor.gd"
      },
      {
        "name": "MountEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\mount_editor.gd",
        "file": "editor_components/editors/entities/mount_editor.gd"
      },
      {
        "name": "NpcEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\npc_editor.gd",
        "file": "editor_components/editors/entities/npc_editor.gd"
      },
      {
        "name": "PlayerClassEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\player_class_editor.gd",
        "file": "editor_components/editors/entities/player_class_editor.gd"
      },
      {
        "name": "PlayerClassLevelRewardEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\property_editors\\level_reward_editor.gd",
        "file": "editor_components/editors/entities/property_editors/level_reward_editor.gd"
      },
      {
        "name": "SkillTreeListEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\property_editors\\skill_tree_list_editor.gd",
        "file": "editor_components/editors/entities/property_editors/skill_tree_list_editor.gd"
      },
      {
        "name": "StarterEquipmentEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\property_editors\\starter_equipment_editor.gd",
        "file": "editor_components/editors/entities/property_editors/starter_equipment_editor.gd"
      },
      {
        "name": "StatsDataEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\property_editors\\stats_data_editor.gd",
        "file": "editor_components/editors/entities/property_editors/stats_data_editor.gd"
      },
      {
        "name": "TemplateSection",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\entities\\property_editors\\template_section.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\equipment_definitions\\armor_class_editor.gd",
        "file": "editor_components/editors/equipment_definitions/armor_class_editor.gd"
      },
      {
        "name": "EquipmentSlotDefinitionEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\equipment_definitions\\equipment_slot_editor.gd",
        "file": "editor_components/editors/equipment_definitions/equipment_slot_editor.gd"
      },
      {
        "name": "EquipmentTypeDefinitionEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\equipment_definitions\\equipment_type_editor.gd",
        "file": "editor_components/editors/equipment_definitions/equipment_type_editor.gd"
      },
      {
        "name": "QualityEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\equipment_definitions\\quality_editor.gd",
        "file": "editor_components/editors/equipment_definitions/quality_editor.gd"
      },
      {
        "name": "SetBonusDefinitionEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\equipment_definitions\\set_bonus_editor.gd",
        "file": "editor_components/editors/equipment_definitions/set_bonus_editor.gd"
      },
      {
        "name": "SocketDefinitionEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\equipment_definitions\\socket_editor.gd",
        "file": "editor_components/editors/equipment_definitions/socket_editor.gd"
      },
      {
        "name": "WeaponClassDefinitionEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\equipment_definitions\\weapon_class_editor.gd",
        "file": "editor_components/editors/equipment_definitions/weapon_class_editor.gd"
      },
      {
        "name": "WeaponTypeProperties",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\equipment_definitions\\weapon_type_properties.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\events_editor.gd",
        "file": "editor_components/editors/events/events_editor.gd"
      },
      {
        "name": "EventTreeBuilder",
        "base": "TreeBuilder",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\tree_builders\\event_tree_builder.gd",
        "file": "editor_components/editors/events/tree_builders/event_tree_builder.gd"
      },
      {
        "name": "GlobalVariablesEditor",
        "base": "MarginContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\global_variables_editor.gd",
        "file": "editor_components/editors/events/global_variables_editor.gd"
      },
      {
        "name": "QuestEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\quests_editor.gd",
        "file": "editor_components/editors/events/quests_editor.gd"
      },
      {
        "name": "QuestLineEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\questline_editor.gd",
        "file": "editor_components/editors/events/questline_editor.gd"
      },
      {
        "name": "QuestLineTreeBuilder",
        "base": "TreeBuilder",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\tree_builders\\questline_tree_builder.gd",
        "file": "editor_components/editors/events/tree_builders/questline_tree_builder.gd"
      },
      {
        "name": "QuestTreeBuilder",
        "base": "TreeBuilder",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\tree_builders\\quest_tree_builder.gd",
        "file": "editor_components/editors/events/tree_builders/quest_tree_builder.gd"
      },
      {
        "name": "TreeBuilder",
        "base": "MarginContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\tree_builders\\tree_builder.gd",
        "file": "editor_components/editors/events/tree_builders/tree_builder.gd"
      },
      {
        "name": "TreeBuilderUtils",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\events\\tree_builders\\tree_builder_utility.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\affixes_editor.gd",
        "file": "editor_components/editors/items/affixes_editor.gd"
      },
      {
        "name": "CraftingRecipeEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\crafting_recipe_editor.gd",
        "file": "editor_components/editors/items/crafting_recipe_editor.gd"
      },
      {
        "name": "CraftSchoolEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\craft_school_editor.gd",
        "file": "editor_components/editors/items/craft_school_editor.gd"
      },
      {
        "name": "CurrencyDefinitionEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\currency_definition_editor.gd",
        "file": "editor_components/editors/items/currency_definition_editor.gd"
      },
      {
        "name": "EquipmentGenerationFields",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\equipment_generation_fields.gd",
        "file": "editor_components/editors/items/item_properties/equipment_generation_fields.gd"
      },
      {
        "name": "InventoryStyleEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\inventory_style_editor.gd",
        "file": "editor_components/editors/items/inventory_style_editor.gd"
      },
      {
        "name": "ItemConsumableEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_consumable_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_consumable_editor.gd"
      },
      {
        "name": "ItemEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_editor.gd",
        "file": "editor_components/editors/items/item_editor.gd"
      },
      {
        "name": "ItemEnchantScrollEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_enchant_scroll_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_enchant_scroll_editor.gd"
      },
      {
        "name": "ItemEquipmentEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_equipment_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_equipment_editor.gd"
      },
      {
        "name": "ItemEquipmentMeshEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_equipment_mesh_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_equipment_mesh_editor.gd"
      },
      {
        "name": "ItemMaterialEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_material_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_material_editor.gd"
      },
      {
        "name": "ItemOnUseEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_on_use_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_on_use_editor.gd"
      },
      {
        "name": "ItemQuestEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_quest_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_quest_editor.gd"
      },
      {
        "name": "ItemReadableEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_readable_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_readable_editor.gd"
      },
      {
        "name": "ItemSocketableEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_socketable_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_socketable_editor.gd"
      },
      {
        "name": "ItemWeaponEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\item_properties\\item_weapon_editor.gd",
        "file": "editor_components/editors/items/item_properties/item_weapon_editor.gd"
      },
      {
        "name": "LootLevelSourceFields",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\loot_level_source_fields.gd",
        "file": "editor_components/editors/items/loot_level_source_fields.gd"
      },
      {
        "name": "LootRulesFields",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\loot_rules_fields.gd",
        "file": "editor_components/editors/items/loot_rules_fields.gd"
      },
      {
        "name": "LootTableEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\loot_table_editor.gd",
        "file": "editor_components/editors/items/loot_table_editor.gd"
      },
      {
        "name": "LootTableInlineFields",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\loot_table_inline_fields.gd",
        "file": "editor_components/editors/items/loot_table_inline_fields.gd"
      },
      {
        "name": "SkillFields",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\skill_fields.gd",
        "file": "editor_components/editors/items/skill_fields.gd"
      },
      {
        "name": "TrainerEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\trainer_editor.gd",
        "file": "editor_components/editors/items/trainer_editor.gd"
      },
      {
        "name": "VendorEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\items\\vendor_editor.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\character_creation_config_editor.gd",
        "file": "editor_components/editors/settings/character_creation_config_editor.gd"
      },
      {
        "name": "ChatEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\chat_editor.gd",
        "file": "editor_components/editors/settings/chat_editor.gd"
      },
      {
        "name": "CollisionLayerEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\collision_layer_editor.gd",
        "file": "editor_components/editors/settings/collision_layer_editor.gd"
      },
      {
        "name": "ConfigEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\config_editor.gd",
        "file": "editor_components/editors/settings/config_editor.gd"
      },
      {
        "name": "DeathCurrencyLossEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\death_currency_loss_editor.gd",
        "file": "editor_components/editors/settings/death_currency_loss_editor.gd"
      },
      {
        "name": "GameplayConfigEditor",
        "base": "ConfigEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\gameplay_config_editor.gd",
        "file": "editor_components/editors/settings/gameplay_config_editor.gd"
      },
      {
        "name": "InterfaceOverviewPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\interface_overview_panel.gd",
        "file": "editor_components/editors/settings/interface_overview_panel.gd"
      },
      {
        "name": "ItemBudgetEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\item_budget_editor.gd",
        "file": "editor_components/editors/settings/item_budget_editor.gd"
      },
      {
        "name": "KillExperienceEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\kill_experience_editor.gd",
        "file": "editor_components/editors/settings/kill_experience_editor.gd"
      },
      {
        "name": "KillFalloffEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\kill_falloff_editor.gd",
        "file": "editor_components/editors/settings/kill_falloff_editor.gd"
      },
      {
        "name": "LevelGapEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\level_gap_editor.gd",
        "file": "editor_components/editors/settings/level_gap_editor.gd"
      },
      {
        "name": "LocalizationEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\localization_editor.gd",
        "file": "editor_components/editors/settings/localization_editor.gd"
      },
      {
        "name": "LogicSettingsControl",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\logic_settings_control.gd",
        "file": "editor_components/editors/settings/logic_settings_control.gd"
      },
      {
        "name": "MapIconsPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\map_icons_panel.gd",
        "file": "editor_components/editors/settings/map_icons_panel.gd"
      },
      {
        "name": "SettingsEditor",
        "base": "ConfigEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\settings_editor.gd",
        "file": "editor_components/editors/settings/settings_editor.gd"
      },
      {
        "name": "SettingsSection",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\settings_section.gd",
        "file": "editor_components/editors/settings/settings_section.gd"
      },
      {
        "name": "TerrainConfigEditor",
        "base": "ConfigEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\terrain_config_editor.gd",
        "file": "editor_components/editors/settings/terrain_config_editor.gd"
      },
      {
        "name": "TerrainLevelsEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\terrain_levels_editor.gd",
        "file": "editor_components/editors/settings/terrain_levels_editor.gd"
      },
      {
        "name": "UISettingsEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\settings\\ui_settings_editor.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stats_properties\\calculation_list.gd",
        "file": "editor_components/editors/stats/stats_properties/calculation_list.gd"
      },
      {
        "name": "CalculationsEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\calculations_editor.gd",
        "file": "editor_components/editors/stats/calculations_editor.gd"
      },
      {
        "name": "FormulaGraph",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stats_properties\\formula_graph.gd",
        "file": "editor_components/editors/stats/stats_properties/formula_graph.gd"
      },
      {
        "name": "GrowthEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stats_properties\\growth_editor.gd",
        "file": "editor_components/editors/stats/stats_properties/growth_editor.gd"
      },
      {
        "name": "GrowthOverridesEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stats_properties\\growth_overrides_editor.gd",
        "file": "editor_components/editors/stats/stats_properties/growth_overrides_editor.gd"
      },
      {
        "name": "GrowthProfilePicker",
        "base": "OptionButton",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stats_properties\\growth_profile_picker.gd",
        "file": "editor_components/editors/stats/stats_properties/growth_profile_picker.gd"
      },
      {
        "name": "GrowthProfilesEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\growth_profiles_editor.gd",
        "file": "editor_components/editors/stats/growth_profiles_editor.gd"
      },
      {
        "name": "ImmunityDefinitionsEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\immunity_editor.gd",
        "file": "editor_components/editors/stats/immunity_editor.gd"
      },
      {
        "name": "PoolStatsEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\pool_stats_editor.gd",
        "file": "editor_components/editors/stats/pool_stats_editor.gd"
      },
      {
        "name": "ProficienciesEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\proficiencies_editor.gd",
        "file": "editor_components/editors/stats/proficiencies_editor.gd"
      },
      {
        "name": "StatClassScanner",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stats_properties\\stat_class_scanner.gd",
        "file": "editor_components/editors/stats/stats_properties/stat_class_scanner.gd"
      },
      {
        "name": "StatEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stat_editor.gd",
        "file": "editor_components/editors/stats/stat_editor.gd"
      },
      {
        "name": "StatEffectPropertyEditor",
        "base": "PanelContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stats_properties\\stat_effect_property_editor.gd",
        "file": "editor_components/editors/stats/stats_properties/stat_effect_property_editor.gd"
      },
      {
        "name": "StatGroupsEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stat_groups_editor.gd",
        "file": "editor_components/editors/stats/stat_groups_editor.gd"
      },
      {
        "name": "StatPropertyFields",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\stats_properties\\stat_property_fields.gd",
        "file": "editor_components/editors/stats/stats_properties/stat_property_fields.gd"
      },
      {
        "name": "StatusEffectsEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\status_effects_editor.gd",
        "file": "editor_components/editors/stats/status_effects_editor.gd"
      },
      {
        "name": "TriggerTagsEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\stats\\trigger_tags_editor.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\album_track_form.gd",
        "file": "editor_components/editors/world/album_track_form.gd"
      },
      {
        "name": "ConfigEditorBase",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\config_editor_base.gd",
        "file": "editor_components/editors/world/config_editor_base.gd"
      },
      {
        "name": "ConfigForm",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\config_form.gd",
        "file": "editor_components/editors/world/config_form.gd"
      },
      {
        "name": "DetileSlider",
        "base": "HBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\detile_slider.gd",
        "file": "editor_components/editors/world/detile_slider.gd"
      },
      {
        "name": "EnvironmentConfigEditor",
        "base": "ConfigEditorBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\environment_config_editor.gd",
        "file": "editor_components/editors/world/environment_config_editor.gd"
      },
      {
        "name": "ResourceListEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\config_editors\\resource_list_editor.gd",
        "file": "editor_components/editors/world/config_editors/resource_list_editor.gd"
      },
      {
        "name": "ShelterWeatherSoundForm",
        "base": "ConfigForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\shelter_weather_sound_form.gd",
        "file": "editor_components/editors/world/shelter_weather_sound_form.gd"
      },
      {
        "name": "SkyConfigEditor",
        "base": "ConfigEditorBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\sky_config_editor.gd",
        "file": "editor_components/editors/world/sky_config_editor.gd"
      },
      {
        "name": "SoundAlbumEditor",
        "base": "ConfigEditorBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\sound_album_editor.gd",
        "file": "editor_components/editors/world/sound_album_editor.gd"
      },
      {
        "name": "SpawnTablesEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\spawn_tables_editor.gd",
        "file": "editor_components/editors/world/spawn_tables_editor.gd"
      },
      {
        "name": "SunConfigEditor",
        "base": "ConfigEditorBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\sun_config_editor.gd",
        "file": "editor_components/editors/world/sun_config_editor.gd"
      },
      {
        "name": "TerrainDetilePreview",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\terrain_detile_preview.gd",
        "file": "editor_components/editors/world/terrain_detile_preview.gd"
      },
      {
        "name": "TerrainTextureEditor",
        "base": "ResourceEditor",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\terrain_texture_editor.gd",
        "file": "editor_components/editors/world/terrain_texture_editor.gd"
      },
      {
        "name": "TimeConfigEditor",
        "base": "ConfigEditorBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\time_config_editor.gd",
        "file": "editor_components/editors/world/time_config_editor.gd"
      },
      {
        "name": "UniquesDatabaseEditor",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\uniques_database_editor.gd",
        "file": "editor_components/editors/world/uniques_database_editor.gd"
      },
      {
        "name": "WeatherEditor",
        "base": "ConfigEditorBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\weather_editor.gd",
        "file": "editor_components/editors/world/weather_editor.gd"
      },
      {
        "name": "WeatherEffectEntryForm",
        "base": "ConfigForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\weather_effect_entry_form.gd",
        "file": "editor_components/editors/world/weather_effect_entry_form.gd"
      },
      {
        "name": "WeatherPreview",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\weather_preview.gd",
        "file": "editor_components/editors/world/weather_preview.gd"
      },
      {
        "name": "WeatherTableEditor",
        "base": "ConfigEditorBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\weather_table_editor.gd",
        "file": "editor_components/editors/world/weather_table_editor.gd"
      },
      {
        "name": "WeatherTableEntryForm",
        "base": "ConfigForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\weather_table_entry_form.gd",
        "file": "editor_components/editors/world/weather_table_entry_form.gd"
      },
      {
        "name": "WorldDatabaseEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\world_database_editor.gd",
        "file": "editor_components/editors/world/world_database_editor.gd"
      },
      {
        "name": "WorldGroundSection",
        "base": "FoldableContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\world_ground_section.gd",
        "file": "editor_components/editors/world/world_ground_section.gd"
      },
      {
        "name": "WorldZonesSection",
        "base": "FoldableContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\world\\world_zones_section.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\dynamic_music_editor.gd",
        "file": "editor_components/editors/audio/dynamic_music_editor.gd"
      },
      {
        "name": "DynamicMusicPreview",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\dynamic_music_preview.gd",
        "file": "editor_components/editors/audio/dynamic_music_preview.gd"
      },
      {
        "name": "EntityVoiceEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\entity_voice_editor.gd",
        "file": "editor_components/editors/audio/entity_voice_editor.gd"
      },
      {
        "name": "MusicChoiceForm",
        "base": "ConfigForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\music_choice_form.gd",
        "file": "editor_components/editors/audio/music_choice_form.gd"
      },
      {
        "name": "MusicLayerForm",
        "base": "ConfigForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\music_layer_form.gd",
        "file": "editor_components/editors/audio/music_layer_form.gd"
      },
      {
        "name": "MusicPartForm",
        "base": "MusicChoiceForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\music_part_form.gd",
        "file": "editor_components/editors/audio/music_part_form.gd"
      },
      {
        "name": "MusicStateForm",
        "base": "MusicChoiceForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\music_state_form.gd",
        "file": "editor_components/editors/audio/music_state_form.gd"
      },
      {
        "name": "MusicStingerForm",
        "base": "ConfigForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\music_stinger_form.gd",
        "file": "editor_components/editors/audio/music_stinger_form.gd"
      },
      {
        "name": "MusicTransitionForm",
        "base": "MusicChoiceForm",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\editors\\audio\\music_transition_form.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\audio_profile_box.gd",
        "file": "editor_components/3d_scene_tools/audio_profile_box.gd"
      },
      {
        "name": "AxisHandles",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\axis_handles.gd",
        "file": "editor_components/3d_scene_tools/axis_handles.gd"
      },
      {
        "name": "BehaviorCheck",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\behavior\\behavior_check.gd",
        "file": "editor_components/3d_scene_tools/behavior/behavior_check.gd"
      },
      {
        "name": "BehaviorEditing",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\behavior\\behavior_editing.gd",
        "file": "editor_components/3d_scene_tools/behavior/behavior_editing.gd"
      },
      {
        "name": "BehaviorGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\behavior\\behavior_gizmo.gd",
        "file": "editor_components/3d_scene_tools/behavior/behavior_gizmo.gd"
      },
      {
        "name": "BehaviorPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\behavior\\behavior_panel.gd",
        "file": "editor_components/3d_scene_tools/behavior/behavior_panel.gd"
      },
      {
        "name": "BehaviorRoute",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\behavior\\behavior_route.gd",
        "file": "editor_components/3d_scene_tools/behavior/behavior_route.gd"
      },
      {
        "name": "BehaviorTemplates",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\behavior\\behavior_templates.gd",
        "file": "editor_components/3d_scene_tools/behavior/behavior_templates.gd"
      },
      {
        "name": "BehaviorTimeStrip",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\behavior\\behavior_time_strip.gd",
        "file": "editor_components/3d_scene_tools/behavior/behavior_time_strip.gd"
      },
      {
        "name": "BehaviorTool",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\behavior\\behavior_tool.gd",
        "file": "editor_components/3d_scene_tools/behavior/behavior_tool.gd"
      },
      {
        "name": "EntityDataPropertyEditor",
        "base": "EditorProperty",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\inspector_plugins\\entity_data_property_editor.gd",
        "file": "editor_components/inspector_plugins/entity_data_property_editor.gd"
      },
      {
        "name": "EnvironmentBar",
        "base": "PanelContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\environment_bar.gd",
        "file": "editor_components/3d_scene_tools/environment_bar.gd"
      },
      {
        "name": "EnvironmentTool",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\environment_tool.gd",
        "file": "editor_components/3d_scene_tools/environment_tool.gd"
      },
      {
        "name": "IdCatalogPropertyEditor",
        "base": "EditorProperty",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\inspector_plugins\\id_catalog_property_editor.gd",
        "file": "editor_components/inspector_plugins/id_catalog_property_editor.gd"
      },
      {
        "name": "LocalEventCheck",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\local_events\\local_event_check.gd",
        "file": "editor_components/3d_scene_tools/local_events/local_event_check.gd"
      },
      {
        "name": "LocalEventEditing",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\local_events\\local_event_editing.gd",
        "file": "editor_components/3d_scene_tools/local_events/local_event_editing.gd"
      },
      {
        "name": "LocalEventGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\local_events\\local_event_gizmo.gd",
        "file": "editor_components/3d_scene_tools/local_events/local_event_gizmo.gd"
      },
      {
        "name": "LocalEventPalette",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\local_events\\local_event_palette.gd",
        "file": "editor_components/3d_scene_tools/local_events/local_event_palette.gd"
      },
      {
        "name": "LocalEventPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\local_events\\local_event_panel.gd",
        "file": "editor_components/3d_scene_tools/local_events/local_event_panel.gd"
      },
      {
        "name": "LocalEventTool",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\local_events\\local_event_tool.gd",
        "file": "editor_components/3d_scene_tools/local_events/local_event_tool.gd"
      },
      {
        "name": "ModularEquipmentTypeTagPropertyEditor",
        "base": "EditorProperty",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\inspector_plugins\\modular_equipment_type_tag_property_editor.gd",
        "file": "editor_components/inspector_plugins/modular_equipment_type_tag_property_editor.gd"
      },
      {
        "name": "MovementPresetBar",
        "base": "HBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\movement_preset_bar.gd",
        "file": "editor_components/3d_scene_tools/movement_preset_bar.gd"
      },
      {
        "name": "MovementVolumeGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\movement_volume_gizmo.gd",
        "file": "editor_components/3d_scene_tools/movement_volume_gizmo.gd"
      },
      {
        "name": "PlacedPickGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\placed_pick_gizmo.gd",
        "file": "editor_components/3d_scene_tools/placed_pick_gizmo.gd"
      },
      {
        "name": "RiverEditBar",
        "base": "PanelContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\river_edit_bar.gd",
        "file": "editor_components/3d_scene_tools/river_edit_bar.gd"
      },
      {
        "name": "RiverEditing",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\river_editing.gd",
        "file": "editor_components/3d_scene_tools/river_editing.gd"
      },
      {
        "name": "RiverGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\river_gizmo.gd",
        "file": "editor_components/3d_scene_tools/river_gizmo.gd"
      },
      {
        "name": "RiverTool",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\river_tool.gd",
        "file": "editor_components/3d_scene_tools/river_tool.gd"
      },
      {
        "name": "SFXSelectionPropertyEditor",
        "base": "EditorProperty",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\inspector_plugins\\sfx_selection_property_editor.gd",
        "file": "editor_components/inspector_plugins/sfx_selection_property_editor.gd"
      },
      {
        "name": "ShaderParameterBox",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\shader_parameter_box.gd",
        "file": "editor_components/3d_scene_tools/shader_parameter_box.gd"
      },
      {
        "name": "UniqueObjectInspectorPlugin",
        "base": "EditorInspectorPlugin",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\inspector_plugins\\unique_object_inspector_plugin.gd",
        "file": "editor_components/inspector_plugins/unique_object_inspector_plugin.gd"
      },
      {
        "name": "VolumeShapeGizmoPlugin",
        "base": "EditorNode3DGizmoPlugin",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\volume_shape_gizmo.gd",
        "file": "editor_components/3d_scene_tools/volume_shape_gizmo.gd"
      },
      {
        "name": "WorldTestLauncher",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\3d_scene_tools\\world_test_launcher.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\catalogs\\grid_catalog.gd",
        "file": "editor_components/catalogs/grid_catalog.gd"
      },
      {
        "name": "IconCatalog",
        "base": "GridCatalog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\catalogs\\icon_catalog.gd",
        "file": "editor_components/catalogs/icon_catalog.gd"
      },
      {
        "name": "IconWidget",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\catalogs\\icon_widget.gd",
        "file": "editor_components/catalogs/icon_widget.gd"
      },
      {
        "name": "ListCatalog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\catalogs\\list_catalog.gd",
        "file": "editor_components/catalogs/list_catalog.gd"
      },
      {
        "name": "MeshCatalog",
        "base": "GridCatalog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\catalogs\\mesh_catalog.gd",
        "file": "editor_components/catalogs/mesh_catalog.gd"
      },
      {
        "name": "ObjectWidget",
        "base": "Control",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\catalogs\\object_widget.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\animation_dialogs\\animation_selection_dialog.gd",
        "file": "editor_components/dialogs/animation_dialogs/animation_selection_dialog.gd"
      },
      {
        "name": "ArrayParameterPopup",
        "base": "ParameterPopupBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_array_popup.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_array_popup.gd"
      },
      {
        "name": "BBCodeTextEditor",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\bbcode_text_editor\\bbcode_text_editor.gd",
        "file": "editor_components/dialogs/bbcode_text_editor/bbcode_text_editor.gd"
      },
      {
        "name": "BehaviorTemplateDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\behavior_template_dialog.gd",
        "file": "editor_components/dialogs/behavior_template_dialog.gd"
      },
      {
        "name": "BoolParameterPopup",
        "base": "ParameterPopupBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_bool_popup.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_bool_popup.gd"
      },
      {
        "name": "ConditionalEditDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\conditional_edit_dialog.gd",
        "file": "editor_components/dialogs/conditional_edit_dialog.gd"
      },
      {
        "name": "CreateEntityDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\create_resource_dialogs\\create_entity_dialog.gd",
        "file": "editor_components/dialogs/create_resource_dialogs/create_entity_dialog.gd"
      },
      {
        "name": "CreateResourceDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\create_resource_dialogs\\create_resource_dialog.gd",
        "file": "editor_components/dialogs/create_resource_dialogs/create_resource_dialog.gd"
      },
      {
        "name": "CurrencySelectionDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\currency_selection_dialog.gd",
        "file": "editor_components/dialogs/currency_selection_dialog.gd"
      },
      {
        "name": "EffectTypeSelectionDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\create_resource_dialogs\\effect_type_selection_dialog.gd",
        "file": "editor_components/dialogs/create_resource_dialogs/effect_type_selection_dialog.gd"
      },
      {
        "name": "EncounterActionEditDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\encounter_action_edit_dialog.gd",
        "file": "editor_components/dialogs/encounter_action_edit_dialog.gd"
      },
      {
        "name": "EncounterConditionEditDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\encounter_condition_edit_dialog.gd",
        "file": "editor_components/dialogs/encounter_condition_edit_dialog.gd"
      },
      {
        "name": "EncounterReactionEditDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\encounter_reaction_edit_dialog.gd",
        "file": "editor_components/dialogs/encounter_reaction_edit_dialog.gd"
      },
      {
        "name": "EventTypeSelectionDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\event_dialogs\\event_type_selection_dialog.gd",
        "file": "editor_components/dialogs/event_dialogs/event_type_selection_dialog.gd"
      },
      {
        "name": "EventTypeSelector",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\event_dialogs\\event_type_selector.gd",
        "file": "editor_components/dialogs/event_dialogs/event_type_selector.gd"
      },
      {
        "name": "FloatParameterPopup",
        "base": "ParameterPopupBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_float_popup.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_float_popup.gd"
      },
      {
        "name": "InteractionSelectionDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\interaction_selection_dialog.gd",
        "file": "editor_components/dialogs/interaction_selection_dialog.gd"
      },
      {
        "name": "IntParameterPopup",
        "base": "ParameterPopupBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_int_popup.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_int_popup.gd"
      },
      {
        "name": "LootEntryConfigDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\loot_entry_dialog\\loot_entry_config_dialog.gd",
        "file": "editor_components/dialogs/loot_entry_dialog/loot_entry_config_dialog.gd"
      },
      {
        "name": "NewScheduleDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\new_schedule_dialog.gd",
        "file": "editor_components/dialogs/new_schedule_dialog.gd"
      },
      {
        "name": "OptionsParameterPopup",
        "base": "ParameterPopupBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_options_popup.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_options_popup.gd"
      },
      {
        "name": "ParameterPopupBase",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_popup_base.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_popup_base.gd"
      },
      {
        "name": "QuestObjectiveConfigurationPopup",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\event_dialogs\\quest_objective_selection_popup.gd",
        "file": "editor_components/dialogs/event_dialogs/quest_objective_selection_popup.gd"
      },
      {
        "name": "QuestSelectionDialog",
        "base": "Window",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\event_dialogs\\quest_selection_popup.gd",
        "file": "editor_components/dialogs/event_dialogs/quest_selection_popup.gd"
      },
      {
        "name": "ReputationLevelDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\reputation_level_dialog.gd",
        "file": "editor_components/dialogs/reputation_level_dialog.gd"
      },
      {
        "name": "ResponseStatePopup",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\response_state_dialog.gd",
        "file": "editor_components/dialogs/response_state_dialog.gd"
      },
      {
        "name": "SaveTemplateDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\save_template_dialog.gd",
        "file": "editor_components/dialogs/save_template_dialog.gd"
      },
      {
        "name": "ScheduleEditDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\schedule_edit_dialog.gd",
        "file": "editor_components/dialogs/schedule_edit_dialog.gd"
      },
      {
        "name": "SetBonusSelectionDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\set_bonus_selection_dialog.gd",
        "file": "editor_components/dialogs/set_bonus_selection_dialog.gd"
      },
      {
        "name": "SFXSelectionDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\sfx_dialogs\\sfx_selection_dialog.gd",
        "file": "editor_components/dialogs/sfx_dialogs/sfx_selection_dialog.gd"
      },
      {
        "name": "ShapeConfigDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\shape_dialogs\\shape_config_dialog.gd",
        "file": "editor_components/dialogs/shape_dialogs/shape_config_dialog.gd"
      },
      {
        "name": "SocketSelectionDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\socket_selection_dialog.gd",
        "file": "editor_components/dialogs/socket_selection_dialog.gd"
      },
      {
        "name": "StringParameterPopup",
        "base": "ParameterPopupBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_string_popup.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_string_popup.gd"
      },
      {
        "name": "TrackSelectionDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\audio_dialogs\\track_selection_dialog.gd",
        "file": "editor_components/dialogs/audio_dialogs/track_selection_dialog.gd"
      },
      {
        "name": "UnifiedResourceDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\unified_resource_dialog.gd",
        "file": "editor_components/dialogs/unified_resource_dialog.gd"
      },
      {
        "name": "VariablePopup",
        "base": "Window",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\event_dialogs\\variable_popup.gd",
        "file": "editor_components/dialogs/event_dialogs/variable_popup.gd"
      },
      {
        "name": "Vector2ParameterPopup",
        "base": "ParameterPopupBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_vector2_popup.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_vector2_popup.gd"
      },
      {
        "name": "Vector3ParameterPopup",
        "base": "ParameterPopupBase",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\parameters_popups\\parameter_vector3_popup.gd",
        "file": "editor_components/dialogs/parameters_popups/parameter_vector3_popup.gd"
      },
      {
        "name": "VendorItemSlotDialog",
        "base": "AcceptDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vendor_item_slot_dialog.gd",
        "file": "editor_components/dialogs/vendor_item_slot_dialog.gd"
      },
      {
        "name": "VFXSelectionBeamProperties",
        "base": "VFXSelectionPropertyPanel",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_beam_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_beam_property_panel.gd"
      },
      {
        "name": "VFXSelectionDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_dialog.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_dialog.gd"
      },
      {
        "name": "VFXSelectionEnchantProperties",
        "base": "VFXSelectionPropertyPanel",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_enchant_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_enchant_property_panel.gd"
      },
      {
        "name": "VFXSelectionLoopProperties",
        "base": "VFXSelectionPropertyPanel",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_loop_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_loop_property_panel.gd"
      },
      {
        "name": "VFXSelectionMaterialProperties",
        "base": "VFXSelectionPropertyPanel",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_material_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_material_property_panel.gd"
      },
      {
        "name": "VFXSelectionOneShotProperties",
        "base": "VFXSelectionPropertyPanel",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_one_shot_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_one_shot_property_panel.gd"
      },
      {
        "name": "VFXSelectionPathProperties",
        "base": "VFXSelectionPropertyPanel",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_path_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_path_property_panel.gd"
      },
      {
        "name": "VFXSelectionPropertyPanel",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_property_panel.gd"
      },
      {
        "name": "VFXSelectionTelegraphProperties",
        "base": "VFXSelectionPropertyPanel",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_telegraph_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_telegraph_property_panel.gd"
      },
      {
        "name": "VFXSelectionTransformationProperties",
        "base": "VFXSelectionPropertyPanel",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\vfx_dialogs\\vfx_selection_transformation_property_panel.gd",
        "file": "editor_components/dialogs/vfx_dialogs/vfx_selection_transformation_property_panel.gd"
      },
      {
        "name": "ZonePickerButton",
        "base": "Button",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\zone_dialogs\\zone_picker_button.gd",
        "file": "editor_components/dialogs/zone_dialogs/zone_picker_button.gd"
      },
      {
        "name": "ZoneSelectionDialog",
        "base": "ConfirmationDialog",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\dialogs\\zone_dialogs\\zone_selection_dialog.gd",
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
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\asset_viewport_3d.gd",
        "file": "editor_components/controls/asset_viewport_3d.gd"
      },
      {
        "name": "AxisGizmo3D",
        "base": "Node3D",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\axis_gizmo_3d.gd",
        "file": "editor_components/controls/axis_gizmo_3d.gd"
      },
      {
        "name": "BBCodeTextControl",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\bbcode_text_control.gd",
        "file": "editor_components/factory/bbcode_text_control.gd"
      },
      {
        "name": "ColorField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\color_field.gd",
        "file": "editor_components/controls/config_fields/color_field.gd"
      },
      {
        "name": "ConfigField",
        "base": "HBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\config_field.gd",
        "file": "editor_components/controls/config_fields/config_field.gd"
      },
      {
        "name": "CurveEditorControl",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\curve_editor\\curve_editor_control.gd",
        "file": "editor_components/curve_editor/curve_editor_control.gd"
      },
      {
        "name": "DatabaseArrayControl",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\database_array_control.gd",
        "file": "editor_components/factory/database_array_control.gd"
      },
      {
        "name": "DatabaseIdField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\database_id_field.gd",
        "file": "editor_components/controls/config_fields/database_id_field.gd"
      },
      {
        "name": "DatabaseOptionButton",
        "base": "OptionButton",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\database_option_button.gd",
        "file": "editor_components/factory/database_option_button.gd"
      },
      {
        "name": "DatabaseResourceButton",
        "base": "HBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\database_resource_button.gd",
        "file": "editor_components/factory/database_resource_button.gd"
      },
      {
        "name": "DynamicDictionaryEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\dynamic_dictionary_editor.gd",
        "file": "editor_components/factory/dynamic_dictionary_editor.gd"
      },
      {
        "name": "ExperiencePerLevelEditor",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\experiance_per_level_editor.gd",
        "file": "editor_components/factory/experiance_per_level_editor.gd"
      },
      {
        "name": "FilePathField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\file_path_field.gd",
        "file": "editor_components/controls/config_fields/file_path_field.gd"
      },
      {
        "name": "IdMultiSelect",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\id_multi_select.gd",
        "file": "editor_components/controls/id_multi_select.gd"
      },
      {
        "name": "MeshRotationField",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\mesh_rotation_field.gd",
        "file": "editor_components/controls/config_fields/mesh_rotation_field.gd"
      },
      {
        "name": "NamePickerField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\name_picker_field.gd",
        "file": "editor_components/controls/config_fields/name_picker_field.gd"
      },
      {
        "name": "NumberField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\number_field.gd",
        "file": "editor_components/controls/config_fields/number_field.gd"
      },
      {
        "name": "OptionField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\option_field.gd",
        "file": "editor_components/controls/config_fields/option_field.gd"
      },
      {
        "name": "PathListField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\path_list_field.gd",
        "file": "editor_components/controls/config_fields/path_list_field.gd"
      },
      {
        "name": "PropertyFactory",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\property_factory.gd",
        "file": "editor_components/factory/property_factory.gd"
      },
      {
        "name": "PropertyUIFactory",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\property_control_node_factory.gd",
        "file": "editor_components/factory/property_control_node_factory.gd"
      },
      {
        "name": "ResourceField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\resource_field.gd",
        "file": "editor_components/controls/config_fields/resource_field.gd"
      },
      {
        "name": "SoundSourceField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\sound_source_field.gd",
        "file": "editor_components/controls/config_fields/sound_source_field.gd"
      },
      {
        "name": "SpinDrag",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\spin_drag.gd",
        "file": "editor_components/factory/spin_drag.gd"
      },
      {
        "name": "TextField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\text_field.gd",
        "file": "editor_components/controls/config_fields/text_field.gd"
      },
      {
        "name": "ToggleField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\toggle_field.gd",
        "file": "editor_components/controls/config_fields/toggle_field.gd"
      },
      {
        "name": "Vector2Control",
        "base": "HBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\vector_2_control.gd",
        "file": "editor_components/factory/vector_2_control.gd"
      },
      {
        "name": "Vector3Control",
        "base": "HBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\factory\\vector_3_control.gd",
        "file": "editor_components/factory/vector_3_control.gd"
      },
      {
        "name": "Vector3Field",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\vector3_field.gd",
        "file": "editor_components/controls/config_fields/vector3_field.gd"
      },
      {
        "name": "VfxNameField",
        "base": "ConfigField",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\config_fields\\vfx_name_field.gd",
        "file": "editor_components/controls/config_fields/vfx_name_field.gd"
      },
      {
        "name": "VFXPreview",
        "base": "VBoxContainer",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\controls\\vfx_preview.gd",
        "file": "editor_components/controls/vfx_preview.gd"
      }
    ]
  },
  {
    "text": "Managers and utilities",
    "slug": "tools",
    "classes": [
      {
        "name": "AnimationPropertyMapper",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\animation_property_mapper.gd",
        "file": "editor_components/utility/animation_property_mapper.gd"
      },
      {
        "name": "BuildSizeReport",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\build_size_report.gd",
        "file": "editor_components/utility/build_size_report.gd"
      },
      {
        "name": "DialogManager",
        "base": "Node",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\managers\\dialog_manager.gd",
        "file": "editor_components/managers/dialog_manager.gd"
      },
      {
        "name": "DocsLinks",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\docs_links.gd",
        "file": "editor_components/utility/docs_links.gd"
      },
      {
        "name": "EditorThemeManager",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\managers\\ui_theme_manager.gd",
        "file": "editor_components/managers/ui_theme_manager.gd"
      },
      {
        "name": "EffectUtil",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\effects_editor_util.gd",
        "file": "editor_components/utility/effects_editor_util.gd"
      },
      {
        "name": "EnumOptions",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\enum_options.gd",
        "file": "editor_components/utility/enum_options.gd"
      },
      {
        "name": "EventTypeManager",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\managers\\event_type_manager.gd",
        "file": "editor_components/managers/event_type_manager.gd"
      },
      {
        "name": "InteractablePoints",
        "base": "ScenePoints",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\interactable_points.gd",
        "file": "editor_components/utility/interactable_points.gd"
      },
      {
        "name": "InteractableSceneCreator",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\interactable_scene_creator.gd",
        "file": "editor_components/utility/interactable_scene_creator.gd"
      },
      {
        "name": "PopupLibrary",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\popup_library.gd",
        "file": "editor_components/utility/popup_library.gd"
      },
      {
        "name": "ProjectSetupUtility",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\project_setup_utility.gd",
        "file": "editor_components/utility/project_setup_utility.gd"
      },
      {
        "name": "PropertySelectorRegistry",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\property_selector_registry.gd",
        "file": "editor_components/utility/property_selector_registry.gd"
      },
      {
        "name": "ResourceManager",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\managers\\resource_manager.gd",
        "file": "editor_components/managers/resource_manager.gd"
      },
      {
        "name": "ResourcePropertyForm",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\resource_property_form.gd",
        "file": "editor_components/utility/resource_property_form.gd"
      },
      {
        "name": "RPGShapeUtility",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\rpg_shape_utils.gd",
        "file": "editor_components/utility/rpg_shape_utils.gd"
      },
      {
        "name": "ScenePoints",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\scene_points.gd",
        "file": "editor_components/utility/scene_points.gd"
      },
      {
        "name": "SkeletonPoints",
        "base": "ScenePoints",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\skeleton_points.gd",
        "file": "editor_components/utility/skeleton_points.gd"
      },
      {
        "name": "SkeletonSceneConverter",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\skeleton_scene_converter.gd",
        "file": "editor_components/utility/skeleton_scene_converter.gd"
      },
      {
        "name": "TerrainSourceImports",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\terrain_source_imports.gd",
        "file": "editor_components/utility/terrain_source_imports.gd"
      },
      {
        "name": "TextureStreamingScan",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\texture_streaming_scan.gd",
        "file": "editor_components/utility/texture_streaming_scan.gd"
      },
      {
        "name": "ToolbarIcons",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\toolbar_icons.gd",
        "file": "editor_components/utility/toolbar_icons.gd"
      },
      {
        "name": "UsedAssets",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\used_assets.gd",
        "file": "editor_components/utility/used_assets.gd"
      },
      {
        "name": "WorldSceneValidator",
        "base": "RefCounted",
        "path": "C:\\Users\\Rhys\\Documents\\rpg-toolkit\\addons\\chroniclenode\\editor_components\\utility\\world_scene_validator.gd",
        "file": "editor_components/utility/world_scene_validator.gd"
      }
    ]
  }
]
