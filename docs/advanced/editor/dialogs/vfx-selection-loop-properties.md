<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXSelectionLoopProperties

**Inherits:** [VFXSelectionPropertyPanel](/advanced/editor/dialogs/vfx-selection-property-panel) < [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

Property panel for Loop VFX selections

## Variables

| | | |
|---|---|---|
| `Label` | [location_label](#var-location-label) |  |
| `OptionButton` | [location_option](#var-location-option) |  |
| `Label` | [orientation_label](#var-orientation-label) |  |
| `OptionButton` | [orientation_option](#var-orientation-option) |  |
| `CheckBox` | [auto_stop_check](#var-auto-stop-check) |  |
| `Label` | [info_label](#var-info-label) |  |
| `OptionButton` | [mesh_source_option](#var-mesh-source-option) |  |
| `HBoxContainer` | [mesh_item_row](#var-mesh-item-row) |  |
| `SpinBox` | [mesh_item_spin](#var-mesh-item-spin) |  |
| `Label` | [mesh_item_name_label](#var-mesh-item-name-label) |  |
| `CheckBox` | [mesh_fit_check](#var-mesh-fit-check) |  |
| `CheckBox` | [mesh_materials_check](#var-mesh-materials-check) |  |

## Methods

| | |
|---|---|
| `void` | [on_vfx_name_picked](#method-on-vfx-name-picked)( `vfx_name: String` ) |

## Variable descriptions

### Label location_label {#var-location-label}

*No description yet.*

### OptionButton location_option {#var-location-option}

*No description yet.*

### Label orientation_label {#var-orientation-label}

*No description yet.*

### OptionButton orientation_option {#var-orientation-option}

*No description yet.*

### CheckBox auto_stop_check {#var-auto-stop-check}

*No description yet.*

### Label info_label {#var-info-label}

*No description yet.*

### OptionButton mesh_source_option {#var-mesh-source-option}

*No description yet.*

### HBoxContainer mesh_item_row {#var-mesh-item-row}

*No description yet.*

### SpinBox mesh_item_spin {#var-mesh-item-spin}

*No description yet.*

### Label mesh_item_name_label {#var-mesh-item-name-label}

*No description yet.*

### CheckBox mesh_fit_check {#var-mesh-fit-check}

*No description yet.*

### CheckBox mesh_materials_check {#var-mesh-materials-check}

*No description yet.*

## Method descriptions

### void on_vfx_name_picked( vfx_name: String ) {#method-on-vfx-name-picked}

A cast in front of the caster was picked in the window (2026-11-19, the user: a front marker): a tome, a scroll, an ancient scroll or a front circle (vfx_&lt;theme&gt;_cast_tome|scroll|ancient_scroll|front_circle_...) goes on the Front point (they are made for it). It can still be changed after.

