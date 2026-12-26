# Lamps by the hour

One node lights the lamps and the windows of a whole village at dusk and puts them out in the morning. Each house has its own moment, a few minutes apart.

## Light a village

1. Open the world scene, press **Volumes** among the [placement buttons](/basic/world/add-object) and choose **Lamps by the hour**.
2. The node lands in the *Assets* folder and serves everything in it. That is all: one is enough for all the houses there.

For a house that should differ, put another one under that house. The nearest one counts.

## What it lights

| What | How it goes on |
|---|---|
| A plain **OmniLight3D** or **SpotLight3D**, also a hidden one | It is shown, softly |
| A **Light** of the toolkit | It is switched on, with its sound |
| An [interactable object](/basic/entities/interactables) with a **Light** interaction | Its switch goes on; no event runs because it gets dark |
| **Windows** whose shader has the inputs `by_the_hour` and `lamp_lit` | They glow, together with the lamps of their house |

What stands in one house goes on and off together. A **house** is a node with a part named `Walls` and one named `Roof`: a saved scene, or pieces of a building kit that you put together in the world, with `Walls` and `Roof` as folders. If a name is missing, the node says so in the scene tree.

The light of a **fire** is left alone, because its flame burns by day too. Tick **Fires Too** to change that.

## Settings

| Setting | What it does | Default |
|---|---|---|
| **When** | **At dusk** follows the sun of the world. **Hours** goes from one hour to another. **Always** keeps them lit | At dusk |
| **From Hour**, **To Hour** | The hours for **Hours** | `19`, `6` |
| **Apart Minutes** | How far apart the houses go on | `21` |
| **Fade Seconds** | How long a lamp takes to go on or off | `1.5` |
| **Fires Too** | Also switches the lights of fires | off |
| **Light Distance** | Farther away than this a lamp gives no real light; its windows still glow | `40 m` |
| **Show as at night** | Lights the lamps in the editor, so that you can see it. Nothing in the scene changes | off |

After a load, a wait or a change of the hour the lamps are right at once, without a fade.

## Rooms by day

By day the rooms of a house near the player get soft daylight, so they aren't nearly black at noon. It works by itself for every house with the parts `Walls` and `Roof`.

- It fades in the evening, when your lamps take over, and gets weaker in bad weather.
- The world outside stays as it is.
- Cellars get none, and neither do places without a sun, such as caves and dungeons.

Set its strength and color under **Rooms by Day** in the [Environment config](/basic/world/environment-config); `0` turns it off.

::: tip Renderers
It works in Forward+ and Mobile. In Compatibility it is off, because rooms are already bright there.
:::

## Switched by hand

A lamp that a player or an event switches stays that way until the next evening or morning, together with the other lamps and windows of its house. A saved game remembers it.

Events switch objects that have a Light interaction. For a house without one a script does it: `LampHours.switch(any_node_of_the_house, true)`.

## See also

- [Shelters](/basic/world/shelter#all-the-houses-of-a-village): one shelter for all the houses of a village.
