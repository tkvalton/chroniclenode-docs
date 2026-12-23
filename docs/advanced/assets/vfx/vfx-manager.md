<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXManager

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Centralized VFX system with pooling, shader precompilation, and support for multiple effect types (scene-based, telegraphs, materials).

## Description

POOLING SYSTEM: Pre-instantiates all VFX during initialization and reuses from pools for zero-cost playback. Eliminates shader compilation hitches by compiling shaders during loading screen.

VFX TYPES:

- Scene VFX: Pre-built effects (oneshot, loop, beam, path) from DatabaseVFX
- Telegraph VFX: Runtime-created ground indicators and area markers
- Material VFX: Shader-based entity effects (dissolve, outline, tint, etc.)

INITIALIZATION: Call initialize(system_hub) during game setup. This:

1. Preloads all VFX from database

2. Compiles shaders by temporarily adding to scene tree

3. Returns instances to pools ready for instant playback

USAGE:

- play_vfx_from_selection(selection, target, timer) - Main API for all VFX types
- VFXSelection determines type, location, attachment, and parameters
- stop_vfx(vfx) / stop_vfx_array(array) - Manual cleanup if needed
- VFX automatically return to pool when finished

HANDS VFX: Special support for dual hand VFX - automatically creates and manages left/right pairs attached to entity hand bones.

TRACKING:

- active_vfx: Currently playing scene-based VFX
- active_material_effects: Currently active material effects on entities

## Variables

| | | |
|---|---|---|
| `Array[VFX]` | [active_vfx](#var-active-vfx) | `[]` |
| `Array[VFXMaterial]` | [active_material_effects](#var-active-material-effects) | `[]` |
| `Node3D` | [vfx_container](#var-vfx-container) |  |
| `Dictionary` | [vfx_pools](#var-vfx-pools) | `{} # "type/name" -> Array[VFX]` |
| `int` | [total_pooled](#var-total-pooled) | `0` |
| `bool` | [is_initialized](#var-is-initialized) | `false` |

## Methods

| | |
|---|---|
| `void` | [initialize](#method-initialize)( `system_hub: GameHost.SystemHub` ) |
| `void` | [preload_all_vfx](#method-preload-all-vfx)( `system_hub: GameHost.SystemHub` ) |
| `Array[VFX]` | [play_vfx_from_selection](#method-play-vfx-from-selection)( `selection: VFXSelection, target: Variant = null, timer: Timer = null` ) |
| `VFXMaterial` | [apply_material](#method-apply-material)( `material_sel: VFXSelectionMaterial, target: Variant, timer: Timer = null, item: Object = null` ) |
| `void` | [stop_material_effects_on_entity](#method-stop-material-effects-on-entity)( `entity: Entity` ) |
| `void` | [let_go_of_the_dead](#method-let-go-of-the-dead)( `entity: Entity` ) |
| `void` | [stop_material_effect](#method-stop-material-effect)( `material_effect: VFXMaterial` ) |
| `Array[VFXMaterial]` | [get_material_effects_for_entity](#method-get-material-effects-for-entity)( `entity: Entity` ) |
| `bool` | [entity_has_material_effect](#method-entity-has-material-effect)( `entity: Entity, target: VFXSelectionMaterial.MaterialTarget` ) |
| `int` | [get_active_material_effect_count](#method-get-active-material-effect-count)() |
| `void` | [follow_motion](#method-follow-motion)( `vfx: VFX, entity: Entity, always_travel: bool = false` ) |
| `void` | [face_travel](#method-face-travel)( `vfx: VFX, direction: Vector3, speed: float = 0.0, always: bool = false` ) |
| `void` | [stop_vfx](#method-stop-vfx)( `vfx: VFX` ) |
| `void` | [stop_vfx_array](#method-stop-vfx-array)( `vfx_array: Array` ) |
| `void` | [cleanup_everything](#method-cleanup-everything)() |

## Constants

- `float` **JUMP_SPEED** = `60.0` - Faster than this (metres a second) is no movement: the mover was put there (the frame is skipped)
- `float` **HEADING_SPEED** = `0.5` - Below this level speed (metres a second) a Travel effect keeps its heading
- `float` **SPEED_SMOOTHING** = `0.08` - Seconds over which the speed of the emission is smoothed (a move driven by a timer steps unevenly)
- `int` **MAX_POOL_SIZE** = `500` - The most effects the pool keeps.

## Variable descriptions

### Array[VFX] active_vfx = [] {#var-active-vfx}

*No description yet.*

### Array[VFXMaterial] active_material_effects = [] {#var-active-material-effects}

The material effects on entities now.

### Node3D vfx_container {#var-vfx-container}

The node the effects are placed under.

### Dictionary vfx_pools =  # "type/name" -&gt; Array[VFX] {#var-vfx-pools}

*No description yet.*

### int total_pooled = 0 {#var-total-pooled}

How many effects wait in the pool.

### bool is_initialized = false {#var-is-initialized}

*No description yet.*

## Method descriptions

### void initialize( system_hub: GameHost.SystemHub ) {#method-initialize}

Sets the manager up with the hub of the game systems.

### void preload_all_vfx( system_hub: GameHost.SystemHub ) {#method-preload-all-vfx}

Preload ALL VFX during loading screen and report memory usage

### Array[VFX] play_vfx_from_selection( selection: VFXSelection, target: Variant = null, timer: Timer = null ) {#method-play-vfx-from-selection}

Starts the effect of a selection on a target. Gives the effects made.

### VFXMaterial apply_material( material_sel: VFXSelectionMaterial, target: Variant, timer: Timer = null, item: Object = null ) {#method-apply-material}

Puts a material effect on an entity and gives it back (null when it could not go on): it lasts until its timer ends, the entity dies, or stop_material_effect. `item`: the enchanted item, for a selection that targets the item's own weapon.

### void stop_material_effects_on_entity( entity: Entity ) {#method-stop-material-effects-on-entity}

Stop all material effects on a specific entity

### void let_go_of_the_dead( entity: Entity ) {#method-let-go-of-the-dead}

An entity that is only shown here died (Entity.show_death, which does not emit entity_died): its loops stop, its one-shots stay where they are and its materials come off, as at any death

### void stop_material_effect( material_effect: VFXMaterial ) {#method-stop-material-effect}

Stop a specific material effect

### Array[VFXMaterial] get_material_effects_for_entity( entity: Entity ) {#method-get-material-effects-for-entity}

Get all active material effects for an entity

### bool entity_has_material_effect( entity: Entity, target: VFXSelectionMaterial.MaterialTarget ) {#method-entity-has-material-effect}

Check if entity has material effect with specific target

### int get_active_material_effect_count() {#method-get-active-material-effect-count}

Get material effect count for debugging

### void follow_motion( vfx: VFX, entity: Entity, always_travel: bool = false ) {#method-follow-motion}

The same for an effect that is moved with a character without riding it (the loop at a waterline, which is always turned the way it goes)

### void face_travel( vfx: VFX, direction: Vector3, speed: float = 0.0, always: bool = false ) {#method-face-travel}

Turns a Travel effect along `direction` (level; its size is kept) and, with `speed` above 0, sets the speed it emits for. A move effect says its own way: a teleport and a leap have no velocity to read. `always`: turned that way whatever its orientation

### void stop_vfx( vfx: VFX ) {#method-stop-vfx}

Stops one effect.

### void stop_vfx_array( vfx_array: Array ) {#method-stop-vfx-array}

Stops a list of effects.

### void cleanup_everything() {#method-cleanup-everything}

Stops every effect and empties the pool.

