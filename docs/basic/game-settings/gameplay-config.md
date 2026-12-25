# Gameplay Config

<Shot name="gameplay-config-editor" caption="The Gameplay Config editor (Game Settings > Gameplay Config)." />

The **Gameplay Config** holds the rules of your game that are not about one thing in the database: how combat is resolved, what death costs, how the party works, what is saved. Every field has a tooltip. The editor has eight tabs; the big ones have pages of their own, and the others are on this page.

## Categories

| Category | Groups | Where |
|---|---|---|
| **Party Management** | Party and companions, New Game Rules, Action Bar, Input | [Party Management](/basic/game-settings/gameplay-party) |
| **Controller** | The type of controller (WASD with mouse, point and click) and its settings | [Controller & Camera](/basic/game-settings/controller-and-camera) |
| **Camera** | The type of camera (third person, top-down) and its settings | [Controller & Camera](/basic/game-settings/controller-and-camera) |
| | Leveling, Kill Experience, NPC Level Scaling | [Leveling and experience](/basic/game-settings/leveling-and-experience) |
| **Combat** | Death & Revival, Threat, Damage Results, Pools, Hit-stop | [Combat](/basic/game-settings/gameplay-combat) |
| | Hit Rules (what can miss, accuracy and evasion, melee and ranged) | [Hit Rules](/basic/game-settings/hit-rules) |
| **General** | [Quests](/basic/events-and-quests/quests), Fog of War, Map Discovery, Map Quests and Routes, Fast Travel, Map Look, Mail, Footsteps, Voices, Sound variation, Developer, Breath | [below](#general) |
| **Items & Inventory** | Item Generation, Inventory Styles, Vendors, Items and inventory, Durability, Dropped Items | [below](#items-inventory) |
| **Saving** | Player Saves, Autosaves, Save Files | [below](#saving) |
| **Visuals** | Rig Markers, Outline Materials, Targeting Visuals, Telegraphs, Tactical View Visuals, Target Textures | [below](#visuals) |
| **Audio** | Music and ambience: how the world loads its tracks, the default fade, the combat music fade and end delay | [below](#audio) |
| **NPC LOD System** | LOD distance thresholds, Terrain Range, update intervals, batch processing | [below](#npc-lod-system) |

::: tip Where to start
Most games change a handful of these: the size of the party and the rules of a new game ([Party Management](/basic/game-settings/gameplay-party)), what death costs ([Combat](/basic/game-settings/gameplay-combat)), and whether attacks can miss ([Hit Rules](/basic/game-settings/hit-rules)). The rest has defaults that work.
:::

## General

### Fog of war

Fog of war hides the parts of the world the party has not seen. Unexplored ground is covered by a **shroud**; ground that was seen but is out of sight is dimmed (**explored**); what is in sight is clear. Entities in the fog are hidden. The fog is drawn by a GPU effect, so it cannot be seen in the editor's headless tests; try it in the game.

| Field | What it does | Default |
|---|---|---|
| **Fog of war enabled** | The whole system on or off | on |
| **Fog layers** | `1` = only the shroud; `2` = shroud and a dimmed "explored" layer | `2` |
| **Fog persist exploration** | What was explored stays explored (kept per world, and saved with the game) | on |
| **Fog shroud color** | The color of unexplored ground; the alpha is its strength | black |
| **Fog explored color** | The color of explored ground out of sight | black, 60 % |
| **Fog edge quality** | How smooth the edge of the fog is: sharp, low, medium, high, ultra (costlier) | Medium |
| **Fog edge softness**, **Fog blur radius** | How gradual the edge is, and how blurred | `0.3`, `1` |
| **Fog pixels per unit** | Detail of the fog image, `1` to `6` (more is sharper and uses more memory) | `4` |
| **Fog update interval** | Seconds between updates of the vision circles | `0.1` |
| **Fog entity hide mode** | How an entity in the fog is hidden: **hide the rig** (fast, collision stays), **fade with a shader** (smooth, costlier) or **hide the whole entity** (may change collision) | Hide the rig |
| **Fog fade duration** | Seconds of the fade, for the shader mode | `0.3` |
| **Fog keep collision active** | An entity hidden in the fog still collides | on |
| **Fog hide nameplates**, **Fog hide map markers** | Nameplates and map markers of entities in the fog are hidden too | on |

### Map discovery

The places of the [world map](/basic/world/world-map) start unknown and the player discovers them: by entering zones, by walking off the **map fog**, at viewpoints, with map items, through events. Off by default: then every place is known and there is no map fog. This map fog is not the fog of war above: it is only on the maps (the world map and the mini map), never in the 3D world. See [Discovery](/basic/world/world-map#discovery).

| Field | What it does | Default |
|---|---|---|
| **Map discovery enabled** | The switch | off |
| **Map discovery account wide** | What is discovered is shared by every character of the player (a file in the user folder), not kept per character | off |
| **Discover zones on enter** | Entering a zone discovers it | on |
| **Zone discovery xp** | Experience for discovering a zone by entering it (a zone can give its own) | `0` |
| **Discovery notice** | A message when the party discovers a place | on |
| **Map fog enabled** | The maps are dark where the party has not walked | off |
| **Map fog cell** | The size of a cell of the map fog, in meters (`1` to `32`) | `4` |
| **Map fog reveal radius** | How far round each member of the party walking clears the map fog | `40` |
| **Map fog color** | The color of the map fog (the alpha is how dark) | near black, 85 % |
| **Map fog hides creatures**, **services**, **gathering**, **loot** | Markers of these kinds are not drawn in the map fog | on |
| **Marker found radius** | A placed marker is found when the party walks this close (`0` = not by walking) | `30` |
| **Marker discovery xp**, **Viewpoint xp** | Experience for finding a placed marker by walking, for reaching a viewpoint | `0` |
| **Show discovery counters** | *Discovered 4/7* on the world map | on |

A world can turn discovery and the map fog on or off for itself (Worlds editor, under the map preview), a zone can be left out of discovery or give its own experience (Zones section).

### Map quests and routes

Quest objectives on the maps, following one objective, marker or waypoint, the player's waypoints, the route, the screen markers, the compass bar and the beam. Each part has its switch; with a part off, the maps are as before. See [Quests and routes](/basic/world/world-map#quests-and-routes).

| Field | What it does | Default |
|---|---|---|
| **Objective markers** | Which quests put their objectives on the maps: *Off*, *Tracked quests*, *All active* | Tracked quests |
| **Objective areas** | Draw the area of an objective (a circle, a shaded zone) | on |
| **Objective area radius** | The circle round a spawner (of an objective to kill or gather) that has no shape of its own, in meters | `30` |
| **Super tracking enabled** | The player follows one objective, marker or waypoint: the route, the distance, the compass and the beam point at it. Off: a right click on a marker tracks it as before | on |
| **Auto super track** | A quest that is given has its first objective followed, the next one when it is done, then the hand-in | on |
| **Waypoints enabled** | The player puts waypoints with a right click on the world map or the mini map | on |
| **Waypoint limit** | The most waypoints at once (the oldest goes) | `5` |
| **Waypoint remove on arrival**, **Waypoint arrival radius** | A waypoint is taken off when the player gets this close | on, `6` |
| **Route enabled** | The way to the followed place along the walkable paths, on both maps | on |
| **Route no path** | With no walkable path: a straight line, or nothing | Straight line |
| **Route interval** | The route is worked out at most this often (real seconds) | `1` |
| **Route move threshold** | ... and only after the player or the place moved this far (meters), or the target changed | `8` |
| **Tracked beam vfx** | A Loop effect of the VFX library at the followed place (a drop-down of the library's Loop effects; *None*) | None |
| **Beam hide distance** | No beam this close | `15` |
| **Screen markers enabled** | An icon with the distance above the followed place and the waypoints | on |
| **Compass enabled** | The compass bar at the top of the screen | off |
| **Compass kinds** | The kinds of markers on the compass (a box per kind) | Quests, Waypoints, Entrances |
| **Compass range**, **Compass field** | How far the compass shows markers (meters) and how wide it sees (degrees) | `200`, `180` |

### Fast travel

Travel to the places the party knows: **free travel** (choose a known travel point on the world map and go) and a **travel network** (routes between travel points, from the point you stand at). Both are off by default; with both off the maps are as before. See [Fast travel](/basic/world/world-map#fast-travel).

| Field | What it does | Default |
|---|---|---|
| **Free travel enabled** | The world map has a Travel button: go at once to any travel point the party knows | off |
| **Free travel to zones** | The discovered zones of this world are destinations too (not interiors) | off |
| **Free travel start** | *Anywhere*, or only *At a travel point* | Anywhere |
| **Free travel currency id** | The currency free travel costs (a drop-down; *None (free)*) | None |
| **Free travel cost**, **Free travel cost per km** | A flat cost a trip, and this much more a kilometer (rounded up; a trip to another world costs the flat cost only). A travel point's Cost override replaces both | `0`, `0` |
| **Free travel cooldown** | Seconds of game time before the next free trip | `0` |
| **Free travel minutes per km** | The travel time of a free trip, for the clock (another world: an hour) | `10` |
| **Travel network enabled** | Routes between travel points (the Worlds editor > Travel); the party travels only from the point it stands at | off |
| **Travel multi stop** | A trip may use several routes | on |
| **Travel pick** | Which trip: *Fastest*, *Cheapest* or *Fewest stops* | Fastest |
| **Travel rides** | Routes with a ride carry the party along their path (off: a fade) | on |
| **Travel point radius** | How near a point the party must stand to be at it (meters) | `10` |
| **Travel blocked in combat**, **indoors**, **mounted** | No trip in combat, from an interior, while mounted (mounted off: the party gets off first) | on, off, off |
| **Travel advances clock** | The game clock moves on by the travel time | off |
| **Travel fade seconds** | How long the screen takes to go dark and to come back (real time) | `0.4` |
| **Travel notice** | *Traveled to ...* in the chat | on |

### Map look

How the names on the world map look, how the player moves over it, the style of its picture and its overlays. With the defaults a name is level, in the middle of its zone, and steps aside for markers; the picture is drawn as it was taken and there are no overlays. See [Labels](/basic/world/world-map#labels), [Zoom, pan and the gamepad](/basic/world/world-map#zoom-pan-and-the-gamepad), [Picture styles](/basic/world/world-map#picture-styles) and [Overlays](/basic/world/world-map#overlays).

| Field | What it does | Default |
|---|---|---|
| **Map names avoid markers** | The names of zones keep clear of the markers and of each other. Off: they stay in the middle of their zone, under the markers | on |
| **Map names inside zones** | A name stands where its zone is widest, never in the bay of a zone shaped like a C | off |
| **Map names size by area** | How many times bigger the name of the biggest zone on the map is than that of a very small one (`1` = all the same) | `1` |
| **Map names tilt** | A name follows the long way of a long zone, tilted at most this many degrees (`0` = level) | `0` |
| **Map names font**, **font size**, **color**, **letter spacing**, **uppercase** | The look of the names (no font = the interface's; size `0` = a little bigger than the text of the interface). The font is also the one of map labels that set none | none, `0`, white, `0`, off |
| **Map zoom enabled** | The player can zoom in on the open map and move it | on |
| **Map zoom most** | How many times closer than the whole open map | `8` |
| **Map cursor speed** | The speed of the gamepad cursor (pixels a second) | `700` |
| **Map cursor snap distance** | How near a marker the cursor has to stop to go onto it (pixels) | `28` |
| **Map style** | The style of the picture of the world map (**Style the map picture**: parchment, painted, contour lines, sepia, darker edges). A world can have its own in the Worlds editor | none |
| **Map clock** | The time of the game in the top bar of the world map | off |
| **Map night shade** | The map darker at night, round the sunrise and sunset of the sun in use | off |
| **Map weather icons** | The icon of the weather of each zone before its name (the Map icon of the Weather config) | off |
| **Map territory** | Each zone held by a faction shaded in the color of what it is to the player, with a pattern (friendly dots, neutral lines, a hostile grid) | off |
| **Map territory faction colors** | The territory in each faction's own color instead, with no pattern | off |
| **Map level ranges** | *Lv 10-15* under the name of each zone with levels, colored by how hard it is for the player. Never while NPC Level Scaling is on | off |

What the **player** chooses (the size of icons and text, high contrast, shapes, hiding the compass, the route or an overlay) is in the [player's settings](/basic/game-settings/settings#ui).

### Quests

The quest settings are on the [Quests page](/basic/events-and-quests/quests#the-quest-settings): **max active quests** (`20`), **quest markers**, **quest giver VFX** ([loops over quest givers](/basic/events-and-quests/quests#loops-over-quest-givers), none by default), **default quest failure**, **quest game over delay**, **allow quest abandon**, **show quest levels**, the four **quest level gaps**, and **auto track quest objectives**.

### Mail

[Letters](/basic/events-and-quests/mail) the game sends to the player.

| Field | What it does | Default |
|---|---|---|
| **Mail access** | Where players read their letters: **At a mailbox** only, or **Anywhere** (the panel key, the mini menu button, the unread mark) | At a mailbox |
| **Mail blocked rewards** | A reward that does not fit in the bag comes in a letter, and a quest is completed at once. Off: the reward waits and is given when there is room, and a quest waits with it | off |

### Breath

How long an entity can stay under water. A [movement volume](/basic/world/movement-volumes#breath) says *where* an entity must hold its breath; these say *who*, *how long* and *what happens*.

| Field | What it does | Default |
|---|---|---|
| **Breath users** | Who holds their breath: **Nobody** (swimming is free), **Players** or **Everyone** (NPCs too) | Players |
| **Breath duration** | Seconds of breath | `20` |
| **Breath recovery speed** | How fast the breath returns above the surface, compared with how fast it ran out (`4` = four times as fast) | `4` |
| **Drowning effect id** | The [effect](/basic/abilities-and-effects/effects) that is on an entity while it has no breath (a damage over time). It comes off when the breath returns. `0` = nothing happens | `0` |

The player sees the breath in the **breath bar** of the [HUD](/basic/user-interface/hud), which shows while the breath is not full.

### Flying

All off by default. See [Flying](/basic/world/flying).

| Field | What it does | Default |
|---|---|---|
| **Fly key** | **None**: a player flies as long as the flight lasts. **Toggle**: the input action `fly` takes off and lands. **Hold**: it flies while the key is held | None |
| **Flight energy users** | Who uses up energy by flying: **Nobody**, the players and what they ride, or **Everyone** | Nobody |
| **Flight energy duration** | Seconds one can fly with full energy | `60` |
| **Flight energy recovery speed** | How fast it comes back on the ground compared with how fast it runs out | `3` |
| **Flight energy restart** | The share that has to be back before one can fly again after it ran out | `25 %` |

### Falling

| Field | What it does | Default |
|---|---|---|
| **Fall damage users** | Who is hurt by a deep fall: **Nobody**, only the players, or **Everyone** | Nobody |
| **Fall damage safe height** | A fall up to this many meters does nothing | `6` |
| **Fall damage per meter** | The share of the full health each meter above that takes (`5 %` for each meter) | `5 %` |
| **Fall damage after flight** | A fall after a flight that ended in the air hurts too | off |

The height is counted from the highest point. Water, a teleport, a ladder, a dash or a ride end a fall without harm. Fall damage cannot be dodged and is called *Fall* in the combat log.

### Footsteps

How the footstep, jump and landing sounds of entities are timed. The sounds themselves come from the [audio library](/basic/audio/sound-library#sounds-of-an-entity) (`motion/<type>/footsteps/<surface>/<movement>/`).

| Field | What it does | Default |
|---|---|---|
| **Footsteps from movement** | The game makes a footstep every stride of ground an entity walks, a jump sound when it leaves the ground and a landing sound when it comes down. It needs nothing in the animations. Turn it off if your animations call for the sounds themselves | on |
| **Footstep stride walk** | Meters between two footsteps while walking or crouching | `0.8` |
| **Footstep stride run** | Meters between two footsteps while running | `1.5` |
| **Footstep swim interval** | Seconds between two swim sounds (strokes) while swimming and moving in a [movement volume](/basic/world/movement-volumes#footsteps-in-the-volume): about the time of one stroke of your swim animation | `1.3` |

### Locomotion

How the walk and run animations follow the speed of an entity, and what a character can walk up and duck under.

| Field | What it does | Default |
|---|---|---|
| **Locomotion follows speed** | The walk and run animations play at the movement speed: a slowed entity walks slower and a hasted one faster, so the feet slide less. Kept between 0.5x and 1.5x (beyond that the feet slide again); swimming and flying keep their own speed. Off = the walk plays at its own speed whatever the speed. A Time Dilation or a Time Zone (slower or faster) changes the walk either way | on |
| **Step Height** | The highest step a player or an NPC walks up without a jump, in meters: stairs and curbs. Down a step of that height a character stays on the ground. Dashes, charges, knockbacks and pulls on the ground go over it too. Walls, steep slopes and other characters are never climbed. `0` = no steps. Mounts have a step height of their own, in their drive logic. NPCs that follow a way of the navigation climb every step it leads over, up to the **Navigation max climb** | `0.35` |
| **Crouch Height** | How high the body of a crouching character is, as a part of its height: it passes under what is higher and shots go over it. It cannot stand up where there is no room, and stands by itself where there is. `1` = crouching does not lower the body | `0.65` |

### Time

What the pause menu does to time, and which ways of changing time the game allows.

**The pause menu.** The first four settings decide what happens behind the in-game menu (Esc). In every style the menu shows and the player's character takes no keys and no clicks while it is open (it stands still and can be hit when the world runs on).

| Field | What it does | Default |
|---|---|---|
| **Pause style** | **Full pause**: the world stops while the menu is open. **Slow**: the world goes on very slowly, at the slow pause style. **Keep running**: the world goes on as if no menu were open (a Souls game, an online game) | Full pause |
| **Slow pause style** | How slow, for Slow: a [time style](/basic/types-and-groups/time-styles) (a preset or one of its own) | none = the preset *Menu slow* (0.1) |
| **Pause menu music in Keep running** | For Keep running. On: the pause menu's music plays over the game. Off: the game's music goes on under the menu, as the world and perhaps a fight do. Full pause and Slow always play it. While the pause menu's music plays, in any style, a time style's music duck (*Music volume in slow motion*) is lifted, so that music plays at its own volume; the muffle stays | Off |
| **Save while the game runs** | When the player may save while the menu is open over a world that is not stopped (Slow, Keep running, or Full pause with *Pause stops time* off): **Never**, **Out of combat** or **Always**. The save window grays out Save and says why. A menu that stops the world always allows it. Loading is always allowed | Out of combat |

During a fight, *Main menu* and *Exit* ask first in every style: they autosave, but a load starts out of the fight.

**The switches.** The next five are the kinds of the global time scale: they change the time of the whole game. In an online game one player cannot stop or slow everyone's world, so turn them off there. With a kind off, whatever asks for it (an effect, an event action, a menu, a window) goes on as if time were normal, and nothing waits for it. The last one is the local time effects: they change only what they touch, so they work online.

| Field | What it does | Default |
|---|---|---|
| **Pause stops time** | The pause menu on *Full pause*, and the windows and popups whose *Time while open* is *Stop*, stop the world. Off = they open over a running world: the world, the clock and its sounds go on, and the player's gameplay input is still off while they are open | on |
| **Story slows time** | Events and cutscenes may slow or stop the whole game (the Time Scale event action, **Try it** of [Time Styles](/basic/types-and-groups/time-styles)). Off = the action goes straight on and the game does not slow; Try it plays nothing and says so | on |
| **Gameplay slows time** | Effects may slow the whole game (the Time Scale effect: bullet time). Off = they do nothing, and the Effects editor says so on the effect | on |
| **Hit-stop slows time** | [Hit-stops](/basic/game-settings/gameplay-combat#hit-stop) with *Where* on *Whole world* may freeze the whole game for a moment. Off = none of those; hit-stops of *Only the fighters* follow *Local time effects* | on |
| **Interface slows time** | Windows and popups whose *Time while open* is *Slow*, and the pause style *Slow*, slow the whole game. Off = none of them: the world goes on at normal speed | on |
| **Local time effects** | The [Time Dilation](/advanced/abilities-and-effects/effects-status-and-control/time-dilation-effect) and [Time Zone](/advanced/abilities-and-effects/effects-area/time-zone-effect) effects change the own time of what they touch (slower, stopped or faster), and [hit-stops](/basic/game-settings/gameplay-combat#hit-stop) of *Only the fighters* freeze the two. Off = they change no one's time (a Time Zone still plays its look and child effects), and the Effects editor says so on the effects. The *Player speed in slow motion* of a [time style](/basic/types-and-groups/time-styles) is not one of them: it follows the switch of the kind that asked for the slow motion | on |

The Time Styles tab names the kinds that are off above the settings of a style.

How the pause style and the two switches work together (the menu shows and gameplay input is off in every case):

| Pause style | Both switches on | Pause stops time off | Interface slows time off |
|---|---|---|---|
| Full pause | the world stops | the world runs on | the world stops |
| Slow | the world slows | the world slows | the world runs on |
| Keep running | the world runs on | the world runs on | the world runs on |

A switch that is turned off while a window is open leaves that window as it is until it closes.

### Ground marks

Footprints and the other [marks on the ground](/basic/world/ground-weather#marks-on-the-ground).

| Field | What it does | Default |
|---|---|---|
| **Footprints enabled** | Feet leave footprints on ground that takes them (the terrain textures and the weather say which). Off = no footprints at all; the Ground Mark effect still works | on |
| **Footprint limit** | The most marks (footprints, tracks, scorches) on the ground at once; the oldest is used again. `0` = no marks | `96` |
| **Footprint view distance** | How far from the camera marks are drawn, in meters | `40` |

If an animation calls for a footstep itself (a *Call Method* track on the walk or run animation calling `_on_animation_walk_footstep_emit` or `_on_animation_run_footstep_emit` on the entity animation player; `_on_animation_jump_start_emit` and `_on_animation_jump_end_emit` for jumps, `_on_animation_swim_stroke_emit` for swim strokes), the game uses those calls and the movement adds none for that kind of sound.

### Voices

| Field | What it does | Default |
|---|---|---|
| **Voiceline pick style** | How a random voiceline of a character is picked (a voiceline played without a file name): none = any line each time; *No repeats* = never the last one. Each speaker keeps its own, per character | none |

Which file of an entity's voice or of a sound effect plays is set by the [sound variation](/basic/audio/sound-variation) below.

### Sound variation

How repeated sounds change from play to play: a little higher or lower, a little louder or quieter, which file of the list plays, and how many copies of one list can play at once. Each row is a [sound variation](/basic/audio/sound-variation) style for one kind of sound. A row left on **Default** uses its shipped preset (Types & Groups > [Random Styles](/basic/types-and-groups/random-styles)); the drop-down's Default item says which and what it plays. A list of the [Sound Library](/basic/audio/sound-library#sound-variation) or a sound's own setting wins over its row.

| Row | The sounds it covers | Default |
|---|---|---|
| **Footsteps and motion** | footsteps, jumps, landings, swim strokes (`motion`) | *Footstep*: ±6% pitch, ±2 dB, No repeats |
| **Entity voices** | the grunts and shouts of an entity's [voice](/basic/audio/entity-voices) (`entity_voices`) | *Voice*: ±2% pitch, ±1 dB, No repeats |
| **Impacts** | hits (`impact`) | *Impact*: ±8% pitch, ±2 dB, No repeats, 3 at once |
| **Effects and abilities** | casting, cast, shoot and status effect sounds | *Subtle*: ±3% pitch, ±1 dB, No repeats |
| **World** | environmental, interactable, spawn and loop sounds, and any category you add | *Subtle* |
| **Interface** | interface sounds (`ui_sfx`) | Off: each click exactly the same |

Set a row to **Off** to play its sounds exactly as they are. Voice lines, music and ambience are never varied.

### Loading

| Field | What it does | Default |
|---|---|---|
| **Load Spawns Ahead** | What the spawners of a world can make (NPCs, objects, items) is read while the world loads, on a thread: the loading takes no longer. Off: each is read when the first of its kind appears, and the game may stand still for a moment. It costs the memory of the kinds that never appear | on |

### Developer

| Field | What it does | Default |
|---|---|---|
| **Developer commands** | The developer commands of the [chat box](/basic/game-settings/chat#developer-commands) (`/give`, `/xp`, `/level`, `/money`, `/addtime`, `/settime`, `/quest`). Turn it off for a release | off |

## Items & Inventory

The rules about items have a tab of their own: how generated items get their stats, how bags work, what wears out, and what lies on the ground.

### Item generation

How [generated items](/basic/items/item-generation) are made and what level their loot has.

| Field | What it does | Default |
|---|---|---|
| **Item budget formula** | Turns the item level into the **stat budget** of an item of that level, before the slot weight, the multiplier of the item and the budget multiplier of its quality. A [formula](/basic/shared-systems/formulas): *Linear 20* gives 20 at level 1 and 400 at level 20; a curve (hyperbolic, a soft cap) makes the high levels give less and less extra. Below the formula a table shows the budget at a few levels | empty (Linear 20) |
| **Default NPC loot level** | Where the item level of NPC loot comes from when neither the loot table nor the [loot rule](/basic/items/loot-rules#where-the-item-level-comes-from) says: **Holder level** (the NPC's own), Receiver level, Party level or World level | Holder level |
| **Default object loot level** | The same for chests, crates and other objects. An object has no level of its own, so *Holder level* falls back to the party's | Party level |
| **Fallback item level** | The item level used when a source cannot give one (no party yet, a world with no level) | `1` |
| **Loot gains from** | Whose *loot quantity* and *magic find* count when the [loot rule](/basic/items/loot-rules) does not say: the one who gets the loot, the party's average, or the highest in the party. An item level that comes from the receiver follows it too | The one who gets the loot |

### Inventory styles

How the bags of characters, NPCs and containers work: slots or no limit, weight, and what happens above the limit. The fields and what they do are on [Inventories](/basic/shared-systems/inventories#inventory-styles).

| Field | What it does | Default |
|---|---|---|
| **Character inventory style** | The bag of players and companions | Slots from Bag Slots, no weight |
| **Container inventory style** | Chests, bodies and other objects. A container can have its own | the same |

### Vendors

| Field | What it does | Default |
|---|---|---|
| **Vendor Buy Back Places** | How many things a [vendor](/basic/items/vendors#buying-back) keeps for each character who sold to it, to be bought back at the price that was paid. The oldest falls out. `0` = no buying back | `12` |

### Items and inventory

| Field | What it does | Default |
|---|---|---|
| **Item weight enabled** | An older switch: it is not read any more. Weight is a rule of the [inventory styles](#inventory-styles) | off |

*Weight is a rule of the [inventory styles](#inventory-styles) and durability has its own group, below. Dropped items have theirs after it.*

### Durability

Equipment that wears out: see [Durability](/basic/items/durability) for how it works. The numbers (how much durability, how fast it wears) are on the [equipment slots](/basic/equipment-definitions/equipment-slot#durability).

| Field | What it does | Default |
|---|---|---|
| **Durability mode** | **Off**, or **On hits**: weapons lose durability when their wearer deals damage, the rest of the equipment when it takes damage | Off |
| **Durability loss per hit** | How much a piece loses in a hit (times the loss multiplier of its slot) | `1` |
| **Durability loss chance** | The chance a piece wears in a hit | `100 %` |
| **Durability loss chance style** | How that chance is rolled, a [chance style](/basic/types-and-groups/random-styles): none = each piece in each hit on its own; a *Pity timer* = no long run of hits without wear. Each character keeps its own | none |
| **Durability one piece per hit** | Only one random piece wears when its wearer takes damage | off |
| **Durability broken behavior** | A piece at 0: **No effect** (stays on, gives nothing until repaired), **Unequip** (into the bag) or **Destroy** | No effect |
| **Durability repair cost multiplier** | The price of a repair: vendor value × share missing × this | `0.25` |

### Dropped items

Items that lie in the world: see [Dropped items](/basic/items/dropped-items) for how they work.

| Field | What it does | Default |
|---|---|---|
| **Npc loot delivery**, **Object loot delivery** | Where the loot of NPCs, and of destroyed objects, goes when the loot rule says **Project default**: into the body or the wreck (looted through a window) or on the ground as dropped items. A rule can choose for itself | In the body |
| **Dropped items enabled** | The switch of the feature. Off: nothing lies in the world, and a loot rule that drops on the ground puts the loot in the inventory of the body | on |
| **Visual style** | **Mesh**: the model of the item. **Sprite**: a flat picture of its icon that faces the camera | Mesh |
| **Physics** | **Place on ground**: put under where it is dropped and kept still. **Settle then freeze**: thrown, it falls and bounces, and is frozen once it rests. **Always simulated**: a physics body as long as it lies there | Settle then freeze |
| **Pickup walk over** | Walking over an item takes it (only the character the player controls) | on |
| **Pickup interact** | The interact key takes the nearest item | on |
| **Pickup mouse over** | Clicking an item with the mouse takes it (for games with a visible pointer) | off |
| **Pickup look at** | The interact key takes the item under the crosshair (for mouse-look games) | off |
| **Walk over radius** | How close a character must come to take an item by walking over it | `1.2` |
| **Mouse range** | How far away an item can be and still be taken with the mouse or by looking at it | `5` |
| **Pickup delay** | Seconds after landing before an item can be taken | `1` |
| **Lifetime** | Seconds an item lies before it disappears (`0` = for ever) | `0` |
| **Label mode** | When the name shows above the item: never, when hovered, looked at or the interact target, or always | Hover and target |
| **Scatter radius** | How far from the place several drops are scattered | `1` |
| **Dropped items placement style** | How the items of one drop are spread in that circle, a [placement style](/basic/types-and-groups/random-styles): none = a ring round where they come from; *Even circle* = anywhere in it; *Poisson-disk spacing* = kept a distance apart | none |
| **Max in world** | The most items in the world at once (`0` = no limit); past it the oldest goes | `0` |
| **Saved to map** | Items dropped while playing are kept in the save and when the player leaves a world and comes back | on |
| **Scene** | The scene a dropped item is made from (empty = the one of the toolkit). Copy `dropped_item.tscn` to change how it looks; see [how they are built](/advanced/items/dropped-items#changing-how-an-item-looks) | the toolkit's |

## Saving

What the player may save, when the game saves by itself, and how the files are written. How saving works: [Save and load](/advanced/save-and-load); syncing the saves between computers: [Cloud saves](/advanced/cloud-saves).

### Player saves

| Field | What it does | Default |
|---|---|---|
| **Allow manual save** | The player can save from the menu. Off: only the autosaves keep the game | on |
| **Allow save during combat** | The player can save during a fight, also when the menu stops time. Off: Save is gray in a fight, and an autosave waits until the fight ends; it is made just after | off |
| **Max save slots** | How many saves of their own the player can keep for each character (`0` = no limit). Saving over one is always allowed; autosaves and the quick save do not count | `10` |
| **Quick save enabled** | Quick save and quick load with a key (the input actions `quick_save` and `quick_load`, F5 and F9 when your project has none). One quick save per character, saved over each time | off |

### A save the project no longer matches

- A save with a character that cannot be made again (its creation profile, or the record of a member or companion, is gone from the project) is **refused**: the running game goes on and the file stays as it is.
- An **item** whose record is missing stays in the save, and comes back when the record does.

### Autosaves

| Field | What it does | Default |
|---|---|---|
| **Save on area transition** | Autosave when the party arrives in another map | on |
| **Autosave on close** | Autosave when the player closes the window during a game | on |
| **Autosaves kept** | How many autosaves each character keeps; a new one takes the place of the oldest | `3` |

The timer of autosaves is the player's: *Settings > Auto Save* and its frequency.

### Save files

| Field | What it does | Default |
|---|---|---|
| **Save directory** | The folder the saves go in (a `user://` path) | `user://saves/` |
| **Save compressed** | Saves are written compressed: much smaller, not readable as text. Saves of either kind load | off |
| **Save checked** | Saves carry a check value; a save changed outside the game, or with none, is refused. Turn it on before you ship: saves made before stop loading | off |
| **Save check key** | The secret text of the check value. Empty: one made from the project's name. Changing it makes older saves refuse to load | empty |

::: warning
*Save checked* notices edited saves; it cannot stop a determined player, because the game holds the key. See [Compressed and checked files](/advanced/save-and-load#compressed-and-checked-files).
:::

## Visuals

The pictures and materials the game uses to show targeting, selection and the tactical view. Leave a field empty to use no picture.

| Group | Fields | Used by |
|---|---|---|
| **Rig markers** | **Hitbox outline texture**, **Selection marker texture**, **Target marker texture** | The marks drawn under or around an entity |
| **Outline materials** | **Hover outline material** (the entity under the mouse), **Selection outline material** (the selected entity) | The outline of a highlighted entity |
| **Targeting visuals** | **Max distance circle marker** (the range of an ability), **Attack ribbon material** (the line from the user to the mouse) | Aiming an ability: the range circle is a ring round the user, as wide as the ability's Max Range, while an ability with a marker is aimed (none when it is empty) |
| **Telegraphs** | **Telegraph Enemy Color** (red: of anyone who is not a friend of the player who looks), **Telegraph Friendly Color** (green), **Telegraph Own Color** (blue: the controlled character, their pets and summons), **Telegraph Brightness** (`0.30`; high values wash out the colors of characters in front of a big one) | [Telegraphs](/basic/assets/vfx#telegraph-outlines) without a color or brightness of their own |
| **Tactical view visuals** | **Path material**, **Destination material** | The line and the marker of a click-to-move path. *Not used yet* |
| **Target textures** | **Ability target textures**: the pictures an ability can choose for its targeting marker | The ability's targeting marker |

## Audio

How the music, the combat music and the ambient sound behave; the sounds themselves are chosen on the world, the zones, the weather and the encounters ([Music Albums](/basic/audio/music-albums)). The music of the menus is set here too.

| Field | What it does | Default |
|---|---|---|
| **Audio preload mode** | **Background**: when a world starts it asks for every track its zones, weather, encounters and events can play, and the game goes on while they load. **Wait**: the loading screen waits until they are all loaded (more memory used at the start, no pause later) | Background |
| **Audio default fade seconds** | The seconds a new music or ambient sound takes to fade in when its source does not say | `3` |
| **Audio combat fade seconds** | The seconds the combat music takes to come in when a fight starts, and the music to come back when it ends | `1.5` |
| **Audio combat music end delay** | The seconds after the last fight of the party before the combat music ends (so a short break in a fight does not cut it) | `4` |

### Menu music

Each menu has a **sound source**: **None** (the menu is silent), a **Track** (with Loop, Pause, Volume and Fade) or a **Music Album**. The tracks are chosen in the track window of the [Sound Library](/basic/audio/sound-library#choosing-a-track-in-the-editor); the albums are the ones of [Audio > Music Albums](/basic/audio/music-albums) (kind Music).

| Field | Plays in |
|---|---|
| **Main menu music** | The main menu (it starts after the splash screen) |
| **Character creation music** | The character creator |
| **Loading screen music** | The loading screen |
| **Pause menu music** | The pause menu. It plays over the game, even in a fight; the music of the game comes back when the game goes on. None: the music of the game goes on while paused |

The menu music is the top [sound layer](/basic/world/sound-layers): it stays until the game starts a world, and going back from the game to a menu clears the sound of the world.

## NPC LOD system

The **level of detail** system keeps a big world fast: NPCs far from the party think less often. Every second or so the game puts each NPC into one of five levels by its distance from the party.

| Field | What it does | Default |
|---|---|---|
| **NPC LOD enabled** | The system on or off. Off: every NPC thinks every frame | on |
| **LOD distance high / medium / low / minimal** | The distance (meters) where each level starts: up to *high* is full detail; beyond *minimal* an NPC is paused (culled) | 30 / 100 / 250 / 400 |
| **Far animations** | What the animations of NPCs beyond the *minimal* distance do. **Play**: they play on. **Stop unseen**: they stop while no camera sees the NPC. **Stop**: they stop in view too, and the NPC stands still in its pose | Play |
| **LOD interval high / medium / low / minimal** | Seconds between updates of an NPC at each level | 0.1 / 0.5 / 1 / 2 |
| **LOD optimization interval** | Seconds between runs of the checker | `1` |
| **LOD controllers per batch** | How many NPCs are checked per run, so a world with hundreds of NPCs does not stall | `10` |

::: warning
**Stop unseen** also stops the sounds that the animations make, so do not use it with a *minimal* distance within earshot.
:::

An NPC that fights or is dead always plays its animations, and one that starts again is in the pose it would have had.

A good setting is the one you cannot notice: raise the distances if NPCs seem to freeze when you look back at them, lower them if a big world stutters.

### Terrain range

The terrain makes its ground solid only **round the players**: within its *Collision radius* (96 m by default; it is a setting of the terrain node of a map). Beyond that there is nothing to stand on, and a physics body would fall through. So:

| Field | What it does | Default |
|---|---|---|
| **Lock outside terrain** | Entities that are not players **stand still** (no movement, no physics) wherever the terrain has ground that is not solid yet. They move again as soon as the ground under them is solid. A map without a terrain is not affected | on |

The tab shows a **warning** when the LOD distances reach further than that ground (for example *Medium 100 m* and *Minimal 400 m* with the default radius): on a map with a terrain those levels are never reached, because the NPCs stand still first. Lower the distances, or raise *Collision radius* on the terrain. What a frozen NPC would have done meanwhile is not worked out yet; a later system will predict where it would be.

## See also

- [Stat recipes](/basic/entity-stats/stat-recipes), [Calculations](/basic/entity-stats/calculations)
- [Game Settings](/basic/game-settings/)
