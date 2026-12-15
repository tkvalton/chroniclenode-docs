<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapStyleSection

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

**Map look** in the Map Preview section of the Worlds editor (World map M6): the picture style of this world's map. Unticked, the world takes the project's style (Gameplay Config &gt; Map Look &gt; Map style); ticked, it has its own (WorldData.map_style, edited with MapStyleEditor). The line under it says whether the heights for contour lines are baked (Generate Map Preview on the world scene bakes them when the style of the world draws contours).

## Variables

| | | |
|---|---|---|
| `WorldData` | [world](#var-world) | `null` |
| `CheckBox` | [own_check](#var-own-check) |  |
| `MapStyleEditor` | [fields](#var-fields) |  |
| `Label` | [project_label](#var-project-label) |  |
| `Label` | [heights_label](#var-heights-label) |  |

## Methods

| | |
|---|---|
| `void` | [show_world](#method-show-world)( `new_world: WorldData` ) |
| `void` | [set_own_style](#method-set-own-style)( `on: bool` ) |
| `MapStyle` | [effective_style](#method-effective-style)() |

## Signals

### world_changed() {#signal-world-changed}

Something of the world changed: the editor saves the world.

## Variable descriptions

### WorldData world = null {#var-world}

*No description yet.*

### CheckBox own_check {#var-own-check}

*No description yet.*

### MapStyleEditor fields {#var-fields}

*No description yet.*

### Label project_label {#var-project-label}

*No description yet.*

### Label heights_label {#var-heights-label}

*No description yet.*

## Method descriptions

### void show_world( new_world: WorldData ) {#method-show-world}

Shows a world (null: nothing can be changed)

### void set_own_style( on: bool ) {#method-set-own-style}

Gives the world a style of its own (a new one, nothing changed yet) or takes it away (the project's again)

### MapStyle effective_style() {#method-effective-style}

The style the world's map is drawn in: its own, else the project's (null = none)

