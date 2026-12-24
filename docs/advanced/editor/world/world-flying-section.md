<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldFlyingSection

**Inherits:** `FoldableContainer`

The **Flying** section of the Worlds editor: how high anyone can fly in this world. A zone can have its own ceiling (its row *Flying up to*); a place where nobody may fly is a movement volume with the No-fly zone preset.

## Variables

| | | |
|---|---|---|
| `WorldData` | [world](#var-world) | `null` |
| `OptionButton` | [ceiling_option](#var-ceiling-option) |  |
| `SpinBox` | [height_spin](#var-height-spin) |  |
| `HBoxContainer` | [height_row](#var-height-row) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `panel_style: StyleBox = null` ) |
| `void` | [show_world](#method-show-world)( `new_world: WorldData` ) |

## Signals

### world_changed() {#signal-world-changed}

Something of the world changed: the editor saves the world.

## Variable descriptions

### WorldData world = null {#var-world}

*No description yet.*

### OptionButton ceiling_option {#var-ceiling-option}

*No description yet.*

### SpinBox height_spin {#var-height-spin}

*No description yet.*

### HBoxContainer height_row {#var-height-row}

*No description yet.*

## Method descriptions

### void setup( panel_style: StyleBox = null ) {#method-setup}

Builds the section. `panel_style` is the style of the other sections of the editor.

### void show_world( new_world: WorldData ) {#method-show-world}

Shows the world (null: nothing can be changed).

