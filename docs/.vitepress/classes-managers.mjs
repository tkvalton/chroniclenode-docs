// Written by scripts/scan-classes.mjs from the addon: the classes of the Managers system.
export const groups = [
  {
    "text": "Game host",
    "slug": "game-host",
    "classes": [
      {
        "name": "DebugMenuFactory",
        "base": "RefCounted",
        "file": "runtime_classes/utility/debug_menu_factory.gd"
      },
      {
        "name": "GameHost",
        "base": "Node3D",
        "file": "runtime_classes/main/game_host.gd"
      },
      {
        "name": "TransitionManager",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/transition_manager.gd"
      },
      {
        "name": "UIManager",
        "base": "CanvasLayer",
        "file": "runtime_classes/system_managers/ui_manager.gd"
      }
    ]
  },
  {
    "text": "Managers",
    "slug": "managers",
    "classes": [
      {
        "name": "AudioManager",
        "base": "Node",
        "file": "runtime_classes/system_managers/audio_manager.gd"
      },
      {
        "name": "AudioPreload",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/audio_preload.gd"
      },
      {
        "name": "CharacterMoves",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/character_moves.gd"
      },
      {
        "name": "ChatCommands",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/chat_commands.gd"
      },
      {
        "name": "ChatListeners",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/chat_listeners.gd"
      },
      {
        "name": "ChatManager",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/chat_manager.gd"
      },
      {
        "name": "ChronoManager",
        "base": "Node",
        "file": "runtime_classes/system_managers/chrono_manager.gd"
      },
      {
        "name": "DynamicMusicPlayer",
        "base": "Node",
        "file": "runtime_classes/system_managers/dynamic_music_player.gd"
      },
      {
        "name": "FactionManager",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/faction_manager.gd"
      },
      {
        "name": "LocalTime",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/local_time.gd"
      },
      {
        "name": "LocalTimeBlend",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/local_time_blend.gd"
      },
      {
        "name": "MailManager",
        "base": "Node",
        "file": "runtime_classes/system_managers/mail_manager.gd"
      },
      {
        "name": "PlayerRequests",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/player_requests.gd"
      },
      {
        "name": "PlayerScreens",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/player_screens.gd"
      },
      {
        "name": "SfxCache",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/sfx_cache.gd"
      },
      {
        "name": "SfxPlayerPool",
        "base": "Node",
        "file": "runtime_classes/system_managers/sfx_player_pool.gd"
      },
      {
        "name": "SoundLayers",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/sound_layers.gd"
      },
      {
        "name": "TimeScale",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/time_scale.gd"
      },
      {
        "name": "TimeScaleBlend",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/time_scale_blend.gd"
      },
      {
        "name": "TimeScaleExtras",
        "base": "RefCounted",
        "file": "runtime_classes/system_managers/time_scale_extras.gd"
      }
    ]
  },
  {
    "text": "Save and load",
    "slug": "save-and-load",
    "classes": [
      {
        "name": "SaveFormat",
        "base": "RefCounted",
        "file": "runtime_classes/utility/save_format.gd"
      },
      {
        "name": "SaveLoadUtil",
        "base": "RefCounted",
        "file": "runtime_classes/utility/save_load_util.gd"
      },
      {
        "name": "SaveStorage",
        "base": "RefCounted",
        "file": "runtime_classes/utility/save_storage.gd"
      }
    ]
  },
  {
    "text": "Utilities",
    "slug": "utilities",
    "classes": [
      {
        "name": "AreaShape",
        "base": "RefCounted",
        "file": "runtime_classes/utility/area_shape.gd"
      },
      {
        "name": "AssetThumbnails",
        "base": "RefCounted",
        "file": "runtime_classes/utility/asset_thumbnails.gd"
      },
      {
        "name": "Autosaver",
        "base": "Node",
        "file": "runtime_classes/utility/autosaver.gd"
      },
      {
        "name": "Durability",
        "base": "RefCounted",
        "file": "runtime_classes/utility/durability.gd"
      },
      {
        "name": "GearGifts",
        "base": "RefCounted",
        "file": "runtime_classes/utility/gear_gifts.gd"
      },
      {
        "name": "InputEventText",
        "base": "RefCounted",
        "file": "runtime_classes/utility/input_event_text.gd"
      },
      {
        "name": "InstanceUtility",
        "base": "Node",
        "file": "runtime_classes/utility/instance_utility.gd"
      },
      {
        "name": "InterfaceOverview",
        "base": "RefCounted",
        "file": "runtime_classes/utility/interface_overview.gd"
      },
      {
        "name": "LootGains",
        "base": "RefCounted",
        "file": "runtime_classes/utility/loot_gains.gd"
      },
      {
        "name": "MountSaves",
        "base": "RefCounted",
        "file": "runtime_classes/utility/mount_saves.gd"
      },
      {
        "name": "PlayerUtility",
        "base": "RefCounted",
        "file": "runtime_classes/utility/player_utility.gd"
      },
      {
        "name": "ProjectFiles",
        "base": "RefCounted",
        "file": "runtime_classes/utility/project_files.gd"
      },
      {
        "name": "RangeQueryUtil",
        "base": "RefCounted",
        "file": "runtime_classes/utility/range_quary_util.gd"
      },
      {
        "name": "SaveSections",
        "base": "RefCounted",
        "file": "runtime_classes/utility/save_sections.gd"
      },
      {
        "name": "SaveValues",
        "base": "RefCounted",
        "file": "runtime_classes/utility/save_values.gd"
      },
      {
        "name": "SceneStateReader",
        "base": "RefCounted",
        "file": "runtime_classes/utility/scene_state_reader.gd"
      },
      {
        "name": "SourcedValue",
        "base": "RefCounted",
        "file": "runtime_classes/utility/sourced_value.gd"
      },
      {
        "name": "SpeechAudio",
        "base": "RefCounted",
        "file": "runtime_classes/utility/speech_audio.gd"
      },
      {
        "name": "SpeechDelivery",
        "base": "RefCounted",
        "file": "runtime_classes/utility/speech_delivery.gd"
      },
      {
        "name": "SpeechLanguage",
        "base": "RefCounted",
        "file": "runtime_classes/utility/speech_language.gd"
      },
      {
        "name": "ViewDistance",
        "base": "RefCounted",
        "file": "runtime_classes/utility/view_distance.gd"
      },
      {
        "name": "WorldChanges",
        "base": "RefCounted",
        "file": "runtime_classes/utility/world_changes.gd"
      }
    ]
  },
  {
    "text": "Combat sessions",
    "slug": "combat",
    "classes": [
      {
        "name": "CombatEvent",
        "base": "RefCounted",
        "file": "runtime_classes/combat/combat_event.gd"
      },
      {
        "name": "CombatEventRecorder",
        "base": "RefCounted",
        "file": "runtime_classes/combat/combat_event_recorder.gd"
      },
      {
        "name": "CombatLogManager",
        "base": "RefCounted",
        "file": "runtime_classes/combat/combat_log_manager.gd"
      },
      {
        "name": "CombatSession",
        "base": "RefCounted",
        "file": "runtime_classes/combat/combat_session.gd"
      }
    ]
  },
  {
    "text": "Cutscenes",
    "slug": "cutscenes",
    "classes": [
      {
        "name": "InGameCutScenePlayer",
        "base": "Node",
        "file": "runtime_classes/cutscenes/in_game_cutscene_player.gd"
      }
    ]
  }
]
