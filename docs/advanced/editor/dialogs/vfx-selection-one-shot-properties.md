<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXSelectionOneShotProperties

**Inherits:** [VFXSelectionPropertyPanel](/advanced/editor/dialogs/vfx-selection-property-panel) < [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

Property panel for OneShot VFX selections

## Variables

| | | |
|---|---|---|
| `Label` | [location_label](#var-location-label) |  |
| `OptionButton` | [location_option](#var-location-option) |  |
| `Label` | [delay_label](#var-delay-label) |  |
| `SpinBox` | [delay_spin](#var-delay-spin) |  |
| `CheckBox` | [follow_target_check](#var-follow-target-check) |  |
| `Label` | [orientation_label](#var-orientation-label) |  |
| `OptionButton` | [orientation_option](#var-orientation-option) |  |
| `CheckBox` | [follow_point_check](#var-follow-point-check) |  |

## Methods

| | |
|---|---|
| `void` | [on_vfx_name_picked](#method-on-vfx-name-picked)( `vfx_name: String` ) |

## Variable descriptions

### Label location_label {#var-location-label}

*No description yet.*

### OptionButton location_option {#var-location-option}

*No description yet.*

### Label delay_label {#var-delay-label}

*No description yet.*

### SpinBox delay_spin {#var-delay-spin}

*No description yet.*

### CheckBox follow_target_check {#var-follow-target-check}

*No description yet.*

### Label orientation_label {#var-orientation-label}

*No description yet.*

### OptionButton orientation_option {#var-orientation-option}

*No description yet.*

### CheckBox follow_point_check {#var-follow-point-check}

*No description yet.*

## Method descriptions

### void on_vfx_name_picked( vfx_name: String ) {#method-on-vfx-name-picked}

A shoot was picked in the window (2026-11-19, the user: shoots and muzzles default to Aim): a muzzle, a burst or an arc (vfx_&lt;theme&gt;_shoot_muzzle|burst|arc_...) faces the way the entity aims and is left where it started (a flash does not drag along with a moving hand); a launch (shoot_launch_...) goes on the Feet point and stays on the ground. They can still be changed after.

