# World

A **world** is one place the party can be: a town, a forest, a dungeon. In ChronicleNode a world is two things that belong together:

- a **scene** (`.tscn`) where you build the place in the 3D viewport: terrain, buildings, lights, and the things that live there;
- a **world record** ([`WorldData`](/advanced/world/world-data/world-data)) in the database, which says what the world is called, how it sounds and looks, and what it remembers when the party leaves.

Everything the party meets in a world is placed in the scene and stored as a **unique**: this particular wolf at this spot, this chest by that door, this area by the bridge, this ambush on the road. The definitions (what a wolf *is*) live in [Entities](/basic/entities/); a unique says *where* it stands and what is different about it.

| Page | What it covers |
|---|---|
| [Worlds](/basic/world/worlds) | The Worlds editor: make a world, name it, give it music, weather, a loading screen and persistence |
| [World Configs](/basic/world/world-configs) | The five configs and what each tab is: [Time](/basic/world/time-config), [Sun](/basic/world/sun-config), [Sky](/basic/world/sky-config), [Environment](/basic/world/environment-config) and [Weather](/basic/world/weather): how the clock runs, the light, the sky, the fog and what falls |
| [Your own sky](/basic/world/your-own-sky) | Sky drivers: a panorama sky, Godot's procedural sky, or your own sky shader that follows the hour; what a sky shader gets from the toolkit |
| [Uniques](/basic/world/uniques) | The list of everything placed in every world |
| [Placing objects](/basic/world/add-object) | The buttons in the 3D viewport that place NPCs, interactables, dropped items, volumes and assets: the model on your mouse, standing on the ground or any floor |
| [The Unique Object tool](/basic/world/unique-object-tool) | The bottom panel that edits the thing you selected in the viewport |
| [Trigger areas](/basic/world/trigger-areas) | Invisible areas of the map that [quests](/basic/events-and-quests/quests) and events can watch (formerly regions) |
| [Spawners](/basic/world/spawners) | Nodes that make NPCs, objects and items appear from a spawn table and keep the place alive (Point spawner built; Volume and Painted planned) |
| [Zones](/basic/world/zones) | Named places of the map with sub-zones: a banner when the party enters, events, quest objectives and [text tokens](/basic/shared-systems/text-tokens); painted on the terrain, or placed as volumes |
| [Shelters](/basic/world/shelter) | A cabin, a cave or a tent keeps the weather off the screen and its effects off the party, and sounds like a roof in the rain |
| [Lamps by the hour](/basic/world/lamps) | One node lights the lamps and windows of a village at dusk and puts them out in the morning |
| [Sound layers](/basic/world/sound-layers) | The zone, the weather, a shelter and an event each play music and ambient sound over the album of the world |
| [Ground weather](/basic/world/ground-weather) | The ground gets wet and snowy with the weather, takes time to dry, can be sheltered by a zone, and follows the season |
| [Terrain streaming](/basic/world/terrain-streaming) | A world of many kilometers: only the tiles round the party are in memory |
| [Other terrain plugins](/basic/world/terrain-plugins) | Terrain3D, HTerrain, TerraBrush or a voxel terrain: what the toolkit reads from each, and what needs the terrain of the toolkit |
| [Terrain](/basic/world/terrain) | The ground: make the terrain of a map, add tiles, save, and check it. With [Sculpting](/basic/world/terrain-sculpting) and [Painting](/basic/world/terrain-painting) for the brushes, and [Terrain Textures](/basic/assets/terrain-textures) for the library |
| [Movement volumes](/basic/world/movement-volumes) | Water to swim in, a room with no gravity, a pool of lava: spaces that change how whoever is in them moves, with breath and a look for the camera |
| [Camera effects](/basic/world/camera-effects) | How the screen looks (tint, vignette, blur, gray) and the shake of the camera, from effects, events and water; what the player can turn down |
| [Audio zones](/basic/world/audio-zones) | Caves, houses and tunnels that change how the world sounds while the camera is inside: muffle, echo and volume for each audio channel |
| [Encounters](/basic/world/encounters) | A group of NPCs that fights as one, with formations and reactions |

## How to build a world

1. **Worlds > Settings > Create New Map.** Give it a name and a category. The scene opens in the 3D viewport with a flat floor to stand on and a *PartySpawn* marker: that is where the party appears when nothing says otherwise.
2. **Build the place.** Make the [terrain](/basic/world/terrain) with the Terrain button of the 3D toolbar, then add models and lights: ordinary Godot work. Set the scene's *Terrain provider* if you use another terrain plugin such as Terrain3D (footsteps and surface effects ask it what the ground is).
3. **Place the inhabitants** with the **placement buttons**: NPCs, interactables, dropped items, volumes. Each one becomes a unique in the database as soon as it is in the scene. Draw [fences and walls](/basic/assets/fences-and-walls) with the same row of buttons.
4. **Change what is different** about a placed object in the **Unique Object** panel: a stronger level 12 wolf, a locked chest, a guard with another patrol.
5. **Set up the world** in the Worlds editor: music, weather, the light override, persistence.
6. **Test it** with *Play Test World*, which starts the game in this world without the main menu.
7. **Connect it to the rest of the game** with a [rabbit hole](/basic/entities/interactables) (a door or portal) or an [event](/basic/events-and-quests/events) that moves the party.

## What the game does with a world

When the party enters a world the game:

1. unloads the world it was in, and *remembers* it if its [persistence](/basic/world/worlds#persistence) says so;
2. loads the scene and registers every NPC, interactable and trigger area in it, and makes the group of every encounter the NPCs name;
3. puts back what the world remembers (dead NPCs, opened chests), if it remembers anything;
4. places the party: at the exit of the rabbit hole it came through, or at an exact position, or at the *PartySpawn* marker;
5. applies the world's time, sun, sky and environment, starts its default weather and music.

NPCs that are far from the party do less thinking (the level of detail system), so a large world with many NPCs stays fast.

## See also

- [How the world is built](/advanced/world/) for the code behind all of this.
- [Gameplay Config](/basic/game-settings/gameplay-config) for the rules that apply everywhere (NPC level scaling, fog of war, save rules).
