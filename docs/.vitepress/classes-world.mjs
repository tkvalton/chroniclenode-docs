// Written by scripts/scan-classes.mjs from the addon: the classes of the World system.
export const groups = [
  {
    "text": "World data",
    "slug": "world-data",
    "classes": [
      {
        "name": "MapLabel",
        "base": "Resource",
        "file": "data_classes/world/map_label.gd"
      },
      {
        "name": "MapStyle",
        "base": "Resource",
        "file": "data_classes/world/map_style.gd"
      },
      {
        "name": "ShelterPreset",
        "base": "Resource",
        "file": "data_classes/world/shelter_preset.gd"
      },
      {
        "name": "ShelterProfile",
        "base": "DatabaseResource",
        "file": "data_classes/world/shelter_profile.gd"
      },
      {
        "name": "ShelterWeatherSound",
        "base": "Resource",
        "file": "data_classes/world/shelter_weather_sound.gd"
      },
      {
        "name": "TravelPointData",
        "base": "Resource",
        "file": "data_classes/world/travel_point_data.gd"
      },
      {
        "name": "TravelRoute",
        "base": "Resource",
        "file": "data_classes/world/travel_route.gd"
      },
      {
        "name": "TriggerAreaData",
        "base": "DatabaseResource",
        "file": "data_classes/world/trigger_area_data.gd"
      },
      {
        "name": "UniqueEncounterData",
        "base": "DatabaseResource",
        "file": "data_classes/world/unique_encounter_data.gd"
      },
      {
        "name": "UniqueEntityData",
        "base": "DatabaseResource",
        "file": "data_classes/world/unique_entity_data.gd"
      },
      {
        "name": "UniqueInteractableData",
        "base": "DatabaseResource",
        "file": "data_classes/world/unique_interactable_data.gd"
      },
      {
        "name": "UniqueSpawnerData",
        "base": "DatabaseResource",
        "file": "data_classes/world/unique_spawner_data.gd"
      },
      {
        "name": "WeatherTable",
        "base": "DatabaseResource",
        "file": "data_classes/world/weather_table.gd"
      },
      {
        "name": "WeatherTableEntry",
        "base": "Resource",
        "file": "data_classes/world/weather_table_entry.gd"
      },
      {
        "name": "WorldData",
        "base": "DatabaseResource",
        "file": "data_classes/world/world_data.gd"
      },
      {
        "name": "ZoneDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/zones/zone_definition.gd"
      },
      {
        "name": "ZoneLookup",
        "base": "RefCounted",
        "file": "data_classes/zones/zone_lookup.gd"
      },
      {
        "name": "ZoneMapEntry",
        "base": "Resource",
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
        "file": "data_classes/spawning/spawn_entry.gd"
      },
      {
        "name": "SpawnMaker",
        "base": "RefCounted",
        "file": "data_classes/spawning/spawn_maker.gd"
      },
      {
        "name": "SpawnTableDefinition",
        "base": "DatabaseResource",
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
        "file": "data_classes/world/configs/enviroment_config.gd"
      },
      {
        "name": "SkyConfig",
        "base": "DatabaseResource",
        "file": "data_classes/world/configs/sky_config.gd"
      },
      {
        "name": "SunConfig",
        "base": "DatabaseResource",
        "file": "data_classes/world/configs/sun_config.gd"
      },
      {
        "name": "TimeConfig",
        "base": "DatabaseResource",
        "file": "data_classes/world/configs/time_config.gd"
      },
      {
        "name": "WeatherConfig",
        "base": "DatabaseResource",
        "file": "data_classes/world/configs/weather_config.gd"
      },
      {
        "name": "WeatherEffectEntry",
        "base": "Resource",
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
        "file": "data_classes/encounters/actions/types/call_reinforcements_action.gd"
      },
      {
        "name": "EncounterAction",
        "base": "Resource",
        "file": "data_classes/encounters/actions/encounter_action.gd"
      },
      {
        "name": "EncounterQuestActivateAction",
        "base": "EncounterAction",
        "file": "data_classes/encounters/actions/types/encounter_quest_activate_action.gd"
      },
      {
        "name": "EncounterReaction",
        "base": "Resource",
        "file": "data_classes/encounters/encounter_reaction.gd"
      },
      {
        "name": "EncounterRecords",
        "base": "RefCounted",
        "file": "data_classes/encounters/encounter_records.gd"
      },
      {
        "name": "ForceGroupTargetAction",
        "base": "EncounterAction",
        "file": "data_classes/encounters/actions/types/force_group_target_action.gd"
      },
      {
        "name": "GroupFormationAction",
        "base": "EncounterAction",
        "file": "data_classes/encounters/actions/types/group_formation_action.gd"
      },
      {
        "name": "ModifyGroupBehaviorAction",
        "base": "EncounterAction",
        "file": "data_classes/encounters/actions/types/modify_group_behavior_action.gd"
      },
      {
        "name": "SpawnEffectAction",
        "base": "EncounterAction",
        "file": "data_classes/encounters/actions/types/spawn_effect_action.gd"
      },
      {
        "name": "TriggerEventAction",
        "base": "EncounterAction",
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
        "file": "data_classes/audio/album_cursor.gd"
      },
      {
        "name": "AlbumTrack",
        "base": "Resource",
        "file": "data_classes/audio/album_track.gd"
      },
      {
        "name": "AudioProfile",
        "base": "Resource",
        "file": "data_classes/audio/audio_profile.gd"
      },
      {
        "name": "DynamicMusic",
        "base": "DatabaseResource",
        "file": "data_classes/audio/dynamic_music.gd"
      },
      {
        "name": "MusicLayer",
        "base": "Resource",
        "file": "data_classes/audio/music_layer.gd"
      },
      {
        "name": "MusicPart",
        "base": "Resource",
        "file": "data_classes/audio/music_part.gd"
      },
      {
        "name": "MusicState",
        "base": "Resource",
        "file": "data_classes/audio/music_state.gd"
      },
      {
        "name": "MusicStinger",
        "base": "Resource",
        "file": "data_classes/audio/music_stinger.gd"
      },
      {
        "name": "MusicTransition",
        "base": "Resource",
        "file": "data_classes/audio/music_transition.gd"
      },
      {
        "name": "SoundAlbum",
        "base": "DatabaseResource",
        "file": "data_classes/audio/sound_album.gd"
      },
      {
        "name": "SoundSource",
        "base": "Resource",
        "file": "data_classes/audio/sound_source.gd"
      },
      {
        "name": "SoundSourceHolder",
        "base": "Resource",
        "file": "data_classes/audio/sound_source_holder.gd"
      },
      {
        "name": "SoundVariationOverrides",
        "base": "Resource",
        "file": "data_classes/audio/sound_variation_overrides.gd"
      },
      {
        "name": "SoundVariations",
        "base": "RefCounted",
        "file": "data_classes/audio/sound_variations.gd"
      },
      {
        "name": "VoiceCalls",
        "base": "RefCounted",
        "file": "data_classes/audio/voice_calls.gd"
      },
      {
        "name": "VoicelineSubtitles",
        "base": "Resource",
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
        "file": "runtime_classes/world/ambient_sound.gd"
      },
      {
        "name": "AudioProfileStack",
        "base": "RefCounted",
        "file": "runtime_classes/world/audio_profile_stack.gd"
      },
      {
        "name": "AudioZone",
        "base": "SpaceVolume",
        "file": "runtime_classes/world/audio_zone.gd"
      },
      {
        "name": "ChronicleTerrainProvider",
        "base": "TerrainProvider",
        "file": "runtime_classes/world/terrain_provider/chronicle_terrain_provider.gd"
      },
      {
        "name": "CorpseMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/corpse_marker_source.gd"
      },
      {
        "name": "EncounterGroup",
        "base": "Node",
        "file": "runtime_classes/world/encounter_group.gd"
      },
      {
        "name": "EntityMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/entity_marker_source.gd"
      },
      {
        "name": "EntranceMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/entrance_marker_source.gd"
      },
      {
        "name": "EventMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/event_marker_source.gd"
      },
      {
        "name": "FastTravel",
        "base": "Node",
        "file": "runtime_classes/world/travel/fast_travel.gd"
      },
      {
        "name": "FogExplorationData",
        "base": "Resource",
        "file": "runtime_classes/world/fog/fog_exloration_data.gd"
      },
      {
        "name": "FogOfWarCompositorEffect",
        "base": "CompositorEffect",
        "file": "runtime_classes/world/fog/fog_of_war_compositor_effect.gd"
      },
      {
        "name": "FogOfWarSystem",
        "base": "Node3D",
        "file": "runtime_classes/world/fog/fog_of_war_system.gd"
      },
      {
        "name": "GatheringMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/gathering_marker_source.gd"
      },
      {
        "name": "HTerrainProvider",
        "base": "TerrainProvider",
        "file": "runtime_classes/world/terrain_provider/h_terrain_provider.gd"
      },
      {
        "name": "Light",
        "base": "Node3D",
        "file": "runtime_classes/world/light.gd"
      },
      {
        "name": "MapDiscovery",
        "base": "Node",
        "file": "runtime_classes/world/discovery/map_discovery.gd"
      },
      {
        "name": "MapFog",
        "base": "RefCounted",
        "file": "runtime_classes/world/discovery/map_fog.gd"
      },
      {
        "name": "MapLook",
        "base": "RefCounted",
        "file": "runtime_classes/world/map_markers/map_look.gd"
      },
      {
        "name": "MapMarker",
        "base": "Node3D",
        "file": "runtime_classes/world/map_markers/map_marker.gd"
      },
      {
        "name": "MapMarkerDraw",
        "base": "RefCounted",
        "file": "runtime_classes/world/map_markers/map_marker_draw.gd"
      },
      {
        "name": "MapMarkerFilters",
        "base": "RefCounted",
        "file": "runtime_classes/world/map_markers/map_marker_filters.gd"
      },
      {
        "name": "MapMarkerInfo",
        "base": "RefCounted",
        "file": "runtime_classes/world/map_markers/map_marker_info.gd"
      },
      {
        "name": "MapMarkerKinds",
        "base": "RefCounted",
        "file": "runtime_classes/world/map_markers/map_marker_kinds.gd"
      },
      {
        "name": "MapMarkerRegistry",
        "base": "Node",
        "file": "runtime_classes/world/map_markers/map_marker_registry.gd"
      },
      {
        "name": "MapMarkerSource",
        "base": "RefCounted",
        "file": "runtime_classes/world/map_markers/map_marker_source.gd"
      },
      {
        "name": "MapNavigation",
        "base": "Node",
        "file": "runtime_classes/world/navigation/map_navigation.gd"
      },
      {
        "name": "MapOverlays",
        "base": "Node",
        "file": "runtime_classes/world/map_markers/map_overlays.gd"
      },
      {
        "name": "MapRoute",
        "base": "RefCounted",
        "file": "runtime_classes/world/navigation/map_route.gd"
      },
      {
        "name": "MapViewpoint",
        "base": "MapMarker",
        "file": "runtime_classes/world/discovery/map_viewpoint.gd"
      },
      {
        "name": "MountMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/mount_marker_source.gd"
      },
      {
        "name": "MovementVolume",
        "base": "SpaceVolume",
        "file": "runtime_classes/world/movement_volume.gd"
      },
      {
        "name": "MovementVolumeCamera",
        "base": "RefCounted",
        "file": "runtime_classes/world/movement_volume_camera.gd"
      },
      {
        "name": "MovingPlatform",
        "base": "AnimatableBody3D",
        "file": "runtime_classes/world/moving_platform.gd"
      },
      {
        "name": "NearGround",
        "base": "RefCounted",
        "file": "runtime_classes/world/navigation/near_ground.gd"
      },
      {
        "name": "ObjectiveMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/objective_marker_source.gd"
      },
      {
        "name": "ObjectRegistry",
        "base": "RefCounted",
        "file": "runtime_classes/world/object_registery.gd"
      },
      {
        "name": "PartyMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/party_marker_source.gd"
      },
      {
        "name": "PlacedMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/placed_marker_source.gd"
      },
      {
        "name": "QuestGiverMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/quest_giver_marker_source.gd"
      },
      {
        "name": "QuestMapLocator",
        "base": "RefCounted",
        "file": "runtime_classes/world/navigation/quest_map_locator.gd"
      },
      {
        "name": "ServiceMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/service_marker_source.gd"
      },
      {
        "name": "Shelter",
        "base": "RefCounted",
        "file": "runtime_classes/world/shelter.gd"
      },
      {
        "name": "ShelterVolume",
        "base": "SpaceVolume",
        "file": "runtime_classes/world/shelter_volume.gd"
      },
      {
        "name": "SpaceVolume",
        "base": "Area3D",
        "file": "runtime_classes/world/space_volume.gd"
      },
      {
        "name": "Spawner",
        "base": "SpaceVolume",
        "file": "runtime_classes/world/spawner.gd"
      },
      {
        "name": "SpawnsAhead",
        "base": "RefCounted",
        "file": "runtime_classes/world/spawns_ahead.gd"
      },
      {
        "name": "TerraBrushProvider",
        "base": "TerrainProvider",
        "file": "runtime_classes/world/terrain_provider/terra_brush_provider.gd"
      },
      {
        "name": "Terrain3DProvider",
        "base": "TerrainProvider",
        "file": "runtime_classes/world/terrain_provider/terrain_3d_provider.gd"
      },
      {
        "name": "TerrainProvider",
        "base": "Node",
        "file": "runtime_classes/world/terrain_provider/terrain_provider.gd"
      },
      {
        "name": "TravelNetwork",
        "base": "RefCounted",
        "file": "runtime_classes/world/travel/travel_network.gd"
      },
      {
        "name": "TravelPoint",
        "base": "MapMarker",
        "file": "runtime_classes/world/travel/travel_point.gd"
      },
      {
        "name": "TravelRide",
        "base": "Node",
        "file": "runtime_classes/world/travel/travel_ride.gd"
      },
      {
        "name": "TriggerArea",
        "base": "Area3D",
        "file": "runtime_classes/world/trigger_area.gd"
      },
      {
        "name": "VolumeLook",
        "base": "RefCounted",
        "file": "runtime_classes/world/volume_look.gd"
      },
      {
        "name": "VoxelTerrainProvider",
        "base": "TerrainProvider",
        "file": "runtime_classes/world/terrain_provider/voxel_tools_provider.gd"
      },
      {
        "name": "WayLinks",
        "base": "RefCounted",
        "file": "runtime_classes/world/navigation/way_links.gd"
      },
      {
        "name": "WaypointMarkerSource",
        "base": "MapMarkerSource",
        "file": "runtime_classes/world/map_markers/sources/waypoint_marker_source.gd"
      },
      {
        "name": "WayQueue",
        "base": "RefCounted",
        "file": "runtime_classes/world/navigation/way_queue.gd"
      },
      {
        "name": "WeatherExposure",
        "base": "RefCounted",
        "file": "runtime_classes/world/weather_exposure.gd"
      },
      {
        "name": "WeatherGround",
        "base": "RefCounted",
        "file": "runtime_classes/world/weather_ground.gd"
      },
      {
        "name": "WeatherScreen",
        "base": "RefCounted",
        "file": "runtime_classes/world/weather_screen.gd"
      },
      {
        "name": "WeatherSystem",
        "base": "Node",
        "file": "runtime_classes/world/weather_system.gd"
      },
      {
        "name": "WorldContainer",
        "base": "Node3D",
        "file": "runtime_classes/world/world_container.gd"
      },
      {
        "name": "WorldEvents",
        "base": "RefCounted",
        "file": "runtime_classes/world/world_events.gd"
      },
      {
        "name": "WorldMapLayers",
        "base": "RefCounted",
        "file": "runtime_classes/world/world_map_layers.gd"
      },
      {
        "name": "WorldMapMaker",
        "base": "RefCounted",
        "file": "runtime_classes/world/world_map_maker.gd"
      },
      {
        "name": "WorldPhases",
        "base": "RefCounted",
        "file": "runtime_classes/world/world_phases.gd"
      },
      {
        "name": "WorldScene",
        "base": "Node3D",
        "file": "runtime_classes/world/world_scene.gd"
      },
      {
        "name": "WorldSkyEnvironment",
        "base": "WorldEnvironment",
        "file": "runtime_classes/world/world_sky_envrioment.gd"
      },
      {
        "name": "WorldSun",
        "base": "DirectionalLight3D",
        "file": "runtime_classes/world/world_sun.gd"
      },
      {
        "name": "ZoneMap",
        "base": "RefCounted",
        "file": "runtime_classes/world/zone_map.gd"
      },
      {
        "name": "ZoneTracker",
        "base": "Node",
        "file": "runtime_classes/world/zone_tracker.gd"
      },
      {
        "name": "ZoneVolume",
        "base": "SpaceVolume",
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
        "file": "editor_components/3d_scene_tools/encounter_reaction_editor.gd"
      },
      {
        "name": "UniqueObjectInspector",
        "base": "VBoxContainer",
        "file": "editor_components/3d_scene_tools/unique_object_inspector.gd"
      }
    ]
  }
]
