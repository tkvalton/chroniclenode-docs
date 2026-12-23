# World map

The **world map** is a window the player opens (the **M** key, panel number 4) that shows the world from above with its **zones** laid over it. It has **layers**: the **World**, a **Region** (a zone of the ground with a map of its own) and an **Interior** (a building, a cave, a dungeon). Move the mouse over the map and the zone under it lights up with its name; click a zone that has a map of its own and the map **goes into it**, with the world around it darkened. **Back** goes up one map, the **breadcrumb** at the top (*World > Elwynn > Fargodeep Mine*) can be clicked, an interior with several floors has a **floor drop-down**, the list on the left opens any map, and a marker shows where the party is. The map **opens on the player's layer**: inside a cave, M opens the map of the cave. **Markers** (quest givers, services, entrances, gathering nodes, the party, your corpse, places you mark) sit at their real places on every map and on the mini map, with a legend, filters and a search box ([Markers](#markers) below). With **discovery** on, the places start unknown and the player discovers them: by entering a zone, by walking off the map fog, at viewpoints, with map items and through events ([Discovery](#discovery) below). **Quests** put their objectives on the maps, the player **follows** one objective (or a waypoint of their own) with a **route**, its distance on the screen and an optional **compass bar** ([Quests and routes](#quests-and-routes) below). With **fast travel** on, the party travels to the places it knows, freely or along a network of routes ([Fast travel](#fast-travel) below). The player can **zoom in** on the open map and move it, with a mouse or a gamepad ([Zoom, pan and the gamepad](#zoom-pan-and-the-gamepad) below), and choose how the maps look to them ([The player's map settings](#the-player-s-map-settings) below).

It is a [UI panel](/basic/user-interface/ui-panels) (`WorldMapPanelUI`, the panel name `world_map`) in the `UIPanels` of the in-game interface, so it opens, closes and gets its mini menu button like the quest log. It costs nothing until the player opens it.

## What it is made of

| Part | Where it comes from |
|---|---|
| The **picture** of the world | The **minimap tiles** put together (**Generate Minimap**, then **Generate Map Preview**: see below). A file in the maps folder of the world |
| **Where the picture is** in the world | The map rect the same button stores in the world (`WorldData.map_rect`): the minimap square |
| The **picture of each map** | The **Generate Zone Maps** button (below): a picture of every zone with a map of its own and the area it covers, files in the maps folder of the world, listed in `WorldData.zone_maps` |
| Which zones **have a map** | The **Map** choice of each zone ([Layers](#layers-world-region-interior) below) |
| The **zones** | Worked out from the world every time the map is opened, so a zone you painted a minute ago is on it: the **default zone** of the world fills everything, the zones **painted on the terrain** go over it, and the **zone volumes** go over those (the highest priority on top). The same order the game uses to say which zone the party is in |
| The **names** | The name of each zone, in the middle of its ground, moved aside when a marker stands there ([Labels](#labels) below). The default zone is "everywhere else" and gets no name on the map |
| The **map labels** | Texts you write on the map yourself: a sea, a mountain range, "Here be dragons" ([Labels](#labels)) |
| The **colours** | The colour of each zone ([Zones](/basic/world/zones)) |
| The **party marker** | The position and the direction of the current player |
| The **markers** | One list of markers for the world, kept by the game while the world is loaded ([Markers](#markers)) |

Nothing about the zones is saved with the map: only the picture and its rect are. If you change a zone, you do not have to make the map again; if you change the **world** (a new hill, a new road) you make the picture again.

## One map space: the minimap is the guide

Every world has **one map space**: the square of the **minimap** (its *Minimap Size* and *Minimap Center*), in the world's own metres (x across, z down). The minimap tiles, the picture of the world, the reference sheet, the fog of war and the zones of the world map all cover that same square, and every picture says which part of it it covers. So **a place of the world is a place of every map**: the party marker and every other marker sit at their real position on the world map, on a region's map, on an interior's map and on a map you drew yourself, with no work from you.

The order of the buttons, all in the Inspector of the world scene (the **WorldScene** node):

1. **Fit Size to Terrain** (group **Minimap Settings**): the minimap square round your terrain.
2. **Generate Minimap**: the tiles of the minimap, the picture of the world made from them.
3. **Generate Zone Maps** (group **Map Preview Settings**): a picture of every region and interior.
4. **Generate Reference Sheet**, only if you draw your own map.

The pictures are **files** (PNG) in a folder of their own, **`src/data/worlds/maps/<world id>/`**, and the world only points at them, so the world resource and the world scene stay small.

## Making the pictures

### The picture of the world: from the minimap

**Generate Minimap** (see [The mini map](#the-mini-map)) takes the tiles with an **orthogonal camera straight down**, and puts them together into the picture of the world, **`world.png`**, scaled down to the **Map preview quality** you chose (never scaled up past the tiles). The area is stored with the picture (**Map rect**, in the world's data): the minimap square. **Generate Map Preview** makes that picture again from the tiles that are already there, with no new capture; when there are no tiles yet, or the minimap square changed since they were taken, it takes them first.

The terrain is drawn **whole** for the pictures, not only the part the editor camera sees. An orthogonal camera is what makes the picture line up with the zones: every place of the picture is the same place of the world whatever its height (a perspective camera slides the hills sideways). A world with **Map Is Custom** ticked keeps its own picture and its area: neither button touches them.

Until a picture is made the map shows the zones over a flat colour, so you can try it at once.

### The picture of every zone: Generate Zone Maps

Press **Generate Zone Maps** and every zone of the world **with a map of its own** (a region, an interior, each floor of an interior: see [Layers](#layers-world-region-interior)) gets a picture, at the **Zone map quality** you chose (1024 by default), so a small zone in a big world is as sharp as the world. A zone shown on its parent's map gets none: it is on its parent's picture. For each zone:

- **The area** is a square round the zone **and its sub-zones**, with a quarter more room, never smaller than 64 m, with its corner on the 4 m grid, and moved inside the world if it can be. The **floors** of an interior share one square (round all of them), so the map does not jump when the player changes floor.
- **A zone on the ground** is seen from above the whole world. **A zone that is only a zone volume** (a cave under a hill, the inside of a building) is an **interior**: the camera is put at the **top of the volume** and sees only down through it, so the hill over the cave is not in the picture. Each floor is seen from the top of **its own** volume, so the floor above is not in the picture of the floor below.
- **The default zone** has no picture: it is everywhere, so its map is the map of the world.
- The pictures are named after the zone and its number (**`elderwood_9961001.png`**): the number is what the game goes by, so renaming a zone does not lose its picture, and two zones with one name do not share a file.
- Each picture and its area is an entry of `WorldData.zone_maps` (a **Zone Map Entry**: the zone, the picture, the rect and **Is custom**). A zone that was deleted or has no ground any more loses its entry; an entry marked **Is custom** is never touched.

Make sure the whole terrain is there (in the editor it is) and that the zones are painted and the zone volumes placed before you press it. It takes a few seconds for each zone.

## Layers: World, Region, Interior

| Layer | What it is | Its picture |
|---|---|---|
| **World** | The whole world | `world.png` over the minimap square |
| **Region** | A zone of the ground (painted on the terrain) with a map of its own: *Elwynn*, a city | Its zone picture laid over the world's, over its own area |
| **Interior** | A zone made **only of zone volumes**: a building, a cave, a dungeon | Its zone picture, seen from the top of its volume |

**Which zones have a map of their own** is the **Map** choice of each zone (Worlds editor > Zones, under **Part of**):

| Map | What it means |
|---|---|
| **Auto** (the default) | A zone with no parent (or whose parent is the default zone) and every interior have a map of their own; a sub-zone (a village inside a region) is shown on its parent's map |
| **Own map** | The zone has a map of its own: a click on it goes in (a big city inside a region) |
| **On parent's map** | The zone is shown on the map of the zone above, never a map of its own (a room of a dungeon, a small cave on the world map) |

The **default zone** never has a map of its own: its map is the world's.

**Floors.** Make one interior zone per floor, each **part of** the interior (an interior inside an interior is a floor of it): *Fargodeep Mine* with *Fargodeep Upper* and *Fargodeep Lower*. The map of the mine has a **floor drop-down** with the mine and its floors, the **highest first** (by the middle of each floor's volumes); a room that is **On parent's map** is drawn on its floor's map. An interior is entered from its region's map: on the world map the mouse means the region.

**Opening.** M opens the map of the **deepest zone with a map of its own the party is in**, on the floor it is on: in the hall of the mine, the mine's map; in a village with no map of its own, its region's; in the default zone, the world.

## The mini map

The mini map in the corner of the screen is made from tiles. **Generate Minimap** (group **Minimap Settings** of the world scene) cuts the minimap square into a grid of tiles, takes each **straight down with an orthogonal camera** (from above the highest ground, so hills stay where they are and the seams of the tiles meet), saves them as **files** in the maps folder (**`minimap_<column>_<row>.png`**, with **`minimap.json`** saying the square, the tiles a side and their pixels), and lays them as flat tiles on their own layer (20); the mini map camera follows the party over them. Then it makes the picture of the world from them (above). Tiles left from a bigger grid are deleted. The settings:

| Setting | What it does | Default |
|---|---|---|
| **Fit Size to Terrain** | A button: sets the size and the middle of the minimap to a square round the terrain of the scene, its corner on the 4 m grid of the zones. A world with no terrain keeps the numbers you typed | |
| **Minimap Size** | The side of the square the minimap covers, in metres (type it by hand for a world with no terrain). This square is the map space of the world | 512 |
| **Minimap Center** | The middle of that square (x, z). It is set by Fit Size to Terrain for a terrain that is not built round the origin | 0, 0 |
| **Minimap Grid Divisions** | How many tiles a side | 4 |
| **Minimap Image Size** | The pixels of each tile (a square: the first number is used) | 512 x 512 |
| **Minimap Capture Layers** | The layers that are photographed | layer 1 |

**Fit Size to Terrain** also tells you how sharp the tiles will be (metres to a pixel) and warns when they are blurry: for a big terrain raise the grid divisions or the image size, then press **Generate Minimap** again. The size and middle are also what the fog of war covers. A world scene made before the tiles were files keeps its old tiles until you press **Generate Minimap** once: the new tiles replace them.

## Aligned and to scale

Every picture is taken straight down and says which area of the world it covers, so **a place of the world is a place of the picture**: the world position of anything (an NPC, a quest target, a fast travel point) turns into a pixel with one line of arithmetic (`(x - rect.x) / rect.size.x` across, the same with z down). That is what lets markers sit where their things really are, and move in real time, like the marker of the party does. A map that keeps to this scale and framing is as true as a generated one.

## Your own stylized map

The generated pictures are accurate, not pretty. If you want a hand-drawn or painted map, you do not need to give up the alignment: **draw over the same area at the same scale**.

1. **Make the reference sheet.** Press **Generate Reference Sheet**. It writes two files next to the pictures: **`world_reference.png`**, the picture of the world a little darker with a **line every 100 m** (a stronger one every 500 m) and the **borders of the zones** in their colours, and **`world_reference.txt`**, with the area it covers (the corner and the size in metres), how many metres one pixel is, and the box of every zone in pixels.
2. **Draw on top of it** in your painting program, keeping the picture **square** and the **same framing**: do not crop, do not stretch, do not move it. You can draw at any size you like (a bigger picture is just a finer one). The grid and the zone borders are your guides: put the river where the grid says the river is. Hide the sheet when you are done.
3. **Put it in the world.** Import your picture in the project (a PNG in the maps folder is fine). On the world, set **Map Image** to it, keep **Map Rect** as it is (the area of the sheet), and tick **Map Is Custom** so that **Generate Map Preview** does not replace it.
4. **A picture for a zone**, the same way: make an entry in **Zone Maps** (the zone, your picture, the **Rect** of the area it is drawn over) and tick **Is custom**. For a zone picture draw over **its own** area: the sheet of the world shows the zone's box, and its entry says the rect (use the rect of the entry the button made before, or the one in the reference text).
5. **Check it.** In the **Worlds** editor, under the map preview, press **Check my maps over the minimap**. A window shows your picture over the minimap (the real ground, to scale) at **half opacity**, with its area outlined; the drop-down picks the picture (the world's, or each custom zone picture) and **Opacity** changes how much of it shows. Where the two do not line up, **Move x** and **Move z** (metres east and south) and **Scale** (in %, round its middle) nudge the area your picture covers; **Save** writes it to the world (*Map Rect*, or the entry's *Rect*) and **Reset** goes back. The button is greyed out while the world has no picture of its own, and the window says so when the minimap has not been made yet.

The only rule is **scale and framing**: as long as your drawing covers exactly the area in **Map Rect** (or the **Rect** of the entry) with the same proportions, the zones, the marker of the party and any marker you add (see below) land on the right places of your drawing. If you move the picture, the rect has to say so; if you distort it, markers will be off by the distortion.

## Picture styles

The pictures the toolkit takes are true views from above, not maps. A **picture style** draws them as a map while the game runs: parchment, a painted look, contour lines, old colours, darker edges. Nothing is painted or saved in the pictures, and the zones, markers and names stay where they are. Without a style (the default) the picture is drawn exactly as it was taken.

**Where.** **Gameplay Config > General > Map Look > Map style**: tick **Style the map picture** and the fields of the style appear under it. That is the style of every world. A world can have its own: in the **Worlds** editor, under the map preview, **Map look** > **This world has its own style** (unticked, the section names the project's style).

| Field | What it does | Default |
|---|---|---|
| **Base** | **None** (the picture as it is), **Parchment** (the picture drawn in ink on old paper, with a grain and a few stains) or **Painted** (soft bands of colour with brush marks) | None |
| **Strength** | How much of the base look, 0 to 1 | `1` |
| **Paper color**, **Ink color** | The colours of Parchment | cream, dark brown |
| **Softness** | How soft Painted is | `0.5` |
| **Contours** | Contour lines of the ground (see below) | off |
| **Contour interval** | Metres between two lines | `20` |
| **Contour major every** | Every Nth line is stronger | `5` |
| **Contour color**, **Contour width** | Their colour (its alpha is how strong they are) and their width in pixels | brown, `1` |
| **Sepia** | The colours of an old photograph, 0 to 1 | `0` |
| **Edge darkening** | The edges of the world darker, 0 to 1 | `0` |
| **Style own pictures** | Also style the pictures you drew yourself (**Map Is Custom**, a custom zone picture). Off: they are left as you drew them | off |

**Contour lines need the heights of the ground.** When the style a world uses draws contour lines, **Generate Map Preview** also bakes the heights (`world_height.png` next to the pictures, at **Map Preview Quality**, up to 1024 cells a side): from the terrain, or for a world without one from rays cast on the ground (up to 256 cells a side). The **Map look** section says whether they are baked; generate the map preview again after you change the ground. A world whose style draws no contour lines bakes nothing.

**How they look.** Contour lines keep their width at every zoom, fade out where they would crowd, and are not drawn in interiors. The mini map is never styled. High contrast (a player setting) is laid over the style.

**What it costs.** The style is drawn by the map's shader: about 0.01 to 0.03 ms of the graphics card a frame while the window is open (Parchment with contours, sepia and edges is the most), nothing when it is closed. Baking the heights of a 512 x 512 picture takes about a tenth of a second in the editor.

## What the player sees

- **World.** The whole map. Every zone is tinted in its colour with a thin outline; the regions have their names. The zone under the mouse is brighter and named at the top of the window. On the world map the mouse means the **region** (a village or a cave inside it lights up the region), and a click goes into it. A zone **On parent's map** is lit and named but not entered.
- **Region.** A click zooms the map into the region over about a third of a second: to the area of its picture (laid over the world's) when it has one, else to the zone with some room round it. Everything outside it is darker; its sub-zones and interiors show their names and light up under the mouse. A click on an **interior** or a zone with **Own map** goes in; a village on its parent's map only lights up.
- **Interior.** Its own map over its square, made of its volumes in 1 m cells (finer than the ground's 4 m, so a room has its own shape), with its picture under it. Rooms on its map light up; the **floor drop-down** changes floor.
- **The top of the window** has the **breadcrumb** (*World > Elwynn > Fargodeep*: click a crumb to open its map), the **name of the layer** (World, Region, Interior) and the floor drop-down when there are floors. **Back** goes up one map. The **list** on the left has the maps of the world: each region, the cities and interiors under it, the floors under their interior.

## Markers

The game keeps **one list of markers** for the world that is loaded. The mini map and the world map both draw it, each marker at its **real place in the world** (its x and z), so a marker is in the right place on the world picture, on a region, inside an interior, on a map you drew yourself and on the mini map, with nothing to line up.

### What gets a marker

You do not add most markers by hand: the game makes them from what is in the world, and keeps them up to date as things move, die, change or are used up.

| Kind | What gets one | Its icon |
|---|---|---|
| **Quests** | An NPC or object that gives or takes a quest (its conversation offers or takes quests, or it has a Grant Quest interaction). It **changes with the quests**: a quest the player can take = `quest_available`, a quest taken and not finished = `quest_in_progress`, a quest ready to hand in = `quest_complete` (this one wins). Nothing when its quests are done. Off when **Quest markers** are off in the gameplay config. Also an entity or object the quest system marks as a quest target | `quest_available`, `quest_in_progress`, `quest_complete` |
| **Services** | An NPC or object by what it offers: a **vendor** = `shop`, a **trainer** = `trainer`, a **crafting station** = the icon of its profession (by the name of its craft school: *Blacksmithing* = `blacksmith`; `blacksmith` when nothing matches), a **Show UI Panel** interaction by the panel's name (*mail* = `mailbox`, drawn in gold while there is unread [mail](/basic/events-and-quests/mail), *bank* = `bank`, *inn*, *tavern* or *rest* = `inn`, *shop*, *vendor* or *store* = `shop`, *train* = `trainer`). A **Map icon** you choose wins | by role |
| **Creatures** | Every NPC: its chosen **Map icon**; else an [entity tag](/basic/types-and-groups/entity-tags) shown on the map (its own picture); else a hostile one by its rank (`enemy_boss`, `enemy_elite`, `enemy_rare`) or `enemy_normal`, a friendly one `npc_friendly`, one that is neither `npc_neutral` (the same figure, hollow), in the faction colours. Objects only when you give them a Map icon or a tag. **Dead** ones and ones in the **fog** (when the fog hides map markers) are not drawn | by faction and rank |
| **Gathering** | A gathering node, by the name of its craft school (*herb*, *plant*, *flower* = `node_herb`, *wood*, *lumber*, *log*, *tree* = `node_wood`, *fish* = `node_fish`, else `node_ore`). Not drawn while it is used up | `node_ore` and the others |
| **Entrances** | Every **interior with a map of its own** gets an entrance on the map it is opened from (its region, or the world): at each rabbit hole that leads into it (its Map icon, else `door`), else in the middle of the interior. **Click it** on the world map to open the interior's map | `door` |
| **Places** | A **MapMarker** node you place in the world scene (below): a town, a point of interest, a landmark | your choice |
| **Party** | The other members of the party (the one you control is the arrow) | `player`, green |
| **Corpse** | Where the character you control died. It is **tracked** (an arrow when it is off the map) and goes when you, alive, come back within 10 m. Not kept in a save | `corpse` |
| **Mount** | A mount of the world you got off: the marker stays on it until you ride it again (a summoned mount goes away when you get off, so it leaves none) | `mount` |
| **Events** | An event under way: a [local event](/basic/events-and-quests/local-events) with **On map** ticked, while its actions run, and the events a **Map Overlay** action shows. The world map draws a pulsing ring round it. See [Events on the map](#events-on-the-map) | `event` |

**One icon for one thing.** An NPC that is both a vendor and a creature shows only the shop (the marker with the highest priority); if the player hides Services, the creature shows.

**Choosing the icon yourself.** The **NPC**, **character** and **interactable** editors (rabbit holes too) have a **Map icon** drop-down under the entity tags, with every icon of the [catalog](/basic/game-settings/ui-settings#map-icons) by group. *(by itself)* lets the game choose as above. In the **Unique Object panel**, a placed NPC, object or spawner has its own **Map icon** (*(the definition's)* first): a placed NPC's wins over its definition's, and a spawner's goes to everything it spawns.

### A marker of your own: the MapMarker node

Add a **MapMarker** node (a Node3D) to the world scene where you want a marker: a town name, a point of interest, a landmark. It shows its icon in the editor viewport.

| Setting | What it does | Default |
|---|---|---|
| **Icon id** | The icon (a drop-down of the catalog) | `poi` |
| **Kind** | Its kind (for filters, the legend, the kinds per map) | Places |
| **Label** | The name on the tooltip and in the search | |
| **Tooltip** | More lines for the tooltip | |
| **Use icon tint** / **Tint** | The icon's own colour, or one of your own | on |
| **Priority** | Which marker wins when several are on one thing (-1 = the kind's) | -1 |
| **Where it shows** > **Zone id** | The zone it is in (0 = found from where it stands) | 0 |
| **Opens zone** | A click on it opens the map of this zone (an entrance of your own) | 0 |
| **Layers** | On which layers it shows: World, Region, Interior | all |
| **Min view** / **Max view** | Shown only while the map shows at least / at most this many metres across (0 = no limit): a town name only when zoomed out, a small landmark only when zoomed in | 0 |
| **On minimap** / **On world map** | Where it is drawn | on |
| **State** > **State** | Hidden, Heard of (grey, faded, only its name), Discovered, Cleared (faded, with a tick) | Discovered |
| **Tracked** | An arrow on the edge of the map when it is off it | off |
| **Discovery** > **Marker id** | The name events and conditions use for it (*old_mill*). Empty = its path in the world scene. Give it one before you point an event at it | |
| **Discovery** | How the player comes to know it when [discovery](#discovery) is on: **Found** (walking near it, a viewpoint, a map item or an event), **With zone** (known once its zone is discovered, or found), **Events only** (a viewpoint, a map item or an event), **Always** (not part of discovery) | Found |
| **Until found** | How it is drawn before the player knows it: **Hidden** or **Heard of** | Hidden |
| **Found radius** | The party within this many metres finds it (-1 = the project's, 0 = not by walking) | -1 |
| **Discovery xp** | Experience for finding it by walking (-1 = the project's, 0 = none) | -1 |
| **Counts for completion** | It counts in the "Discovered 4/7" of its zone | on |

With discovery off a marker is drawn as its **State** says. With discovery on it is also drawn as the player knows it: the lesser of the two (a marker the player has not found is hidden even when its State is Discovered).

### On the world map

- **Which markers.** A map shows the markers of its area: the world picture and a region show what is **outdoors**; an interior shows what is inside it, on the floor that is open. By default **creatures, services, gathering nodes and loot** are not on the world picture (it would be crowded), only on regions, interiors and the mini map. An icon whose **World map** tick is off in the catalog is never drawn on it.
- **Crowded markers** close together on the screen are drawn as **one icon with a count**; its tooltip lists them and a click **zooms in** until they come apart.
- **Hover** a marker for its tooltip; **click an entrance** to open the interior; **right click** a marker to **track** it (a ring; again to stop). A tracked marker off the visible map is an **arrow on the edge** pointing at it.
- **The legend** (in the column left of the map, under the list of maps) lists the kinds on the open map with their **counts**. Untick a kind to hide it on both maps: the **filters** are kept for the player (in the user folder) and come back next time.
- **The search box** above the list of maps finds markers by name or kind (*Smith*, *shop*, *quest*): it opens the map the first match is on (the open map's first), centres it and lights it up for a moment; **Enter** goes to the next match.

### On the mini map

The mini map draws the same markers (with their dark outline), turned with the camera, the arrow of the player in the middle. It shows what is outdoors or inside the interior you are in, and always the party and your corpse. A **tracked** marker out of range is an **arrow on the round edge**. **Click** the mini map to open the world map centred on that place. An icon whose **Mini map** tick is off in the catalog is not drawn on it.

Settings on the **TagMarkers** node of the mini map scene: **Icon size** (16 x 16), **Clamp to edge** (every marker off the map shown on its edge, off), **Tracked arrows** (on), **Round edge** (on: a round mini map), **Edge radius** (0.4 of the side), **Show player** and **Player size**. On the mini map's root: **Open world map on click** (on).

### Kinds per map

A map of your own may not want every kind of marker: a painted world map with the towns drawn on it does not need the town icons. In the **Worlds** editor, under the map preview, **Map markers** has a drop-down (**World picture** and each zone picture) and a tick per kind: untick a kind to leave it off that map (and its legend). It is saved with the world. An interior uses the list of the floor that is open (else the interior's).

### How often they update

Markers that follow something move with it ten times a second (real time, so slow motion and the pause do not stop the map), and the zone a marker is in is found again only when it moved. The mini map redraws every frame but reads only the markers near it; the world map reads them ten times a second while it is open. Four hundred moving markers took under half a millisecond an update in the toolkit's check.

## Discovery

With discovery on, the maps start dark and the player fills them in. **Every method is an option you turn on**; with discovery off (the default) everything on the maps is known and there is no map fog, exactly as without it. What the player knows is **saved with the character**, or, as an option, **shared by every character** of the player.

### Turning it on

In **Gameplay Config > General > Map Discovery** ([Gameplay config](/basic/game-settings/gameplay-config#map-discovery)):

| Setting | What it does | Default |
|---|---|---|
| **Map discovery enabled** | The switch: places start unknown and are discovered | off |
| **Map discovery account wide** | What is discovered is shared by every character (a file of its own in the user folder, `map_discovery.json`), not kept per character | off |
| **Discover zones on enter** | Entering a zone discovers it | on |
| **Zone discovery xp** | Experience for discovering a zone by entering it (a zone can give its own) | 0 |
| **Discovery notice** | A message (*Discovered: Goldshire*) when the party discovers a place | on |
| **Map fog enabled** | The map fog: the maps are dark where the party has not walked | off |
| **Map fog cell** | The size of a cell of the map fog in metres (a 1024 m world at 4 m is 256 x 256 bytes; a large world gets larger cells, at most 1024 a side) | 4 |
| **Map fog reveal radius** | How far round each member of the party walking clears the fog | 40 |
| **Map fog color** | The colour of the fog over the maps (the alpha is how dark) | near black |
| **Map fog hides creatures / services / gathering / loot** | Markers of these kinds are not drawn in the fog (a tracked one always is) | on |
| **Marker found radius** | A placed marker is found when the party walks this close (0 = only viewpoints, map items and events find it) | 30 |
| **Marker discovery xp**, **Viewpoint xp** | Experience for finding a placed marker by walking, for reaching a viewpoint | 0 |
| **Show discovery counters** | *Discovered 4/7* on the world map | on |

**A world can say its own.** In the **Worlds** editor, under the map preview, **Discovery** has two drop-downs, **Discovery** and **Map fog**: *As the project*, *On* or *Off* for this world only (a tutorial island with everything known, a dungeon world with the fog on). It shows what the project says and what this world gets.

**A zone can say its own.** In the **Zones** section of the Worlds editor each zone has **Discoverable** (off: always known, and not counted) and **Discovery XP** (-1 = the project's).

### What the player sees

- **Zones.** A zone not discovered is drawn **dark and without its name**, is not in the list of maps, says *Unexplored* under the mouse and cannot be clicked into. A zone **heard of** has its name **faded** and can be opened. The default zone of the world (the land outside every zone) is always known: the fog shows what is explored there.
- **Markers.** A placed marker is hidden (or heard of) until found; an entrance is hidden until its interior is known or the party walks near it (finding an entrance makes its interior *heard of*). Creatures, services, gathering nodes and loot are always known but hidden **in the map fog** (the kinds the settings say); quest givers, the party, the corpse and the mount are always drawn.
- **The map fog** darkens the world map and the mini map where the party has not walked. Walking clears a circle round **each member** of the party (outdoors: inside an interior the ground above is not seen).
- **Counters.** The top of the world map says **Discovered 4/7** for the map that is open: its discoverable sub-zones and the placed markers in it that count (zone 0, the world, counts every zone but the default one). Found = discovered or cleared.

### The ways to discover

| Way | How you set it up |
|---|---|
| **Entering a zone** | On by itself (Discover zones on enter). The party gets the zone's experience and the message |
| **Walking** | The map fog clears round the party; placed markers with **Discovery: Found** (or *With zone*) are found within their **Found radius**, with their experience |
| **Viewpoints** | Add a **MapViewpoint** node (below) on a hill or a tower. Reached, it reveals the land round it |
| **Map items** | Give an item (or an ability, a reward) the **Reveal Map** effect: the zones it names, the markers by their Marker Id, a circle round the player. No experience |
| **Events** | The action **Add To Map** (group *Map*): *Heard of*, *Discovered*, *Cleared*, *Forget* or *Use a viewpoint*, for a zone (with its sub-zones, its markers and its fog) or a marker by its Marker Id. The condition **Map Discovered** asks what is known (*heard of*, *discovered*, *cleared* or *not known*). Both are in the local event palette too (*Then > Add a place to the map*, *If > A place is discovered on the map*) |

### Viewpoints: the MapViewpoint node

A **MapViewpoint** is a MapMarker (all the settings above; *Heard of* until found, so the player sees where to climb) with a group **Viewpoint**:

| Setting | What it does | Default |
|---|---|---|
| **Reach radius** | The party within this many metres reaches it (0 = only an event uses it: Add To Map > *Use a viewpoint*) | 6 |
| **Reveal zones** | The zones it shows: their fog is cleared, they and their sub-zones and placed markers become *Reveal as*. Empty = the zone it stands in | |
| **Reveal radius** | A circle round it it shows (0 = none) | 0 |
| **Reveal as** | *Heard of* (the player still has to go there) or *Discovered* | Heard of |
| **Viewpoint xp** | Experience for reaching it (-1 = the project's) | -1 |
| **Hidden until found** | Not drawn at all until found (off: *Heard of*, so the player sees where to climb). A viewpoint has this instead of Until found | off |

A viewpoint is used **once**: it is then drawn as *cleared* on the map.

### Saving

What the player knows (zones, markers, the map fog of each world) is saved with the game, under the world container. A new game knows nothing. With **account wide** on it is also written to `user://map_discovery.json` (with every save, when a world unloads, and a few seconds after a change); a new character starts with what the account knows, and a loaded character gets what other characters found since. Each game also keeps what it found itself, with the character: a place the account knows but this game never found shows on the map, and gives its experience and the "Discovered" message once when the party gets there. So a load does not cost a reward: a place found after the save that was loaded gives it again. Experience is given once per game, never for what the game had already found.

### What it costs

A look at the party four times a second (real time): the fog where a member moved half a cell, the markers of the grid cells round each member, the viewpoints. The fog is one byte a cell; the world map and the mini map draw it from one small picture that only changes where it was cleared. A viewpoint or a map item that reveals a zone reads the zones once (the picture of the zones is made the first time and kept while the world is loaded).

## Quests and routes

Quests show **where their objectives are**, the player **follows one thing** at a time (an objective, a marker or a waypoint of their own), and the game shows the way: a **route** on both maps, the distance on the screen, an optional **compass bar** and an optional **beam** at the place. Everything is in **Gameplay Config > Map Quests and Routes** ([Gameplay config](/basic/game-settings/gameplay-config#map-quests-and-routes)); with each part off, the maps are as before.

### Objectives on the map

Every open objective of the quests the player **tracks** gets a marker (the `hint` icon, kind **Quests**, so the Quests filter of the legend hides them). A quest **ready to hand in** gets a `quest_complete` marker on who takes it in. Objective markers are **never hidden** by discovery or the map fog.

**Where an objective is** comes from its **trigger** by itself (**Auto**):

| The objective asks to | Its place |
|---|---|
| Talk to an NPC (a conversation), speak with or kill a placed NPC, kill a group of NPCs | The NPC (the marker follows it; for a group, the ones still standing) |
| Kill NPCs of a kind | The area of each **spawner** whose spawn table makes that NPC (else the nearest ones standing, at most 6) |
| Use, open or destroy an object | The object |
| Gather from a node of a kind | The spawners of that node, else the nearest nodes |
| Enter a zone | The **zone** (shaded on the world map; its marker in the middle) |
| Enter a trigger area, a spawner's event | The area |
| Anything else (collect items, reach a level) | Not on the map: give it a place by hand |

To set it yourself, open the objective in the **Quests** editor: its window has an **On the map** section. **Where**: *Auto (from the trigger)*, *Not on the map*, *A place or an area* (a world, a place, a radius: 0 = a point, more = a circle), *A zone*, *An NPC*, *An object* or *A spawner* (by unique id; a radius over the spawner's own). **Reveals** says what the player learns of the place when the objective starts (only with [discovery](#discovery) on): *Nothing*, *Heard of* or *Discovered*.

An objective with an **area** (a circle) has it drawn on the world map and the mini map, the followed one brighter; a **zone** is shaded on the world map (the mini map shows its marker). The settings: **Objective markers** (*Off*, *Tracked quests*, *All active*), **Objective areas**, **Objective area radius** (the circle round a spawner that has no shape of its own).

**A quest can reveal places.** With discovery on, the quest's own **On the map** in the Quests editor (under the repeatable settings) lists **Reveals zones** and **Reveals markers** (Marker Ids of placed MapMarkers) and **Reveals as** (*Heard of* or *Discovered*): they are shown when the quest is given.

### Following one thing (super-tracking)

The player follows **one** thing at a time: an objective, any marker, or a waypoint. It drives everything below: its marker gets a ring and the edge arrows, the route, the distance on the screen, the compass and the beam point at it.

| To follow | Do |
|---|---|
| An objective | Click it in the **quest tracker** or the **quest log** (again: stop). The followed objective has a small mark |
| Any marker | **Right click** it on the world map (again: stop) |
| A waypoint | **Left click** it on the world map, or put a new one |

With **Auto super track** on, a quest that is given has its first objective with a place followed by itself (when nothing is followed), the next objective is followed when the followed one is done, then the hand-in; when a quest ends, another tracked quest's objective is followed. A quest untracked stops being followed. What is followed is **saved with the character**. **Super tracking enabled** off: right click tracks a marker as before (an arrow on the edge of the maps) and nothing else is shown.

### Waypoints

The player puts a **waypoint** with a **right click** on the world map away from the markers, or on the mini map. It is followed at once, drawn with the `map_pin` icon (kind **Waypoints**), shown on the screen with its distance, on the compass, with the route. **Right click** a waypoint on the world map to take it off; it is taken off by itself when the player gets there (**Waypoint remove on arrival**, within **Waypoint arrival radius**). There are at most **Waypoint limit** (the oldest goes). Waypoints are kept per world and saved with the character. **Waypoints enabled** off: none.

Events can do it too: the action **Map Tracking** (group *Map*): *Set a waypoint* (a place, or the place of a placed MapMarker by its Marker Id, with its name; followed or not), *Remove waypoints*, *Track an objective*, *Stop tracking*. In the local event palette: *Then > Put a waypoint on the map* (click the ground for the place).

### The route

With **Route enabled**, the way to the followed place is worked out on the **walkable paths** of the world (the navigation mesh the player walks on) and drawn on the world map and the mini map; the distance on the screen and on the compass is **along the route**. It is worked out again at most every **Route interval** seconds and only when the player or the target moved **Route move threshold** metres, or the target changed: never every frame. When the path ends short of the place (it is off the walkable ground) the last part is a straight line. With no walkable path at all (no navigation baked), **Route no path** says: a dashed **straight line**, or nothing. A map shows the part of the route on it (outdoors, or the interior that is open). A target in another world has no route.

### On the screen, the compass and the beam

- **Screen markers** (on by default): the followed place and the waypoints have an icon above them on the screen with the distance ("35 m", "1.2 km"); the followed one stays on the edge with an arrow when it is off the screen or behind. Hidden within 4 m.
- **The compass** (off by default: **Compass enabled**): a bar at the top of the screen that turns with the camera, with the directions (N, NE, E ...), the followed place and its distance (on the end of the bar when it is behind), the waypoints and the markers near the player. Which markers: **Compass kinds** (quests, waypoints and entrances by default; a box per kind in the Gameplay Config editor), within **Compass range** metres, across **Compass field** degrees. It reads the same marker list as the maps, so the player's map filters, discovery (what is not known is not shown) and the interior the player is in apply.
- **The beam** (none by default): **Tracked beam vfx** picks a **Loop** effect of the [VFX library](/basic/assets/vfx) that is put at the followed place (a pillar of light, say). The toolkit has none of its own: choose one you made. Hidden within **Beam hide distance** metres.

A HUD scene of your own can hold a `ScreenMarkersUI` or a `CompassUI` (a Control with the script) placed where you want it; when the HUD has none, the game makes them (the compass only when it is on).

### What it costs

The objective markers are looked at every two seconds and when a quest changes. The route is one path query at most once a second, only after a move or a new target (a fraction of a millisecond on a small mesh). The compass reads the markers of the grid cells within its range five times a second (about two hundred of 3000 markers in the world, about a quarter of a millisecond) and places them every frame (a few angles). The screen markers project the target and the waypoints every frame.

## Fast travel

The party can **travel** to places it knows, in two ways that can be used together or alone: **free travel** (choose a known travel point on the world map and go, from anywhere or only from a travel point) and a **travel network** (routes between travel points, like flight paths or coaches: travel only from the point you stand at, along routes, with a cost and a travel time, and an optional **ride** along a path). Both are **off by default**: with both off the maps are as before. Everything is in **Gameplay Config > Fast Travel** ([Gameplay config](/basic/game-settings/gameplay-config#fast-travel)).

### Travel points: the TravelPoint node

Add a **TravelPoint** node (Add Child Node > TravelPoint) to the world scene where the party should arrive, on the ground, facing the way the party should look (its forward, -Z). It is a [MapMarker](#a-marker-of-your-own-the-mapmarker-node) of the kind **Travel points** with the `fast_travel` icon, so it is on the world map and the mini map, and with [discovery](#discovery) on it is found like a placed marker (walking near it, a viewpoint, a map item, an event); with discovery off every point is known. Its **Marker Id** is the point's name: routes, events, conditions and saves find it by that name, so give every point one (the node warns you when it has none).

| Setting (group **Travel point**) | What it does | Default |
|---|---|---|
| **Free travel** | A destination of free travel | on |
| **On network** | A stop of the travel network | on |
| **Cost override** | What free travel to this point costs (-1 = the project's cost and cost per kilometre) | -1 |
| **Conditions** | Who may travel here (all must be met, asked with the player): a quest done, a reputation. Empty = anyone | |

**Other worlds.** When you **save the world scene** in the editor, its travel points are written into the world (`WorldData.travel_points`), so the other worlds can list them and travel there. Save a world scene after you add, move or rename its points.

### Free travel

With **Free travel enabled**, the world map has a **Travel** button. Travel mode lists every known travel point (and, with **Free travel to zones**, every discovered zone of this world that is not an interior), grouped by world (this world first), with what each costs and, when the clock moves on, how long it takes. Choose one in the list or **click a travel point on the map**: the bar under the map says what it costs (or why the party cannot go), and **Go** travels. A zone is reached at a travel point inside it, else in the middle of its ground.

| Setting | What it does | Default |
|---|---|---|
| **Free travel enabled** | The switch | off |
| **Free travel to zones** | The discovered zones of this world are destinations too (not interiors) | off |
| **Free travel start** | *Anywhere*, or only *At a travel point* (within the travel point radius) | Anywhere |
| **Free travel currency id** | The currency it costs (a drop-down of the currencies; *None* = free) | None |
| **Free travel cost** | A flat cost a trip | `0` |
| **Free travel cost per km** | And this much a kilometre of straight distance, rounded up (a trip to another world costs the flat cost only) | `0` |
| **Free travel cooldown** | Seconds of game time before the next free trip (saved with the character) | `0` |
| **Free travel minutes per km** | The travel time of a free trip, for the clock (a trip to another world takes an hour) | `10` |

### The travel network

With **Travel network enabled**, routes join travel points. Set them in the **Worlds** editor, **Travel** (under the map preview): the travel points of the world (what its scene wrote) and **the routes that start at them**. A route has:

| Field | What it does |
|---|---|
| **Id** | The route's name: the Fast Travel event (*Unlock a route*) and the Travel condition find it by it |
| **From**, **To world**, **To** | The two points. The other end can be in another world |
| **Both ways** | Off = one way only (a river boat that only goes downstream) |
| **Currency**, **Cost** | What it costs (*None* = free) |
| **Minutes** | Its travel time in game minutes: what *Fastest* compares, and how far the clock moves on with **Travel advances clock** (the player sees the time only then) |
| **Known** | When the player knows it: *Always*, *When both points are known* (discovery), or *Only by an event* (Fast Travel > *Unlock a route*) |
| **Ride path**, **Ride mount**, **Ride speed** | An optional ride (below) |
| **Conditions** | Who may take it (asked with the player) |

A route with a problem (a point that is missing, the same point at both ends) says so in orange under the list.

The party travels **only from the travel point it stands at** (within **Travel point radius**). Open the world map there (or with an NPC that opens the map: a **Show UI Panel** interaction with the panel `world_map` on a flight master opens it in travel mode when the party stands at a point). The list shows every point the network reaches from here, over one route or **several** (**Travel multi stop**), by the trip **Travel pick** chooses: the *Fastest*, the *Cheapest* or the one with the *Fewest stops*. Each route's cost is paid; a trip of several routes shows its stops. The routes the player knows between points of this world are drawn as lines on the world map, the chosen trip lit, a one-way route with an arrow.

**A ride.** A route inside one world can have a **ride**: the path of a **Path3D** node of the world scene (from the scene's root, e.g. `Travel/ToHarbour`), ridden from its end nearer the start at **Ride speed** metres a second (game time: it slows with the game and with the rider's own time), optionally on a **Ride mount** (summoned for the ride). The rider is carried along the path, then the party is gathered at the point with a fade. A game saved during a ride puts the party where the ride goes; if the rider dies on the way, the trip ends there. **Travel rides** off: every trip is a fade.

### The rules of both

| Setting | What it does | Default |
|---|---|---|
| **Travel point radius** | How near a point the party must stand to count as at it | `10` |
| **Travel blocked in combat** | No trip while the party is in combat | on |
| **Travel blocked indoors** | No trip from inside an interior | off |
| **Travel blocked mounted** | No trip while mounted (off: the party gets off first) | off |
| **Travel advances clock** | The game clock moves on by the travel time | off |
| **Travel fade seconds** | How long the screen takes to go dark, and to come back (real time) | `0.4` |
| **Travel notice** | *Travelled to Goldshire* in the chat | on |

Nobody travels while dead, or while a trip or a world change is under way.

### The trip

The screen fades to black, the whole party is put at the point, facing the way the point faces (several members round it), the camera is set behind the leader again, the clock moves on (an option), the screen comes back and the chat says *Travelled to ...*. If the player was **following** that travel point, it is let go; the route of the map is worked out again (a waypoint at the place is taken off when the party arrives). A trip to **another world** goes through the world change (its loading screen) and puts the party at the point there. Other worlds' points are only in the list: each map draws its own world.

### Events

- The action **Fast Travel** (group *Map*): *Travel to a point* (a point by its Marker Id and world; free of charge and without the rules unless you tick **Check rules** and **Pay cost**; **Wait for arrival**), *Open the travel map* (the world map in travel mode), *Unlock a point* / *Forget a point* (what the player knows), *Unlock a route* / *Lock a route*. In the local event palette: *Then > Fast travel to a travel point*.
- The condition **Travel**: *Route known*, *Point known*, *Free travel ready* (on and no wait), *Travelling*. In the local event palette: *If > A travel route is known*.
- **Map Discovered** and **Add To Map** work on travel points by their Marker Id, like any placed marker.

### Saving

What the player knows of the points and the routes unlocked by events is kept with [discovery](#saving) (per character, or account-wide with that option). The wait of free travel is saved with the character.

### What it costs

Nothing while nobody travels. The network is built when it is first asked for after a change (a point or a route), and every trip from a point is worked out in one pass when the travel list is opened: a network of 40 points and 80 routes takes about a millisecond for both, one of 200 points and 600 routes 3 to 5 ms to build and 3 to 6 ms to search.

## Labels

### The names of the zones

Every zone shown on the open map has its name written on it. A name **keeps clear of the markers** and of the other names: when a marker stands in the middle of a zone its name moves a little up, down or to the side, the nearest free place first, and stays inside its zone if it can. When nothing is free it covers as little of the markers as possible; a name that would cover another name is left out (the bigger zone keeps its name). A name does not jump while creatures walk past it, and a name too long for the map is written over two lines. On a very full map, where placing every name takes more than a few milliseconds, the names move along with the map while the player drags or zooms it and are placed again once it rests. A zone the player has not discovered has no name; one only heard of has a faded one.

How they look is in [Gameplay Config > General > Map Look](/basic/game-settings/gameplay-config#map-look). With the defaults they look as plain as they can: one size, level, in the middle of the zone. For a map that reads like an atlas turn on **Map names inside zones** (the name stands where the zone is widest: never in the bay of a zone shaped like a C), **Map names size by area** (big zones have big names), **Map names tilt** (the name of a long valley follows the valley) and choose a **font**, capitals and some **letter spacing**.

### Map labels: texts of your own

A **map label** is a text you put on the world map: the name of a sea, of a mountain range, of a battlefield. In the **Worlds** editor, under the map preview, **Map labels** lists those of the world.

1. Press **Add label** and click the place on the picture. (**Place on the map** lets you click again; you can also drag a label on the picture.)
2. Write its **text** (it can have several lines) and set how it looks. Every change is saved with the world.

| Field | What it does | Default |
|---|---|---|
| **Text** | What is written. Translated like the names of the zones: the [localization](/basic/game-settings/localization) tables list it | |
| **x**, **z** | Where the middle of the text is, in metres of the world | |
| **Zone** | The zone it belongs to. It is hidden until the player discovers the zone, and a label of a zone inside an **interior** is drawn on the map of that interior. *None* = an outdoor text that is always shown | None |
| **Shown on** (World, Region, Interior) | The layers it is written on | all |
| **At least (m)**, **At most (m)** | Shown only while the map shows at least / at most this many metres: a small bay that appears when the player zooms in. `0` = no limit | `0`, `0` |
| **Priority** | Which label keeps its place when two want the same one (the names of zones have 0) | `10` |
| **May be moved** | It goes out of the way of markers like the name of a zone. Off: it stays exactly where you put it and the names go round it | off |
| **Font**, **Size** | The font (*none* = the font of the zone names) and the size in pixels while the whole map is shown | none, `22` |
| **Grows with the map** | It grows as the player zooms in, as if it were painted on the map. Off: the same size at every zoom | off |
| **Angle** | Degrees, clockwise | `0` |
| **Colour**, **Outline**, **Outline width** | The outline in pixels (`0` = none) | white, black, `4` |
| **Letter spacing**, **Capitals** | More room between the letters (pixels); written in capitals | `0`, off |

## Zoom, pan and the gamepad

**Mouse.** The **wheel** zooms in and out at the mouse, and while the map is zoomed in a **drag** with the left or the middle button moves it. It stays inside the open map: zoomed out all the way the whole map is shown, and the closest zoom is **Map zoom most** (8 times). Zooming never opens another map: a **click** goes into a zone, **Back** goes out. Every click does what it does on the whole map; while the map is zoomed in a left click counts when the button comes **up**, so that a drag is not a click. Markers and labels that are only for closer zooms come up on the way in.

**Gamepad.** The map has a cursor of its own, shown as soon as a stick or a button of the gamepad is used while the window is open and hidden when the mouse moves:

| Button | What it does |
|---|---|
| **Left stick** | Moves the cursor. It is slower over a marker, and let go near one it goes onto it (the player can turn that off). Pushed against the edge of a zoomed map it takes the map along |
| **D-pad** | Jumps to the next marker in that direction |
| **Right stick** | Moves the map |
| **Right / left trigger** | Zooms in / out |
| **A** | A left click: into a zone or an entrance, closer to a group of markers, follow a waypoint, choose a travel point; pressed again on the travel point chosen it travels there |
| **X** | A right click: put or take off a waypoint, follow a marker |
| **B** | Back: the map above; on the world map the window closes |
| **Shoulder buttons** | The floor below / above of an interior |

The name of what is under the cursor is written beside it, and a line under the map says what the buttons do. These actions (`map_cursor_...`) are made by the toolkit: you do not have to add them to the **Input Map** (if you do, yours are used). **Game Settings > Settings > Keybinds** lists them with the other actions: tick the ones the player may rebind (to a key, a button, a stick or a trigger).

While the window is open the gamepad works for the map only. A game that moves the character with the same stick has to stop doing so while a window is open.

## Overlays

Overlays are drawn over the map and change while the game runs. **Each one is off until you turn it on** in **Gameplay Config > General > Map Look**. The player can turn it off again, in the settings (**UI > Maps**) or in the **Overlays** list of the window (under the legend), which lists only the overlays your game has. They are read about once a second while the window is open, on real time.

### The clock and the night

- **Map clock**: the time of the game in the top bar of the window, written as the game's clock writes it (*08:05*). The player cannot turn it off.
- **Map night shade**: the map darker and bluer at night. It fades in over the hour round the sunset and out round the sunrise of the [Sun config](/basic/world/sun-config) in use; a sun with no day and night cycle gives no night. In high contrast it is half as strong.

### The weather

**Map weather icons** puts the icon of the weather of each zone before its name. Choose the icon of each weather in **World Configs > Weather > Look > Map icon**; six come with the toolkit (`weather_clear`, `weather_cloudy`, `weather_rain`, `weather_storm`, `weather_snow`, `weather_fog`), in the group *Weather* of the [map icons](/basic/game-settings/ui-settings#map-icons). A weather with no map icon shows none.

The weather of a zone is the one the game is using there: one an event set for it; else the zone's own **Weather** rule (a weather; for a table, the weather the table picked, and nothing while it has not picked yet; a clear sky shows nothing); else the zone it is part of, then the world. The map never picks from a table itself.

### Territory

**Map territory** shades each zone held by a faction. Choose the faction in the **Worlds** editor > **Zones** > **Held by** (the first choice: the faction of the zone it is part of, so a village in a held valley is held too). The shade is the colour of what the faction is to the player, from the player's **Friendly**, **Neutral** and **Hostile color** settings, with a pattern of its own so that it reads without the colour: **dots** for a friendly faction, **level lines** for a neutral one, a **grid** for a hostile one. **Map territory faction colors** shades each zone in its faction's own **Faction color** instead, with no pattern. Zones the player has not discovered and interiors are not shaded.

An event changes who holds a zone with the **Map Overlay** action (*Set zone faction*; *Clear zone faction* gives the zone its own back). The changes are saved with the game, as facts of the world: the same for every player.

### Level ranges

**Map level ranges** writes *Lv 10-15* under the name of each zone that has levels (**Worlds** editor > **Zones** > **Levels**, from and to; `0` = none). *Lv 12* when both are one, *Lv 10+* when there is no top. The colour says how hard it is for the player: **grey** far under the player (more than 5 levels), **green** under, **yellow** round the player's level, **orange** over, **red** far over (more than 3 levels). They are never shown while **NPC Level Scaling** is on (the levels follow the player then). The texts are interface texts to translate (`Lv {low}-{high}`, `Lv {level}`, `Lv {low}+`).

### Events on the map

A marker of the kind **Events** shows an event under way, with a ring of its radius that pulses (on real time, also while the game is paused). There are two ways to show one:

- **A local event**: tick **On map** in the **Local Events** dock (beside **On** and **Once**). The marker is at the place of the rule while its actions run, and goes when they are done. Its name, the radius of its ring and its icon are in the **Map** group of the Inspector (**Map label**: empty = the name of the rule; **Map radius** in metres: `0` = a small ring round the icon; **Map icon id**: empty = `event`).
- **The Map Overlay action** (group *Map*): **Show event** with an **Event key**, a **Label** (translated like the text of a popup; empty = the key), the **World id** (`0` = the world the party is in), a **Position**, a **Radius** and an **Icon id**. It stays until **Hide event** with the same key, and is saved with the game (the world's). The same key again moves it.

The player hides them with the kind **Events** in the legend.

## The player's map settings

In the settings menu, under **UI > Maps** ([Game Settings](/basic/game-settings/settings#ui)). They work at once, without opening the map again, and never show a thing the game turned off:

- **Map icon size** and **Map text size** for the world map, the mini map, the compass and the markers on the screen.
- **Map high contrast**: the picture of the map is darker and has little colour, the borders are thicker and light, zones not discovered are hatched, names stand on a dark plate and icons on a dark disc with a light edge. The mini map is darkened under its icons, and the compass is a solid dark bar.
- **Map marker shapes**: what a marker is to the player without its colour: a **friendly** one stands on a circle, a **neutral** one on a square, a **hostile** one on a diamond (the legend says so too), and the routes of the travel network are **double lines**, so they are not taken for the route to the followed target (a solid line, dashed where there is no walkable path).
- **Show compass**, **Show screen markers**, **Show route**: hide a part the game has. A part the game does not have is not in the menu.
- **Map cursor snap**: the gamepad cursor goes onto markers.
- **Map show weather**, **Map show night**, **Map show territory**, **Map show levels**: hide an [overlay](#overlays) the game has (the Overlays list of the window does the same). An overlay the game does not have is not in the menu.

## Settings of the window

On the root node of the panel scene:

| Setting | What it does | Default |
|---|---|---|
| **Zoom seconds** | How long the map takes to zoom into a zone | 0.35 |
| **Zoom margin** | How much room is left round a region with no picture of its own (1.35 = a third more than its box) | 1.35 |
| **Minimum view** | The smallest part of the map shown by a zoom into such a region, or into a group of markers. How close the **player** can zoom is [Map zoom most](/basic/game-settings/gameplay-config#map-look) | 0.06 |
| **Interior cell** | The cell of the map of an interior, in metres | 1 |
| **Marker refresh seconds** | How often the open map reads the markers (real seconds) | 0.1 |
| **Highlight seconds** | How long a marker found by the search stays lit | 2 |
| **Layer names**: **World layer name**, **Region layer name**, **Interior layer name** | The names of the layers, shown at the top of the window (the world's is also the first crumb). Call them what your game calls them (*Azeroth*, *Zone*, *Dungeon*); they are translated like any text of the game ([Localization](/basic/game-settings/localization)), found by the text you type | World, Region, Interior |

The panel options of every panel ([UI panels](/basic/user-interface/ui-panels#options-of-a-panel)) apply: the **Panel keybind** (4), the **Screen space**, the mini menu icon.

## Not built yet (the next steps)

The map space, the pictures, the layers, the markers, discovery, quests and routes, fast travel, labels, the player's map settings, the zoom, the picture styles and the overlays are done. Next:

- **A level above the worlds** (several world scenes on one picture, a galaxy): later, as an optional picture of your own.

## For developers

- `ZoneMap.build(zone_ids, default_zone, rect, terrain, volumes, cell = 4.0)` makes the picture of the zones (one byte a cell, by default the 4 m of the terrain's zone layer, up to 2048 cells a side) and answers `zone_at_world`, `zone_at_uv`, `bounds_of(zone, with_children)`, `centre_of`, `family_of`, `uv_of_world`, `world_of_uv` and `is_painted(zone)`.
- `WorldMapLayers.build(world, zone_map, volumes)` answers the layers: `has_own_map`, `is_interior`, `is_floor`, `floors_of` (highest first), `map_parent`, `path_of` (the crumbs), `place_of` and `opening_place(chain)` (where a zone, or the party's zones from the `ZoneTracker`, is shown), `layer_list`. `WorldMapLayers.rule_says_own_map` is the Map choice on its own.
- `WorldMapView` is the control that draws it: the shader `world_map.gdshader` (the world's picture placed by its area, a region's or a floor's picture over it with `set_detail(texture, rect)`, the zone tint, the outlines, the dark outside the open zone; the borders of the cells are smoothed so a zoomed map has no staircases), the names, the party marker and the mouse. `view_world` is the part of the world shown, in metres. Put your own `WorldMapView` in a scene of your own to make a different window (a map on the pause menu, a map in a quest).
- `WorldMapPanelUI.open_layer(layer, floor)`, `open_zone(zone)`, `back()`, `open_on_player()` and `get_crumbs()` move the window; the scene's `%Breadcrumb`, `%LayerLabel` and `%FloorPicker` are optional (an old scene with a `%PathLabel` gets the path as one line).
- `WorldMapMaker.load_minimap(world_id)` gives the minimap tiles put together and the square they cover (the custom map check and the reference sheet use it); `minimap_tile_rect`, `square_on_grid`, `stitch_tiles` and `world_picture_from` are the steps.
- To change the look, change the shader or the panel scene `world_map_panel_ui_template.tscn`.
- **Markers.** The list is a `MapMarkerRegistry` (`world_container.map_markers`, or `MapMarkerRegistry.current`), started when a world is loaded and stopped before it is unloaded. A marker is a `MapMarkerInfo` (`MapMarkerInfo.make(key, icon_id, kind, label)`; set `world_position` or `node` to follow). `add` (the same key replaces), `remove`, `changed`, `markers_in_rect`, `search`, `count_by_kind`, `get_tracked`, `set_tracked`, `zone_at`. The kinds, their priorities and layers are in `MapMarkerKinds`.
- **Sources.** Each kind of marker comes from a **source**, a class that extends `MapMarkerSource` (`PlacedMarkerSource`, `EntityMarkerSource`, `ServiceMarkerSource`, `QuestGiverMarkerSource`, `EntranceMarkerSource`, `GatheringMarkerSource`, `PartyMarkerSource`, `CorpseMarkerSource`, `MountMarkerSource`, `ObjectiveMarkerSource`, `WaypointMarkerSource`, `EventMarkerSource`). The list finds every source class of the project by itself, like the [random styles](/basic/types-and-groups/random-styles): write a class that extends `MapMarkerSource`, add its markers in `_start()` with `add_marker`, connect signals with `listen` (they are let go when the world unloads), set `refresh_interval` for what has no signal. `set_source_enabled(&"MountMarkerSource", false)` turns one off.
- **Icons in code.** `Entity.get_map_icon_id()` / `InteractableObject.get_map_icon_id()` give the chosen Map icon (placed, else spawner, else definition); `set_map_icon_override` sets one; `map_marker_changed` tells the sources something changed (death, the quest mark, the fog). `MapMarkerType` (set by the quest system) still marks quest targets.
- **Discovery.** `MapDiscovery` (`world_container.map_discovery`, or `MapDiscovery.current`): `zone_state(zone)`, `set_zone_state(zone, state, exact)`, `discover_zone(zone, by_party)`, `marker_state(key)`, `set_marker_state(key, state, exact, world)`, `find_marker`, `reveal_zone(zone, state, fog, markers, sub_zones)`, `reveal_circle(centre, radius, state)`, `use_viewpoint`, `completion_of(zone)`, `is_explored(x, z)`, `to_save_data` / `from_save_data` / `reset`; the signals `discovered(what, id, state, by_party)` and `changed`. A marker takes part when it has a `discovery_key` and a `discovery` rule (`MapMarkerInfo.Discovery`); `get_state()` is what is drawn (the source's `state` and the player's `known`). The fog is a `MapFog` (one byte a cell, `get_texture()` for drawing). `MapMarker.discovery_key_of(marker_id)` is the name of a placed marker.
- **Drawing.** `MiniMapMarkers` (the mini map layer: `world_at` turns a point of the layer into a world place, `screen_of` the other way) and `WorldMapView.set_markers` draw the list; `MapMarkerDraw` has the shared drawing (states, groups, edge arrows). `WorldMapPanelUI.request_focus(world_position)` opens the map centred on a place; `search_markers(text)`, `focus_marker`, `set_kind_shown(shown, kind)` are what the search box and the legend call. The filters are `MapMarkerFilters` (`user://map_filters.cfg`). Kinds per map: `WorldData.map_hidden_kinds`, `ZoneMapEntry.hidden_kinds`, `WorldData.kinds_hidden_on(zone_id)`.

- **Quests and routes.** `MapNavigation` (`world_container.map_navigation`, or `MapNavigation.current`): `track_objective(quest, objective)` (objective 0 = the hand-in), `track_waypoint(id)`, `track_marker(marker)`, `toggle_marker`, `stop_tracking`, `get_target`, `get_target_marker`, `get_target_position`, `get_target_distance`, `get_target_label`; `add_waypoint(position, label, world, follow)`, `remove_waypoint`, `clear_waypoints`, `get_waypoints(world)`; `route` (a `MapRoute`: `kind`, `points`, `length`, `remaining_from`, `runs_in(interior)`; `MapRoute.compute(map, from, to)` on its own); the signals `target_changed`, `waypoints_changed`, `route_changed`, `waypoint_reached`; `to_save_data` / `from_save_data` / `reset`. Where an objective is: `QuestMapLocator.places_of(objective, hub, registry)` (its `QuestMapPlace`, or worked out from the trigger); the markers come from `ObjectiveMarkerSource` (`markers_of(quest, objective)`) and `WaypointMarkerSource`. The HUD parts are `CompassUI` and `ScreenMarkersUI`.

- **Fast travel.** `FastTravel` (`world_container.fast_travel`, or `FastTravel.current`): `destinations()` (each a Dictionary with its `key`, `mode`, `costs`, `minutes`, `legs` and a `blocker`: why not now), `destination_of(key)`, `travel(destination, check, pay)`, `travel_to_point(world, id)`, `start_blocker(mode)`, `blocker_of(destination)`, `point_here()`, `points_of(world)`, `get_point(world, id)`, `is_point_known`, `set_point_known`, `is_route_known`, `set_route_unlocked`, `get_network()` (a `TravelNetwork`: `plans_from(point key, pick, multi_stop)`, `plan(from, to)`), `cooldown_left`, `start_cooldown`, `cancel_trip()` (lets a trip go: the party stays where it is); the signals `travel_started`, `travel_finished` (`destination["arrived"]` is false when the trip ended on the way), `network_changed`; `to_save_data` / `from_save_data` / `reset`. The data: `TravelPointData` (`WorldData.travel_points`, written by `WorldScene.sync_travel_points()` on save), `TravelRoute` (`WorldData.travel_routes`). A ride is a `TravelRide` (`begin(rider, path, speed, start_at, mount)`). `WorldMapPanelUI.request_travel()` opens the next window in travel mode; `set_travel_mode(on)`, `select_travel(key)`, `travel_to_selected()`.

- **Labels.** `MapLabel` (`WorldData.map_labels`, `get_map_label(id)`, `make_map_label_id()`) is the data; `WorldMapView.set_map_labels(list)` gives them to a view of your own. `WorldMapLabels` places and draws every text: give it entries and a function from the world to the screen and it works on any map. `ZoneMap.name_place_of(zone)` is the place of a zone farthest from its border, with the room there and the zone's long way. The layout is made again only when the part shown, a marker or a text changed.
- **Zoom and pan.** `WorldMapView.zoom_at(point, factor)`, `pan_by(pixels)`, `get_zoom()`, `is_zoomed_in()`, the signal `view_moved`; `open_rect` is the part of the world they stay inside (empty = no zoom). `click_at(point, button)` and `hover_at(point)` are the mouse for code. `WorldMapCursor` is the gamepad cursor (`setup(view)`, its signals `select_pressed`, `waypoint_pressed`, `back_pressed`, `floor_asked`); `WorldMapCursor.ACTIONS` has its actions and their buttons.
- **Picture styles.** `MapStyle` (`is_plain()`, `draws_contours()`, `describe()`); `WorldMapView.world_style` (the world's; null = the project's), `get_style()`, `is_styled()`, `set_heights(texture, rect, metres)`. The heights: `WorldMapMaker.bake_heights(rect, side, height_of)` (an RG8 image, 16 bits over red and green, with the lowest and highest metres) and `WorldScene.bake_heights(force)`. The shader part is `world_map_style.gdshaderinc`, read inside `picture_at()` of `world_map.gdshader`.
- **Overlays.** `WorldMapOverlays` is what the map draws (`WorldMapView.overlays`: `weather_icons`, `night`, `faction_changes`, `player_level`; `night_amount(hour, sun)`, `clock_text(hour)`, `level_text(low, high)`, `difficulty_color(low, high, level)`, `held_by(zone, changes)`, `territory_table(zone_map, own_colours)`); the window fills it (`WorldMapPanelUI.refresh_overlays()`, `available_overlays()`, `set_overlay_shown(on, setting)`). `WeatherSystem.weather_of_zone(zone)` gives `{known, weather}` without picking from a table. What events changed is `MapOverlays` (`world_container.map_overlays`): `set_zone_faction`, `clear_zone_faction`, `faction_of`, `show_event`, `hide_event`, the signal `changed`, `to_save_data` (saved as `map_overlays`, `"whose": "world"`), `from_save_data`, `reset`. The markers of events come from `EventMarkerSource`; `WorldMapView.tick_events(seconds)` moves the pulse of their rings.
- **The player's map settings.** `MapLook` answers them (`icon_scale()`, `font_size(size)`, `high_contrast()`, `marker_shapes()`, `route_shown()`, `weather_shown()`, `night_shown()`, `territory_shown()`, `levels_shown()` ...): ask it in a map of your own and it follows the settings live. `MapMarkerInfo.get_relation()` is what a marker is to the player; `MapMarkerDraw.draw_icon(..., relation)` draws the shape behind it.

Related: [Zones](/basic/world/zones), [UI panels](/basic/user-interface/ui-panels), [Worlds](/basic/world/worlds#map-preview).
