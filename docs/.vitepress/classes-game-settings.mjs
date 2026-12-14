// Written by scripts/scan-classes.mjs from the addon: the classes of the Game Settings system.
export const groups = [
  {
    "text": "Configuration",
    "slug": "config",
    "classes": [
      {
        "name": "CharacterCreationProfile",
        "base": "Resource",
        "file": "data_classes/settings/character_creation_profile.gd"
      },
      {
        "name": "CharacterCreationSettings",
        "base": "Resource",
        "file": "data_classes/settings/character_creation_settings.gd"
      },
      {
        "name": "CollisionLayerConfig",
        "base": "Resource",
        "file": "data_classes/settings/collision_layer_config.gd"
      },
      {
        "name": "DeathCurrencyLoss",
        "base": "Resource",
        "file": "data_classes/settings/death_currency_loss.gd"
      },
      {
        "name": "EventSettings",
        "base": "Node",
        "file": "editor_settings.gd"
      },
      {
        "name": "GameplayConfig",
        "base": "Resource",
        "file": "data_classes/settings/gameplay_config.gd"
      },
      {
        "name": "ImportAudioRule",
        "base": "Resource",
        "file": "data_classes/settings/import_audio_rule.gd"
      },
      {
        "name": "ImportProfile",
        "base": "Resource",
        "file": "data_classes/settings/import_profile.gd"
      },
      {
        "name": "ImportTextureRule",
        "base": "Resource",
        "file": "data_classes/settings/import_texture_rule.gd"
      },
      {
        "name": "MapIconCatalog",
        "base": "Resource",
        "file": "data_classes/settings/map_icon_catalog.gd"
      },
      {
        "name": "MapIconDefinition",
        "base": "Resource",
        "file": "data_classes/settings/map_icon_definition.gd"
      },
      {
        "name": "SettingsConfig",
        "base": "Resource",
        "file": "data_classes/settings/settings_config.gd"
      },
      {
        "name": "SettingsFile",
        "base": "ConfigFile",
        "file": "data_classes/settings/settings_file.gd"
      },
      {
        "name": "UISettingsConfig",
        "base": "Resource",
        "file": "data_classes/settings/ui_settings_config.gd"
      }
    ]
  },
  {
    "text": "Chat settings",
    "slug": "chat",
    "classes": [
      {
        "name": "ChatChannel",
        "base": "Resource",
        "file": "data_classes/chat/chat_channel.gd"
      },
      {
        "name": "ChatConfig",
        "base": "Resource",
        "file": "data_classes/chat/chat_config.gd"
      },
      {
        "name": "ChatMessage",
        "base": "RefCounted",
        "file": "data_classes/chat/chat_message.gd"
      },
      {
        "name": "EmoteDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/chat/emote_definition.gd"
      },
      {
        "name": "SpeechLine",
        "base": "Resource",
        "file": "data_classes/chat/speech_line.gd"
      }
    ]
  },
  {
    "text": "Settings (runtime)",
    "slug": "settings-runtime",
    "classes": [
      {
        "name": "AudioSettingsManager",
        "base": "RefCounted",
        "file": "runtime_classes/settings/audio/audio_settings_manager.gd"
      },
      {
        "name": "DisplaySettingsManager",
        "base": "RefCounted",
        "file": "runtime_classes/settings/display/display_settings_manager.gd"
      },
      {
        "name": "KeybindSettingsManager",
        "base": "RefCounted",
        "file": "runtime_classes/settings/action/keybind_settings_manager.gd"
      },
      {
        "name": "SettingsManager",
        "base": "RefCounted",
        "file": "runtime_classes/settings/settings_manager.gd"
      }
    ]
  },
  {
    "text": "Localization",
    "slug": "localization",
    "classes": [
      {
        "name": "Localization",
        "base": "RefCounted",
        "file": "runtime_classes/utility/localization.gd"
      },
      {
        "name": "LocalizationConfig",
        "base": "Resource",
        "file": "data_classes/localization/localization_config.gd"
      },
      {
        "name": "LocalizationCsv",
        "base": "RefCounted",
        "file": "runtime_classes/utility/localization_csv.gd"
      },
      {
        "name": "LocalizationGenerator",
        "base": "RefCounted",
        "file": "runtime_classes/utility/localization_generator.gd"
      },
      {
        "name": "LocalizationLanguage",
        "base": "Resource",
        "file": "data_classes/localization/localization_language.gd"
      },
      {
        "name": "LocalizationMigration",
        "base": "RefCounted",
        "file": "runtime_classes/utility/localization_migration.gd"
      },
      {
        "name": "LocalizationTable",
        "base": "Resource",
        "file": "data_classes/localization/localization_table.gd"
      },
      {
        "name": "LocalizedFields",
        "base": "RefCounted",
        "file": "runtime_classes/utility/localized_fields.gd"
      }
    ]
  },
  {
    "text": "Camera, controller and input",
    "slug": "camera-and-controller",
    "classes": [
      {
        "name": "AimProvider",
        "base": "RefCounted",
        "file": "runtime_classes/entity/aim_provider.gd"
      },
      {
        "name": "CameraAimProvider",
        "base": "AimProvider",
        "file": "runtime_classes/entity/camera_aim_provider.gd"
      },
      {
        "name": "CameraController",
        "base": "Node3D",
        "file": "runtime_classes/player/camera/camera_controller.gd"
      },
      {
        "name": "CameraLogic",
        "base": "Resource",
        "file": "runtime_classes/player/camera/camera_logic.gd"
      },
      {
        "name": "CameraLook",
        "base": "Node",
        "file": "runtime_classes/player/camera/camera_look.gd"
      },
      {
        "name": "ControllerLogic",
        "base": "Resource",
        "file": "runtime_classes/player/controller/controller_logic.gd"
      },
      {
        "name": "DroppedItemTargeting",
        "base": "RefCounted",
        "file": "runtime_classes/player/controller/dropped_item_targeting.gd"
      },
      {
        "name": "FacingMath",
        "base": "RefCounted",
        "file": "runtime_classes/utility/facing_math.gd"
      },
      {
        "name": "InputManager",
        "base": "Node",
        "file": "runtime_classes/system_managers/input_manager.gd"
      },
      {
        "name": "LookBinding",
        "base": "RefCounted",
        "file": "runtime_classes/utility/look_binding.gd"
      },
      {
        "name": "LookGestureTracker",
        "base": "RefCounted",
        "file": "runtime_classes/utility/look_gesture_tracker.gd"
      },
      {
        "name": "MouseUtility",
        "base": "RefCounted",
        "file": "runtime_classes/utility/mouse_utility.gd"
      },
      {
        "name": "PlayerController",
        "base": "Node3D",
        "file": "runtime_classes/player/controller/player_controller.gd"
      },
      {
        "name": "PointAndClickRTSLogic",
        "base": "ControllerLogic",
        "file": "data_classes/controller_logic/player/point_and_click_rts_logic.gd"
      },
      {
        "name": "PointAndClickSingleLogic",
        "base": "ControllerLogic",
        "file": "data_classes/controller_logic/player/point_and_click_single_logic.gd"
      },
      {
        "name": "PointMarker",
        "base": "Node3D",
        "file": "runtime_classes/player/controller/point_marker.gd"
      },
      {
        "name": "RadiusMarker",
        "base": "Node3D",
        "file": "runtime_classes/player/controller/radius_marker.gd"
      },
      {
        "name": "ScreenLook",
        "base": "RefCounted",
        "file": "runtime_classes/player/camera/screen_look.gd"
      },
      {
        "name": "ThirdPersonCameraLogic",
        "base": "CameraLogic",
        "file": "data_classes/controller_logic/camera/third_person_camera_logic.gd"
      },
      {
        "name": "TopdownFocusedLogic",
        "base": "CameraLogic",
        "file": "data_classes/controller_logic/camera/topdown_focused_camera_logic.gd"
      },
      {
        "name": "TopdownFreeLogic",
        "base": "CameraLogic",
        "file": "data_classes/controller_logic/camera/topdown_free_camera_logic.gd"
      },
      {
        "name": "WASDWithMouseLogic",
        "base": "ControllerLogic",
        "file": "data_classes/controller_logic/player/wasd_with_mouse_controller_logic.gd"
      }
    ]
  },
  {
    "text": "Collision",
    "slug": "collision",
    "classes": [
      {
        "name": "CollisionLayerUtility",
        "base": "RefCounted",
        "file": "runtime_classes/utility/collision_layer_utility.gd"
      },
      {
        "name": "LineOfSightUtility",
        "base": "RefCounted",
        "file": "runtime_classes/utility/line_of_sight_utility.gd"
      },
      {
        "name": "WeaponCollisionUtility",
        "base": "RefCounted",
        "file": "runtime_classes/utility/weapon_collision_utility.gd"
      }
    ]
  },
  {
    "text": "Helpers",
    "slug": "helpers",
    "classes": [
      {
        "name": "AudioBusUtility",
        "base": "RefCounted",
        "file": "runtime_classes/utility/audio_bus_utility.gd"
      },
      {
        "name": "PropertyCategoryUtil",
        "base": "RefCounted",
        "file": "runtime_classes/utility/property_category_util.gd"
      }
    ]
  }
]
