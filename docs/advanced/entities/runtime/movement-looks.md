<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MovementLooks

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Plays the movement VFX of one character (D, E, F and I of docs/systems/vfx-hooks-plan.md): footprints, the trail, the jump and the landing, and what the water (a movement volume) it is in gives. It is a child of the entity, made only for one that has something to play (`refresh`): a character without a set and without such an effect has none, and its steps cost one null check. A look alone: it reads how the character moves and changes nothing, so it works for a character that is only shown too.

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |

## Methods

| | |
|---|---|
| `void` | [refresh](#method-refresh)( `for_entity: Entity` ) *static* |
| `void` | [choose](#method-choose)() |
| `void` | [entered_volume](#method-entered-volume)( `for_entity: Entity, volume: MovementVolume` ) *static* |
| `void` | [left_volume](#method-left-volume)( `for_entity: Entity, volume: MovementVolume, moved_out: bool` ) *static* |
| `bool` | [wanted](#method-wanted)( `for_entity: Entity` ) *static* |
| `MovementVFXSet` | [set_of](#method-set-of)( `for_entity: Entity` ) *static* |
| `VFXSelection` | [effect_selection](#method-effect-selection)( `for_entity: Entity, property: StringName` ) *static* |
| `VFXSelectionOneShot` | [footprint_selection](#method-footprint-selection)() |
| `VFXSelectionLoop` | [trail_selection](#method-trail-selection)() |
| `bool` | [step](#method-step)( `left: bool` ) |
| `Vector3` | [foot_place](#method-foot-place)( `left: bool` ) |
| `void` | [end_trail](#method-end-trail)() |
| `bool` | [has_water](#method-has-water)() |
| `void` | [enter_volume](#method-enter-volume)( `volume: MovementVolume` ) |
| `void` | [leave_volume](#method-leave-volume)( `volume: MovementVolume, moved_out: bool` ) |
| `void` | [end_water](#method-end-water)() |

## Constants

- `StringName` **NODE_NAME** = `&"MovementLooks"`
- `float` **MAX_CAMERA_DISTANCE** = `40.0` - Nothing is spawned farther than this from the camera
- `float` **MIN_STEP_METRES** = `0.3` - The least distance and time between two footprints of one character
- `float` **MIN_STEP_SECONDS** = `0.12`
- `float` **TRAIL_STOP_DELAY** = `0.3` - A trail stops this long after what it plays for ends
- `float` **TRAIL_AIR_LIMIT** = `1.2` - A trail holds through a jump (its particles pause); in the air longer than this it stops
- `float` **TRAIL_STANDING_SPEED** = `0.5` - Metres a second below which a character stands (no trail)
- `float` **SPRINT_FACTOR** = `1.2` - Sprinting: its Movement Speed is this much above its own
- `float` **JUMP_UP_SPEED** = `1.0` - Upward speed at which leaving the ground is a jump
- `float` **PLACED_SPEED** = `60.0` - Above this it was placed, not moved
- `float` **EXIT_DELAY** = `0.15` - Out of a volume this long before the way out counts (one who steps in and out at the edge splashes once)
- `float` **WATER_STOP_DELAY** = `0.3` - The loop at the waterline stops this long after the character is not at it any more

## Variable descriptions

### Entity entity {#var-entity}

*No description yet.*

## Method descriptions

### void refresh( for_entity: Entity ) {#method-refresh}

Makes, keeps or removes the node of an entity, as it has something to play or not. Called when that may have changed: it comes into the world, an effect comes or goes, a ride begins or ends

### void choose() {#method-choose}

Works out what plays now (an effect came or went, a ride began or ended, the class changed: `refresh`)

### void entered_volume( for_entity: Entity, volume: MovementVolume ) {#method-entered-volume}

A volume with effects took a character in

### void left_volume( for_entity: Entity, volume: MovementVolume, moved_out: bool ) {#method-left-volume}

*No description yet.*

### bool wanted( for_entity: Entity ) {#method-wanted}

Has the character anything to play now?

### MovementVFXSet set_of( for_entity: Entity ) {#method-set-of}

The set a character plays now: the one of its mount (a rider uses the mount's), else its own, else the one of its class. A rider that is carried plays nothing: what it rides does

### VFXSelection effect_selection( for_entity: Entity, property: StringName ) {#method-effect-selection}

The footprints or the trail an effect on it gives (the one applied last wins), else null. Those of a rider go to what it rides

### VFXSelectionOneShot footprint_selection() {#method-footprint-selection}

*No description yet.*

### VFXSelectionLoop trail_selection() {#method-trail-selection}

*No description yet.*

### bool step( left: bool ) {#method-step}

A foot came down (the left one, or the right). True when the effect takes the place of the mark of the terrain

### Vector3 foot_place( left: bool ) {#method-foot-place}

Where a print goes: on the ground under the foot point; a model without one, the place of the terrain mark (beside the middle of the character)

### void end_trail() {#method-end-trail}

The trail ends through its end animation

### bool has_water() {#method-has-water}

Is it in a volume with effects, or only just out of one?

### void enter_volume( volume: MovementVolume ) {#method-enter-volume}

*No description yet.*

### void leave_volume( volume: MovementVolume, moved_out: bool ) {#method-leave-volume}

*No description yet.*

### void end_water() {#method-end-water}

The loop at the waterline ends through its end animation

