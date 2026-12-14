<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXSelectionMaterial

**Inherits:** [VFXSelection](/advanced/assets/selections-vfx/vfx-selection) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Material VFX selection - material overrides for entities

## Properties

| | | |
|---|---|---|
| `MaterialTarget` | [material_target](#prop-material-target) | `MaterialTarget.BODY:` |
| `MaterialBlendMode` | [blend_mode](#prop-blend-mode) | `MaterialBlendMode.OVERLAY:` |
| `bool` | [auto_cleanup_on_entity_death](#prop-auto-cleanup-on-entity-death) | `true` |
| `bool` | [allow_stacking](#prop-allow-stacking) | `true` |
| `int` | [priority](#prop-priority) | `0` |
| `float` | [fade_in](#prop-fade-in) | `0.4` |
| `float` | [fade_out](#prop-fade-out) | `0.4` |
| `VFXFade.Style` | [fade_style](#prop-fade-style) | `VFXFade.Style.DISSOLVE` |
| `Color` | [eye_color](#prop-eye-color) | `Color(0.35, 0.8, 1.0)` |
| `float` | [eye_glow_intensity](#prop-eye-glow-intensity) | `4.0` |
| `String` | [target_material_slot](#prop-target-material-slot) | `"body":` |

## Methods

| | |
|---|---|
| `bool` | [is_eye_material](#method-is-eye-material)( `material: Material` ) *static* |
| `void` | [apply_eye_settings](#method-apply-eye-settings)( `material: Material` ) |
| `Array[VFX]` | [spawn_vfx](#method-spawn-vfx)( `vfx_manager: VFXManager, target: Variant = null, originator: Variant = null, timer: Timer = null` ) |
| `Variant` | [prepare_target_for_vfx_type](#method-prepare-target-for-vfx-type)( `target: Variant, originator: Variant = null` ) |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_vfx_type](#method-get-vfx-type)() |
| `String` | [get_vfx_name](#method-get-vfx-name)() |
| `String` | [get_selection_type_name](#method-get-selection-type-name)() |
| `Array[String]` | [get_available_vfx_names](#method-get-available-vfx-names)() |
| `void` | [set_vfx_name](#method-set-vfx-name)( `name: String` ) |
| `String` | [get_current_vfx_name](#method-get-current-vfx-name)() |
| `bool` | [is_valid_selection](#method-is-valid-selection)() |
| `Material` | [get_material_from_database](#method-get-material-from-database)() |

## Enumerations

### enum MaterialTarget {#enum-materialtarget}

========== NEW MATERIAL TARGET SYSTEM ==========

- **BODY** = `0`
- **WEAPONS** = `1`
- **MAIN_HAND** = `2`
- **OFF_HAND** = `3`
- **ITEM** = `4`

### enum MaterialBlendMode {#enum-materialblendmode}

The options of material blend mode: replace, overlay, additive, multiply.

- **REPLACE** = `0`
- **OVERLAY** = `1`
- **ADDITIVE** = `2`

## Property descriptions

### MaterialTarget material_target = MaterialTarget.BODY: {#prop-material-target}

========== UPDATED EXPORTS ==========

### MaterialBlendMode blend_mode = MaterialBlendMode.OVERLAY: {#prop-blend-mode}

How the material is combined with the material of the entity (overlay ...).

### bool auto_cleanup_on_entity_death = true {#prop-auto-cleanup-on-entity-death}

True when the material goes away when the entity dies.

### bool allow_stacking = true {#prop-allow-stacking}

True when more than one of this material can be on the entity.

### int priority = 0 {#prop-priority}

Which material wins when several are on the entity (higher wins).

### float fade_in = 0.4 {#prop-fade-in}

How long the material takes to come on, in seconds (0: at once). A skin is drawn over the body while it comes on and replaces it after.

### float fade_out = 0.4 {#prop-fade-out}

How long the material takes to go when it ends (its time is up, the effect ends, the entity dies), in seconds (0: at once)

### VFXFade.Style fade_style = VFXFade.Style.DISSOLVE {#prop-fade-style}

How it comes and goes: Fade (it gets fainter) or Dissolve (it spreads over the body in patches, and breaks up the same way)

### Color eye_color = Color(0.35, 0.8, 1.0) {#prop-eye-color}

EYE GLOW (2026-11-16): the colour and the brightness of an eye glow material (one with eye_color and glow_intensity, fx_mat_eye), set on this selection's own copy; other materials ignore them

### float eye_glow_intensity = 4.0 {#prop-eye-glow-intensity}

*No description yet.*

### String target_material_slot = "body": {#prop-target-material-slot}

========== BACKWARD COMPATIBILITY ========== Keep the old target_material_slot for existing content

## Method descriptions

### bool is_eye_material( material: Material ) {#method-is-eye-material}

True when the material is an eye glow (it has the eye colour and glow settings)

### void apply_eye_settings( material: Material ) {#method-apply-eye-settings}

Puts this selection's eye colour and glow on a material (its own copy) when it is an eye glow

### Array[VFX] spawn_vfx( vfx_manager: VFXManager, target: Variant = null, originator: Variant = null, timer: Timer = null ) {#method-spawn-vfx}

Override spawn method - Material VFX returns empty array since it doesn't create VFX nodes

### Variant prepare_target_for_vfx_type( target: Variant, originator: Variant = null ) {#method-prepare-target-for-vfx-type}

Checks and converts the target for this kind of visual effect (it needs an entity).

### String get_description() {#method-get-description}

A short text about the visual effect, for the editor.

### String get_vfx_type() {#method-get-vfx-type}

The kind of visual effect (beam, loop, one shot ...).

### String get_vfx_name() {#method-get-vfx-name}

The name of the visual effect that is picked.

### String get_selection_type_name() {#method-get-selection-type-name}

Get the VFX type name for dialog system

### Array[String] get_available_vfx_names() {#method-get-available-vfx-names}

Get available VFX names for this type from database

### void set_vfx_name( name: String ) {#method-set-vfx-name}

Set VFX name (called by dialog system)

### String get_current_vfx_name() {#method-get-current-vfx-name}

Get current VFX name (called by dialog system)

### bool is_valid_selection() {#method-is-valid-selection}

========== VALIDATION HELPERS ==========

### Material get_material_from_database() {#method-get-material-from-database}

The material this selection points to, or null when it is not set.

