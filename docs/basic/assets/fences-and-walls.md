# Fences and walls

A **line** is a fence, a stone wall or a row of bollards that you draw by clicking its corners in the 3D view. It fills itself with pieces over the ground, hills included. What it is made of is a **style**: lists of scenes of your own for the whole pieces, the posts, the gates and so on.

The toolkit has no styles and no pieces to start with. Make a style first, then draw with it.

## The pieces

A piece is any scene with a mesh. For a line to fit together:

- A **piece** (a length of rail, a stretch of wall) lies along its **X axis**. The next one begins where it ends.
- A **post** has its origin in its middle.
- Give a piece that should stop people a **StaticBody3D** with a collision shape, on the **World Terrain** collision layer (layer 1, where a static body is by default).

## Make a style

<Shot name="fences-styles" caption="World Builder > Fences & Walls, with a style made of simple scenes." />

Open **World Builder > Fences & Walls** and press **New style**. Type a **Name**, then fill the lists: **Add scenes...**, or drop scenes from the FileSystem dock onto a list. Only fill what you need: a wall may have no posts, a row of bollards only posts. The preview shows a short line of the style: level, round corners, with its gate, up a slope.

| List | What stands there |
|---|---|
| **Pieces** | What stands between the posts, taken by weight |
| **Short pieces** | Only where a side does not come out even with whole ones |
| **Broken pieces** | Now and then in place of a piece (**Broken Chance**), and where you put one by hand |
| **Slope pieces** | Made for a slope, taken where one fits better than a level piece. Only with the slope rule **Lean** |
| **Deep pieces** | Reach farther into the ground, for a level piece whose one end would hang in the air. Only with the slope rule **Steps** |
| **Gates** | Put by hand, never by chance |
| **Posts** | Between the pieces, or only at corners (**Posts Stand**) |
| **End posts** | At the two ends of an open line. Empty: the usual post |
| **Gate posts** | On both sides of a gate. Empty: the usual post |

Each scene in a list has these numbers, where they apply:

| Field | What it does | Default |
|---|---|---|
| **Weight** | How often this scene is taken, against the others of its list | `1` |
| **Length** | How much of the line it covers, in meters. `0` = as long as its meshes are; the measured length stands beside the box | `0` |
| **Starts at** | Where the piece begins on its X axis, when **Length** is set: `0` when its origin is its beginning, minus half its length when its origin is its middle | `0` |
| **Rise** | Slope pieces only: how much higher the far end is, in meters (below `0`: lower) | `0` |

**Remove** takes a scene out of the style; the scene stays in the project.

The settings of the style:

| Setting | What it does | Default |
|---|---|---|
| **Broken Chance** | How many of a hundred pieces are broken ones | `0 %` |
| **Posts Stand** | **Every Joint**: between all pieces. **Corners**: at the points you set, at the ends, beside a gate and where the line makes a step | Every Joint |
| **Post Spacing** | For a style of posts only (bollards): about how far apart they stand | `2 m` |
| **Slope** | How the line goes over uneven ground, see [Slopes](#slopes) | Lean |
| **Stretch Limit** | How much longer or shorter than it was made a piece may be, to even out a side | `8 %` |
| **Short Run** | On a side too short for that: **Shorten** one piece, or **Overlap** it with the one before | Shorten |

**Duplicate** makes a second style with the same pieces. **Delete** puts the file in the recycle bin, and is refused while a line in a scene under `res://src/` uses the style. Styles are files in `res://src/data/piece_line_styles/`. A change to a style shows in the lines of the open scene that have it.

## Draw a line

Open a world scene, press **Fences, cliffs, paths** among the [placement buttons](/basic/world/add-object) of the 3D view, and pick a style.

| Do | What happens |
|---|---|
| Click | Sets the next corner; the pieces follow the mouse |
| Click on the first corner | Closes the line |
| **Enter**, or a double click | Ends the line |
| **Backspace** | Takes the last corner back |
| **Esc** | Throws the line away; press it again to put the tool down |

## Change a line

<Shot name="fences-line" caption="A selected line: its corner handles, the handles on its pieces and the bar at the bottom." />

Select a line and a bar opens at the bottom of the 3D view. Every change is one step of **Undo**.

- **Move a corner:** drag its large handle. With **Alt** held it moves sideways at its own height.
- **Add a corner:** **Ctrl**+click on the line. **Ctrl**+click on the ground makes the line longer.
- **Change one piece:** click its small handle, then use the second row of the bar.

| In the bar | What it does |
|---|---|
| The style list | What the line is made of |
| **Edit style** | Opens the style in **World Builder > Fences & Walls** |
| **Other pieces** | Chooses again among the pieces of the style. What you put by hand stays |
| **Closed** | Joins the last corner to the first |
| **On the ground** | The pieces stand on the ground. Off: they go straight from corner to corner, at the height of the corners |
| **Remove point** | Takes the selected corner away |
| **Gate or door** | Puts a gate of the style, or a door of the game, in the place of the piece |
| **Broken** | Puts a broken piece there |
| **Gap** | Takes the piece away |
| **Opening** | An opening between gate posts, with its width beside it (`2 m` to start) |
| **Scene...** | Puts a scene of your own there |
| **Back to the style** | A piece of the style again |

What you put by hand keeps its place when you move other corners, and a gate can be dragged along the line. A side drawn **red** is too short to fit whole pieces within the stretch limit, so one piece there is cut or overlapped: move a corner a little.

## Gates and doors that open

A gate in a style is only a **picture** of a gate: it stays shut and solid, for the player and for NPCs. For one that opens, use a door of the game:

1. Make an [interactable](/basic/entities/interactables) whose interaction is a [door](/basic/entities/interaction-types#door).
2. In the 3D view, click the small handle of the piece where it should be.
3. Choose **Gate or door** and pick it under **Of the game (opens and closes)**.

The line makes an opening as wide as the door's model, and moves the door with it.

## Slopes

| **Slope** | How the pieces stand |
|---|---|
| **Lean** | A piece reaches from the ground at its beginning to the ground at its end, its boards upright. A rail fence |
| **Tilt** | A piece is turned as a whole, like a plank laid on the slope |
| **Steps** | Every piece is level, and the line climbs in steps. A stone wall |

Posts are always upright.

## Navigation

NPCs find their way round a line once the navigation is baked. After you draw or change one, [bake the navigation](/basic/world/terrain-navigation) again. NPCs then go round it, through a gap, and through a door of the game, which is shut again behind them.

## See also

- [Cliffs](/basic/assets/cliffs): a wall of rock that raises the ground behind it, drawn the same way.
- [Placing objects](/basic/world/add-object)
- [World Assets](/basic/assets/world-assets): the scenes you place one by one.
