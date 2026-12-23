<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PullEffect

**Inherits:** [MoveDirectionalEffect](/advanced/abilities-and-effects/effects-movement/move-directional-effect) < [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

PullEffect: Physics impulse toward originator position Perfect for force pull abilities, magnetic effects, and grappling hooks

## Properties

| | | |
|---|---|---|
| `float` | [initial_force](#prop-initial-force) | `10.0` |
| `float` | [upward_force](#prop-upward-force) | `0.0` |
| `float` | [movement_duration](#prop-movement-duration) | `1.0` |
| `float` | [friction_coefficient](#prop-friction-coefficient) | `0.9` |
| `bool` | [stop_at_originator](#prop-stop-at-originator) | `true` |
| `float` | [stop_distance](#prop-stop-distance) | `1.0` |

## Methods

| | |
|---|---|
| `void` | [apply_movement](#method-apply-movement)( `effect_instance: EffectInstance, entity: Entity, direction: Vector3` ) |
| `Vector3` | [shown_direction](#method-shown-direction)( `effect_instance: EffectInstance, mover: Entity` ) |
| `void` | [handle_movement_collision](#method-handle-movement-collision)( `effect_instance: EffectInstance, collision: KinematicCollision3D` ) |
| `void` | [on_movement_timer_finished](#method-on-movement-timer-finished)( `effect_instance: EffectInstance` ) |
| `bool` | [has_reached_originator](#method-has-reached-originator)( `effect_instance: EffectInstance` ) |
| `float` | [distance_left](#method-distance-left)( `effect_instance: EffectInstance` ) |
| `Vector3` | [limit_step](#method-limit-step)( `effect_instance: EffectInstance, velocity: Vector3, delta: float` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Property descriptions

*Pull Settings*

### float initial_force = 10.0 {#prop-initial-force}

Initial velocity burst strength pulling toward originator

### float upward_force = 0.0 {#prop-upward-force}

Additional upward force component (0.0 = no upward pull)

### float movement_duration = 1.0 {#prop-movement-duration}

How long the displacement effect lasts

### float friction_coefficient = 0.9 {#prop-friction-coefficient}

How quickly displacement decays each frame (0.8 = fast decay, 0.95 = slow decay)

### bool stop_at_originator = true {#prop-stop-at-originator}

Whether to stop when reaching the originator (prevents overshooting)

### float stop_distance = 1.0 {#prop-stop-distance}

Distance from originator where movement stops (if stop_at_originator is true)

## Method descriptions

### void apply_movement( effect_instance: EffectInstance, entity: Entity, direction: Vector3 ) {#method-apply-movement}

Moves the entity one step in the direction of the movement.

### Vector3 shown_direction( effect_instance: EffectInstance, mover: Entity ) {#method-shown-direction}

(shown only: towards the originator)

### void handle_movement_collision( effect_instance: EffectInstance, collision: KinematicCollision3D ) {#method-handle-movement-collision}

Called when the moving entity hits something: it bounces or stops, by the settings of the effect.

### void on_movement_timer_finished( effect_instance: EffectInstance ) {#method-on-movement-timer-finished}

Called when the time of the movement is over.

### bool has_reached_originator( effect_instance: EffectInstance ) {#method-has-reached-originator}

Is the pulled one as near to the originator as the pull goes (Stop At Originator, Stop Distance)?

### float distance_left( effect_instance: EffectInstance ) {#method-distance-left}

How far the pulled one still is from the originator (INF with none). On the ground only the level distance counts

### Vector3 limit_step( effect_instance: EffectInstance, velocity: Vector3, delta: float ) {#method-limit-step}

The velocity of a step, slowed so that it does not carry past the Stop Distance

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

