<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXMoveDefaults

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What a picked effect of the library brings with it (G of docs/systems/vfx-hooks-plan.md): the metadata on the root of its file sets Follow, and, for the movement files (vfx_&lt;theme&gt;_movement_&lt;type&gt;_&lt;point&gt;_&lt;nn&gt;), the location and the orientation. A file without the metadata keeps what the selection has. Everything stays editable. And the pair fill of the move slots: a warp_out or leap_launch on On leave fills an empty On arrival with its partner.

## Methods

| | |
|---|---|
| `bool` | [is_movement_name](#method-is-movement-name)( `vfx_name: String` ) *static* |
| `Dictionary` | [metadata_of](#method-metadata-of)( `vfx_type: String, vfx_name: String` ) *static* |
| `void` | [apply](#method-apply)( `selection: VFXSelection` ) *static* |
| `String` | [partner](#method-partner)( `vfx_name: String` ) *static* |
| `bool` | [fill_arrival](#method-fill-arrival)( `effect: Effect` ) *static* |

## Constants

- `Dictionary` **PAIRS** = `{"_warp_out_": "_warp_in_", "_leap_launch_": "_leap_land_"}` - The types that come in pairs: the one left at the start -&gt; the one at the arrival
- `Dictionary` **LOCATIONS** = `{"base": VFXSelection.VfxLocation.BASE, "feet": VFXSelection.VfxLocation.FEET...` - attach_point -&gt; location. (Feet is one point until the foot points of build 2: L of the plan)

## Method descriptions

### bool is_movement_name( vfx_name: String ) {#method-is-movement-name}

Is it a movement file? (ten old auras say feet in their metadata and are whole-body effects: their location is not read)

### Dictionary metadata_of( vfx_type: String, vfx_name: String ) {#method-metadata-of}

The metadata on the root of the effect's file (empty for a material, a telegraph or a file that is not there)

### void apply( selection: VFXSelection ) {#method-apply}

Sets on a one shot or loop selection what the metadata of its effect says

### String partner( vfx_name: String ) {#method-partner}

The partner of an effect that comes in a pair, when its file exists ("" none)

### bool fill_arrival( effect: Effect ) {#method-fill-arrival}

Fills an empty On arrival of a move effect with the partner of its On leave. True when it did

