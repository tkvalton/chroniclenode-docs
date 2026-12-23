<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TeleportToPointEffect

**Inherits:** [MoveToPointEffect](/advanced/abilities-and-effects/effects-base/move-to-point-effect) < [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

TeleportToPointEffect: Instant teleportation to target position Perfect for blink step, phase dash, and instant repositioning abilities

## Methods

| | |
|---|---|
| `void` | [process_before_start](#method-process-before-start)( `effect_instance: EffectInstance` ) |
| `void` | [prepare_shown](#method-prepare-shown)( `effect_instance: EffectInstance` ) |
| `void` | [apply_movement_to_point](#method-apply-movement-to-point)( `effect_instance: EffectInstance, entity: Entity, target_position: Vector3` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Method descriptions

### void process_before_start( effect_instance: EffectInstance ) {#method-process-before-start}

A teleport is over at once

### void prepare_shown( effect_instance: EffectInstance ) {#method-prepare-shown}

(with move slots: lasting until it is told that it ended) *(from [MoveToPointEffect](/advanced/abilities-and-effects/effects-base/move-to-point-effect))*

### void apply_movement_to_point( effect_instance: EffectInstance, entity: Entity, target_position: Vector3 ) {#method-apply-movement-to-point}

Moves the entity to the target point.

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

