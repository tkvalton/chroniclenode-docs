// Written by scripts/scan-classes.mjs from the addon: the classes of the User Interface system.
export const groups = [
  {
    "text": "Scenes",
    "slug": "scenes",
    "classes": [
      {
        "name": "CharacterCreationUI",
        "base": "CurrentUI",
        "file": "ui_scenes/menus/character_creation_menu/character_creation_ui.gd"
      },
      {
        "name": "CurrentUI",
        "base": "Control",
        "file": "ui_scenes/current_ui.gd"
      },
      {
        "name": "InGameUI",
        "base": "CurrentUI",
        "file": "ui_scenes/in_game/in_game_ui.gd"
      },
      {
        "name": "LoadingScreen",
        "base": "Control",
        "file": "ui_scenes/loading_screen/loading_screen.gd"
      },
      {
        "name": "MainMenu",
        "base": "CurrentUI",
        "file": "ui_scenes/menus/main/main_menu.gd"
      },
      {
        "name": "SplashScreen",
        "base": "CanvasLayer",
        "file": "ui_scenes/splash_screen/splash_screen.gd"
      }
    ]
  },
  {
    "text": "Nameplates",
    "slug": "nameplates",
    "classes": [
      {
        "name": "FloatingText",
        "base": "Label",
        "file": "ui_scenes/in_game/HUD/components/nameplates/floating_text.gd"
      },
      {
        "name": "Nameplate",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/HUD/components/nameplates/nameplate.gd"
      },
      {
        "name": "NameplateManager",
        "base": "CanvasLayer",
        "file": "ui_scenes/in_game/nameplates_manager.gd"
      },
      {
        "name": "PoolBarUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/HUD/components/nameplates/pool_bar_ui.gd"
      }
    ]
  },
  {
    "text": "HUD",
    "slug": "hud",
    "classes": [
      {
        "name": "ActionBarButton",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/HUD/action_bar/buttons/action_bar_button.gd"
      },
      {
        "name": "ActionBarUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/action_bar/action_bar_ui.gd"
      },
      {
        "name": "Aura",
        "base": "Control",
        "file": "ui_scenes/in_game/HUD/components/auras/aura.gd"
      },
      {
        "name": "BreathBarUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/breath_bar/breath_bar_ui.gd"
      },
      {
        "name": "CastBar",
        "base": "Control",
        "file": "ui_scenes/in_game/HUD/components/cast_bar/cast_bar.gd"
      },
      {
        "name": "ChatBox",
        "base": "ChatViewer",
        "file": "ui_scenes/in_game/HUD/chat_box/chat_box.gd"
      },
      {
        "name": "ChatTab",
        "base": "Resource",
        "file": "ui_scenes/in_game/HUD/chat_box/chat_tab.gd"
      },
      {
        "name": "ChatViewer",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/chat/chat_viewer.gd"
      },
      {
        "name": "CombatLog",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/combat_log/combat_log.gd"
      },
      {
        "name": "CompassUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/compass/compass_ui.gd"
      },
      {
        "name": "DamageMeterUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/damage_meter_ui/damage_meter_ui.gd"
      },
      {
        "name": "DamaterBarUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/damage_meter_ui/damage_bar_ui.gd"
      },
      {
        "name": "ExperienceBar",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/HUD/action_bar/buttons/experiance_bar.gd"
      },
      {
        "name": "FlightEnergyBarUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/flight_energy_bar/flight_energy_bar_ui.gd"
      },
      {
        "name": "HUDUIElement",
        "base": "Control",
        "file": "ui_scenes/in_game/HUD/hud_ui_element.gd"
      },
      {
        "name": "MailMarkUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/mail/mail_mark_ui.gd"
      },
      {
        "name": "MiniMap",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/mini_map/mini_map_ui.gd"
      },
      {
        "name": "MiniMapMarkers",
        "base": "Control",
        "file": "ui_scenes/in_game/HUD/mini_map/mini_map_markers.gd"
      },
      {
        "name": "MiniMenuButton",
        "base": "Control",
        "file": "ui_scenes/in_game/HUD/menu_bar/mini_menu_button_ui.gd"
      },
      {
        "name": "MiniMenuUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/menu_bar/mini_menu_ui.gd"
      },
      {
        "name": "PartyFrame",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/HUD/party_frames/party_frame_ui.gd"
      },
      {
        "name": "PartyFramesUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/party_frames/party_frames_ui.gd"
      },
      {
        "name": "QuestTrackerQuestUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/HUD/quest_tracker/quest_tracker_quest_ui.gd"
      },
      {
        "name": "QuestTrackerQuestUIObjectiveLabel",
        "base": "HBoxContainer",
        "file": "ui_scenes/in_game/HUD/quest_tracker/quest_tracker_objective_label_ui.gd"
      },
      {
        "name": "QuestTrackerUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/quest_tracker/quest_tracker_ui.gd"
      },
      {
        "name": "ScreenMarkersUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/screen_markers/screen_markers_ui.gd"
      },
      {
        "name": "SpeechBubbles",
        "base": "ChatViewer",
        "file": "ui_scenes/in_game/chat/speech_bubbles.gd"
      },
      {
        "name": "SubtitlesUI",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/subtitles/subtitles_ui.gd"
      },
      {
        "name": "TagMapMarkers",
        "base": "MiniMapMarkers",
        "file": "ui_scenes/in_game/HUD/mini_map/tag_map_markers.gd"
      },
      {
        "name": "TagUnitFrame",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/unit_frames/tag_unit_frame.gd"
      },
      {
        "name": "UnitFrame",
        "base": "HUDUIElement",
        "file": "ui_scenes/in_game/HUD/unit_frames/unit_frame.gd"
      }
    ]
  },
  {
    "text": "Interaction panels",
    "slug": "interaction-panels",
    "classes": [
      {
        "name": "AnimatedTextLabel",
        "base": "RichTextLabel",
        "file": "ui_scenes/in_game/panels/interaction_panels/converstaion_panel/animated_text_label.gd"
      },
      {
        "name": "ConversationPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/interaction_panels/converstaion_panel/conversation_panel_ui.gd"
      },
      {
        "name": "CraftingPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/interaction_panels/crafting_panel/crafting_panel_ui.gd"
      },
      {
        "name": "CraftMaterialIconUI",
        "base": "HBoxContainer",
        "file": "ui_scenes/in_game/panels/interaction_panels/crafting_panel/craft_material_icon_ui.gd"
      },
      {
        "name": "DiceRollPanel",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/interaction_panels/converstaion_panel/dice_roll_panel_ui.gd"
      },
      {
        "name": "MailboxPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/interaction_panels/mailbox_panel/mailbox_panel_ui.gd"
      },
      {
        "name": "ReadablePanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/interaction_panels/readable_panel/readable_panel_ui.gd"
      },
      {
        "name": "ResponseButton",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/interaction_panels/converstaion_panel/response_button.gd"
      },
      {
        "name": "SocketPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/interaction_panels/socket_window/socket_panel_ui.gd"
      },
      {
        "name": "SocketSlotUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/interaction_panels/socket_window/socket_slot_ui.gd"
      },
      {
        "name": "TrainerPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/interaction_panels/trainer_panel/trainer_panel_ui.gd"
      },
      {
        "name": "VendorPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/interaction_panels/vendor_panel/vendor_panel_ui.gd"
      },
      {
        "name": "VendorSlotUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/interaction_panels/vendor_panel/vendor_slot_ui.gd"
      }
    ]
  },
  {
    "text": "UI panels",
    "slug": "panels",
    "classes": [
      {
        "name": "AbilityPanelUI",
        "base": "Control",
        "file": "ui_scenes/in_game/panels/spellbook/ability_panel_ui.gd"
      },
      {
        "name": "ActiveEffectsDisplayUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/character/active_effects_display_ui.gd"
      },
      {
        "name": "CharacterBackdropScene",
        "base": "Node3D",
        "file": "ui_scenes/in_game/panels/character/character_preview_scene/character_backdrop.gd"
      },
      {
        "name": "CharacterPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/character/character_panel_ui.gd"
      },
      {
        "name": "CharacterPreviewManager",
        "base": "Node3D",
        "file": "ui_scenes/in_game/panels/character/character_preview_scene/charater_preview_manager.gd"
      },
      {
        "name": "CharacterSheetStat",
        "base": "Control",
        "file": "ui_scenes/in_game/panels/character/character_sheet_stat.gd"
      },
      {
        "name": "CharacterStatsDisplayUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/character/character_stats_display_ui.gd"
      },
      {
        "name": "ChoiceButtonUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/spellbook/skill_tree/choice_button.gd"
      },
      {
        "name": "ChoiceSelectionPopup",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/spellbook/skill_tree/choice_selection_popup.gd"
      },
      {
        "name": "CombatReportPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/combat_report/combat_report_panel_ui.gd"
      },
      {
        "name": "CurrencyDisplay",
        "base": "HBoxContainer",
        "file": "ui_scenes/in_game/panels/inventory/currency_display.gd"
      },
      {
        "name": "EquipmentInventoryUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/character/equipment_inventory_ui.gd"
      },
      {
        "name": "InventoryUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/inventory/inventory_ui.gd"
      },
      {
        "name": "ItemSlotUI",
        "base": "Control",
        "file": "ui_scenes/in_game/panels/inventory/item_slot_ui.gd"
      },
      {
        "name": "PanelUI",
        "base": "Control",
        "file": "ui_scenes/in_game/panels/panel_ui.gd"
      },
      {
        "name": "QuestLogButtonUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/quest_log/quest_log_button_ui.gd"
      },
      {
        "name": "QuestLogPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/quest_log/quest_log_panel_ui.gd"
      },
      {
        "name": "QuestLogQuestObjectiveLabel",
        "base": "HBoxContainer",
        "file": "ui_scenes/in_game/panels/quest_log/quest_log_objective_label_ui.gd"
      },
      {
        "name": "ReputationPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/reputation/reputation_panel_ui.gd"
      },
      {
        "name": "SkillNodeUIVisual",
        "base": "Control",
        "file": "ui_scenes/in_game/panels/spellbook/skill_tree/skill_node_ui.gd"
      },
      {
        "name": "SkillTreePanelUI",
        "base": "Control",
        "file": "ui_scenes/in_game/panels/spellbook/skill_tree/skill_tree_panel_ui.gd"
      },
      {
        "name": "SpellBookAbilityUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/spellbook/spell_book_ability_ui.gd"
      },
      {
        "name": "SpellBookPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/spellbook/spell_book_panel_ui.gd"
      },
      {
        "name": "TakeAllButton",
        "base": "Button",
        "file": "ui_scenes/in_game/panels/shared_panel_components/take_all_button.gd"
      },
      {
        "name": "TitleUI",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/panels/shared_panel_components/title_ui.gd"
      },
      {
        "name": "WorldMapCursor",
        "base": "Control",
        "file": "ui_scenes/in_game/panels/world_map/world_map_cursor.gd"
      },
      {
        "name": "WorldMapLabels",
        "base": "RefCounted",
        "file": "ui_scenes/in_game/panels/world_map/world_map_labels.gd"
      },
      {
        "name": "WorldMapOverlays",
        "base": "RefCounted",
        "file": "ui_scenes/in_game/panels/world_map/world_map_overlays.gd"
      },
      {
        "name": "WorldMapPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/panels/world_map/world_map_panel_ui.gd"
      },
      {
        "name": "WorldMapView",
        "base": "Control",
        "file": "ui_scenes/in_game/panels/world_map/world_map_view.gd"
      }
    ]
  },
  {
    "text": "Tooltips",
    "slug": "tooltips",
    "classes": [
      {
        "name": "TooltipAbility",
        "base": "TooltipBase",
        "file": "ui_scenes/in_game/tooltips/abilites/tooltip_ability.gd"
      },
      {
        "name": "TooltipBase",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/tooltips/tooltip.gd"
      },
      {
        "name": "TooltipDescription",
        "base": "TooltipBase",
        "file": "ui_scenes/in_game/tooltips/tooltip_description.gd"
      },
      {
        "name": "TooltipEffect",
        "base": "TooltipBase",
        "file": "ui_scenes/in_game/tooltips/tooltip_effect.gd"
      },
      {
        "name": "TooltipEntity",
        "base": "TooltipBase",
        "file": "ui_scenes/in_game/tooltips/tooltip_entity.gd"
      },
      {
        "name": "TooltipItem",
        "base": "TooltipBase",
        "file": "ui_scenes/in_game/tooltips/items/tooltip_item.gd"
      },
      {
        "name": "TooltipManager",
        "base": "Control",
        "file": "ui_scenes/in_game/tooltips/tooltip_popup_manager.gd"
      },
      {
        "name": "TooltipSkillNode",
        "base": "TooltipBase",
        "file": "ui_scenes/in_game/tooltips/tooltip_skill_node.gd"
      }
    ]
  },
  {
    "text": "In game: menus, dragging, messages",
    "slug": "in-game",
    "classes": [
      {
        "name": "DebugMenu",
        "base": "Control",
        "file": "ui_scenes/in_game/debug/debug_ui.gd"
      },
      {
        "name": "DefaultPopupUI",
        "base": "PopupUI",
        "file": "ui_scenes/in_game/popups/default_popup_ui.gd"
      },
      {
        "name": "DragController",
        "base": "Node",
        "file": "ui_scenes/in_game/drag_controller.gd"
      },
      {
        "name": "DraggedContent",
        "base": "MarginContainer",
        "file": "ui_scenes/in_game/dragged_content.gd"
      },
      {
        "name": "GameOverPanelUI",
        "base": "PanelUI",
        "file": "ui_scenes/in_game/game_over/game_over_ui.gd"
      },
      {
        "name": "HudFit",
        "base": "RefCounted",
        "file": "ui_scenes/hud_fit.gd"
      },
      {
        "name": "InGameMenu",
        "base": "Control",
        "file": "ui_scenes/in_game/esc_menu/in_game_menu.gd"
      },
      {
        "name": "MessagesManager",
        "base": "ChatViewer",
        "file": "ui_scenes/in_game/message_manager.gd"
      },
      {
        "name": "PopupUI",
        "base": "Control",
        "file": "ui_scenes/in_game/popups/popup_ui.gd"
      },
      {
        "name": "WindowFit",
        "base": "RefCounted",
        "file": "ui_scenes/window_fit.gd"
      },
      {
        "name": "ZoneBanner",
        "base": "Control",
        "file": "ui_scenes/in_game/zone_banner.gd"
      }
    ]
  },
  {
    "text": "Menus",
    "slug": "menus",
    "classes": [
      {
        "name": "ArrowSelectionButton",
        "base": "MarginContainer",
        "file": "ui_scenes/menus/character_creation_menu/buttons/arrow_selection_button.gd"
      },
      {
        "name": "ButtonSubMenu",
        "base": "MarginContainer",
        "file": "ui_scenes/menus/settings/settings_buttons/button_sub_menu.gd"
      },
      {
        "name": "CharacterCreation3DScene",
        "base": "Node3D",
        "file": "ui_scenes/menus/character_creation_menu/character_creation_3d_scene.gd"
      },
      {
        "name": "CharacterCreationInfoBox",
        "base": "MarginContainer",
        "file": "ui_scenes/menus/character_creation_menu/companion_info_box.gd"
      },
      {
        "name": "ClassSelectionButton",
        "base": "MarginContainer",
        "file": "ui_scenes/menus/character_creation_menu/buttons/class_selection_button.gd"
      },
      {
        "name": "ColorButton",
        "base": "MarginContainer",
        "file": "ui_scenes/menus/character_creation_menu/buttons/color_button.gd"
      },
      {
        "name": "Credits",
        "base": "MarginContainer",
        "file": "ui_scenes/menus/main/credits.gd"
      },
      {
        "name": "CustomSlider",
        "base": "HBoxContainer",
        "file": "ui_scenes/menus/character_creation_menu/buttons/custom_slider.gd"
      },
      {
        "name": "SaveFileButton",
        "base": "MarginContainer",
        "file": "ui_scenes/menus/save_load/save_file_button.gd"
      },
      {
        "name": "SaveLoadMenu",
        "base": "PanelUI",
        "file": "ui_scenes/menus/save_load/load_game_menu.gd"
      },
      {
        "name": "SettingsCheckBox",
        "base": "Control",
        "file": "ui_scenes/menus/settings/settings_buttons/settings_button_check_box.gd"
      },
      {
        "name": "SettingsColorButton",
        "base": "Control",
        "file": "ui_scenes/menus/settings/settings_buttons/settings_button_color_picker.gd"
      },
      {
        "name": "SettingsDragBar",
        "base": "Control",
        "file": "ui_scenes/menus/settings/settings_buttons/settings_button_drag_bar.gd"
      },
      {
        "name": "SettingsKeybindButton",
        "base": "Control",
        "file": "ui_scenes/menus/settings/settings_buttons/settings_button_hotkey_rebind.gd"
      },
      {
        "name": "SettingsMenuUI",
        "base": "PanelUI",
        "file": "ui_scenes/menus/settings/settings_menu.gd"
      },
      {
        "name": "SettingsOptionButton",
        "base": "Control",
        "file": "ui_scenes/menus/settings/settings_buttons/settings_button_option_box.gd"
      },
      {
        "name": "TemplateButton",
        "base": "MarginContainer",
        "file": "ui_scenes/menus/character_creation_menu/buttons/template_button.gd"
      }
    ]
  }
]
