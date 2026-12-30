# Cliffs

A **cliff** is a wall of rock that you draw by clicking its corners in the 3D view. It is one surface, as high as you pull it, and it raises the terrain behind it to its top. What it looks like is a **style**: your own pictures of rock, what covers its top edge and its foot, and what stands there.

The toolkit has no styles to start with. [Make one](#make-a-style) first, then draw with it.

## Draw a cliff

<Shot name="cliffs-line" caption="A selected cliff: its handles, the bar at the bottom and the raised ground behind it. Made with simple pictures." />

Open a world scene, press **Fences, cliffs, paths** among the [placement buttons](/basic/world/add-object) of the 3D view, and pick a rock style.

| Do | What happens |
|---|---|
| Click | Sets the next point; the rock follows the mouse |
| Click on the first point | Closes the cliff: a rock you can walk around, or a pit |
| **Enter**, or a double click | Ends the cliff |
| **Backspace** | Takes the last point back |
| **Esc** | Throws the cliff away; press it again to put the tool down |

**The rock faces the right-hand side of the way you draw.** The ground on the left is the high side. So a closed cliff drawn one way around is a rock that stands up, and drawn the other way it is a pit.

A new cliff is `4 m` high. Its corners are rounded as the style says. A point where a corner has too little room is marked **red** and named in the bar: move the points farther apart, or make the bend wider.

## Change a cliff

Select a cliff and its handles and a bar show in the 3D view. Every change is one step of **Undo**.

- **Move a point:** drag its large handle. With **Alt** held it moves sideways at its own height.
- **Higher or lower:** drag the small handle above a point. Each point has its own height.
- **Add a point:** **Ctrl**+click on the rock.
- **Make it longer:** **Ctrl**+click on the ground.

| In the bar | What it does | Default |
|---|---|---|
| The style list | What rock the cliff is made of | |
| **Edit style** | Opens the style in **World Builder > Cliffs** | |
| **Other pieces** | Chooses again among the pieces along the edge and at the foot | |
| **Closed** | Joins the last point to the first | off |
| **Ends run out** | Both ends go down into the ground. Off: an end stands as high as its point, for an end against something | on |
| **Height** | The height of the selected point, over the ground in front of it | `4 m` |
| **All as high** | Gives every point the height of the selected one | |
| **Remove point** | Takes the selected point away | |
| **Shape the terrain** | Raises the ground behind the cliff, see below | on |
| **High for** | How far behind the cliff the ground stays as high as the top | `8 m` |
| **Down over** | The distance after that over which it comes back to the old ground | `16 m` |
| **Dig in front** | How deep the ground in front is dug out | `0 m` |

## The ground behind it

With **Shape the terrain** on, the [terrain](/basic/world/terrain) behind the cliff is raised when you finish drawing or changing it. The painting of the ground stays as it is.

- **Move or delete the cliff** and the old ground comes back. What you sculpted on the high ground since then stays, added to it.
- **Undo** takes back the cliff and the ground together.

This works on a terrain of the toolkit only. In a scene without one, the bar says so, and you build the high ground behind the rock yourself.

The rock is solid. After you draw or change a cliff, [bake the navigation](/basic/world/terrain-navigation) again, so that NPCs know about it.

## Make a style

<Shot name="cliffs-styles" caption="World Builder > Cliffs, with a style made of simple pictures." />

Open **World Builder > Cliffs** and press **New style**. Type a **Name** and give it pictures. The preview shows a short cliff of the style, with a bend each way and both ends running out. A change to a style shows in the cliffs of the open scene that have it.

### Rock

Choose a file for each picture, or drop one from the FileSystem dock. If the files are named alike, such as `rock_albedo`, `rock_normal`, `rock_orm` and `rock_height`, choosing one takes the others too.

| Picture | What it is for |
|---|---|
| **Color** | The color of the rock |
| **Height** | How far the rock stands out. This gives the cliff its shape; without it the cliff is a flat wall |
| **Normal** | The fine relief (normal map, green up) |
| **ORM** | Shadow in the cracks (red), roughness (green), metal (blue) |

| Setting | What it does | Default |
|---|---|---|
| **Tile Size** | How many meters one tile of the pictures covers, each way | `4 m` |
| **Depth** | How far the highest rock stands out in front of the wall | `0.6 m` |
| **Level Beds** | For rock in layers: the pictures start at the height of the world, so all cliffs have their layers at the same heights | off |
| **Bows in and out** | A long side bows slowly in and out by up to this much | `0.3 m` |
| **Uneven top edge** | The top goes up and down by up to this much | `0.2 m` |
| **Corner Radius** | How much a corner is rounded | `3 m` |
| **Below Ground** | How far below the ground the rock begins | `0.5 m` |

### Top edge and foot

The **Top edge** covers the line where the rock meets the ground behind it; the **Foot** covers the line where it meets the ground in front. For each, **Ground** sets what lies there:

| Ground | What you see |
|---|---|
| **Nothing** | The bare rock (the default) |
| **Pictures** | A strip with your own pictures, such as turf, sand or snow |
| **As the ground** | A strip that looks as the terrain is painted there (terrain of the toolkit) |

| Setting | What it does | Top edge | Foot |
|---|---|---|---|
| **Tile size** | Meters one tile of the strip's pictures covers | `2 m` | `2 m` |
| **Stands out** | How far the strip stands out over the rock | `0.2 m` | |
| **Hangs down** | How far its lip hangs down | `0.25 m` | |
| **Blades hang down** | Long and short blades below the lip, for grass. Use `0` for sand and snow | `0.1 m` | |
| **Reaches back** | How far the strip reaches over the ground behind. Below `3.5 m` the steep side of the terrain may show | `3.8 m` | |
| **Width** | How wide the strip is, from the rock outwards | | `0.7 m` |

**Small things** are scenes of yours scattered along the edge or the foot, such as tufts and loose stones. Add them to the list and give each a **Weight**.

| Setting | What it does | Top edge | Foot |
|---|---|---|---|
| **One every** | About one thing every so many meters | `0.5 m` | `0.8 m` |
| **Turned by up to** | Each is turned to one side or the other | `20°` | `180°` |
| **Leans out by up to** | Leans over the edge, for hanging grass | `0°` | |

**Pieces** puts a [style of fences and walls](/basic/assets/fences-and-walls) along the edge or the foot, such as a stone lip on top or blocks at the bottom. These pieces are straight and do not bend with the cliff.

| Setting | What it does | Default |
|---|---|---|
| **Pieces from a height of** | Where the cliff is lower than this, the top edge has no pieces | `1 m` |
| **Pieces in front of the wall by** | How far in front of the wall they stand (top edge; foot) | `0 m`; `0.6 m` |

**Duplicate** makes a second style like this one. **Delete** puts the file in the recycle bin, and is refused while a cliff in a scene under `res://src/` uses it. Styles are files in `res://src/data/cliff_styles/`.

## What pictures and pieces need

| What | It needs |
|---|---|
| **Rock pictures** | They tile both ways |
| **Height picture** | Black is flat on the wall, white stands out by **Depth**. Import it with **Compress > Mode: Lossless**. A small one is enough: about 16 pixels for each meter of the tile |
| Rock with **Level Beds** | The bottom of the picture is the bottom of a layer |
| **Strip pictures** | Color, normal and ORM, seen from above, tiling both ways. No height picture |
| **Small things on the edge** | 0.3 to 1 m in size, origin on the ground, **+Z** looking away from the cliff, **+Y** up. Keep a tuft `0.5 m` wide or less |
| **Small things at the foot** | Up to about 1 m, origin on the ground |
| **All small things** | Only their meshes are used, with their materials, shadow setting and visibility range. No collision, scripts or lights. Few surfaces each |
| **Pieces** | As for [fences and walls](/basic/assets/fences-and-walls#the-pieces): they lie along their **X axis** |

For a stone that players run into, place it by hand, or use it as a piece along the foot.

## See also

- [Fences and walls](/basic/assets/fences-and-walls): lines of pieces, drawn the same way.
- [Terrain](/basic/world/terrain)
- [Placing objects](/basic/world/add-object)
