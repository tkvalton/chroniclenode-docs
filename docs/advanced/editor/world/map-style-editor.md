<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapStyleEditor

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The fields of a MapStyle (World map M6: the look of the picture of the world map), made in code: the base look (None, Parchment, Painted) and how strong, the paper and ink colours of Parchment, the softness of Painted, contour lines (interval, every Nth stronger, colour, width), sepia, darker edges and whether pictures drawn by hand are styled. The rows a choice does not use are hidden. Used by the Gameplay Config editor (Map Look &gt; Map style) and the Worlds editor (Map look). `edit(style)` shows a style; every change is made on it at once and `style_changed` is emitted.

## Variables

| | | |
|---|---|---|
| `MapStyle` | [style](#var-style) | `null` |
| `OptionButton` | [base_option](#var-base-option) |  |
| `SpinBox` | [strength_spin](#var-strength-spin) |  |
| `ColorPickerButton` | [paper_button](#var-paper-button) |  |
| `ColorPickerButton` | [ink_button](#var-ink-button) |  |
| `SpinBox` | [softness_spin](#var-softness-spin) |  |
| `CheckBox` | [contours_check](#var-contours-check) |  |
| `SpinBox` | [interval_spin](#var-interval-spin) |  |
| `SpinBox` | [major_spin](#var-major-spin) |  |
| `ColorPickerButton` | [contour_color_button](#var-contour-color-button) |  |
| `SpinBox` | [width_spin](#var-width-spin) |  |
| `SpinBox` | [sepia_spin](#var-sepia-spin) |  |
| `SpinBox` | [edges_spin](#var-edges-spin) |  |
| `CheckBox` | [own_check](#var-own-check) |  |

## Methods

| | |
|---|---|
| `void` | [edit](#method-edit)( `new_style: MapStyle` ) |
| `bool` | [is_row_shown](#method-is-row-shown)( `property: String` ) |

## Signals

### style_changed() {#signal-style-changed}

A field of the style was changed (the style itself is changed already)

## Variable descriptions

### MapStyle style = null {#var-style}

*No description yet.*

### OptionButton base_option {#var-base-option}

*No description yet.*

### SpinBox strength_spin {#var-strength-spin}

*No description yet.*

### ColorPickerButton paper_button {#var-paper-button}

*No description yet.*

### ColorPickerButton ink_button {#var-ink-button}

*No description yet.*

### SpinBox softness_spin {#var-softness-spin}

*No description yet.*

### CheckBox contours_check {#var-contours-check}

*No description yet.*

### SpinBox interval_spin {#var-interval-spin}

*No description yet.*

### SpinBox major_spin {#var-major-spin}

*No description yet.*

### ColorPickerButton contour_color_button {#var-contour-color-button}

*No description yet.*

### SpinBox width_spin {#var-width-spin}

*No description yet.*

### SpinBox sepia_spin {#var-sepia-spin}

*No description yet.*

### SpinBox edges_spin {#var-edges-spin}

*No description yet.*

### CheckBox own_check {#var-own-check}

*No description yet.*

## Method descriptions

### void edit( new_style: MapStyle ) {#method-edit}

Shows a style (null: nothing to edit, the fields are greyed)

### bool is_row_shown( property: String ) {#method-is-row-shown}

Is the row of a property shown (a choice that does not use it hides it)?

