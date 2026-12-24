<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectEditor

**Inherits:** [ResourceEditor](/advanced/editor/base/resource-editor) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

Effect Editor for managing effect resources - refactored to use ResourceEditor base

## Variables

| | | |
|---|---|---|
| `CheckBox` | [follows_local_time_check_box](#var-follows-local-time-check-box) | `null` |
| `Effect` | [current_effect](#var-current-effect) |  |
| `Array` | [available_effect_classes](#var-available-effect-classes) | `[]` |
| `bool` | [is_creating_new_effect](#var-is-creating-new-effect) | `false` |
| `Array[String]` | [immediate_blacklisted_effects](#var-immediate-blacklisted-effects) | `[ ... ]` |
| `Variant` | [property_containers](#var-property-containers) | `[]` |
| `Label` | [used_by_label](#var-used-by-label) | `null` |
| `VBoxContainer` | [extra_vfx_box](#var-extra-vfx-box) | `null` |

## Methods

| | |
|---|---|
| `void` | [setup_managers](#method-setup-managers)( `p_resource_manager: ResourceManager, p_dialog_manager: DialogManager` ) |
| `Effect` | [get_current_effect](#method-get-current-effect)() |

## Variable descriptions

### CheckBox follows_local_time_check_box = null {#var-follows-local-time-check-box}

Follows local time (Effect.follows_local_time), made in code under the tick rate

### Effect current_effect {#var-current-effect}

*No description yet.*

### Array available_effect_classes = [] {#var-available-effect-classes}

*No description yet.*

### bool is_creating_new_effect = false {#var-is-creating-new-effect}

*No description yet.*

### Array[String] immediate_blacklisted_effects {#var-immediate-blacklisted-effects}

Effect types that should NOT have the Immediate option These effects don't make sense as immediate effects

### property_containers = [] {#var-property-containers}

*No description yet.*

### Label used_by_label = null {#var-used-by-label}

"Used by 3: ..." at the top of the form: an effect is shared, and a change to it changes every user

### VBoxContainer extra_vfx_box = null {#var-extra-vfx-box}

THE EXTRA VFX of the effect (2026-11-14): more VFX played with the main one (an enchant's particles and a material on its weapon), a row each under the VFX row, and an Add button

## Method descriptions

### void setup_managers( p_resource_manager: ResourceManager, p_dialog_manager: DialogManager ) {#method-setup-managers}

*Overrides this function of [ResourceEditor](/advanced/editor/base/resource-editor).*

### Effect get_current_effect() {#method-get-current-effect}

*No description yet.*

