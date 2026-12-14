<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VFXTimeFactor

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

THE SPEED of a visual effect in local time (2026-12-14, LocalTime): an effect on a slowed (or sped up) entity or projectile, or one that plays in a time zone, runs at the factor of that time. It sets the `speed_scale` of every GPUParticles3D, CPUParticles3D and AnimationPlayer of the effect (the root included) and keeps the speed each was made with, so `clear` puts it back exactly (a pooled effect is used again at its own speed).

## Description

Not slowed (limits, see docs/systems/time-scale-plan.md, Local time): what a shader draws from TIME (scrolling noise, flicker) cannot be slowed per node; a Trail3D has no speed of its own (it follows its node, which is slowed); tweens and scripts of the effect itself.

## Methods

| | |
|---|---|
| `void` | [apply](#method-apply)( `root: Node, factor: float` ) *static* |
| `void` | [clear](#method-clear)( `root: Node` ) *static* |
| `float` | [get_factor](#method-get-factor)( `root: Node` ) *static* |

## Constants

- `StringName` **BASE_META** = `&"vfx_time_base"` - The meta where a node keeps the speed it was made with
- `StringName` **FACTOR_META** = `&"vfx_time_factor"` - The meta on the root: the factor set now

## Method descriptions

### void apply( root: Node, factor: float ) {#method-apply}

Runs an effect (and everything under it) at `factor` of its own speed (0 stops it, 1 is its own speed, 2 twice as fast)

### void clear( root: Node ) {#method-clear}

Puts every speed of the effect back as it was made

### float get_factor( root: Node ) {#method-get-factor}

The factor an effect runs at now (1 when nothing changes it)

