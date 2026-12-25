# World: how it is built

The [World chapter](/basic/world/) explains the editors. This page is the map of the code: what a world is made of, what happens when one is loaded, and how it is remembered. The other pages of this section cover the editor tools ([Add Object](/advanced/world/add-object), [the Unique Object tool](/advanced/world/unique-object-tool)) the placed object types that need a runtime of their own ([Trigger areas](/advanced/world/trigger-areas), [Encounters](/advanced/world/encounters)) and the spaces that change how whoever is in them moves ([Movement volumes](/advanced/world/movement-volumes), [Audio zones](/advanced/world/audio-zones)).

## The pieces

| Class | What it is | Where |
|---|---|---|
| [`WorldData`](/advanced/world/world-data/world-data) | The **definition** of a world: a database resource (type `world`) with the scene path, persistence, audio, weather and config overrides | `data_classes/world/` |
| [`WorldScene`](/advanced/world/runtime/world-scene) | The root node of the scene of a world. Holds the `WorldData`, the party spawn, the respawn points, the terrain provider and the minimap and preview generators | `runtime_classes/world/` |
| [`WorldContainer`](/advanced/world/runtime/world-container) | A node of the [game host](/advanced/game-host). Loads and unloads worlds, remembers them, applies their environment, positions the party | |
| [`ObjectRegistry`](/advanced/world/runtime/object-registry) | A `RefCounted` that knows every NPC, interactable, trigger area and encounter of the loaded world, saves and restores them, and runs the level of detail | |
| `UniqueEntityData`, `UniqueInteractableData`, `TriggerAreaData`, `UniqueEncounterData` | The **uniques**: one database resource per placed object (types `unique_entity`, `unique_interactable`, `trigger_area`, `unique_encounter`) | `data_classes/world/` |
| [`TriggerArea`](/advanced/world/runtime/trigger-area), [`Encounter`](/advanced/world/runtime/encounter-group) | The nodes of the two objects that are not entities | `runtime_classes/world/` |
| `WeatherSystem`, `WorldSun`, `WorldSkyEnvironment`, the fog system | The look of the world | |

A world is a [definition and an instance](/advanced/definitions-and-instances) in the usual sense: `WorldData` is the shared, never-changed definition; what the party did in it (dead NPCs, open chests) is the state the container keeps.

## Loading a world

`WorldContainer.load_world(system_hub, world_data, pending_spawn_override, loading_screen)`:

1. Refuses if a load is already running or the data has no scene.
2. **`unload_current_world()`**: captures what the world remembers (see below) into a cache, then frees the scene and clears the registry.
3. Loads the scene (with the loading screen), adds it to the container and waits for `world_scene_ready`, so collision and physics exist.
4. Registers the objects: `WorldScene` collects the nodes of its containers (`Entities`, `Interactables`, `TriggerAreas`) and the registry registers each one by its unique id. An NPC placed in the scene is `placed_*`; one spawned while the game runs is `dynamic_*`.
5. Restores what the world remembered, if the party is arriving by a swap (a loaded game restores in phase 4 of the load instead).
6. Sets up the **fog of war** for the world and restores its explored image.
7. Positions the party (`_position_party_at_spawn`), by priority: the pending **spawn override** (a rabbit hole id, or an exact position and rotation), else the `party_spawn` marker.
8. Applies the **environment**: time, sun, sky and environment configs (the override of the world, else the project default), through [`SystemHub.apply_environment_configs`](/advanced/managers/game-host/game-host). The running game clock is not set back; only a *different* time config moves the time of day. A new game sets the clock itself.
9. Starts the **default weather** (`WeatherSystem.start_world_weather`) and activates the NPC behaviors if the party exists.
10. Emits `world_loading_finished`.

The spawn override is a dictionary: `{"type": "rabbit_hole", "id": <unique id of the interactable>}` or `{"type": "position", "pos": Vector3, "rot": Vector3}`. An id the world does not have falls back to the party spawn with a warning.

## Persistence

`WorldData.persistance_logic` decides what the container keeps when the party **leaves**:

| Logic | The cache entry | Saved to a file |
|---|---|---|
| `PERSISTANT` | kept | yes |
| `INSTANCE` | none (only the interactables with `allow_partial_persistence`) | no |
| `TIMED_RESET` | kept with an `exit_timestamp`; forgotten when `total_game_hours - exit_timestamp` in seconds reaches `reset_duration` | yes |
| `SESSION_ONLY` | kept in `session_worlds_cache` | no |

`_get_saved_world_state` decides on return; with `allow_partial_persistence` the world's interactables are kept in the cases where the rest starts over. The clock is [`ChronoManager.total_game_hours`](/advanced/managers/managers/chrono-manager), the running hours that never wrap. `to_save_data` always saves the world the party is **in**, exactly as it is, whatever its logic. `reset_session_state()` (called by the new-game cleanup of the [`TransitionManager`](/advanced/managers/game-host/transition-manager)) empties the caches and the fog cache.

## The registry

`ObjectRegistry` keeps `placed_*` dictionaries by unique id and `dynamic_*` lists. It:

- registers and unregisters objects, and notices when one leaves the tree (a freed node unregisters itself);
- creates a **behavior controller** for each NPC (`register_controller`) and, every `lod_optimization_interval`, moves a batch of NPCs between **level of detail** levels by their distance from the party (`HIGH_DETAIL` to `CULLED`, thresholds and intervals in the Gameplay Config);
- spawns (`spawn_npc`, `spawn_pet`, `spawn_interactable`, `spawn_dynamic_entity`);
- saves (`to_save_data`: placed objects by unique id with their state, dynamic ones with their definition id and position) and restores (`from_save_data`). A placed NPC that is not in the save is removed from the scene; a dynamic one is made again from its definition.

Encounters and trigger areas are registered for lookup (`get_encounter`, `get_trigger_area`). An encounter saves its state and whether it is active (`placed_encounters`); its members are NPCs and are saved as NPCs. A trigger area has nothing to save.

The registry hooks the party for the [NPC level scaling](/advanced/entities/) rules: when the party's levels change, living NPCs rescale (see [`NpcLevels`](/advanced/entities/runtime/npc-levels)).

## World events

`system_hub.world_events` ([`WorldEvents`](/advanced/world/runtime/world-events)) tells what happens to **any** unit or object, also to those that come later, so you don't connect to each one. The units are the NPCs, the pets and the players of the active party. The first argument is always who or what it happened to, then what, then by whom (`null` when nobody did it).

| About | Signals |
|---|---|
| Units | `unit_added`, `unit_removed`, `unit_died`, `unit_revived`, `unit_hit`, `unit_healed`, `combat_changed`, `level_changed`, `faction_changed`, `hostility_changed`, `stealth_changed`, `mount_changed` |
| Effects, on units and objects | `effect_gained` (only a new effect: not a stack, a refresh or a loaded one), `effect_lost` |
| Objects | `object_added`, `object_removed`, `object_used`, `object_opened`, `object_closed`, `object_switched`, `object_locked`, `object_unlocked`, `object_destroyed`, `trap_triggered` |

`unit_hit` and `unit_healed` also tell of hits and heals on objects, and `unit_hit` of dodged ones and of ones that met an immunity: ask `result.is_hit()`. In a co-op game the signals fire where the rules are decided; a game that only shows what another decides tells nothing.

Get the hub from [`InstanceUtility.system_hub`](/advanced/managers/utilities/instance-utility), or from an entity with `get_system_hub()`.

**Who killed what:**

```gdscript
var events: WorldEvents = InstanceUtility.system_hub.world_events
events.unit_died.connect(func(unit: Entity, killer: Variant) -> void:
	if killer is Entity:
		print(unit.display_name, " was killed by ", killer.display_name))
```

**Who opens things:**

```gdscript
events.object_opened.connect(func(object: InteractableObject, by: Entity) -> void:
	if by != null:
		print(by.display_name, " opened ", object.name))
```

**A signal of a unit that has no place above,** on every unit, also those that spawn later: `listen_to_units`. Your listener gets the values of the signal and then the unit. Stop with `stop_listening_to_units` and the same listener:

```gdscript
func start_watching_casts() -> void:
	InstanceUtility.system_hub.world_events.listen_to_units(&"ability_cast", _on_any_cast)

func _on_any_cast(ability: AbilityInstance, _target: Variant, unit: Entity) -> void:
	print(unit.display_name, " casts ", ability.get_display_name())

func stop_watching_casts() -> void:
	InstanceUtility.system_hub.world_events.stop_listening_to_units(&"ability_cast", _on_any_cast)
```

**To do something with each unit** instead, `for_each_unit` (and `for_each_object` for objects) calls you with every one there is and every one that comes later:

```gdscript
func _watch_health(unit: Entity) -> void:
	unit.health_changed.connect(func(new_health: float) -> void:
		if new_health < 10.0:
			print(unit.display_name, " is nearly dead"))

func start_watching() -> void:
	InstanceUtility.system_hub.world_events.for_each_unit(_watch_health)
```

End it with `world_events.unit_added.disconnect(_watch_health)`. `get_units()` and `get_objects()` give what is there now.

To follow **one** unit or object, connect to its own signals: the [`Entity`](/advanced/entities/runtime/entity) and [`InteractableObject`](/advanced/entities/runtime/interactable-object) class pages list them. An object's signals are all on the object itself (`used`, `opened`, `locked`, `switched`, `damaged`, `destroyed`, `trap_triggered`), so a listener stays when its interaction is replaced.

## Extending

| You want | Do |
|---|---|
| **A new kind of placed object** | A node that creates its own unique data in the editor (see `TriggerArea` and `Encounter`: a `_check_and_create_*` on enter, a sync on `scene_pre_save`, a cleanup on delete), is registered by `ObjectRegistry` (`register_*`), and is collected by `WorldScene`. Add a choice to `AddObjectToolbarManager` |
| **A new world config field** | Add an `@export` to `TimeConfig`, `SunConfig`, `SkyConfig` or `EnvironmentConfig`; the config editor builds its fields from the exports, and groups with `@export_group`. Apply it in `ChronoManager`, `WorldSun` or `WorldSkyEnvironment` |
| **A new spawn override** | Add a `match` branch to `WorldContainer._apply_gameroot_spawn_override` |
| **A new persistence rule** | `WorldContainer._get_saved_world_state` and `_capture_current_world_state` |

## The classes

### World data

<!-- classes:world/world-data -->
| Class | What it is |
|---|---|
| [MapLabel](/advanced/world/world-data/map-label) | A text written on the map of a world (World map M6): the name of a sea, a mountain range, a warning on a hand-drawn map. |
| [MapStyle](/advanced/world/world-data/map-style) | The look of the picture of the world map (World map M6): a base look (**None**: the picture as it was taken; **Parchment**: an old map drawn in ink on paper; **Painted**: soft colors laid on like paint), **contour lines** from the height of the ground, **sepia** and **darker edges**. |
| [ShelterPreset](/advanced/world/world-data/shelter-preset) | The settings of a shelter volume that make it a wooden cabin, a cave or a tent: how much of the weather it keeps off, whether it stops the exposed effects, the audio profile and the weather sounds. |
| [ShelterProfile](/advanced/world/world-data/shelter-profile) | What a kind of shelter does (a wooden cabin, a cave, a tent, a stone hall): how much of the weather it keeps off, what it does to the sound and which sound plays inside for each kind of weather. |
| [ShelterWeatherSound](/advanced/world/world-data/shelter-weather-sound) | One line of the weather sounds of a shelter: for a kind of weather (rain, snow, wind ...) the track that plays while the camera is inside and that weather is on. |
| [TravelPointData](/advanced/world/world-data/travel-point-data) | A travel point of a world as data (World map M5, fast travel): what the game needs to know of a point of a world that is not loaded (to list it, draw it, travel to it). |
| [TravelRoute](/advanced/world/world-data/travel-route) | A route of the travel network (World map M5, fast travel): two travel points joined, one way or both, with a cost, a travel time and an optional ride. |
| [TriggerAreaData](/advanced/world/world-data/trigger-area-data) | Map this trigger area belongs to |
| [UniqueEncounterData](/advanced/world/world-data/unique-encounter-data) | UniqueEncounterData defines both the behavior AND unique instance data for an encounter. |
| [UniqueEntityData](/advanced/world/world-data/unique-entity-data) | A placed NPC: what the world keeps about one NPC in one world. |
| [UniqueInteractableData](/advanced/world/world-data/unique-interactable-data) | A placed object: what the world keeps about one interactable in one world. |
| [UniqueSpawnerData](/advanced/world/world-data/unique-spawner-data) | A placed spawner: what the world keeps about one Spawner node in one world. |
| [WeatherTable](/advanced/world/world-data/weather-table) | A table of weathers for a place that has a weather of its own, not the same all the time: the lines are weathers (or a clear sky) with a weight and how long they last. |
| [WeatherTableEntry](/advanced/world/world-data/weather-table-entry) | One line of a weather table: a weather (or a clear sky) with how likely it is and how long it lasts when it is picked. |
| [WorldData](/advanced/world/world-data/world-data) | Pure data storage for world information Contains only world metadata, spawn points, and references to unique objects |
| [ZoneDefinition](/advanced/world/world-data/zone-definition) | A **zone**: a named place of the map ("Elderwood", "The Sunken Caves", "Port Haven"). |
| [ZoneLookup](/advanced/world/world-data/zone-lookup) | What is known about the zones from the database alone: who is whose parent, the chain of a zone, its full name. |
| [ZoneMapEntry](/advanced/world/world-data/zone-map-entry) | The picture of one zone, made for the world map: a top-down picture (a file in the maps folder of the world) and the area of the world it covers (a square), so any place of the world is a place of the picture and a marker can be put on it where its thing really is. |
<!-- /classes -->

### World configs

<!-- classes:world/world-configs -->
| Class | What it is |
|---|---|
| [EnvironmentConfig](/advanced/world/world-configs/environment-config) | Configuration for Environment visual settings |
| [SkyConfig](/advanced/world/world-configs/sky-config) | Configuration for the sky shader appearance |
| [SunConfig](/advanced/world/world-configs/sun-config) | The PATH of the sun: where it is in the sky and when. |
| [TimeConfig](/advanced/world/world-configs/time-config) | Configuration for time flow and day/night cycle timing |
| [WeatherConfig](/advanced/world/world-configs/weather-config) | A weather of the world: what falls (a particle scene), how the wind blows and what the weather does to the ground (wet and darker, tinted, covered by snow, sand, ash or anything else). |
| [WeatherEffectEntry](/advanced/world/world-configs/weather-effect-entry) | An effect a weather gives to those who stand in it (a burn in a rain of embers, a Wet debuff in the rain), and how. |
<!-- /classes -->

### Encounters

<!-- classes:world/encounters -->
| Class | What it is |
|---|---|
| [CallReinforcementsAction](/advanced/world/encounters/call-reinforcements-action) | Spawns reinforcement entities at designated positions to aid the group |
| [EncounterAction](/advanced/world/encounters/encounter-action) | EncounterAction is the base class for actions that affect the entire encounter group. |
| [EncounterQuestActivateAction](/advanced/world/encounters/encounter-quest-activate-action) | Activates a specific quest when the encounter reaction triggers |
| [EncounterReaction](/advanced/world/encounters/encounter-reaction) | EncounterReaction handles group-level responses to encounter events. |
| [EncounterRecords](/advanced/world/encounters/encounter-records) | What the editor needs to know about the encounters of a world. |
| [ForceGroupTargetAction](/advanced/world/encounters/force-group-target-action) | Forces all group members to target the same enemy based on selection criteria |
| [GroupFormationAction](/advanced/world/encounters/group-formation-action) | Organizes group members into specific formations |
| [ModifyGroupBehaviorAction](/advanced/world/encounters/modify-group-behavior-action) | Modifies the group's overall behavior and aggression level |
| [SpawnEffectAction](/advanced/world/encounters/spawn-effect-action) | Spawns a world effect at a specific position during an encounter |
| [TriggerEventAction](/advanced/world/encounters/trigger-event-action) | Triggers a specific event in the event system |
<!-- /classes -->

### Runtime

<!-- classes:world/runtime -->
| Class | What it is |
|---|---|
| [AmbientSound](/advanced/world/runtime/ambient-sound) | A sound that comes from a place in the world: a waterfall, a campfire, a market, wind in a ruin. |
| [AudioProfileStack](/advanced/world/runtime/audio-profile-stack) | The audio profile that is on now. |
| [AudioZone](/advanced/world/runtime/audio-zone) | A place that changes how the world sounds while the camera is inside it: a cave with echo, a house that muffles the weather outside, a tunnel. |
| [ChronicleTerrainProvider](/advanced/world/runtime/chronicle-terrain-provider) | Answers the TerrainService from a ChronicleTerrain: heights, directions and holes come straight from the data of the terrain (no physics, no rendering: the same answer on a server as in front of a screen). |
| [CorpseMarkerSource](/advanced/world/runtime/corpse-marker-source) | The corpse of a party member: when a member of the party dies a `corpse` marker is put where it died (where the things it lost on death were dropped). |
| [EncounterGroup](/advanced/world/runtime/encounter-group) | An **encounter** while the game runs: a group of NPCs that fights as one. |
| [EntityMarkerSource](/advanced/world/runtime/entity-marker-source) | The markers of the entities and objects of the world, by what they are. |
| [EntranceMarkerSource](/advanced/world/runtime/entrance-marker-source) | The entrances of the interiors: every interior with a map of its own (a building, a cave, a dungeon: WorldMapLayers) gets an entrance marker on the map it is opened from, and a click on it in the world map opens the interior. |
| [EventMarkerSource](/advanced/world/runtime/event-marker-source) | The events under way on the map (World map M6, P7), markers of the kind Events: a local event with **Show on map while running** (LocalEvent &gt; Map) while its actions run, at its place, with its name, ring and icon; and the events a Map Overlay action showed (MapOverlays: the world's) in the world that is loaded, until an action hides them. |
| [FastTravel](/advanced/world/runtime/fast-travel) | Fast travel (World map M5): free travel to the places the player knows and a travel network of routes, both options of Gameplay Config &gt; Fast Travel (off by default: a project without them behaves as before). |
| [FogExplorationData](/advanced/world/runtime/fog-exploration-data) | Stores fog of war exploration data for a single map. |
| [FogOfWarCompositorEffect](/advanced/world/runtime/fog-of-war-compositor-effect) | CompositorEffect that renders fog of war as a post-process. |
| [FogOfWarSystem](/advanced/world/runtime/fog-of-war-system) | FogOfWarSystem manages fog of war using a CompositorEffect for rendering. |
| [GatheringMarkerSource](/advanced/world/runtime/gathering-marker-source) | The gathering nodes of the world (objects with a Gather interaction): ore, herbs, wood, fish. |
| [HTerrainProvider](/advanced/world/runtime/h-terrain-provider) | Tells which surface type the ground is at a position on a Heightmap Terrain (HTerrain): the texture under the position is looked up in `texture_surface_map`, and `default_surface` is used when it has no entry. |
| [Light](/advanced/world/runtime/light) | LightEffect manages light sources and associated audio effects in the game world. |
| [MapDiscovery](/advanced/world/runtime/map-discovery) | What the player knows of the maps (M3, discovery): which zones are discovered, what is known of the placed markers and the entrances, and the map fog of each world. |
| [MapFog](/advanced/world/runtime/map-fog) | The fog of the world map (M3, discovery): which parts of a world the player has explored, as a grid of cells over the one map space of the world (the minimap square: x and z in meters). |
| [MapLook](/advanced/world/runtime/map-look) | What the player asks of the look of the maps (settings &gt; UI &gt; Maps), read by everything that draws markers: the world map (WorldMapView), the mini map (MiniMapMarkers), the compass (CompassUI) and the markers on screen (ScreenMarkersUI). |
| [MapMarker](/advanced/world/runtime/map-marker) | A marker placed in a world by hand: an icon of the map icon catalog with a name, at the place of this node, on the mini map and the world map (a town, a point of interest, a graveyard, a mailbox, a hint, a cave mouth). |
| [MapMarkerDraw](/advanced/world/runtime/map-marker-draw) | How map markers are drawn, the same on the mini map and the world map: the icon in its color and its state (Heard of = faded with a dotted ring, Cleared = grayed with a tick), one icon per thing (the highest priority of the markers of one node), groups of markers that crowd together, and the arrow on the edge for a tracked marker that is off the map. |
| [MapMarkerFilters](/advanced/world/runtime/map-marker-filters) | The kinds of map marker the player has turned off in the world map window (its legend: a tick per kind). |
| [MapMarkerInfo](/advanced/world/runtime/map-marker-info) | One marker of the map marker list (MapMarkerRegistry): an icon at a place of the world. |
| [MapMarkerKinds](/advanced/world/runtime/map-marker-kinds) | The kinds of map marker: what a marker is about (a quest, a service, a creature ...). |
| [MapMarkerRegistry](/advanced/world/runtime/map-marker-registry) | The map marker list: every marker of the world that is loaded (MapMarkerInfo), which the mini map and the world map both draw from world positions (the one map space of the world: x and z in meters). |
| [MapMarkerSource](/advanced/world/runtime/map-marker-source) | A source of map markers: something that knows where things of one sort are (placed MapMarker nodes, entities, services, quest givers, entrances, gathering nodes, the party, the corpse, a parked mount) and keeps their markers in the map marker list (MapMarkerRegistry). |
| [MapNavigation](/advanced/world/runtime/map-navigation) | Where the player is going (World map M4): the one followed target (super-tracking), the player's waypoints, the route along the walkable ground, the beam at the target, and what quests reveal on the map when they are given. |
| [MapOverlays](/advanced/world/runtime/map-overlays) | What events changed of the overlays of the world map (World map M6, P7): the faction that holds a zone now (Map Overlay action: Set zone faction), and the events shown on the map by an action (Map Overlay action: Show event) with their place, name, ring and icon. |
| [MapRoute](/advanced/world/runtime/map-route) | A route to the followed target (World map M4): the points of a walkable path on the navigation of the world (NavigationServer3D.map_get_path), its length, and how it was found. |
| [MapViewpoint](/advanced/world/runtime/map-viewpoint) | A viewpoint (M3, discovery): a high place that shows the land round it on the map. |
| [MountMarkerSource](/advanced/world/runtime/mount-marker-source) | The mount a party member left in the world: a world mount or vehicle (an NPC with a Mount interaction) stays where its rider got off, and gets a `mount` marker that follows it until someone rides it again, it dies or it leaves the world. |
| [MovementVolume](/advanced/world/runtime/movement-volume) | A space that changes how whoever is in it moves: water to swim in, a room with no gravity, a cloud to fly through, a pool of lava that hurts. |
| [MovementVolumeCamera](/advanced/world/runtime/movement-volume-camera) | The look the screen gets while the camera is inside a movement volume (underwater: a tint over the screen and fog; the sound is the business of AudioProfileStack). |
| [MovingPlatform](/advanced/world/runtime/moving-platform) | A platform or a lift: it moves between stops and carries who stands on it. |
| [NearGround](/advanced/world/runtime/near-ground) | The nearest place that can be walked on, for questions that are asked often. |
| [ObjectiveMarkerSource](/advanced/world/runtime/objective-marker-source) | The objectives of quests on the maps (World map M4): a marker (the `hint` icon, kind Quests) at each place of each open objective, with its area (data "radius" for a circle, "zone" for a zone the world map shades), and for a quest ready to hand in a marker on who takes it in (the `quest_complete` icon; objective 0). |
| [ObjectRegistry](/advanced/world/runtime/object-registry) | ObjectRegistry - manages all NPCs, Interactables, Trigger areas, and special Encounters with advanced LOD system Integrated with CombatSystem's encounter management for coordinated combat behavior Features configurable LOD system via GameplayConfig, behavior optimization, and comprehensive performance management Handles registration, spawning, interaction tracking, and state management Provides centralized access for quest systems, events, and ability effects |
| [PartyMarkerSource](/advanced/world/runtime/party-marker-source) | The members of the party other than the one the player controls (that one is the arrow of the mini map and the party marker of the world map): the `player` icon in the party color, following each member. |
| [PlacedMarkerSource](/advanced/world/runtime/placed-marker-source) | The markers placed by hand: every MapMarker node of the world (its icon, name, kind, zone). |
| [QuestGiverMarkerSource](/advanced/world/runtime/quest-giver-marker-source) | The quest givers of the world by the state of their quests, as far as the quest system can say: an NPC or object whose Conversation offers quests (Offer quests) or takes them in (Hand-in quests), or that grants a quest (Grant Quest interaction). |
| [QuestMapLocator](/advanced/world/runtime/quest-map-locator) | Where the objectives of quests are on the map (World map M4): the places the ObjectiveMarkerSource draws and super-tracking points at. |
| [ServiceMarkerSource](/advanced/world/runtime/service-marker-source) | The services of the world by the role of the NPC or object, with no icon chosen by hand: a vendor is a **shop**, a trainer a **trainer**, a crafting station the icon of its profession (by the name of its craft school: Blacksmithing is blacksmith), and a Show UI Panel interaction by the name of its panel (mail = **mailbox**, bank = **bank**, inn / tavern / rest = **inn**, shop / vendor / store = shop, train = trainer). |
| [Shelter](/advanced/world/runtime/shelter) | Questions about the shelter volumes of the world: how sheltered is a point, by which volume. |
| [ShelterVolume](/advanced/world/runtime/shelter-volume) | A place that keeps the weather off: a cabin, a cave, a tent, a porch. |
| [SpaceVolume](/advanced/world/runtime/space-volume) | A space in a world, given by the shape of its CollisionShape3D child (a box, sphere, cylinder or capsule). |
| [Spawner](/advanced/world/runtime/spawner) | A **spawner**: a place in a world that makes things appear and keeps the place alive. |
| [SpawnsAhead](/advanced/world/runtime/spawns-ahead) | Reads what can appear in a world before it does: what the tables of its spawners can make, and what its NPCs (the actions of their combat scripts, the summons of their abilities), its encounters and its local events can call in; NPCs, objects and items, with the meshes and pictures those name. |
| [TerraBrushProvider](/advanced/world/runtime/terra-brush-provider) | Tells which surface type the ground is at a position on a TerraBrush terrain: the texture under the position is looked up in `texture_surface_map`, and `default_surface` is used when it has no entry. |
| [Terrain3DProvider](/advanced/world/runtime/terrain3-d-provider) | Tells which surface type the ground is at a position on a Terrain3D terrain: the texture under the position is looked up in `texture_surface_map`, and `default_surface` is used when it has no entry. |
| [TerrainProvider](/advanced/world/runtime/terrain-provider) | The terrain of a world, seen by the TerrainService. |
| [TravelNetwork](/advanced/world/runtime/travel-network) | The travel network as a graph (World map M5): the travel points of every world (by key "&lt;world id&gt;:&lt;point id&gt;") and the routes between them (each way it runs is a leg). |
| [TravelPoint](/advanced/world/runtime/travel-point) | A fast travel point (World map M5): a place the party can travel to from the world map (free travel) and a stop of the travel network (routes set in the Worlds editor &gt; Travel). |
| [TravelRide](/advanced/world/runtime/travel-ride) | A ride of the travel network (World map M5): the party leader carried along a route's path (a Path3D of the world scene) from the end nearer the start, at the route's speed, optionally on a mount (the route's Mount: a mount with no creature of its own, MountSession). |
| [TriggerArea](/advanced/world/runtime/trigger-area) | Trigger area node that creates and manages its own TriggerAreaData in the database. |
| [VolumeLook](/advanced/world/runtime/volume-look) | The look of a movement volume: a mesh made from its box shape (the top, the bottom or all six faces), with the material you give it (a shader, or a texture). |
| [VoxelTerrainProvider](/advanced/world/runtime/voxel-terrain-provider) | Tells which surface type the ground is at a position on a voxel terrain (Voxel Tools): the voxel type under the position is looked up in `voxel_type_map`, and `default_surface` is used when it has no entry. |
| [WayLinks](/advanced/world/runtime/way-links) | The links of the navigation that a door (DoorWay) and a platform (PlatformWay) make: on the map of every body size, for the bodies that fit. |
| [WaypointMarkerSource](/advanced/world/runtime/waypoint-marker-source) | The player's waypoints on the maps (World map M4): a marker (the `map_pin` icon, kind Waypoints) for each waypoint of the world that runs, from MapNavigation (the waypoints are kept there, saved per character). |
| [WayQueue](/advanced/world/runtime/way-queue) | Whose turn it is to look for a way. |
| [WeatherExposure](/advanced/world/runtime/weather-exposure) | Gives the exposed effects of the weather (WeatherConfig.exposed_effects) to those who stand in it, and takes them away again. |
| [WeatherGround](/advanced/world/runtime/weather-ground) | The height of the terrain around the camera as a picture, for the particles of the weather. |
| [WeatherScreen](/advanced/world/runtime/weather-screen) | The screen look of a weather while it changes: a blend of two ScreenLooks (the weather coming in, going out, a shelter weakening it). |
| [WeatherSystem](/advanced/world/runtime/weather-system) | Deals with weather application logic: which weather is wanted (an event's choice for the zone, an event's choice for the world, the weather or table of the zone the party is in, the weather or table of the world), the particles that fall, the wind, the ground (TerrainWeatherDriver) and the sky, fog and light the weather is laid on (WorldSkyEnvironment.set_weather_look, see WeatherLook) |
| [WorldContainer](/advanced/world/runtime/world-container) | Lightweight coordinator for world management Handles world transitions and delegates object queries to the current WorldScene |
| [WorldEvents](/advanced/world/runtime/world-events) | Everything that happens in the world, in one place: connect here to hear it of ANY unit or object, also of those that come later. |
| [WorldMapLayers](/advanced/world/runtime/world-map-layers) | The layers of the world map: which zones have a map of their own and how the maps hang together. |
| [WorldMapMaker](/advanced/world/runtime/world-map-maker) | What is worked out and written when the pictures of a world's map are made (the buttons Generate Map Preview, Generate Zone Maps and Generate Reference Sheet of the WorldScene): which area each zone's picture covers and how high the camera goes, where the files go and what they are called, and the reference sheet a person who draws a stylized map traces. |
| [WorldPhases](/advanced/world/runtime/world-phases) | Who a change to the world is for, and "does this exist for this player?" (multiplayer audit B6, D20). |
| [WorldScene](/advanced/world/runtime/world-scene) | WorldScene manages all objects within a specific map/scene Handles object discovery, tracking, and provides query methods |
| [WorldSkyEnvironment](/advanced/world/runtime/world-sky-environment) | Preloaded stylized sky shader |
| [WorldSun](/advanced/world/runtime/world-sun) | The sun of the game: a DirectionalLight3D that follows the game clock. |
| [ZoneMap](/advanced/world/runtime/zone-map) | The zones of a world as a picture from above, the same area the map image of the world covers: one byte for each cell, the number of the zone there (0 = no zone). |
| [ZoneTracker](/advanced/world/runtime/zone-tracker) | Watches which **zone** the party is in and tells the game when it changes. |
| [ZoneVolume](/advanced/world/runtime/zone-volume) | A **zone volume**: a box, sphere, cylinder or capsule (the shape of its CollisionShape3D child) that puts the party in a zone while it is inside. |
<!-- /classes -->

### Editor tools

<!-- classes:world/editor-tools -->
| Class | What it is |
|---|---|
| [EncounterReactionsEditor](/advanced/world/editor-tools/encounter-reactions-editor) | Embedded editor for UniqueEncounterData.reactions property Used by UniqueObjectInspector to provide a custom interface for the reactions array |
| [UniqueObjectInspector](/advanced/world/editor-tools/unique-object-inspector) | Dynamic inspector for unique object data (NPC, Encounter, InteractableObject) Displays in the bottom dock when one of these nodes is selected Similar to EffectDynamicPropertyPanel but for UniqueData resources |
<!-- /classes -->
