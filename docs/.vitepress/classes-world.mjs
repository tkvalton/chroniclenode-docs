// Written by scripts/scan-classes.mjs from the addon: the classes of the World system.
export const groups = [
  {
    "text": "World data",
    "slug": "world-data",
    "classes": [
      {
        "name": "ShelterPreset",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\world\\shelter_preset.gd",
        "file": "data_classes/world/shelter_preset.gd"
      },
      {
        "name": "ShelterProfile",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\shelter_profile.gd",
        "file": "data_classes/world/shelter_profile.gd"
      },
      {
        "name": "ShelterWeatherSound",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\world\\shelter_weather_sound.gd",
        "file": "data_classes/world/shelter_weather_sound.gd"
      },
      {
        "name": "TravelPointData",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\world\\travel_point_data.gd",
        "file": "data_classes/world/travel_point_data.gd"
      },
      {
        "name": "TravelRoute",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\world\\travel_route.gd",
        "file": "data_classes/world/travel_route.gd"
      },
      {
        "name": "TriggerAreaData",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\trigger_area_data.gd",
        "file": "data_classes/world/trigger_area_data.gd"
      },
      {
        "name": "UniqueEncounterData",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\unique_encounter_data.gd",
        "file": "data_classes/world/unique_encounter_data.gd"
      },
      {
        "name": "UniqueEntityData",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\unique_entity_data.gd",
        "file": "data_classes/world/unique_entity_data.gd"
      },
      {
        "name": "UniqueInteractableData",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\unique_interactable_data.gd",
        "file": "data_classes/world/unique_interactable_data.gd"
      },
      {
        "name": "UniqueSpawnerData",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\unique_spawner_data.gd",
        "file": "data_classes/world/unique_spawner_data.gd"
      },
      {
        "name": "WeatherTable",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\weather_table.gd",
        "file": "data_classes/world/weather_table.gd"
      },
      {
        "name": "WeatherTableEntry",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\world\\weather_table_entry.gd",
        "file": "data_classes/world/weather_table_entry.gd"
      },
      {
        "name": "WorldData",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\world_data.gd",
        "file": "data_classes/world/world_data.gd"
      },
      {
        "name": "ZoneDefinition",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\zones\\zone_definition.gd",
        "file": "data_classes/zones/zone_definition.gd"
      },
      {
        "name": "ZoneLookup",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\zones\\zone_lookup.gd",
        "file": "data_classes/zones/zone_lookup.gd"
      },
      {
        "name": "ZoneMapEntry",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\world\\zone_map_entry.gd",
        "file": "data_classes/world/zone_map_entry.gd"
      }
    ]
  },
  {
    "text": "Spawning",
    "slug": "spawning",
    "classes": [
      {
        "name": "SpawnEntry",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\spawning\\spawn_entry.gd",
        "file": "data_classes/spawning/spawn_entry.gd"
      },
      {
        "name": "SpawnMaker",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\spawning\\spawn_maker.gd",
        "file": "data_classes/spawning/spawn_maker.gd"
      },
      {
        "name": "SpawnTableDefinition",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\spawning\\spawn_table_definition.gd",
        "file": "data_classes/spawning/spawn_table_definition.gd"
      }
    ]
  },
  {
    "text": "World configs",
    "slug": "world-configs",
    "classes": [
      {
        "name": "EnvironmentConfig",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\configs\\enviroment_config.gd",
        "file": "data_classes/world/configs/enviroment_config.gd"
      },
      {
        "name": "SkyConfig",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\configs\\sky_config.gd",
        "file": "data_classes/world/configs/sky_config.gd"
      },
      {
        "name": "SunConfig",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\configs\\sun_config.gd",
        "file": "data_classes/world/configs/sun_config.gd"
      },
      {
        "name": "TimeConfig",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\configs\\time_config.gd",
        "file": "data_classes/world/configs/time_config.gd"
      },
      {
        "name": "WeatherConfig",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\world\\configs\\weather_config.gd",
        "file": "data_classes/world/configs/weather_config.gd"
      },
      {
        "name": "WeatherEffectEntry",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\world\\configs\\weather_effect_entry.gd",
        "file": "data_classes/world/configs/weather_effect_entry.gd"
      }
    ]
  },
  {
    "text": "Encounters",
    "slug": "encounters",
    "classes": [
      {
        "name": "CallReinforcementsAction",
        "base": "EncounterAction",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\actions\\types\\call_reinforcements_action.gd",
        "file": "data_classes/encounters/actions/types/call_reinforcements_action.gd"
      },
      {
        "name": "EncounterAction",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\actions\\encounter_action.gd",
        "file": "data_classes/encounters/actions/encounter_action.gd"
      },
      {
        "name": "EncounterQuestActivateAction",
        "base": "EncounterAction",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\actions\\types\\encounter_quest_activate_action.gd",
        "file": "data_classes/encounters/actions/types/encounter_quest_activate_action.gd"
      },
      {
        "name": "EncounterReaction",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\encounter_reaction.gd",
        "file": "data_classes/encounters/encounter_reaction.gd"
      },
      {
        "name": "EncounterRecords",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\encounter_records.gd",
        "file": "data_classes/encounters/encounter_records.gd"
      },
      {
        "name": "ForceGroupTargetAction",
        "base": "EncounterAction",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\actions\\types\\force_group_target_action.gd",
        "file": "data_classes/encounters/actions/types/force_group_target_action.gd"
      },
      {
        "name": "GroupFormationAction",
        "base": "EncounterAction",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\actions\\types\\group_formation_action.gd",
        "file": "data_classes/encounters/actions/types/group_formation_action.gd"
      },
      {
        "name": "ModifyGroupBehaviorAction",
        "base": "EncounterAction",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\actions\\types\\modify_group_behavior_action.gd",
        "file": "data_classes/encounters/actions/types/modify_group_behavior_action.gd"
      },
      {
        "name": "SpawnEffectAction",
        "base": "EncounterAction",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\actions\\types\\spawn_effect_action.gd",
        "file": "data_classes/encounters/actions/types/spawn_effect_action.gd"
      },
      {
        "name": "TriggerEventAction",
        "base": "EncounterAction",
        "path": "addons\\chroniclenode\\data_classes\\encounters\\actions\\types\\trigger_event_action.gd",
        "file": "data_classes/encounters/actions/types/trigger_event_action.gd"
      }
    ]
  },
  {
    "text": "Audio profiles",
    "slug": "audio-profiles",
    "classes": [
      {
        "name": "AlbumCursor",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\audio\\album_cursor.gd",
        "file": "data_classes/audio/album_cursor.gd"
      },
      {
        "name": "AlbumTrack",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\album_track.gd",
        "file": "data_classes/audio/album_track.gd"
      },
      {
        "name": "AudioProfile",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\audio_profile.gd",
        "file": "data_classes/audio/audio_profile.gd"
      },
      {
        "name": "DynamicMusic",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\dynamic_music.gd",
        "file": "data_classes/audio/dynamic_music.gd"
      },
      {
        "name": "MusicLayer",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\music_layer.gd",
        "file": "data_classes/audio/music_layer.gd"
      },
      {
        "name": "MusicPart",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\music_part.gd",
        "file": "data_classes/audio/music_part.gd"
      },
      {
        "name": "MusicState",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\music_state.gd",
        "file": "data_classes/audio/music_state.gd"
      },
      {
        "name": "MusicStinger",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\music_stinger.gd",
        "file": "data_classes/audio/music_stinger.gd"
      },
      {
        "name": "MusicTransition",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\music_transition.gd",
        "file": "data_classes/audio/music_transition.gd"
      },
      {
        "name": "SoundAlbum",
        "base": "DatabaseResource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\sound_album.gd",
        "file": "data_classes/audio/sound_album.gd"
      },
      {
        "name": "SoundSource",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\sound_source.gd",
        "file": "data_classes/audio/sound_source.gd"
      },
      {
        "name": "SoundSourceHolder",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\sound_source_holder.gd",
        "file": "data_classes/audio/sound_source_holder.gd"
      },
      {
        "name": "SoundVariationOverrides",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\sound_variation_overrides.gd",
        "file": "data_classes/audio/sound_variation_overrides.gd"
      },
      {
        "name": "SoundVariations",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\audio\\sound_variations.gd",
        "file": "data_classes/audio/sound_variations.gd"
      },
      {
        "name": "VoiceCalls",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\data_classes\\audio\\voice_calls.gd",
        "file": "data_classes/audio/voice_calls.gd"
      },
      {
        "name": "VoicelineSubtitles",
        "base": "Resource",
        "path": "addons\\chroniclenode\\data_classes\\audio\\voiceline_subtitles.gd",
        "file": "data_classes/audio/voiceline_subtitles.gd"
      }
    ]
  },
  {
    "text": "Runtime",
    "slug": "runtime",
    "classes": [
      {
        "name": "AmbientSound",
        "base": "AudioStreamPlayer3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\ambient_sound.gd",
        "file": "runtime_classes/world/ambient_sound.gd"
      },
      {
        "name": "AudioProfileStack",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\audio_profile_stack.gd",
        "file": "runtime_classes/world/audio_profile_stack.gd"
      },
      {
        "name": "AudioZone",
        "base": "SpaceVolume",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\audio_zone.gd",
        "file": "runtime_classes/world/audio_zone.gd"
      },
      {
        "name": "ChronicleTerrainProvider",
        "base": "TerrainProvider",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\terrain_provider\\chronicle_terrain_provider.gd",
        "file": "runtime_classes/world/terrain_provider/chronicle_terrain_provider.gd"
      },
      {
        "name": "CorpseMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\corpse_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/corpse_marker_source.gd"
      },
      {
        "name": "EncounterGroup",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\encounter_group.gd",
        "file": "runtime_classes/world/encounter_group.gd"
      },
      {
        "name": "EntityMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\entity_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/entity_marker_source.gd"
      },
      {
        "name": "EntranceMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\entrance_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/entrance_marker_source.gd"
      },
      {
        "name": "FastTravel",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\travel\\fast_travel.gd",
        "file": "runtime_classes/world/travel/fast_travel.gd"
      },
      {
        "name": "FogExplorationData",
        "base": "Resource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\fog\\fog_exloration_data.gd",
        "file": "runtime_classes/world/fog/fog_exloration_data.gd"
      },
      {
        "name": "FogOfWarCompositorEffect",
        "base": "CompositorEffect",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\fog\\fog_of_war_compositor_effect.gd",
        "file": "runtime_classes/world/fog/fog_of_war_compositor_effect.gd"
      },
      {
        "name": "FogOfWarSystem",
        "base": "Node3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\fog\\fog_of_war_system.gd",
        "file": "runtime_classes/world/fog/fog_of_war_system.gd"
      },
      {
        "name": "GatheringMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\gathering_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/gathering_marker_source.gd"
      },
      {
        "name": "HTerrainProvider",
        "base": "TerrainProvider",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\terrain_provider\\h_terrain_provider.gd",
        "file": "runtime_classes/world/terrain_provider/h_terrain_provider.gd"
      },
      {
        "name": "Light",
        "base": "Node3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\light.gd",
        "file": "runtime_classes/world/light.gd"
      },
      {
        "name": "MapDiscovery",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\discovery\\map_discovery.gd",
        "file": "runtime_classes/world/discovery/map_discovery.gd"
      },
      {
        "name": "MapFog",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\discovery\\map_fog.gd",
        "file": "runtime_classes/world/discovery/map_fog.gd"
      },
      {
        "name": "MapMarker",
        "base": "Node3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\map_marker.gd",
        "file": "runtime_classes/world/map_markers/map_marker.gd"
      },
      {
        "name": "MapMarkerDraw",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\map_marker_draw.gd",
        "file": "runtime_classes/world/map_markers/map_marker_draw.gd"
      },
      {
        "name": "MapMarkerFilters",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\map_marker_filters.gd",
        "file": "runtime_classes/world/map_markers/map_marker_filters.gd"
      },
      {
        "name": "MapMarkerInfo",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\map_marker_info.gd",
        "file": "runtime_classes/world/map_markers/map_marker_info.gd"
      },
      {
        "name": "MapMarkerKinds",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\map_marker_kinds.gd",
        "file": "runtime_classes/world/map_markers/map_marker_kinds.gd"
      },
      {
        "name": "MapMarkerRegistry",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\map_marker_registry.gd",
        "file": "runtime_classes/world/map_markers/map_marker_registry.gd"
      },
      {
        "name": "MapMarkerSource",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\map_marker_source.gd",
        "file": "runtime_classes/world/map_markers/map_marker_source.gd"
      },
      {
        "name": "MapNavigation",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\navigation\\map_navigation.gd",
        "file": "runtime_classes/world/navigation/map_navigation.gd"
      },
      {
        "name": "MapRoute",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\navigation\\map_route.gd",
        "file": "runtime_classes/world/navigation/map_route.gd"
      },
      {
        "name": "MapViewpoint",
        "base": "MapMarker",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\discovery\\map_viewpoint.gd",
        "file": "runtime_classes/world/discovery/map_viewpoint.gd"
      },
      {
        "name": "MountMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\mount_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/mount_marker_source.gd"
      },
      {
        "name": "MovementVolume",
        "base": "SpaceVolume",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\movement_volume.gd",
        "file": "runtime_classes/world/movement_volume.gd"
      },
      {
        "name": "MovementVolumeCamera",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\movement_volume_camera.gd",
        "file": "runtime_classes/world/movement_volume_camera.gd"
      },
      {
        "name": "ObjectiveMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\objective_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/objective_marker_source.gd"
      },
      {
        "name": "ObjectRegistry",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\object_registery.gd",
        "file": "runtime_classes/world/object_registery.gd"
      },
      {
        "name": "PartyMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\party_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/party_marker_source.gd"
      },
      {
        "name": "PlacedMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\placed_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/placed_marker_source.gd"
      },
      {
        "name": "QuestGiverMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\quest_giver_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/quest_giver_marker_source.gd"
      },
      {
        "name": "QuestMapLocator",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\navigation\\quest_map_locator.gd",
        "file": "runtime_classes/world/navigation/quest_map_locator.gd"
      },
      {
        "name": "ServiceMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\service_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/service_marker_source.gd"
      },
      {
        "name": "Shelter",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\shelter.gd",
        "file": "runtime_classes/world/shelter.gd"
      },
      {
        "name": "ShelterVolume",
        "base": "SpaceVolume",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\shelter_volume.gd",
        "file": "runtime_classes/world/shelter_volume.gd"
      },
      {
        "name": "SpaceVolume",
        "base": "Area3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\space_volume.gd",
        "file": "runtime_classes/world/space_volume.gd"
      },
      {
        "name": "Spawner",
        "base": "SpaceVolume",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\spawner.gd",
        "file": "runtime_classes/world/spawner.gd"
      },
      {
        "name": "TerraBrushProvider",
        "base": "TerrainProvider",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\terrain_provider\\terra_brush_provider.gd",
        "file": "runtime_classes/world/terrain_provider/terra_brush_provider.gd"
      },
      {
        "name": "Terrain3DProvider",
        "base": "TerrainProvider",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\terrain_provider\\terrain_3d_provider.gd",
        "file": "runtime_classes/world/terrain_provider/terrain_3d_provider.gd"
      },
      {
        "name": "TerrainProvider",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\terrain_provider\\terrain_provider.gd",
        "file": "runtime_classes/world/terrain_provider/terrain_provider.gd"
      },
      {
        "name": "TravelNetwork",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\travel\\travel_network.gd",
        "file": "runtime_classes/world/travel/travel_network.gd"
      },
      {
        "name": "TravelPoint",
        "base": "MapMarker",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\travel\\travel_point.gd",
        "file": "runtime_classes/world/travel/travel_point.gd"
      },
      {
        "name": "TravelRide",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\travel\\travel_ride.gd",
        "file": "runtime_classes/world/travel/travel_ride.gd"
      },
      {
        "name": "TriggerArea",
        "base": "Area3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\trigger_area.gd",
        "file": "runtime_classes/world/trigger_area.gd"
      },
      {
        "name": "VolumeLook",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\volume_look.gd",
        "file": "runtime_classes/world/volume_look.gd"
      },
      {
        "name": "VoxelTerrainProvider",
        "base": "TerrainProvider",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\terrain_provider\\voxel_tools_provider.gd",
        "file": "runtime_classes/world/terrain_provider/voxel_tools_provider.gd"
      },
      {
        "name": "WaypointMarkerSource",
        "base": "MapMarkerSource",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\map_markers\\sources\\waypoint_marker_source.gd",
        "file": "runtime_classes/world/map_markers/sources/waypoint_marker_source.gd"
      },
      {
        "name": "WeatherExposure",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\weather_exposure.gd",
        "file": "runtime_classes/world/weather_exposure.gd"
      },
      {
        "name": "WeatherGround",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\weather_ground.gd",
        "file": "runtime_classes/world/weather_ground.gd"
      },
      {
        "name": "WeatherScreen",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\weather_screen.gd",
        "file": "runtime_classes/world/weather_screen.gd"
      },
      {
        "name": "WeatherSystem",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\weather_system.gd",
        "file": "runtime_classes/world/weather_system.gd"
      },
      {
        "name": "WorldContainer",
        "base": "Node3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\world_container.gd",
        "file": "runtime_classes/world/world_container.gd"
      },
      {
        "name": "WorldMapLayers",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\world_map_layers.gd",
        "file": "runtime_classes/world/world_map_layers.gd"
      },
      {
        "name": "WorldMapMaker",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\world_map_maker.gd",
        "file": "runtime_classes/world/world_map_maker.gd"
      },
      {
        "name": "WorldScene",
        "base": "Node3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\world_scene.gd",
        "file": "runtime_classes/world/world_scene.gd"
      },
      {
        "name": "WorldSkyEnvironment",
        "base": "WorldEnvironment",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\world_sky_envrioment.gd",
        "file": "runtime_classes/world/world_sky_envrioment.gd"
      },
      {
        "name": "WorldSun",
        "base": "DirectionalLight3D",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\world_sun.gd",
        "file": "runtime_classes/world/world_sun.gd"
      },
      {
        "name": "ZoneMap",
        "base": "RefCounted",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\zone_map.gd",
        "file": "runtime_classes/world/zone_map.gd"
      },
      {
        "name": "ZoneTracker",
        "base": "Node",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\zone_tracker.gd",
        "file": "runtime_classes/world/zone_tracker.gd"
      },
      {
        "name": "ZoneVolume",
        "base": "SpaceVolume",
        "path": "addons\\chroniclenode\\runtime_classes\\world\\zone_volume.gd",
        "file": "runtime_classes/world/zone_volume.gd"
      }
    ]
  },
  {
    "text": "Editor tools",
    "slug": "editor-tools",
    "classes": [
      {
        "name": "EncounterReactionsEditor",
        "base": "VBoxContainer",
        "path": "addons\\chroniclenode\\editor_components\\3d_scene_tools\\encounter_reaction_editor.gd",
        "file": "editor_components/3d_scene_tools/encounter_reaction_editor.gd"
      },
      {
        "name": "UniqueObjectInspector",
        "base": "VBoxContainer",
        "path": "addons\\chroniclenode\\editor_components\\3d_scene_tools\\unique_object_inspector.gd",
        "file": "editor_components/3d_scene_tools/unique_object_inspector.gd"
      }
    ]
  }
]
