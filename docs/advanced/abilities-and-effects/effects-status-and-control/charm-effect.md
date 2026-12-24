<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CharmEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Temporarily changes the target's faction to match the originator's faction Stores the original faction in runtime data for restoration when effect ends TODO: Not fully implemented, need to do some work on StateLogic &amp; Nameplates to change colour

## Methods

| | |
|---|---|
| `void` | [restore_after_load](#method-restore-after-load)( `effect_instance: EffectInstance` ) |
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Constants

- `String` **ORIGINAL_ID** = `"original_faction_id"`

## Method descriptions

### void restore_after_load( effect_instance: EffectInstance ) {#method-restore-after-load}

After a load the entity has the faction of the charmer: its own one is found again by its id, for the end of the charm

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Apply charm - change target's faction to originator's faction

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

When effect is removed, restore original faction

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

