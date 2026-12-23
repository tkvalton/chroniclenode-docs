<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SwapEffect

**Inherits:** [MoveToPointEffect](/advanced/abilities-and-effects/effects-base/move-to-point-effect) < [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

SwapEffect: Two entities instantly swap positions The originator teleports to the target's position and vice versa. Child effects can be applied to either or both entities on arrival.

## Description

Perfect for support life-saving swaps, trickster position exchanges, chaos mage scrambles, and tactical repositioning abilities.

## Properties

| | | |
|---|---|---|
| `SwapChildTarget` | [child_effect_target](#prop-child-effect-target) | `SwapChildTarget.BOTH` |
| `bool` | [snap_to_ground](#prop-snap-to-ground) | `true` |

## Methods

| | |
|---|---|
| `void` | [process_before_start](#method-process-before-start)( `effect_instance: EffectInstance` ) |
| `void` | [prepare_shown](#method-prepare-shown)( `effect_instance: EffectInstance` ) |
| `void` | [show_look](#method-show-look)( `effect_instance: EffectInstance` ) |
| `void` | [apply_movement_to_point](#method-apply-movement-to-point)( `effect_instance: EffectInstance, entity: Entity, _target_position: Vector3` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Enumerations

### enum SwapChildTarget {#enum-swapchildtarget}

The options of swap child target: both, target only, self only.

- **BOTH** = `0` - Apply child effects to both originator and target
- **TARGET_ONLY** = `1` - Apply child effects only to the target
- **SELF_ONLY** = `2` - Apply child effects only to the originator

## Property descriptions

*Swap Settings*

### SwapChildTarget child_effect_target = SwapChildTarget.BOTH {#prop-child-effect-target}

Who receives child effects after the swap

### bool snap_to_ground = true {#prop-snap-to-ground}

Whether to find valid ground positions at each swap destination

## Method descriptions

### void process_before_start( effect_instance: EffectInstance ) {#method-process-before-start}

Swap is always instant

### void prepare_shown( effect_instance: EffectInstance ) {#method-prepare-shown}

(with move slots: lasting until it is told that it ended) *(from [MoveToPointEffect](/advanced/abilities-and-effects/effects-base/move-to-point-effect))*

### void show_look( effect_instance: EffectInstance ) {#method-show-look}

Shown only: both leave where they are and arrive at each other's place

### void apply_movement_to_point( effect_instance: EffectInstance, entity: Entity, _target_position: Vector3 ) {#method-apply-movement-to-point}

Moves the entity to the target point.

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

