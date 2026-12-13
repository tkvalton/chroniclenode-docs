<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# StatEditor

**Inherits:** [ResourceEditor](/advanced/editor/base/resource-editor) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

Unified Stat Editor for managing stat definitions with composable StatEffect system

## Variables

| | | |
|---|---|---|
| `StatDefinition:` | [current_stat](#var-current-stat) |  |
| `Array[StatEffectPropertyEditor]` | [stat_effect_editors](#var-stat-effect-editors) | `[]` |
| `VBoxContainer` | [budget_box](#var-budget-box) |  |
| `Label` | [problems_label](#var-problems-label) |  |
| `CheckBox` | [fraction_check](#var-fraction-check) |  |

## Methods

| | |
|---|---|
| `void` | [setup_managers](#method-setup-managers)( `p_resource_manager: ResourceManager, p_dialog_manager: DialogManager` ) |

## Variable descriptions

### StatDefinition: current_stat {#var-current-stat}

*No description yet.*

### Array[StatEffectPropertyEditor] stat_effect_editors = [] {#var-stat-effect-editors}

*No description yet.*

### VBoxContainer budget_box {#var-budget-box}

*No description yet.*

### Label problems_label {#var-problems-label}

*No description yet.*

### CheckBox fraction_check {#var-fraction-check}

The "Stored 0 to 1 (a chance)" switch, made in code under the suffix row

## Method descriptions

### void setup_managers( p_resource_manager: ResourceManager, p_dialog_manager: DialogManager ) {#method-setup-managers}

*Overrides this function of [ResourceEditor](/advanced/editor/base/resource-editor).*

