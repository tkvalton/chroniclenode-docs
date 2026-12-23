<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MoveDirectionalEffect

**Inherits:** [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [AcceleratedMoveEffect](/advanced/abilities-and-effects/effects-movement/accelerated-move-effect), [ConstantMoveEffect](/advanced/abilities-and-effects/effects-movement/constant-move-effect), [DashEffect](/advanced/abilities-and-effects/effects-movement/dash-effect), [ImpulseEffect](/advanced/abilities-and-effects/effects-movement/impulse-effect), [PullEffect](/advanced/abilities-and-effects/effects-movement/pull-effect), [PushEffect](/advanced/abilities-and-effects/effects-movement/push-effect)

MoveDirectionalEffect - Base class for all directional movement effects Inherits from CompositeEffect to support child effects on collision and normal application

## Properties

| | | |
|---|---|---|
| `DirectionType` | [direction_type](#prop-direction-type) | `DirectionType.FORWARD` |
| `bool` | [gravity_affected](#prop-gravity-affected) | `true` |
| `ChildEffectTiming` | [child_effects_timing](#prop-child-effects-timing) | `ChildEffectTiming.ON_COLLISION` |
| `bool` | [stop_on_collision](#prop-stop-on-collision) | `true` |
| `float` | [bounce_factor](#prop-bounce-factor) | `0.0` |
| `VFXSelection` | [vfx_on_leave](#prop-vfx-on-leave) | `null` |
| `VFXSelection` | [vfx_while_moving](#prop-vfx-while-moving) | `null` |
| `VFXSelection` | [vfx_on_arrival](#prop-vfx-on-arrival) | `null` |

## Methods

| | |
|---|---|
| `void` | [process_before_start](#method-process-before-start)( `effect_instance: EffectInstance` ) |
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [arrive_vfx](#method-arrive-vfx)( `effect_instance: EffectInstance` ) |
| `bool` | [is_instant_move](#method-is-instant-move)() |
| `void` | [prepare_shown](#method-prepare-shown)( `effect_instance: EffectInstance` ) |
| `Vector3` | [shown_direction](#method-shown-direction)( `effect_instance: EffectInstance, mover: Entity` ) |
| `void` | [show_look](#method-show-look)( `effect_instance: EffectInstance` ) |
| `void` | [end_look](#method-end-look)( `effect_instance: EffectInstance` ) |
| `void` | [apply_movement](#method-apply-movement)( `_effect_instance: EffectInstance, _entity: Entity, _direction: Vector3` ) |
| `void` | [on_movement_collision](#method-on-movement-collision)( `effect_instance: EffectInstance, collision: KinematicCollision3D` ) |
| `void` | [handle_movement_collision](#method-handle-movement-collision)( `effect_instance: EffectInstance, collision: KinematicCollision3D` ) |
| `void` | [finish_movement](#method-finish-movement)( `effect_instance: EffectInstance` ) |
| `void` | [on_movement_timer_finished](#method-on-movement-timer-finished)( `effect_instance: EffectInstance` ) |
| `void` | [start_movement_timer](#method-start-movement-timer)( `effect_instance: EffectInstance, duration_time: float, timer_name: String = "Movement_Timer"` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |
| `bool` | [ends_on_load](#method-ends-on-load)() |
| `void` | [restore_after_load](#method-restore-after-load)( `effect_instance: EffectInstance` ) |

## Enumerations

### enum DirectionType {#enum-directiontype}

The options of direction type: forward, backward, left, right, up, down, momentum.

- **FORWARD** = `0`
- **BACKWARD** = `1`
- **LEFT** = `2`
- **RIGHT** = `3`
- **UP** = `4`
- **DOWN** = `5`
- **MOMENTUM** = `6` - Uses entity's current movement velocity direction (falls back to forward if stationary)

### enum ChildEffectTiming {#enum-childeffecttiming}

The options of child effect timing: none, on collision, on end.

- **NONE** = `0`
- **ON_COLLISION** = `1`
- **ON_END** = `2`

## Property descriptions

*Direction Settings*

### DirectionType direction_type = DirectionType.FORWARD {#prop-direction-type}

Direction relative to entity's facing direction

### bool gravity_affected = true {#prop-gravity-affected}

Whether movement should be affected by gravity (ignored for instant strategies)

*Child Effects*

### ChildEffectTiming child_effects_timing = ChildEffectTiming.ON_COLLISION {#prop-child-effects-timing}

When to apply child effects during movement

*Collision Settings*

### bool stop_on_collision = true {#prop-stop-on-collision}

Whether to stop movement when hitting obstacles

### float bounce_factor = 0.0 {#prop-bounce-factor}

Bounce strength on collision (0.0 = no bounce, 1.0 = full bounce)

*Move VFX*

### VFXSelection vfx_on_leave = null {#prop-vfx-on-leave}

A one shot left where the move starts

### VFXSelection vfx_while_moving = null {#prop-vfx-while-moving}

A loop on the mover until the move is over (not played by an instant dash)

### VFXSelection vfx_on_arrival = null {#prop-vfx-on-arrival}

A one shot left where the move ends (an early stop counts). Not played after a dispel, a death or another move taking over

## Method descriptions

### void process_before_start( effect_instance: EffectInstance ) {#method-process-before-start}

Override the duration setup — movement effects own their lifecycle via movement timers. Set duration to permanent (0.0) so start_effect() won't create competing duration timers. Child classes that need immediate mode (instant dash, etc.) override this themselves.

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Override CompositeEffect to handle movement + child effects

### void arrive_vfx( effect_instance: EffectInstance ) {#method-arrive-vfx}

The move is done: On arrival, facing the way it last went

### bool is_instant_move() {#method-is-instant-move}

Is it over as soon as it is made (an instant dash)?

### void prepare_shown( effect_instance: EffectInstance ) {#method-prepare-shown}

(with move slots: lasting until it is told that it ended)

### Vector3 shown_direction( effect_instance: EffectInstance, mover: Entity ) {#method-shown-direction}

The way the move would go, for one that is only shown

### void show_look( effect_instance: EffectInstance ) {#method-show-look}

A move that is only shown: the slots of its mover (nothing moves it here)

### void end_look( effect_instance: EffectInstance ) {#method-end-look}

Ends what show_look and the VFX of an effect that is only shown play (override it with show_look, and call super) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

### void apply_movement( _effect_instance: EffectInstance, _entity: Entity, _direction: Vector3 ) {#method-apply-movement}

Virtual method for child classes to implement their movement logic

### void on_movement_collision( effect_instance: EffectInstance, collision: KinematicCollision3D ) {#method-on-movement-collision}

Handle collision during movement (called by MovementStateComponent)

### void handle_movement_collision( effect_instance: EffectInstance, collision: KinematicCollision3D ) {#method-handle-movement-collision}

Virtual method for child classes to handle movement-specific collision logic

### void finish_movement( effect_instance: EffectInstance ) {#method-finish-movement}

The movement is over, by its time or before it (a wall, friction): what happens at its end happens, and the effect ends

### void on_movement_timer_finished( effect_instance: EffectInstance ) {#method-on-movement-timer-finished}

Timer callback from EffectInstance - child classes can override

### void start_movement_timer( effect_instance: EffectInstance, duration_time: float, timer_name: String = "Movement_Timer" ) {#method-start-movement-timer}

Starts the timer that ends the movement after some seconds.

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Called when the effect ends: takes back what it did.

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

### bool is_one_off_application() {#method-is-one-off-application}

What this effect does it does once, when it is applied: a loaded save does not do it again

### bool ends_on_load() {#method-ends-on-load}

A move that was under way when the game was saved is over after the load

### void restore_after_load( effect_instance: EffectInstance ) {#method-restore-after-load}

What a loaded effect does instead of `specific_effect_logic` when it starts again after a load. The default applies the effect again in full (right for everything that is a lasting state: a stat modifier, a status, a ward, a lock). Effects that did something once when they were first applied (a hit, a heal, a launch, a summon) return true from `is_one_off_application` and do nothing: only what lasts (their ticks, their duration) comes back. An effect that ticks never gains or loses a tick by a load: its ticks go on where they were, and when it applies itself here, that is its next tick (EffectInstance.from_save_data) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

