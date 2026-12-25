# Worlds

**World > Worlds** lists every world of the game and edits the record of the selected one. The scene itself (the terrain, the models, the objects) is edited in the 3D viewport; this editor is for everything *about* the world.

The demo has three: *Test World*, *Terrain Demo* and *Mount Test Ground*.

## The list

| Control | What it does |
|---|---|
| **Search** | Filters the list by name |
| **Category** | Shows one category (*Town*, *Dungeon*...) or all of them, with a count for each |
| **Settings > Create New Map** | Makes a new world (see below) |
| **Settings > Validate All Maps** | Checks every world and lists the warnings of each |
| **Settings > Reload Cache** | Reads the worlds from disk again |
| **Refresh Database** | Refreshes the list |
| The line at the bottom | The number of categories, worlds, worlds shown and worlds with warnings |

### Create New Map

| Field | What it does |
|---|---|
| **Map Name** | The name of the world |
| **Category** | A word that groups worlds in the list (`forest`, `town`, `dungeon`). Empty = *uncategorized* |
| **Description** | Optional, for you |

**Create Map** makes the world record and a new scene named after its id (`res://src/data/worlds/<id>.tscn`), with a *PartySpawn* marker at the origin and a flat floor (the node *Floor*: delete it when you build your own ground), and opens the scene. The name and category are labels; they do not change the file. If the project has no starting map yet, the new map becomes it, and the window says so (**Game Settings > Gameplay Config > Party Management** tab > **Starting Map Id**, see [Gameplay: party](/basic/game-settings/gameplay-party#new-game-rules)).

## The world

| Field | What it does |
|---|---|
| **Open Scene** | Opens the scene of the world in the 3D viewport |
| **Validate** | Lists what is wrong with this world (see *Validation* below), in a window; with nothing wrong, a quiet line says so |
| **Play Test World** | Runs the game in this world, without the main menu. With the world's scene open, the **Test World** button of the 3D viewport (next to *Terrain* and *Add Object*) does the same and saves the scene first. A test run has a **Debug (F3)** button at the top left (away while a window is open; **F3** still works) with tools for the world, time, the player, spawns, quests and more |
| **World name**, **Category**, **Description** | Labels. The name shows in the list and can show in your own interface |

### Audio

| Field | What it does |
|---|---|
| **Default music**, **Default ambient** | A track of the album for each. Saved with the world and checked by *Validate*, but the music player does not use them yet: it picks a random track of the album | none |

### Loading screen

**Select Texture** picks an image to show while this world loads. With none, the game uses its default loading screens.

### Map preview

A picture of the world from above, shown for you and used by the in-game [world map](/basic/world/world-map). It is made by the buttons of the scene, not by this editor: **Generate Minimap** takes the minimap tiles straight down and puts them together into this picture (**Generate Map Preview** makes it again from the tiles); the area it covers is stored with it, and the buttons **Generate Zone Maps** and **Generate Reference Sheet** make a picture of every zone with a map of its own and a sheet for drawing a stylized map. See [World map](/basic/world/world-map#making-the-pictures). Under the picture, **My own picture (Map Is Custom)** says the picture is one you drew yourself, so the buttons leave it alone, and a line says how many zone pictures the world has. **Check my maps over the minimap** opens a window that shows a picture you drew (the world's, or a custom zone picture) over the minimap at half opacity, with a nudge of the area it covers: see [Your own stylized map](/basic/world/world-map#your-own-stylized-map).

**Discovery** (under the map preview) has two drop-downs, **Discovery** and **Map fog**: *As the project (Gameplay Config)*, *On* or *Off*, for this world only; a line says what the project says and what this world gets. See [Discovery](/basic/world/world-map#discovery).

**Travel** (under Discovery) lists the world's [travel points](/basic/world/world-map#travel-points-the-travelpoint-node) (written when its scene is saved) and the **routes of the travel network** that start at them: **Add route**, **Remove route**, and for the route chosen its id, the two points (the other end in any world), both ways, the currency and cost, the minutes, when it is known, an optional ride and its conditions. A line says whether free travel and the network are on in Gameplay Config. See [The travel network](/basic/world/world-map#the-travel-network).

**Map labels** (under Travel) are texts of your own on the world map: **Add label**, click its place on the picture, write it, and choose its zone, layers, font, size, angle and colors. See [Map labels](/basic/world/world-map#map-labels-texts-of-your-own).

**Map look** (under Map labels) is the [picture style](/basic/world/world-map#picture-styles) of this world's map: **This world has its own style** gives it one (parchment, painted, contour lines, sepia, darker edges) with its fields below; unticked, the line names the project's style (Gameplay Config > Map Look > Map style). When the style draws contour lines a line says whether the heights of the ground are baked (Generate Map Preview bakes them).

### Config overrides

A world uses the project's default **Time**, **Sun**, **Sky** and **Environment** configs. Choose another for this world here: a dungeon with no sun and heavy fog, a dream with fast time. See [World Configs](/basic/world/world-configs). *Default* means the project's.

### Music and ambience

The **World Album** container is now **Music and ambience**: three [sound sources](/basic/audio/music-albums#a-sound-source). **Music** (a track with its options, or a [Music Album](/basic/audio/music-albums)), **Combat music** (a track or a Combat Music Album) and **Ambient sound** (a track). A [zone](/basic/world/zones#music-and-ambient-sound) and a [weather](/basic/world/weather#sound) can play something else, an [encounter](/basic/world/encounters#combat-music) can have its own combat music, and an event can play a track. When the world starts it asks for every track it can need to be loaded.

### Default weather

Every world has a weather: a new world, or one that had none, gets **Clear**, the built-in weather with nothing in it, and Clear is the first choice of the list (there is no empty choice). The **Weather** section has two drop-downs. The first is a list of the weathers of the project; the second a list of [weather tables](/basic/world/weather-tables): a world with a table uses it instead of the one weather, and picks a weather from it by weight, another when its time is up. **No table** uses the weather above. A [zone](/basic/world/zones#weather-for-each-zone) can have a weather or a table of its own.

A list of the [weathers](/basic/world/weather) of the project (made in World > Weather). The weather starts when the party enters the world; its particles follow the camera. **Clear** is the weather with nothing in it. A [Set Weather event](/basic/events-and-quests/events) changes it later; the world's setting is not changed by that, so the next visit starts with the default again. A world that had a weather effect chosen the old way gets a weather made from it the first time you open it here.

### Flying

**Flying up to** is how high anyone can fly in this world, by a [Flight effect](/basic/world/flying) or on a mount: **No ceiling** (default), **Meters above the ground** (higher over a mountain) or **A height of the world**, with a number of meters. It is no wall: the way up slows down below it, and whoever is above it sinks to it. A [zone](/basic/world/zones#flying-in-a-zone) can have its own.

### Persistence

What does the world remember when the party leaves and comes back? NPCs that died, chests that were opened, doors that were unlocked.

| Setting | What it does |
|---|---|
| **Persistent** | Everything is remembered, and written to the save file. The normal choice for towns and open worlds |
| **Instance** | Nothing is remembered. Every visit starts fresh. A dungeon you can run again |
| **Timed reset** | Remembered until *Reset after* game seconds have passed since the party left (3600 = one game hour at normal time), then fresh. A camp whose enemies come back |
| **Session only** | Remembered while the game runs, but never written to a save, so loading a save starts it fresh |
| **Reset after** | The time of *Timed reset*, in game seconds. Only shown for that choice |
| **Interactables stay when the rest starts over** | When the world starts fresh (instance, an expired timer, session only after loading), chests, doors and switches still keep their state while the NPCs start over |

Two things are true whatever you choose:

- **Saving the game saves the world the party is in, exactly as it is.** The setting only says what is remembered when the party *leaves*. Saving in an instance dungeon with a chest open, then loading, gives you the open chest.
- **A new game forgets every remembered world** and the exploration of the fog of war.

### Loot

| Setting | What it does | Default |
|---|---|---|
| **Item level of the loot** | The item level of the loot of this world when a [loot rule](/basic/items/loot-rules#where-the-item-level-comes-from) or loot table says **World level**, whatever the level of the player. A starting zone can be level 5 and a late dungeon level 40. `0` = none: the loot falls back to the party level | `0` |

## Validation

**Validate** (and *Validate All Maps*) warns about: a missing name or category, a missing or non-existing scene file, a unique that the world lists but the database does not have, a default music or ambient track that is not in the album, an album with no tracks, and a default weather that covers the ground in black. A world with warnings is counted at the bottom of the list.

## See also

- [Uniques](/basic/world/uniques) to see what a world holds, [Add Object](/basic/world/add-object) to place it.
- [How worlds are loaded and remembered](/advanced/world/)
