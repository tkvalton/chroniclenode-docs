<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MoveToPointEffect

**Inherits:** [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ChargeToPointEffect](/advanced/abilities-and-effects/effects-movement/charge-to-point-effect), [JumpToPointEffect](/advanced/abilities-and-effects/effects-movement/jump-to-point-effect), [OrbitEffect](/advanced/abilities-and-effects/effects-movement/orbit-effect), [SwapEffect](/advanced/abilities-and-effects/effects-movement/swap-effect), [TeleportToPointEffect](/advanced/abilities-and-effects/effects-movement/teleport-to-point-effect)

MoveToPointEffect - Base class for point-based movement effects Handles target position calculation and child effect application Uses tween-based movement (no physics collisions)

## Properties

| | | |
|---|---|---|
| `float` | [min_distance_to_target](#prop-min-distance-to-target) | `1.0` |
| `Vector3` | [offset_from_entity](#prop-offset-from-entity) | `Vector3.ZERO` |
| `bool` | [face_movement_direction](#prop-face-movement-direction) | `true` |
| `bool` | [apply_child_effects_on_arrival](#prop-apply-child-effects-on-arrival) | `true` |
| `VFXSelection` | [vfx_on_leave](#prop-vfx-on-leave) | `null` |
| `VFXSelection` | [vfx_while_moving](#prop-vfx-while-moving) | `null` |
| `VFXSelection` | [vfx_on_arrival](#prop-vfx-on-arrival) | `null` |

## Methods

| | |
|---|---|
| `void` | [process_before_start](#method-process-before-start)( `effect_instance: EffectInstance` ) |
| `bool` | [slides_body](#method-slides-body)() |
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [apply_movement_to_point](#method-apply-movement-to-point)( `_effect_instance: EffectInstance, _entity: Entity, _target_position: Vector3` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `Variant` | [get_event_place](#method-get-event-place)( `effect_instance: EffectInstance` ) |
| `Dictionary` | [get_event_details](#method-get-event-details)( `effect_instance: EffectInstance` ) |
| `void` | [prepare_shown](#method-prepare-shown)( `effect_instance: EffectInstance` ) |
| `void` | [show_look](#method-show-look)( `effect_instance: EffectInstance` ) |
| `void` | [end_look](#method-end-look)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |
| `bool` | [ends_on_load](#method-ends-on-load)() |
| `void` | [restore_after_load](#method-restore-after-load)( `effect_instance: EffectInstance` ) |

## Property descriptions

*Target &amp; Distance*

### float min_distance_to_target = 1.0 {#prop-min-distance-to-target}

How close to get to the target (stops this distance away)

### Vector3 offset_from_entity = Vector3.ZERO {#prop-offset-from-entity}

Offset from target position (rotated with target if target is Entity)

*Animation &amp; Effects*

### bool face_movement_direction = true {#prop-face-movement-direction}

Whether entity should face the direction of movement

### bool apply_child_effects_on_arrival = true {#prop-apply-child-effects-on-arrival}

Whether to apply child effects when movement completes

*Move VFX*

### VFXSelection vfx_on_leave = null {#prop-vfx-on-leave}

A one shot left where the move starts

### VFXSelection vfx_while_moving = null {#prop-vfx-while-moving}

A loop on the mover until the move is over (not played by a move that is over at once: a teleport, a swap)

### VFXSelection vfx_on_arrival = null {#prop-vfx-on-arrival}

A one shot left where the move ends (an early stop counts). Not played after a dispel, a death or another move taking over

## Method descriptions

### void process_before_start( effect_instance: EffectInstance ) {#method-process-before-start}

Override duration setup — point movement effects own their lifecycle via movement completion. Set duration to permanent (0.0) so start_effect() won't create competing duration timers. Child classes that need immediate mode override this themselves.

### bool slides_body() {#method-slides-body}

Does this move slide the body itself, one step each physics frame (a charge)? Then nothing else may slide it. False: it puts the body at its place every step (a leap, an orbit)

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

What the effect does to its target when it is applied.

### void apply_movement_to_point( _effect_instance: EffectInstance, _entity: Entity, _target_position: Vector3 ) {#method-apply-movement-to-point}

Virtual method for child classes to implement their movement logic

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Called when the effect ends: takes back what it did.

### Variant get_event_place( effect_instance: EffectInstance ) {#method-get-event-place}

Where its mover is: at the point when it arrived, on the way when it was cut short

### Dictionary get_event_details( effect_instance: EffectInstance ) {#method-get-event-details}

`to`: the point it goes to

### void prepare_shown( effect_instance: EffectInstance ) {#method-prepare-shown}

(with move slots: lasting until it is told that it ended)

### void show_look( effect_instance: EffectInstance ) {#method-show-look}

A move that is only shown: the slots of its mover (nothing moves it here)

### void end_look( effect_instance: EffectInstance ) {#method-end-look}

Ends what show_look and the VFX of an effect that is only shown play (override it with show_look, and call super) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### bool is_one_off_application() {#method-is-one-off-application}

What this effect does it does once, when it is applied: a loaded save does not do it again

### bool ends_on_load() {#method-ends-on-load}

A move that was under way when the game was saved is over after the load

### void restore_after_load( effect_instance: EffectInstance ) {#method-restore-after-load}

What a loaded effect does instead of `specific_effect_logic` when it starts again after a load. The default applies the effect again in full (right for everything that is a lasting state: a stat modifier, a status, a ward, a lock). Effects that did something once when they were first applied (a hit, a heal, a launch, a summon) return true from `is_one_off_application` and do nothing: only what lasts (their ticks, their duration) comes back. An effect that ticks never gains or loses a tick by a load: its ticks go on where they were, and when it applies itself here, that is its next tick (EffectInstance.from_save_data) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

