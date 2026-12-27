# Paths

A **path** is a road or a trail that you draw by clicking its points in the 3D view. It is painted on the [terrain](/basic/world/terrain) and evens the ground under it a little; the grass keeps off by itself. It has no mesh, so it costs nothing in the game; only the wheel ruts of a cart track are a thin strip on it.

## Draw a path

Open a world scene, press **Fences, cliffs, paths** among the [placement buttons](/basic/world/add-object) of the 3D view, and pick a kind of path: **Cobbles**, **Dirt road** or **Cart track** (two wheel ruts with grass left between them).

| Do | What happens |
|---|---|
| Click | Sets the next point; a strip on the ground shows where the path goes |
| **Enter**, or a double click | Ends the path |
| **Backspace**, or **Ctrl+Z** | Takes the last point back |
| **Esc** | Throws the path away; press it again to put the tool down |

The ground is painted when you finish. The first time a world uses a new ground texture this takes a few seconds, and a small window says so.

**A fork:** begin or end a path on another one and they join.

## Change a path

Select a path and its handles and a bar show in the 3D view. Every change is one step of **Undo**. **F** shows the whole path.

- **Move a point:** drag its handle.
- **Add a point:** **Ctrl**+click on the path.
- **Make it longer:** **Ctrl**+click beside it.

| In the bar | What it does |
|---|---|
| The list of kinds | What the path is made of |
| **Edit kind** | Opens the kind in the Inspector, see below |
| **Width** | How wide the path is |
| **Edge** | From a clean line to a ragged one |
| **Closed** | Joins the last point to the first |
| **Even the ground** | Levels the ground across the path. Off: it is only painted |
| **From here on** | From the selected point on the path is of another kind: a cobbled street that becomes a dirt road |
| **Changes over** | Over how many meters the two kinds mix |
| **Remove point** | Takes the selected point away |

**Move or delete a path** and the ground, the paint and the grass that were there come back. What you painted by hand on the path stays.

::: tip When a stretch stays unpainted
A square of 16 m of the terrain holds eight textures at most. Where it already has eight, the path is not painted, and the bar says so. Take a texture out of that square, or lead the path around it.
:::

Paths work on a terrain of the toolkit only.

## Where a path meets water

- **Shallow water**, up to the depth a character can wade: the path goes on under it, a ford. Wheel ruts stop at the edge of the water.
- **Deeper water, or lava:** the path stops at both banks, the place is outlined in orange, and the bar says **Needs a bridge**. Put a bridge there yourself.

Move the water and the path follows, in the same step of **Undo**.

## Who walks on them

NPCs who go about their day (the [tasks](/basic/behaviors/behavior-scripts) of their behavior) walk along the paths of the world. They keep to the right, change roads at a fork and go round what stands in the way. Where the road is a long way round, they cut straight across.

They leave the paths alone in a fight, on the run, when they follow somebody and when they only wander. For one NPC, turn off **Uses Paths** under [Movement](/basic/entities/npcs#movement).

## The kinds of path

Each kind is a file in `src/data/path_styles/`. Copy one to make your own, and change it in the Inspector:

| Setting | What it does | Default |
|---|---|---|
| **Style Name** | The name in the lists | |
| **Texture Id** | The [ground texture](/basic/assets/terrain-textures), by its number | |
| **Width** | How wide a new path of this kind is | `3 m` |
| **Ragged** | How far the edge of a new path wavers: `0` is a clean line, `1` is ragged | `0.5` |
| **Broken End** | An open end stops short, with its last stones broken off. Off: it runs out to a point in the grass | off |
| **Sunk** | How far the path lies below the ground beside it | `0.06 m` |
| **Worn** | How much deeper its middle is worn. The terrain has a point every meter, so little of it shows on a narrow path | `0 m` |
| **Shoulder** | Over how many meters the ground beside the path comes back to its own height | `1.6 m` |
| **Detour** | How many times longer the way along the path may be before NPCs cut across. `1`: nobody goes out of their way for it | `1.4` |

Under **Wheel ruts**:

| Setting | What it does | Default |
|---|---|---|
| **Ruts** | Two ruts of cart wheels run along the path | off |
| **Rut Gauge** | How far apart the two are, from middle to middle | `1.44 m` |
| **Rut Depth** | How high the earth beside a rut is thrown up | `0.055 m` |
| **Rut Dark** | How dark it is down in them: `1` is damp earth | `1` |
| **Ridge** | How much of the grass is left between them: `0` is bare ground | `1` |

## See also

- [Terrain](/basic/world/terrain) and [Terrain Textures](/basic/assets/terrain-textures).
- [Cliffs](/basic/assets/cliffs) and [Fences & Walls](/basic/assets/fences-and-walls) are drawn the same way.
