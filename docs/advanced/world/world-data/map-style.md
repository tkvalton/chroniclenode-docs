<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapStyle

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The look of the picture of the world map (World map M6): a base look (**None**: the picture as it was taken; **Parchment**: an old map drawn in ink on paper; **Painted**: soft colours laid on like paint), **contour lines** from the height of the ground, **sepia** and **darker edges**. The world map's shader draws it over the picture when the map is shown: nothing is baked but the heights the contours need (Generate Map Preview on the world scene writes world_height.png when the style of the world draws contours).

## Description

The project's style is Gameplay Config &gt; General &gt; Map Look &gt; Map style (none = the picture as it is); a world can have its own (WorldData.map_style, Worlds editor &gt; Map Preview &gt; Map look). A picture you drew yourself (Map Is Custom, a zone picture with Is custom) is left as you drew it unless **Style my own pictures** is ticked. Interiors have no contours. The mini map is never styled. The player's high contrast setting still calms the picture after the style. See docs: World &gt; World map &gt; Picture styles.

## Properties

| | | |
|---|---|---|
| `Base` | [base](#prop-base) | `Base.NONE` |
| `float` | [strength](#prop-strength) | `1.0` |
| `Color` | [paper_color](#prop-paper-color) | `Color(0.91, 0.83, 0.64)` |
| `Color` | [ink_color](#prop-ink-color) | `Color(0.28, 0.19, 0.11)` |
| `float` | [softness](#prop-softness) | `0.5` |
| `bool` | [contours](#prop-contours) | `false` |
| `float` | [contour_interval](#prop-contour-interval) | `20.0` |
| `int` | [contour_major_every](#prop-contour-major-every) | `5` |
| `Color` | [contour_color](#prop-contour-color) | `Color(0.32, 0.2, 0.08, 0.55)` |
| `float` | [contour_width](#prop-contour-width) | `1.0` |
| `float` | [sepia](#prop-sepia) | `0.0` |
| `float` | [edge_darkening](#prop-edge-darkening) | `0.0` |
| `bool` | [style_own_pictures](#prop-style-own-pictures) | `false` |

## Methods

| | |
|---|---|
| `bool` | [is_plain](#method-is-plain)() |
| `bool` | [draws_contours](#method-draws-contours)() |
| `String` | [describe](#method-describe)() |
| `int` | [stamp](#method-stamp)() |

## Enumerations

### enum Base {#enum-base}

The base look of the picture

- **NONE** = `0` - The picture as it was taken
- **PARCHMENT** = `1` - An old map: the picture inked on paper, light ground and dark ink, the grain and stains of the paper
- **PAINTED** = `2` - Soft colours laid on like paint: the picture blurred a little and its colours in bands, with the grain of a brush

## Property descriptions

### Base base = Base.NONE {#prop-base}

The base look of the picture: None, Parchment or Painted

### float strength = 1.0 {#prop-strength}

How much of the base look is laid over the picture (0 = none, 1 = all of it)

### Color paper_color = Color(0.91, 0.83, 0.64) {#prop-paper-color}

Parchment: the colour of the paper (the light ground)

### Color ink_color = Color(0.28, 0.19, 0.11) {#prop-ink-color}

Parchment: the colour of the ink (the dark ground, water and woods)

### float softness = 0.5 {#prop-softness}

Painted: how soft the paint is (0 = close to the picture, 1 = broad strokes and few colours)

*Contours*

### bool contours = false {#prop-contours}

Draws contour lines: a line every Contour interval metres of height. Needs the heights of the world (Generate Map Preview on the world scene bakes them when this is on). Never in interiors

### float contour_interval = 20.0 {#prop-contour-interval}

The height between two contour lines (metres)

### int contour_major_every = 5 {#prop-contour-major-every}

Every this many lines one is drawn stronger (0 = all the same)

### Color contour_color = Color(0.32, 0.2, 0.08, 0.55) {#prop-contour-color}

The colour of the lines (its alpha: how strong)

### float contour_width = 1.0 {#prop-contour-width}

How wide the lines are (pixels on the screen)

*Finish*

### float sepia = 0.0 {#prop-sepia}

How much the picture turns to the browns of an old photograph (0 = not at all)

### float edge_darkening = 0.0 {#prop-edge-darkening}

How dark the edges of the picture of the world are, as on an old map (0 = not at all)

### bool style_own_pictures = false {#prop-style-own-pictures}

Styles the pictures you drew yourself too (the world's with Map Is Custom, a zone picture with Is custom). Off: they are shown as you drew them

## Method descriptions

### bool is_plain() {#method-is-plain}

Does this style change nothing (no base look, no contours, no sepia, no darker edges)?

### bool draws_contours() {#method-draws-contours}

Does this style draw contour lines (and so need the heights of the world)?

### String describe() {#method-describe}

One line about the style, for the editors: "Parchment, contours every 20 m, sepia 0.3"

### int stamp() {#method-stamp}

A number that changes when anything of the style does (the map compares it to draw again)

