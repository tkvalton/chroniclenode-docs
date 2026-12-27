# Movement volumes

A **movement volume** is a space that changes how whoever is in it **moves**. The usual one is **water**: step in and you swim, step out and you walk. The same node makes a **room with no gravity**, a cloud to fly through, or a **pool of lava** that slows and burns whoever stands in it.

It works for the **player, the companions and NPCs**. It is **optional**: a game with no volume in its worlds never swims or flies.

## Placing one

1. Open the world scene, click the **Volumes** button and choose **Movement volume**, then click where it goes. A volume appears in the *Volumes* node, selected, with a box shape of 10 × 4 × 10.
2. **Choose a preset.** The [Unique Object panel](/basic/world/unique-object-tool) opens with the volume. Its **Preset** menu has **Water**, **Weightless**, **Lava**, **River** and **No-fly zone**, and your own (see below). You can leave it on *No preset* and set every field by hand.
3. **Size the shape.** Click the volume in the viewport (it is the volume that is selected, not the shape inside it) and drag the **handles** on it: a box has three, a sphere one (its radius), a cylinder and a capsule two (radius and height). They resize from the center, and one drag is one step of Undo. To reshape it (a sphere instead of a box) select the `CollisionShape3D` in the scene tree. The **top of the shape is the surface** of the water.
4. **Move the volume** to the place. All the settings of a volume are in the Unique Object panel (the Inspector keeps only what Godot itself gives a node: the transform, the collision).
5. Water, lava and river come with a **look** (see below). For any other volume, give it a look in the **Look** page, or draw your own mesh on the top of the shape.

::: tip The surface is only a height
The volume does not need a mesh to work, and a mesh does not make water by itself. The look is the mesh; the surface is the top of the shape.
:::

## The color in the editor

Every volume (movement volume, audio zone, zone volume) and [trigger area](/basic/world/trigger-areas) has an **Editor > Debug Color**: the color of its box in the 3D viewport (and with *Debug > Visible Collision Shapes* while playing). Water is blue, lava orange, weightless violet, an audio zone green, a trigger area pink, and a zone volume has the color of its zone, so you tell them apart at a glance. Choose your own and it is put on the shape; a clear color (alpha 0) leaves the color Godot gives a shape. A preset keeps its color.

## The look

A volume draws **nothing** until you give it a look (so volumes made before this stay as they were). The **Look** section of the inspector:

| Field | What it does | Default |
|---|---|---|
| **Look faces** | What is drawn: **None**, **Top** (water, lava: the surface), **Bottom**, or **All sides** (a box of fog, a cloud: all six faces) | None |
| **Look material** | The material of the look: any material, a shader included. Empty: a plain material with the texture and the tint below. When it is a shader, the page shows an input for **every parameter of the shader** under it (see below) | empty |
| **Look follows flow** | When the shader has a *flow direction* and a *flow speed* (the river shader), they are the flow of this volume, set for you. Turn it off to set them yourself | on |
| **Look texture** | A picture for the plain material | none |
| **Look tint** | The color of the plain material; an alpha under 1 makes it see-through | blue, 60 percent |
| **Look double sided** | Every face is also made looking the other way, so the surface is seen from under the water too | on |
| **Look grid** | How many cells the top and the bottom are cut in along the long side. A shader that makes waves moves the vertices, so it needs cells. **0 = automatic**: about half a meter a cell (up to 128), with fewer cells across a thin river than along it. The Water and River presets use 0. 1 is enough for a flat picture | 24 |

The look is made from the **box shape** of the volume and follows it when you resize the box with the gizmo. A sphere, a cylinder or a capsule draws nothing (the editor says so in the warning of the node). The mesh is not saved with the scene: it is made again when the scene loads.

The **Water**, **River** and **Lava** presets come with a shader of the toolkit, as the *Look material*:

- **Water** (a lake, still water) and **River** (flowing water) are made the same way, and look like water because of these parts: **waves with real height** (sharp crests, flat troughs, four of them at different lengths), **ripples** that bend the light, **refraction** (the ground under the water is seen through it, bent by the ripples, and tinted darker the deeper it is), a **mirror of the sky** at a low angle (the reflection comes from the sky of your world environment: with no sky in the environment there is nothing to mirror), **foam** where the water meets the bank, and a **soft edge** where it ends instead of a hard line. The color of the water is lit by the light around it: at noon it is the color you chose, and it is dark at night and in caves. The river's waves and ripples travel along the flow, stretched into long streaks, with white water where it runs fast. It flows the way the volume flows: **turn the volume** and the river turns, or change the *Flow* settings.
- **Lava**: a dark crust moving over glowing cracks, a little bubbling.

They are a start: replace the *Look material* with your own shader or material and the volume keeps working the same. The look grid of Water and River is 64: waves need vertices (a wave of 1 meter needs cells of a quarter of a meter), so raise it for big water.

### A river that winds

A **River (follows a path)** is a movement volume whose space is not a box but a **ribbon along a curve**. You draw it with clicks and shape it with handles on its points.

#### Draw it

1. Open the **Volumes** palette and choose a size: **Brook** (2.5 m wide, can be waded), **Stream** (5 m, can be waded) or **River** (8 m, too deep to wade). On a terrain of the toolkit it digs its own bed, see below. **Water above ground** is how high the water stands against the ground where you click; it starts a little below it (-0.3 m).
2. **Click on the ground** for each point, **from the source to the mouth**: the water never runs uphill. The river is made at the first click and follows the mouse as you go.
3. The curve is smooth by itself (**Auto**). Bend it afterwards with the handles.
4. **Enter** or a **double click** ends the river (one step of Undo). **Backspace** takes the last point back. **Esc** throws the river away; a second **Esc** stops the tool.

#### Its bed

With **Digs its bed** ticked in the bar (a river you draw has it on), the river shapes and paints the ground under it: it cuts through a rise and stands on low banks over a dip. The field beside the tick is how **deep** the bed is in the middle. Move, delete or undo the river and the old ground comes back. A [path](/basic/assets/paths#where-a-path-meets-water) that crosses it becomes a ford or needs a bridge, and the banks come down gently at a ford.

The **Bed** page of the [Unique Object panel](/basic/world/unique-object-tool#volumes) has the rest: the width of the banks, and the ground texture and how far it is painted beside the water. Untick **Digs its bed** for a sheet of water over ground that you [sculpt](/basic/world/terrain-painting) yourself. Rivers from before this stay as they were.

#### Shape it

Select the river: a bar shows over the viewport and every point of the course gets handles.

| Handle | What dragging it does |
|---|---|
| **The point** (a dot on the course) | Moves the point. It slides over the ground at the *Water above ground* of the river. Hold **Alt** to move it freely sideways at its own height |
| **The bank** (a small dot at the side of the river) | Widens or narrows the river **at this point**. Between two points the river changes width smoothly |
| **The curve** (small dots joined to the point by a line; only on the point you are editing, and only when its curve is not Auto) | Pulls the curve out of the point |
| **The arrows** (red X, green Y, blue Z, on the point you are editing) | The **move gizmo**: drag the tip of an arrow to move the point along that axis only. Y lifts or lowers it off the ground. Hold **Ctrl** for steps of a centimeter |

The bar over the viewport has, for the point you last touched: its **Width**, its **Curve** (**Auto**: smooth, nothing to pull; **Mirrored**: one handle, the other side is its mirror; **Free**: two handles, a corner if you want one) and **Remove point** (a river keeps at least two). **Water above ground** is the height used when you move a point over the ground.

- **Ctrl + click on the river** adds a point there, between the two points it is nearest to.
- **Ctrl + click on the ground** extends the river from the end that is nearer.
- Every change is one step of Undo.

The width set in the **River** page of the [Unique Object panel](/basic/world/unique-object-tool#volumes) makes every point that wide; the handles then make one point wider or narrower than the rest. **Depth** is how deep the water is under its surface, and **Segment length** is the size of the pieces the river is cut in (shorter follows a tight bend better and costs more).

#### Marked in red

The tool marks stretches that will not work, in red on the course and in the warnings of the node:

- **A bend tighter than half the width.** The banks would fold on the inside of the bend. The ribbon narrows there so that it does not fold, but round the bend or narrow the river.
- **Ground more than 4 m above the water.** The river would have to dig a gorge: lead it round the rise, or draw it from higher up.
- **A slope steeper than 25 degrees.** Lower the points gradually, or lead the river [over a cliff](#let-it-fall-over-a-cliff) if it should fall.

#### Join it to a lake or another river

Drag an **end** of the river onto a lake (or onto another river) and it **joins**: a green post marks the end, the bar says *Joined to...*. A joined end:

- takes the **height** of that water, and the river comes down to it over its last few meters;
- takes the **width** of the river it joins (for a lake it keeps its own);
- **fades out** over its last two meters, into the edge of the lake, so there is no seam.

A river that [digs its bed](#its-bed) does more: an end within 1.5 m of the other water runs on into it by itself, no bank closes the mouth, and in a lake the mouth widens and the current dies away. Move the other water and the river digs its way there again, up to about 12 m; farther away a warning says so.

Drag the end away to free it, or press **Free start / Free end** in the bar. If you **move the lake** (or raise or lower it), the river **follows by itself**: its end keeps the height of the water it joins. **Join ends again** only looks again for water under each end (for an end that is over other water now). A tributary joins the middle of another river the same way: both flows act on a swimmer where they meet.

#### Let a free end fade out

An end that joins nothing stops in a straight edge. Select its point and tick **Fades out** in the bar, with the length beside it (0.6 m to begin with): for a river that runs over the lip of a waterfall, or begins at a spring.

#### Let it fall over a cliff

Draw a river from the high side over a cliff made with the cliff tool, and a **waterfall** appears: as wide as the river and as high as the cliff, with stones in the edge and a pool with foam below. It follows when you move the cliff or the river, and one Undo takes it back.

- **Makes Falls** (inspector) is on for new rivers. A river that was there before keeps it off until you tick it.
- **Fall Style** holds the look of the water and the stones. Clear it to get only the gap in the rock, for a waterfall you place by hand.
- The bar warns when a fall is wider than 12 m, lower than 1 m or higher than 20 m, or when there is no room for it.

#### What it is

The height of the path is the surface: a path that goes down makes a river that runs downhill, and the swimming and wading follow it. **The flow runs along the river** at every bend, at the *Flow strength* of the volume: a swimmer is carried round the bend, and the ripples of the river shader stream along it. The arrows in the viewport follow the course.

Everything else works as for a box: the presets, the look and its shader inputs, *Affects*, breath, the effects inside, the camera and sound, the reflection probe. A probe is one picture from one point, so a river gets **one probe for each stretch** of its course: **Reflection probe length** in the *Reflections* page (40 m by default; at most 24 probes, a very long river gets longer stretches). Click the water in the viewport to select the river.

The river is made of boxes (one for each piece, tipped with the slope) that the game uses to know who is in the water; they are not saved with the scene, and they are made again when you edit the river. What is saved is the **Path** (a `Path3D` child, which you can also edit with the Godot tools) and, on the river, the width and curve mode of each point.

### A lake of any shape

The **Water** tile gives a box. For a pond, a lake or a sea with a shore of its own, the *Volumes* palette has two more tiles:

- **Lake (draw its shore).** Click on the ground round the shore, point by point. Enter or a double click ends it, Backspace takes the last point back. The lake digs its bed into the terrain, shallow at the shore.
- **Lake (fills a hollow).** Click in a hollow of the terrain, move the mouse up its side to where the shore should be, and click again. The shore finds itself.

Select the lake: every point of the shore gets a handle, and a bar shows over the viewport. **Drag a point** to move it; **Ctrl + click** adds a point to the nearest side. Every change is one step of Undo, the ground included, and deleting the lake gives the old ground back.

| In the bar | What it does |
|---|---|
| **Water height** | How high the water stands. You can also drag the lake up and down |
| **Finds its shore** | The shore follows the ground round the hollow, however high the water stands. Off: you shape it by its points |
| **Soft shore** | The shore runs in curves through its points. Off: straight from point to point |
| **Digs its bed** | Digs a bed with a bank round it: **Bed depth** is how deep, **Shallow for** over how many meters it goes down. Off: a sheet of water over the ground as it is |
| **Paints its bed** | For a lake that does not dig: the ground under the water becomes its bed, so no grass stands in the water. Trees stay. Lower the water and what falls dry has its old ground again |
| **Open from here** | No shore from this point to the next: the bed stays deep and no bank is made. This is how a lake becomes a **sea** that goes on past the land |
| **Remove point** | Takes the point away (a lake keeps at least three) |

A shore that crosses itself is told in red: move a point until no two parts cross. A [river](#join-it-to-a-lake-or-another-river) that ends on the lake joins it. In all else it is a volume like any other: the look, swimming, wading, breath, effects and navigation of this page work the same.

::: tip Very large lakes
A change to a sea of several hundred meters takes the editor a while (13 to 16 seconds for 600 x 600 m on the test computer), because all of its ground is painted again. In the game it costs next to nothing.
:::

### The shore and the bed: wet ground and caustics

Water also changes **the ground around it and under it**, when the terrain of the world has water volumes in it. Turn on **Shore effects** (the Water and River presets have it on; *Look* page):

- **Wet shore.** The ground next to the water is darker and shinier, the way each texture is when it rains (a texture's *wet darkening* and *wet roughness* in the [Terrain Textures](/basic/assets/terrain-textures) say how much). It is wet up to **Shore wet height** above the water (0.4 m by default): a flat, gentle bank is wet over a wide strip (up to 8 meters from the water, fading out), a steep one over a narrow strip. The wet shore adds to the rain: the ground is as wet as the wetter of the two. `0` gives no wet shore, only the caustics.
- **Caustics.** The bed under the water shows the light of the sun gathered by the waves: a network of thin bright curves that wobble and drift. They are strongest in shallow water and fade out by about 7 meters of depth.

The terrain does it from a map of the water that the volumes give it: a picture of the world seen from above, one texel for each meter (larger when water is spread over a very wide world: at most 1024 texels across), with the height of the water in each. The map follows the water: a lake you move, raise or lower, or a river you reshape, updates the ground a moment later. It needs the ground to be a terrain of the toolkit (the *Terrain* node); other meshes are not wet.

### A reflection probe

Water mirrors the **sky** by itself. To have it mirror what stands around it (a tower, a wall, trees), tick **Reflection probe** in the **Reflections** page of the volume. The volume then takes a picture of its surroundings from a point above the water and the water reflects it. The settings:

| Field | What it does | Default |
|---|---|---|
| **Reflection probe** | Gives the volume a [reflection probe](https://docs.godotengine.org/en/stable/classes/class_reflectionprobe.html) (a box shape is needed) | off |
| **Reflection probe updates** | Takes the picture again every frame, so that what moves shows in the water. It costs more. Off: one picture, when the volume is made | off |
| **Reflection probe height** | How high above the water the picture is taken, in meters | 4 |
| **Reflection probe range** | How far around the volume the probe sees and reaches, in meters | 20 |

It is one picture from one point: good for a pond or a lake, rough for a long river (a river can be made of several volumes, each with its own probe) and wrong for things very close to the shore. A probe also changes the reflections of whatever stands inside its box. The look of the water is left out of the picture (it lives on layer 20 while the probe is on, so the water does not reflect itself).

### Water that touches water

Two volumes side by side (a river running into a lake) show no step between them when: they touch without overlapping, their tops are at the same height, and the **Edge fade** of both is above 0. The waves flatten to nothing toward the edge of each volume (over *Edge fade* meters), so both meet at the surface height whatever their waves are. The waves and ripples are worked out from the place in the world, so two volumes with the same numbers have the same waves and no seam at all. Colors and flow are the volume's own: a river and a lake with different colors show where one ends. Do not overlap two water volumes: both draw their water over the overlap.

### The parameters of the shader

Every `uniform` of the shader of the *Look material* has an input in the **Look** page, under the material: a number (a slider range when the shader gives one with `hint_range`), a switch, a vector, a color, a texture. Change one and the water changes at once, in the viewport. The words in a comment right above a `uniform` are the tooltip of its input. **Reset to the shader's defaults** takes every value back. One change is one step of Undo. Select **one** volume to see them (with several selected the page does not show them, since they would change one material).

The river shader has these (the lake has the same, with a wave direction and a ripple speed instead of the flow, and no streaks):

| Parameter | What it does |
|---|---|
| **Shallow color**, **Deep color**, **Foam color** | The colors of thin water, of deep water and of the foam. The alpha of the first two is how much the color covers what is under it: lower and you see the bed |
| **Flow direction**, **Flow speed** | The way and how fast it flows. Hidden while *Look follows flow* is on: they come from the *Flow* settings |
| **Wave height**, **Wave length**, **Wave steepness** | The waves: how high, how long the main one is, how sharp the crests (they need the *Look grid*) |
| **Ripple scale**, **Stretch**, **Ripple strength** | The size of the small ripples, how long they are along the flow, how much they bend the light |
| **Refraction strength** | How much the bed under the water is bent by the surface |
| **Depth fade** | How deep the water must be to reach the deep color |
| **Shore softness**, **Foam width**, **Streak foam** | The soft edge where the water ends, the foam at the bank, the white water of a fast river |
| **Reflectivity**, **Roughness value** | How strongly the water mirrors the sky (0.5 is water, 1 a mirror), and how sharp the glints are |
| **Edge fade** | How far from the edge of the volume the waves flatten to nothing (for water that touches water) |

The tooltip of the *Look material* of any of your own shaders works the same: write the `uniform`s, comment them, and the page has the inputs. Make a copy of the river shader and change it to start.

## Effects of water and rivers

A volume can have [visual effects](/basic/assets/vfx) for whoever is in it, such as a splash on the way into water. The four fields are under **Effects in the game** in the [Unique Object panel](/basic/world/unique-object-tool#volumes). All four are empty at first, and an empty one plays nothing.

| Field | What it plays | Default |
|---|---|---|
| **Enter Vfx** | A oneshot at the surface when someone comes in: a splash. Only for one who got there by moving, not after a load, a teleport, a respawn or a spawn | none |
| **Exit Vfx** | A oneshot when they are out again, a moment (0.15 s) after leaving. It is left at the surface, or stays on the character (drips) when the effect file says it follows | none |
| **Inside Vfx** | A loop at the waterline round whoever is in it, turned the way they go. It plays while the feet are under the surface and the head is above it (the volume's **Head height**) | none |
| **Footprint Vfx** | A oneshot left on the surface by each step inside, instead of the character's own [footprints](/basic/assets/vfx#how-a-character-moves) and the mark on the terrain | none |

- They play for players, NPCs and pets that the volume works on (**Affects**). A rider on a creature has none of its own: the creature has them.
- The surface is the top of a volume that has one or draws its top (lava). In any other volume the effects play at the character.
- Where two volumes overlap (a river running into a lake) there is no splash on the way from one to the other, and the one entered last gives the loop.
- A teleport, death, getting on a mount, or a volume that is removed or switched off ends the loop at once, with no splash.
- A preset carries the four effects (each volume gets a copy), so a [river](#a-river-that-winds) has them too.
- There are no water effects without a volume.

## Where nobody may fly

The **No Fly** setting (page **Flying**) says whether someone who flies by an effect or on a mount may fly inside:

| No Fly | What happens |
|---|---|
| **Allowed** (default) | Nothing changes |
| **Descend** | One can come in, is told *You cannot fly here* and is brought down gently |
| **Held Back** | A flyer is stopped at the edge and can fly along it. On foot one can come in, and cannot take off in there |

Outside the volume the flight goes on. The setting does not concern a volume that makes whoever is in it fly (a weightless room). The **No-fly zone** preset sets *Descend*.

## Presets

A preset fills in the settings for the usual cases. It is a **copy**: the numbers are the volume's own afterward, and changing a preset later does not change the volumes made from it. A volume does not need a preset.

The **Preset** menu is the first thing in the strip at the top of the Unique Object panel:

| Preset | What it is |
|---|---|
| **No preset** | Nothing is filled in: you set the fields |
| **Water** | Swim, float up to the surface, a surface with a shallow part to wade in, hold your breath under it, leap out of it, and the underwater look of the camera |
| **Weightless** | Fly, no gravity, no surface, no breath, no camera look: a space station, a sky |
| **Lava** | Only slows whoever is in it. Give it an **effect** (below) to burn them |
| **River** | Water that [flows](#flow): 2.5 m/s toward the front of the volume, a shallower wading depth |
| **No-fly zone** | [Nobody may fly](#where-nobody-may-fly) inside: a flyer is brought down |
| *Yours* | The ones you save (below) |

Choosing a preset is one undo step, and with several volumes selected it is given to all of them. After you change a number, the menu says **(modified)** beside the preset name.

**Your own presets.** Set a volume up (a *Swamp* with a slow effect and a green look, a fast *Rapids*), then press **Save as preset...** and give it a name. It is saved in `res://src/data/movement_volume_presets/` and appears in the menu after the toolkit's. **Update preset** puts the numbers of the volume into the preset it was made from; **Delete preset** removes one of yours (the volumes made from it keep their numbers). The presets of the toolkit cannot be changed or deleted, but you can save a volume made from one under a new name.

::: tip The old way still works too
The presets of the movement volumes are **one list**: the **Volumes** palette has an entry for each of them (Water, Weightless, Lava, River and yours), so placing one gives a movement volume with the numbers already set (not its size: resize it in the viewport), and **Save selected as preset...** in the palette saves a selected movement volume as one of these presets: the same files, the same menu in the panel. Delete one of yours with **Delete preset** in the palette or in the panel.

The palette also keeps *scene presets*: a whole volume with its shape saved as a scene in `res://src/data/volume_presets/`. That is for what has no preset menu: trigger areas, audio zones, zone volumes and a river that follows a path. Scene presets you made of movement volumes before this still work and stay in the list.
:::

## Flow

A volume can **carry** whoever is in it, like a river or a wind. It is added to how they move: with nobody steering, a swimmer drifts with the current; a strong flow sweeps them downstream and a weak one can be swum against.

| Field | What it does | Default |
|---|---|---|
| **Flow strength** | How fast it carries, in meters per second. `0` = it is still | `0` |
| **Flow direction** | The way it carries, in the space of the volume: **turn the volume** to point it (the default is the front of the volume, -Z) | front |
| **Flow pushes walkers** | Carries entities that **walk** through it (shallow water that is only waded) too. Off: only swimmers and flyers are carried | off |
| **Flow scales with width** | *(rivers that wind only)* The water runs faster where the river is narrow and slower where it is wide: the flow strength is the speed at the river's average width, and at each place it is that times the average width over the width there (between half and double). Swimmers are carried that fast and the ripples run that fast. Off: the same speed everywhere | off |

A river is a *Swim* volume with a flow; a wind is a *Fly* volume with a flow. Several volumes add up (a river with a gust over it). A leap out of the water ignores the flow for a moment. The **River** preset is a good start.

The editor draws the flow: **arrows** across the volume that point the way it carries, longer when it is stronger. They turn with the volume and follow the numbers as you change them. Nothing is drawn for a volume that does not flow.

## Movement

| Field | What it does | Default (water) |
|---|---|---|
| **Mode** | **Swim** (the swim animations), **Fly** (nothing pulls down; it uses the same animations) or **Ground** (they keep walking; the volume only slows them or gives them effects) | Swim |
| **Affects** | **Everyone**, **Players** only or **NPCs** only | Everyone |
| **Speed multiplier** | The speed inside compared with outside (`0.7` = 70 %) | `0.7` |
| **Vertical speed** | How fast an entity goes up and down, in units per second | `3` |
| **Idle buoyancy** | What an entity does when nobody steers it: **Hover** (stays where it is), **Float up** (rises to the surface) or **Sink** | Float up |
| **Follows camera pitch** | Moving forward goes where the camera looks, up and down included. A top-down camera never does | on |

### Controls

The player **swims up with jump** and **down with crouch**, and **moves forward where the camera looks**: look up and go forward to rise. A swimmer that comes to the surface is stopped just **below** it, with its head out of the water. With **Allows surface leap** on, pressing **jump at the surface** throws the player out of the water for a moment.

## Shallow water

A volume with a surface lets entities **wade** where the water is shallow: they **keep walking**, slower, until the water is deeper than the **wade depth**, and then they swim. No one has to learn to swim to cross a ford.

| Field | What it does | Default |
|---|---|---|
| **Has surface** | The top of the shape is a surface: an entity cannot swim up through it, and floats just under it. Off for a volume with no top (a weightless room) | on |
| **Wade depth** | Where the water is shallower than this an entity wades; deeper, it swims. `0` swims as soon as it is in | `1` |
| **Swim depth** | How deep a swimmer sits: the distance from the surface down to its feet while it floats, in meters. About the height of a person's shoulders, so the body is in the water and the head is out. Swimming up stops a little higher than this (a quarter of a meter). `0` works it out from the wade depth (80 %) | `1.35` |
| **Wade speed multiplier** | The speed while wading, compared with outside the water | `0.8` |
| **Allows surface leap** | Jump at the surface to leap out of the water | on |

The change from wading to swimming has a little room: an entity that swims keeps swimming until the water is **under half the wade depth**, so someone standing on the edge does not flicker between the two.

## Breath

A volume can make whoever is **under the surface** hold their breath. How long, and what happens when it runs out, are settings of the game: see [Breath in the Gameplay Config](/basic/game-settings/gameplay-config#breath).

| Field | What it does | Default |
|---|---|---|
| **Holds breath when** | **Never**, **Head under surface** (when the head is below the water), or **Always inside** (a room with no air) | Head under surface |
| **Head height** | How high the head of an entity is above its feet. The head is under when the feet are deeper than this | `1.6` |

Some entities **never need air**: a water creature (set **Breath exempt** on the entity in a script), or whoever has a **Water Breathing** [effect](/basic/abilities-and-effects/effect-types) (a potion, a spell, an aura, a trait). While the effect lasts the target loses no breath, and one that was drowning is saved at once (its breath is full again). Two of them on one target end independently; the target breathes again when the last one ends.

The breath **runs down** while the entity is under, and **comes back** (faster) when it is above the surface. At **0** the entity **drowns**: the *drowning effect* of the Gameplay Config is on it (a damage over time, for example) until the breath comes back. The player sees the breath in the **breath bar** of the HUD, which shows while the breath is not full.

## Effects while inside

| Field | What it does |
|---|---|
| **Effects inside** | A list of [effects](/basic/abilities-and-effects/effects) that are on every entity **inside**, while it is inside. They are put back if one ends, and taken off when the entity leaves |

**Lava** is a volume with the *Lava* preset and a damage-over-time effect in this list. The same list gives a **slow**, a **buff** or a **curse** to anyone who stands in the circle.

## The camera and the sound

When the **camera itself** is inside the volume (under the surface of one that has a surface), the screen gets the look of the volume and the sound changes. A swimmer with its head above the water sees and hears clearly; going under, both change.

| Field | What it does | Default (water) |
|---|---|---|
| **Camera effect enabled** | Turns the look off for this volume | on |
| **Camera tint** | A color laid over the whole screen. Its alpha is how strong | blue-green, 30 % |
| **Camera fog color / density** | The fog while inside. `0` density = no fog | blue-green, `0.05` |
| **Audio profile** | How the sound changes while the camera is inside: an [audio profile](/basic/world/audio-zones#the-audio-profile) (Water gives the *Underwater* one: the music, effects, voices and ambience are muffled, the interface is not). Empty = the sound does not change. It works with the camera effect switched off | Underwater |

### Footsteps in the volume

| Field | What it does | Default (water) |
|---|---|---|
| **Footstep surface** | What the footsteps of whoever **walks, runs or wades** in the volume sound like: the kind of ground, in the words of the folders of your [footstep sounds](/basic/audio/sound-library#sounds-of-an-entity) (`water`, `mud`, `snow`). It wins over the terrain and the floor. Empty = the ground under them decides | water |
| **Footstep swim** | What the sounds of whoever **swims** in the volume are (`water_deep`): their strokes, and the sounds of jumping into and out of the water. Empty = the footstep surface is used, and `water` when that is empty too | water_deep |

The order of the sounds, for something on foot: the volume (*Footstep surface*), then the floor it stands on (the `surface_type` meta of a StaticBody3D, else the surface of the terrain texture), then the default surface of the terrain.

- **On foot.** A shallow water with *Footstep surface* `water` makes the walk and run sounds of the `water` folder (`motion/humanoid/footsteps/water/walk/`) instead of the grass or rock under it. A mud pit, a swamp, a field of deep snow work the same way: name the volume's ground and put the sounds in that folder. A volume that has no sound for the movement (no `mud/run` folder) leaves the sound to the terrain, so nothing goes silent.
- **Swimming.** While an entity swims, **every** sound of its movement is the sound of *Footstep swim*, and never the floor or the terrain under the water.
  - A **stroke** while it swims on is the folder `swim`: `motion/<type>/footsteps/<footstep swim>/swim/`. The time between two strokes is **Footstep swim interval** in the [Gameplay Config](/basic/game-settings/gameplay-config#footsteps): a stroke takes the same time however fast it goes, so it is far less often than a footstep. Floating still makes none, and a flying entity makes none.
  - **Jumping into the water** (and not landing: the entity is in the volume) makes the landing sound of the water, once. **Leaping out** of the water makes its take-off sound. Both are the folder `jump` of the same kind of ground (`water_deep/jump/`); a folder `jump_start` or `jump_end` is used first when it exists, so a jump in and a leap out can have their own sounds.
  - Coming out of the water onto the bank makes no landing sound.
  - If the swim animation calls for the strokes itself (a *Call Method* track calling `_on_animation_swim_stroke_emit`), the movement adds none.
- The toolkit's demo has `water/walk`, `water/run` and `water/jump`. Add `water_deep/swim` (your strokes) and `water_deep/jump` (the splash) to hear a swimmer.

With **volumes inside volumes** (a pool in a cave pool) the one the camera entered last decides; when the camera leaves it, the first look comes back. Everything the look changed is put back when the camera is out.

## NPCs

An NPC in the water **swims**: the swim animations play, it floats and moves with the water's speed. In the water it goes **the way of the navigation path** when the world has one (the path over the bed of the lake or the river is the route: round a bank, round the bend of a river, round a rock), and **dives and rises straight at its goal**, so it goes to a goal deep in the water, follows a player who swims and chases a target at the bottom of a lake. With no navigation mesh (a world with no terrain, a goal the path does not reach) it goes straight at its goal. It does not rise through the surface: a goal on the bank is reached when the NPC is beside it, and it wades or walks on from there as soon as the water is shallow. A flying NPC (a creature in a *Fly* volume) moves straight, as before.

**Getting stuck.** An NPC that is sent somewhere and gets nowhere for a second (it moved less than a fifth of what its speed gives, away from its goal) is helped: it **backs off to the navigation mesh** if it is pressed against something off it, **tries the other way of swimming** (along the path, or straight) and works its path out again. If that happens **three times in 15 seconds** the move is **given up**: the NPC stops and the navigation controller sends its signal **path_failed**, as it does when a path takes too long, so a behavior can choose something else. The signal **stalled** says each time. Before this an NPC that could not dive to its goal (the buoyancy of the water canceled its dive, so it dived a fraction of a meter a second) stood over it for ever.

### Where NPCs will walk: Navigation

The **Navigation** group of a volume says what the [terrain navigation](/basic/world/terrain-navigation#water-lava-and-where-npcs-can-go) does with it when you bake:

| Navigation | What it does |
|---|---|
| **Walk Through** | Nothing. The NPCs walk and swim through it as the movement rules say (shallow water, a flow, the weightless room) |
| **Avoid When Deep** | The part of the volume where the water is **deeper than the wade depth** is taken out of the ground of walkers, so an NPC that cannot swim goes **round** a lake instead of into it. Water that is not deeper than the wade depth stays walkable: NPCs wade through a ford. The water creatures swim in it |
| **Never** | Nobody walks in it: the whole volume is taken out of the ground. For lava |

The presets set it: **Water** is *Avoid When Deep*, **Lava** is *Never* and **Weightless** is *Walk Through*. A volume that works on **Players only** is not looked at by the NPCs, so it changes nothing. The navigation is **baked**, so after you add, move or change a volume bake the navigation again: the Navigation panel tells you the tiles are out of date (a volume that moved, was taken away or whose depth changed makes the tiles it covers out of date, as a building does). The cells are 2 m wide, the same as the holes of the terrain, so the edge of a lake is as rough as that.

Which NPCs avoid what is up to each NPC: see its **Navigation domain** in [NPCs](/basic/entities/npcs#visual-properties).

## Good to know

- The volume sees the **player characters, NPCs and pets**. It does not need the collision layers of the entities to be changed.
- The surface is worked out from a **box, sphere, cylinder or capsule**. With another shape the node shows a warning and takes the position of the volume as the surface (turn **Has surface** off if there is none).
- A **swimming flag** is the only thing the animation system needs: it has the swim animations (idle in water, swimming in eight directions, up and down). A flying entity has its own **fly** set that falls back to the swim animations: see [Flying](/basic/world/flying#animations-of-flying).
- A volume can be **moved at runtime** (a tide, a lift of water): its surface is read again every frame.

See [Movement volumes: how they are built](/advanced/world/movement-volumes) for the pieces, how to give an entity flight from a script or an effect, and the details of the breath.
