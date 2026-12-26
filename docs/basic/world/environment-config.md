# Environment config

The **Environment** tab (**World > Environment**) sets the **mood** of a place: how bright and what color the sun is, the tonemap, fog, ambient light, wind, glow, the camera and the color grade. These are the *artistic* settings of the scene's environment. The costly rendering options (ambient occlusion, global illumination, reflections, glow) belong to the player's graphics settings, not here. It is one of the five [world configs](/basic/world/world-configs), and the one a [zone](/basic/world/zones#a-look-for-each-zone) or an event usually changes. A [weather](/basic/world/weather#the-sky-and-the-light) lays its fog, light and sun changes on top of it.

## The tab

The tab is built like the other editors of the toolkit. On the left is **the list of the environment configs**: a filter box and **New** (name it, and a new one starts with the default values). The default is always there and cannot be deleted; right-click an entry for **Duplicate**, **Delete** and **Copy Path**. On the right is a container for **Details** (name, id and a note) and **a container for each group of settings**, titled with the name of the group. A group can be folded. Changes are saved as you make them. Settings that do not apply are hidden: the fog fields when fog is off, the sun fields when there is no sun, the camera fields of what is switched off.

| Container | What it sets |
|---|---|
| **Tonemap** | The algorithm (Filmic by default), the exposure, and **Tonemap white** (the brightness shown as pure white: higher = a flatter, less burnt picture) |
| **Sky** | **Sky rotation degrees**: turns the whole sky (clouds, stars, colors) around. The sun is not moved: its direction is in the [Sun config](/basic/world/sun-config) |
| **Wind** | The wind of the world: the direction it blows toward on the ground and how strong it is (0 still, 1 a breeze, 2 a storm; a new config has 0.35). Plants sway with it and your own shaders read it: see [Shader globals](/basic/world/shader-globals#the-wind). A weather with its own wind takes its place while it lasts |
| **Fog Settings** | On/off, the mode, color, density, how much it blends with the sky, how much it hides the sky (**Sky affect**: `1` hides the sky completely, the default is `0.2`), a low-lying mist (**Height**, **Height density**), and sun scatter ("god rays") |
| **Volumetric Fog Settings** | A costlier, more realistic fog: density, color, emission, light scattering direction, its length, and how much global light and ambient light go into it. Off by default. The **config decides whether the world has volumetric fog**; the player's *Volumetric fog* video setting only turns it off or chooses how smooth it is (it never turns it on in a world that has none) |
| **Ambient Light** | Where ambient light comes from (the sky, a color, or none), its color and brightness, and how much the sky contributes. See [what shows when](#the-strength-of-the-ambient-light) |
| **Sun Light** | **Sun enabled** (untick it for an inside, a cave or a dungeon: no sunlight and no sun shadows at all; you light the place with light nodes and ambient light), and how bright the sun is: its **maximum** energy at noon, **minimum** at night and at **dawn and dusk** |
| **Rooms by Day** | The daylight in the rooms of houses near the player: **Room light strength** (`0` = none) and **Room light color**; **Room light by hour** under By the Hour makes it follow the time of day. See [Rooms by day](/basic/world/lamps#rooms-by-day) |
| **Sun Light Colors** | The color of the sun at day, dawn, dusk and night |
| **Sun Light Properties** | **Sky mode** (does the sun light the sky, the scene or both), **Angular distance** (the size of the sun: bigger means softer shadows), **Shadow strength** (how dark the shadows of the sun and the moon are, `0` to `1`, default `1.0`: lower it where a closed roof of leaves makes the ground too dark at noon; blended between environments), **Indirect energy** and **Volumetric fog energy**. The *path* of the sun (when and where) is the [Sun config](/basic/world/sun-config) |
| **Static Sun Light** | The energy and color of a sun that stays where it is (a Sun config with the day night cycle off) |
| **Glow and Occlusion** | **Glow amount** and **SSAO amount**: how much of the effect *this world* has (`1` normal, `0` none, up to `4`). The player's Glow and Ambient occlusion settings stay the **switch and the quality**: with `0` a world has none even when the player turned it on, and with `2` it glows twice as much for the player who has it on. A neon city wants more glow, a desert almost none |
| **Camera** | The camera of the world: **Exposure**, **Auto exposure** (the camera adapts to dark and bright places; speed and scale), and **depth of field** (**far** blur from a distance, **near** blur, and the amount). Off by default: depth of field and auto exposure change the whole feel of a game, so a developer opts in. The player has a **Depth of field** setting that turns the world's blur off |
| **Color Grade** | The colors of this world: **Brightness**, **Contrast**, **Saturation**, a **Tint** and its amount, and a **LUT** (below). All of it is baked into **one color lookup table** that the renderer applies while it tonemaps, so a grade costs nothing. The player's own Brightness, Contrast and Saturation are applied first and the grade after them |
| **By the Hour** | Settings that follow the time of day, each a line whose left end is 0:00 and right end 24:00: **Fog color by hour** and **Ambient color by hour** (a *Gradient*: dark blue at night, warm at dusk), **Tint by hour** for the grade, and **Fog density by hour**, **Ambient energy by hour** and **Exposure by hour** (a *Curve*: the number the setting is multiplied with; open the curve and raise its **Max Value** above `1` to go above the setting). Empty = all day as the setting says. They follow the clock of the game (the Debugger follows its time slider). A sun that stays where it is keeps its day |

### The strength of the ambient light

**Ambient light energy** sets how strong the light in shadows and rooms is: `1` is normal, `0.5` about half, `0` none. **Ambient energy by hour** multiplies it over the day, and the **Ambient brightness** of a [weather](/basic/world/weather) while that weather lasts.

- Above `1`, light from the sky gets brighter outside only for players with **Global illumination** (SDFGI) on. Rooms get brighter either way.
- **Source**, **Color** and **Sky contribution** only show with global illumination off. Don't rely on them for a mood that everybody has to see.
- A yellow line under the settings tells you when a value you changed has no effect.

::: tip A sky you cannot see
The **Fog** of a new Environment config has **Sky affect** at `0.2`, so the sky stays visible and the fog is mostly down by the horizon. At `1` fog fully hides the sky and it shows as one flat color, whatever the hour. For a mist that lies low (in valleys, on the ground) use **Height** and **Height density**: everything under Height gets foggier the lower it is, at any distance. `0.02` is a light haze, `0.1` is thick. Height is a world height in meters, so it suits flat or gently rolling maps; it is off by default (Height density `0`).
:::

## The color grade and the LUT

A **LUT** (color lookup table) is a small picture that says what each color becomes: any look a colorist can make (a sepia flashback, teal and orange, a cold dungeon) in one file.

1. Open `addons/chroniclenode/assets/color_grading/neutral_lut_16.png` (a strip of 16 squares of 16 by 16: every color comes out as it went in).
2. Put a screenshot of your game in an image editor (Krita, GIMP, Photoshop), put the neutral strip next to it in the same image, and grade the whole image (curves, color balance, hue and saturation).
3. Cut the strip out again and save it as a picture. It must still be a strip of N squares of N by N (256 x 16 for 16 squares).
4. Give it to **Color Grade > Grade LUT** of the Environment config. **Grade LUT strength** (`0` to `1`) mixes it with the original; it shows once a LUT is chosen.

The grade of the numbers is applied after the LUT. When a world has no grade at all there is no table and no cost. Free LUT packs for other engines work as they are if they are saved as a horizontal strip.

## Color blindness

The player's **Color-blind mode** (Protanopia, Deuteranopia, Tritanopia, with a strength) is baked into the **same** table: one lookup, no extra cost. It corrects the colors **of the world**. The interface colors are the [Accessibility settings](/basic/game-settings/settings#ui). In the Environment Debugger bar, **Color blindness** shows the world **as a person with that condition sees it**, so you can check that what matters (enemies, loot, water, danger) can still be told apart; it is only for you, the game shows what the player chose.

## See also

- [World configs](/basic/world/world-configs#changing-a-look-over-time): how an environment changes over time, and how to see it in the editor.
- [Camera effects](/basic/world/camera-effects) for exposure, depth of field and the color grade of a world.
