<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityBranchForm

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The settings of the use of a combo (ComboStep) or the tier of a power-up that is selected on the page of an ability

## Variables

| | | |
|---|---|---|
| `DialogManager` | [dialog_manager](#var-dialog-manager) | `null` |
| `Label` | [title_label](#var-title-label) |  |
| `Label` | [note_label](#var-note-label) |  |
| `VBoxContainer` | [step_fields](#var-step-fields) |  |
| `LineEdit` | [name_edit](#var-name-edit) |  |
| `CheckBox` | [own_cost_check](#var-own-cost-check) |  |
| `SpinBox` | [cost_spin](#var-cost-spin) |  |
| `TextureRect` | [icon_preview](#var-icon-preview) |  |
| `Button` | [icon_button](#var-icon-button) |  |
| `Button` | [reset_icon_button](#var-reset-icon-button) |  |
| `VBoxContainer` | [tier_fields](#var-tier-fields) |  |
| `Label` | [threshold_label](#var-threshold-label) |  |
| `SpinBox` | [threshold_spin](#var-threshold-spin) |  |
| `Button` | [set_threshold_button](#var-set-threshold-button) |  |
| `Button` | [remove_threshold_button](#var-remove-threshold-button) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `p_dialog_manager: DialogManager` ) |
| `void` | [show_branch](#method-show-branch)( `ability: AbilityDefinition, kind: String, index: int` ) |
| `String` | [ordinal](#method-ordinal)( `number: int` ) *static* |
| `String` | [unit](#method-unit)( `ability: PowerUpActiveAbilityDefinition` ) *static* |

## Signals

### changed() {#signal-changed}

A setting was changed: the editor saves the ability

## Variable descriptions

### DialogManager dialog_manager = null {#var-dialog-manager}

*No description yet.*

### Label title_label {#var-title-label}

*No description yet.*

### Label note_label {#var-note-label}

*No description yet.*

### VBoxContainer step_fields {#var-step-fields}

*No description yet.*

### LineEdit name_edit {#var-name-edit}

*No description yet.*

### CheckBox own_cost_check {#var-own-cost-check}

*No description yet.*

### SpinBox cost_spin {#var-cost-spin}

*No description yet.*

### TextureRect icon_preview {#var-icon-preview}

*No description yet.*

### Button icon_button {#var-icon-button}

*No description yet.*

### Button reset_icon_button {#var-reset-icon-button}

*No description yet.*

### VBoxContainer tier_fields {#var-tier-fields}

*No description yet.*

### Label threshold_label {#var-threshold-label}

*No description yet.*

### SpinBox threshold_spin {#var-threshold-spin}

*No description yet.*

### Button set_threshold_button {#var-set-threshold-button}

*No description yet.*

### Button remove_threshold_button {#var-remove-threshold-button}

*No description yet.*

## Method descriptions

### void setup( p_dialog_manager: DialogManager ) {#method-setup}

*No description yet.*

### void show_branch( ability: AbilityDefinition, kind: String, index: int ) {#method-show-branch}

Shows a step ("step") or a tier ("tier"); -1 is the ability itself

### String ordinal( number: int ) {#method-ordinal}

"1st", "2nd", "3rd", "4th" ...

### String unit( ability: PowerUpActiveAbilityDefinition ) {#method-unit}

What the threshold of a tier counts, by the way the ability is used

