<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MovementVFXSet

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The VFX of how a character moves (D, E and F of docs/systems/vfx-hooks-plan.md): footprints, a trail, a jump and a landing. On the entity definition (NPCs, their templates, characters), the player class and the mount definition; a rider uses the mount's set. Everything is empty at first: nothing plays until it is filled. A look alone: it changes nothing of the game.

## Properties

| | | |
|---|---|---|
| `VFXSelectionOneShot` | [footprint](#prop-footprint) |  |
| `bool` | [replace_terrain_marks](#prop-replace-terrain-marks) | `false` |
| `VFXSelectionLoop` | [trail](#prop-trail) |  |
| `int` | [trail_when](#prop-trail-when) | `TrailWhen.MOVING` |
| `float` | [trail_min_speed](#prop-trail-min-speed) | `0.0` |
| `VFXSelectionOneShot` | [jump_launch](#prop-jump-launch) |  |
| `VFXSelectionOneShot` | [landing](#prop-landing) |  |
| `float` | [landing_min_fall_speed](#prop-landing-min-fall-speed) | `5.0` |

## Methods

| | |
|---|---|
| `bool` | [is_empty](#method-is-empty)() |

## Enumerations

### enum TrailWhen {#enum-trailwhen}

When the trail plays (any of those that are ticked)

- **MOVING** = `1` - walking or running on the ground
- **SPRINTING** = `2` - on the ground, faster than its own pace (a speed bonus)
- **FLYING** = `4`
- **MOUNTED** = `8` - riding a mount, or being ridden

## Property descriptions

*Footprints*

### VFXSelectionOneShot footprint {#prop-footprint}

Left on the ground under the foot that steps, turned the way it walks

### bool replace_terrain_marks = false {#prop-replace-terrain-marks}

Off: the effect plays alongside the mark of the terrain

*Trail*

### VFXSelectionLoop trail {#prop-trail}

*No description yet.*

### int trail_when = TrailWhen.MOVING {#prop-trail-when}

*No description yet.*

### float trail_min_speed = 0.0 {#prop-trail-min-speed}

Meters a second below which there is no trail

*Jumps and falls*

### VFXSelectionOneShot jump_launch {#prop-jump-launch}

*No description yet.*

### VFXSelectionOneShot landing {#prop-landing}

*No description yet.*

### float landing_min_fall_speed = 5.0 {#prop-landing-min-fall-speed}

The landing plays when it comes down faster than this (meters a second)

## Method descriptions

### bool is_empty() {#method-is-empty}

Has it any effect at all?

