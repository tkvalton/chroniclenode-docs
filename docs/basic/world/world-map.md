# World map

The **world map** is a window the player opens (the **M** key, panel number 4) that shows the world from above with its **zones** laid over it. It has **layers**: the **World**, a **Region** (a zone of the ground with a map of its own) and an **Interior** (a building, a cave, a dungeon). Move the mouse over the map and the zone under it lights up with its name; click a zone that has a map of its own and the map **goes into it**, with the world around it darkened. **Back** goes up one map, the **breadcrumb** at the top (*World > Elwynn > Fargodeep Mine*) can be clicked, an interior with several floors has a **floor drop-down**, the list on the left opens any map, and a marker shows where the party is. The map **opens on the player's layer**: inside a cave, M opens the map of the cave.

It is a [UI panel](/basic/user-interface/ui-panels) (`WorldMapPanelUI`, the panel name `world_map`) in the `UIPanels` of the in-game interface, so it opens, closes and gets its mini menu button like the quest log. It costs nothing until the player opens it.

## What it is made of

| Part | Where it comes from |
|---|---|
| The **picture** of the world | The **minimap tiles** put together (**Generate Minimap**, then **Generate Map Preview**: see below). A file in the maps folder of the world |
| **Where the picture is** in the world | The map rect the same button stores in the world (`WorldData.map_rect`): the minimap square |
| The **picture of each map** | The **Generate Zone Maps** button (below): a picture of every zone with a map of its own and the area it covers, files in the maps folder of the world, listed in `WorldData.zone_maps` |
| Which zones **have a map** | The **Map** choice of each zone ([Layers](#layers-world-region-interior) below) |
| The **zones** | Worked out from the world every time the map is opened, so a zone you painted a minute ago is on it: the **default zone** of the world fills everything, the zones **painted on the terrain** go over it, and the **zone volumes** go over those (the highest priority on top). The same order the game uses to say which zone the party is in |
| The **names** | The name of each zone, in the middle of its ground. The default zone is "everywhere else" and gets no name on the map |
| The **colours** | The colour of each zone ([Zones](/basic/world/zones)) |
| The **party marker** | The position and the direction of the current player |

Nothing about the zones is saved with the map: only the picture and its rect are. If you change a zone, you do not have to make the map again; if you change the **world** (a new hill, a new road) you make the picture again.

## One map space: the minimap is the guide

Every world has **one map space**: the square of the **minimap** (its *Minimap Size* and *Minimap Center*), in the world's own metres (x across, z down). The minimap tiles, the picture of the world, the reference sheet, the fog of war and the zones of the world map all cover that same square, and every picture says which part of it it covers. So **a place of the world is a place of every map**: the party marker (and later every marker) sits at its real position on the world map, on a region's map, on an interior's map and on a map you drew yourself, with no work from you.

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

## What the player sees

- **World.** The whole map. Every zone is tinted in its colour with a thin outline; the regions have their names. The zone under the mouse is brighter and named at the top of the window. On the world map the mouse means the **region** (a village or a cave inside it lights up the region), and a click goes into it. A zone **On parent's map** is lit and named but not entered.
- **Region.** A click zooms the map into the region over about a third of a second: to the area of its picture (laid over the world's) when it has one, else to the zone with some room round it. Everything outside it is darker; its sub-zones and interiors show their names and light up under the mouse. A click on an **interior** or a zone with **Own map** goes in; a village on its parent's map only lights up.
- **Interior.** Its own map over its square, made of its volumes in 1 m cells (finer than the ground's 4 m, so a room has its own shape), with its picture under it. Rooms on its map light up; the **floor drop-down** changes floor.
- **The top of the window** has the **breadcrumb** (*World > Elwynn > Fargodeep*: click a crumb to open its map), the **name of the layer** (World, Region, Interior) and the floor drop-down when there are floors. **Back** goes up one map. The **list** on the left has the maps of the world: each region, the cities and interiors under it, the floors under their interior.

## Settings of the window

On the root node of the panel scene:

| Setting | What it does | Default |
|---|---|---|
| **Zoom seconds** | How long the map takes to zoom into a zone | 0.35 |
| **Zoom margin** | How much room is left round a region with no picture of its own (1.35 = a third more than its box) | 1.35 |
| **Minimum view** | The smallest part of the map a zoom into such a region shows | 0.06 |
| **Interior cell** | The cell of the map of an interior, in metres | 1 |
| **Layer names**: **World layer name**, **Region layer name**, **Interior layer name** | The names of the layers, shown at the top of the window (the world's is also the first crumb). Call them what your game calls them (*Azeroth*, *Zone*, *Dungeon*); they are translated like any text of the game ([Localization](/basic/game-settings/localization)), found by the text you type | World, Region, Interior |

The panel options of every panel ([UI panels](/basic/user-interface/ui-panels#options-of-a-panel)) apply: the **Panel keybind** (4), the **Screen space**, the mini menu icon.

## Not built yet (the next steps)

The map space, the pictures and the layers are done. Next, in this order:

- **Markers.** Quest markers, fast travel points, info markers (town names, vendors, entrances), the party's friends and your own pins, put on every map (and the minimap) by their world position, with kinds you turn on or off per map, filters and a legend.
- **Discovery**: showing only the zones and places the party has found (entering a zone, walking off the fog of war, viewpoints, map items), per character or for the whole account.
- **Quests and routes**: objectives and their areas on the map, waypoints, a route and a compass bar.
- **Fast travel**: to discovered points, or along a travel network.
- **Looks**: picture styles (parchment, painted), placed labels, overlays.
- **A level above the worlds** (several world scenes on one picture, a galaxy): later, as an optional picture of your own.

## For developers

- `ZoneMap.build(zone_ids, default_zone, rect, terrain, volumes, cell = 4.0)` makes the picture of the zones (one byte a cell, by default the 4 m of the terrain's zone layer, up to 2048 cells a side) and answers `zone_at_world`, `zone_at_uv`, `bounds_of(zone, with_children)`, `centre_of`, `family_of`, `uv_of_world`, `world_of_uv` and `is_painted(zone)`.
- `WorldMapLayers.build(world, zone_map, volumes)` answers the layers: `has_own_map`, `is_interior`, `is_floor`, `floors_of` (highest first), `map_parent`, `path_of` (the crumbs), `place_of` and `opening_place(chain)` (where a zone, or the party's zones from the `ZoneTracker`, is shown), `layer_list`. `WorldMapLayers.rule_says_own_map` is the Map choice on its own.
- `WorldMapView` is the control that draws it: the shader `world_map.gdshader` (the world's picture placed by its area, a region's or a floor's picture over it with `set_detail(texture, rect)`, the zone tint, the outlines, the dark outside the open zone; the borders of the cells are smoothed so a zoomed map has no staircases), the names, the party marker and the mouse. `view_world` is the part of the world shown, in metres. Put your own `WorldMapView` in a scene of your own to make a different window (a map on the pause menu, a map in a quest).
- `WorldMapPanelUI.open_layer(layer, floor)`, `open_zone(zone)`, `back()`, `open_on_player()` and `get_crumbs()` move the window; the scene's `%Breadcrumb`, `%LayerLabel` and `%FloorPicker` are optional (an old scene with a `%PathLabel` gets the path as one line).
- `WorldMapMaker.load_minimap(world_id)` gives the minimap tiles put together and the square they cover (the custom map check and the reference sheet use it); `minimap_tile_rect`, `square_on_grid`, `stitch_tiles` and `world_picture_from` are the steps.
- To change the look, change the shader or the panel scene `world_map_panel_ui_template.tscn`.

Related: [Zones](/basic/world/zones), [UI panels](/basic/user-interface/ui-panels), [Worlds](/basic/world/worlds#map-preview).
