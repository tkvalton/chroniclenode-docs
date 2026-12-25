<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFX

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

**Inherited by:** [VFXLoop](/advanced/assets/vfx/vfx-loop), [VFXOneShot](/advanced/assets/vfx/vfx-one-shot), [VFXPointToPointBeam](/advanced/assets/vfx/vfx-point-to-point-beam), [VFXPointToPointPath](/advanced/assets/vfx/vfx-point-to-point-path), [VFXTelegraph](/advanced/assets/vfx/vfx-telegraph)

Base class for all VFX nodes - handles pooling, lifecycle, and common functionality All VFX types inherit from this class

## Properties

| | | |
|---|---|---|
| `String` | [vfx_type](#prop-vfx-type) | `""  # The VFX type identifier (from database)` |
| `bool` | [auto_cleanup](#prop-auto-cleanup) | `true` |
| `bool` | [on_top_level](#prop-on-top-level) | `false` |
| `NodePath` | [variance_node](#prop-variance-node) |  |
| `Vector3` | [variance_axis](#prop-variance-axis) | `Vector3.UP` |
| `float` | [variance_turn](#prop-variance-turn) | `180.0` |
| `float` | [variance_size](#prop-variance-size) | `0.1` |
| `float` | [tint_strength](#prop-tint-strength) | `0.0` |
| `Color` | [tint_color](#prop-tint-color) | `Color.WHITE` |
| `VFXTint.Mode` | [tint_mode](#prop-tint-mode) | `VFXTint.Mode.MULTIPLY` |
| `float` | [fade_in](#prop-fade-in) | `-1.0` |
| `float` | [fade_out](#prop-fade-out) | `-1.0` |
| `VFXFade.Style` | [fade_style](#prop-fade-style) | `VFXFade.Style.DISSOLVE` |

## Variables

| | | |
|---|---|---|
| `bool` | [is_pooled](#var-is-pooled) | `false  # Is this instance from a pool?` |
| `bool` | [is_active](#var-is-active) | `false` |
| `bool` | [is_finished](#var-is-finished) | `false` |
| `int` | [play_count](#var-play-count) | `0` |
| `bool` | [original_top_level](#var-original-top-level) | `false` |
| `VFXSelection` | [source_selection](#var-source-selection) |  |
| `Callable` | [pool_return_callback](#var-pool-return-callback) |  |
| `Dictionary` | [attachment_info](#var-attachment-info) | `{}  # Stores entity, remote, rig references` |
| `AnimationPlayer` | [animation_player](#var-animation-player) |  |
| `Node` | [primary_particle_system](#var-primary-particle-system) |  |
| `Timer` | [duration_timer](#var-duration-timer) |  |
| `Timer` | [particle_finish_timer](#var-particle-finish-timer) |  |
| `Label3D` | [debug_label](#var-debug-label) |  |
| `MeshInstance3D` | [debug_sphere](#var-debug-sphere) |  |
| `bool` | [allow_start_animation](#var-allow-start-animation) | `true` |
| `bool` | [allow_end_animation](#var-allow-end-animation) | `true` |
| `ChronoManager` | [chrono_manager](#var-chrono-manager) |  |

## Methods

| | |
|---|---|
| `void` | [set_systems_refs](#method-set-systems-refs)( `system_hub: GameHost.SystemHub` ) |
| `void` | [activate_vfx](#method-activate-vfx)( `selection: VFXSelection = null` ) |
| `void` | [deactivate_vfx](#method-deactivate-vfx)() |
| `void` | [cleanup_vfx](#method-cleanup-vfx)() |
| `AnimationPlayer` | [own_animation_player](#method-own-animation-player)() |
| `void` | [stop_emitters](#method-stop-emitters)() |
| `void` | [attach_to_entity](#method-attach-to-entity)( `target: Variant, location: VFXSelection.VfxLocation, offset: Vector3 = Vector3.ZERO, orientation: VFXSelection.VfxOrientation = VFXSelection.VfxOrientation.POINT` ) |
| `void` | [apply_orientation](#method-apply-orientation)( `orientation: VFXSelection.VfxOrientation, target: Variant` ) |
| `Array` | [speed_emitters](#method-speed-emitters)( `effect: Node` ) *static* |
| `float` | [speed_ratio](#method-speed-ratio)( `speed: float, design: float` ) *static* |
| `Vector3` | [travel_direction](#method-travel-direction)( `target: Variant` ) *static* |
| `Basis` | [orientation_basis](#method-orientation-basis)( `orientation: VFXSelection.VfxOrientation, point: Node3D, target: Variant` ) *static* |
| `LocalTime` | [local_time](#method-local-time)() |
| `float` | [get_time_factor](#method-get-time-factor)() |
| `void` | [set_time_factor](#method-set-time-factor)( `key: StringName, factor: float` ) |
| `void` | [remove_time_factor](#method-remove-time-factor)( `key: StringName` ) |
| `void` | [follow_time_of](#method-follow-time-of)( `target: Variant` ) |
| `bool` | [is_following_time](#method-is-following-time)() |
| `bool` | [follows_time_of](#method-follows-time-of)( `target: Variant` ) |
| `bool` | [is_attached_to_entity](#method-is-attached-to-entity)() |
| `Entity` | [get_attached_entity](#method-get-attached-entity)() |
| `void` | [apply_variance](#method-apply-variance)() |
| `float` | [default_fade_in](#method-default-fade-in)() |
| `float` | [default_fade_out](#method-default-fade-out)() |
| `float` | [fade_in_time](#method-fade-in-time)() |
| `float` | [fade_out_time](#method-fade-out-time)() |
| `int` | [fade_style_now](#method-fade-style-now)() |
| `void` | [apply_effect_scale](#method-apply-effect-scale)( `amount: float` ) |
| `void` | [apply_effect_offset](#method-apply-effect-offset)( `offset: Vector3` ) |
| `bool` | [is_fading_out](#method-is-fading-out)() |
| `bool` | [begin_fade_out](#method-begin-fade-out)() |
| `void` | [set_pool_return_callback](#method-set-pool-return-callback)( `callback: Callable` ) |
| `bool` | [is_ready_for_pool](#method-is-ready-for-pool)() |
| `void` | [reset_for_pool](#method-reset-for-pool)() |
| `void` | [force_finish](#method-force-finish)() |
| `bool` | [has_active_components](#method-has-active-components)() |

## Signals

### vfx_started() {#signal-vfx-started}

### vfx_finished() {#signal-vfx-finished}

Emitted when the effect is done.

### vfx_cleanup_requested() {#signal-vfx-cleanup-requested}

Emitted when the effect asks the manager to take it back into the pool.

### remote_cleanup_requested( remote: RemoteTransform3D ) {#signal-remote-cleanup-requested}

Emitted when the effect gives back the remote transform it used.

## Constants

- `Array[String]` **START_ANIMATION_NAMES** = `["start", "Start", "Init", "init", "BEGIN", "Begin"]` - Animation name variations (constants) - shared across all VFX types
- `Array[String]` **LOOP_ANIMATION_NAMES** = `["loop", "Loop", "Idle", "idle", "Idle_Loop", "idle_loop", "LOOP"]` - The animation names that count as the loop part of an effect.
- `Array[String]` **END_ANIMATION_NAMES** = `["end", "End", "Finish", "finish", "Stop", "stop", "EXIT", "Exit"]` - The animation names that count as the end part of an effect.
- `float` **SPEED_SMOOTHING** = `0.08` - How long the measured speed takes to follow the real one (seconds)
- `StringName` **FOLLOW_TIME_KEY** = `&"owner"` - The key of the source that comes from what the effect is on
- `Array[String]` **SCALED_PARTICLE_SETTINGS** = `["scale_min", "scale_max", "gravity", "damping_min", "damping_max", "linear_a...` - What _scale_world_parts multiplies on a world-space emitter's process material (sizes, and the pulls in metres per second per second)

## Property descriptions

*VFX Settings*

### String vfx_type = ""  # The VFX type identifier (from database) {#prop-vfx-type}

The name of the effect in the database.

### bool auto_cleanup = true {#prop-auto-cleanup}

Automatically return to pool when finished

### bool on_top_level = false {#prop-on-top-level}

Set top_level = true when activated (for world-space positioning)

*Variance*

### NodePath variance_node {#prop-variance-node}

A node (usually "Vary", holding the whole effect) that turns and changes size a little each time the effect plays, so an effect that plays often (a hit, a cast) does not look the same every time. Empty: no variance.

### Vector3 variance_axis = Vector3.UP {#prop-variance-axis}

The axis it turns round, in its own space (up for a hit on the ground, forward for a cast that fires forward)

### float variance_turn = 180.0 {#prop-variance-turn}

How far it may turn, in degrees either way

### float variance_size = 0.1 {#prop-variance-size}

How much its size may change (0.1: up to a tenth bigger or smaller)

*Tint*

### float tint_strength = 0.0 {#prop-tint-strength}

How much of the tint colour this scene is saved with (0 = none: the effect has the colours it was made with). A selection that plays the effect can set its own tint instead.

### Color tint_color = Color.WHITE {#prop-tint-color}

The colour the scene is tinted with when `tint_strength` is above 0.

### VFXTint.Mode tint_mode = VFXTint.Mode.MULTIPLY {#prop-tint-mode}

Multiply: the colours of the effect are multiplied by the tint (for neutral white and grey effects). Colorize: the brightness is kept and the colour is replaced (for effects that have their own colours).

*Fade*

### float fade_in = -1.0 {#prop-fade-in}

How long the effect takes to come in when it starts, in seconds. -1: the default of its kind (a one shot or a weather 0: at once; a loop 0.25; a beam 0.12).

### float fade_out = -1.0 {#prop-fade-out}

How long the effect takes to go when it is stopped before it ends by itself (a loop or a beam stopped, an effect cleared, a duration cut short), in seconds; it is taken away after it. -1: the default of its kind (a loop or a beam with an end animation: the length of that animation, so both end together; without one 0.35; a one shot 0.15; a weather 0)

### VFXFade.Style fade_style = VFXFade.Style.DISSOLVE {#prop-fade-style}

How it fades: Fade (the whole effect gets fainter) or Dissolve (it breaks up in patches that grow). Dissolve by default (2026-11-25, the user: a dissolve looks better than a fade for coming in and going out in nearly every effect)

## Variable descriptions

### bool is_pooled = false  # Is this instance from a pool? {#var-is-pooled}

*No description yet.*

### bool is_active = false {#var-is-active}

Is the VFX currently playing?

### bool is_finished = false {#var-is-finished}

Has the VFX completed?

### int play_count = 0 {#var-play-count}

Counts its plays: who keeps a pooled effect can tell it has since been played again

### bool original_top_level = false {#var-original-top-level}

Store original top_level state for restoration

### VFXSelection source_selection {#var-source-selection}

Selection that spawned this VFX (for reference)

### Callable pool_return_callback {#var-pool-return-callback}

Pool management

### Dictionary attachment_info =   # Stores entity, remote, rig references {#var-attachment-info}

Entity attachment management

### AnimationPlayer animation_player {#var-animation-player}

VFX component references (discovered at runtime)

### Node primary_particle_system {#var-primary-particle-system}

The particle system we're listening to for completion

### Timer duration_timer {#var-duration-timer}

Duration override management

### Timer particle_finish_timer {#var-particle-finish-timer}

Timer for particle lifetime tracking

### Label3D debug_label {#var-debug-label}

Debug visualization

### MeshInstance3D debug_sphere {#var-debug-sphere}

A sphere that shows where the effect is (debug).

### bool allow_start_animation = true {#var-allow-start-animation}

(2026-11-19) What the selection that plays it says of its start and end (VFXSelection.StartEnd): whether its start and end animations play, its fade times (-1: its own) and style (-1: its own). Set every play (a pooled effect is played by other selections too)

### bool allow_end_animation = true {#var-allow-end-animation}

*No description yet.*

### ChronoManager chrono_manager {#var-chrono-manager}

SystemRefs

## Method descriptions

### void set_systems_refs( system_hub: GameHost.SystemHub ) {#method-set-systems-refs}

Gives the effect the managers it needs.

### void activate_vfx( selection: VFXSelection = null ) {#method-activate-vfx}

Activate VFX from pool or fresh spawn

### void deactivate_vfx() {#method-deactivate-vfx}

Deactivate VFX and prepare for pool return

### void cleanup_vfx() {#method-cleanup-vfx}

Force cleanup and return to pool

### AnimationPlayer own_animation_player() {#method-own-animation-player}

The effect's OWN AnimationPlayer: its direct child first (2026-11-19: an effect can hold another effect whole, as the strikes hold the projectiles, and a search that goes deep first found the inner effect's player), else the first one below it

### void stop_emitters() {#method-stop-emitters}

No emitter throws out anything new; what is in the air lives on

### void attach_to_entity( target: Variant, location: VFXSelection.VfxLocation, offset: Vector3 = Vector3.ZERO, orientation: VFXSelection.VfxOrientation = VFXSelection.VfxOrientation.POINT ) {#method-attach-to-entity}

Attach VFX to an entity using RemoteTransform. It follows the point's position; `orientation` says where its turn comes from (VFXSelection.VfxOrientation)

### void apply_orientation( orientation: VFXSelection.VfxOrientation, target: Variant ) {#method-apply-orientation}

Turns an attached effect as `orientation` says (2026-11-19, the user: shoots on the hands turned with the hand bone): Point keeps the point's turn; Facing takes the model's turn from a second remote on the rig (rotation only); Aim and Upright are set once, now, and the point's remote no longer turns the effect

### Array speed_emitters( effect: Node ) {#method-speed-emitters}

The emitters of an effect whose output follows the speed (vfx_speed_emit)

### float speed_ratio( speed: float, design: float ) {#method-speed-ratio}

How much of its particles such an emitter gives at a speed: all of them at the speed the effect was made for

### Vector3 travel_direction( target: Variant ) {#method-travel-direction}

The way `target` moves, level: the movement that drives it, else its velocity, else towards its target (standing), else the way it faces

### Basis orientation_basis( orientation: VFXSelection.VfxOrientation, point: Node3D, target: Variant ) {#method-orientation-basis}

The turn of an effect on `point` of `target`: its front (-Z, as shots are made) the way the orientation names (Point: the point's own turn)

### LocalTime local_time() {#method-local-time}

The effect's own time, made on first use

### float get_time_factor() {#method-get-time-factor}

How fast the effect runs now (1 its own speed, 0 stopped, above 1 faster)

### void set_time_factor( key: StringName, factor: float ) {#method-set-time-factor}

Changes the effect's time: a key and a factor (0..LocalTime.MAX_FACTOR). Several are blended by LocalTimeBlend

### void remove_time_factor( key: StringName ) {#method-remove-time-factor}

Takes a source of the effect's time away

### void follow_time_of( target: Variant ) {#method-follow-time-of}

Runs the effect in the time of `target` (anything with a local_time(): an entity, a projectile) until it ends. Nothing for other targets

### bool is_following_time() {#method-is-following-time}

Does the effect run in the time of something it is on (an entity, a projectile)? A time zone leaves those to their owner

### bool follows_time_of( target: Variant ) {#method-follows-time-of}

Does the effect run in the time of `target` (an entity it is on)? A hit-stop of Only the look holds the effects that do, with the target's pose

### bool is_attached_to_entity() {#method-is-attached-to-entity}

Check if VFX is attached to an entity

### Entity get_attached_entity() {#method-get-attached-entity}

Get the entity this VFX is attached to

### void apply_variance() {#method-apply-variance}

Turns the variance node by a random amount round its axis and gives it a random size within the variance, on top of its own size (each play: a pooled effect gets a new one every time)

### float default_fade_in() {#method-default-fade-in}

The fade in of the kind of effect (VFX: none); a kind overrides it

### float default_fade_out() {#method-default-fade-out}

The fade out of the kind of effect (VFX: 0.2 s); a kind overrides it

### float fade_in_time() {#method-fade-in-time}

How long the effect fades in (the selection's, its own fade_in, or the default of its kind)

### float fade_out_time() {#method-fade-out-time}

How long the effect fades out (its own fade_out, or the default of its kind)

### int fade_style_now() {#method-fade-style-now}

How it fades now: the selection's style, or its own

### void apply_effect_scale( amount: float ) {#method-apply-effect-scale}

Plays the effect at a size (VFXSelection.effect_scale): times the size of the point it is on. A remote no longer copies the point's size onto it (it would undo this); 1 on a point: the remote copies the point's size, as before

### void apply_effect_offset( offset: Vector3 ) {#method-apply-effect-offset}

Plays the effect away from its point (VFXSelection.effect_offset, 2026-11-20): every part of the effect (its direct children) moved by `offset` in the effect's own frame, so it follows the point, the turn and the scale; the last offset is taken off first. (A part whose own place is keyed by the effect's animation keeps its keys: the effects of the library key their insides.)

### bool is_fading_out() {#method-is-fading-out}

True while the effect fades out (it is taken away after)

### bool begin_fade_out() {#method-begin-fade-out}

Fades the effect out: called when it is stopped before it ends by itself; cleanup_vfx waits for the fade. False when it does not fade (no fade out, not shown)

### void set_pool_return_callback( callback: Callable ) {#method-set-pool-return-callback}

Set callback for returning to pool

### bool is_ready_for_pool() {#method-is-ready-for-pool}

Check if VFX is ready to be returned to pool

### void reset_for_pool() {#method-reset-for-pool}

Reset VFX for pool reuse

### void force_finish() {#method-force-finish}

Force finish VFX (for immediate cleanup)

### bool has_active_components() {#method-has-active-components}

Check if VFX has any active components

