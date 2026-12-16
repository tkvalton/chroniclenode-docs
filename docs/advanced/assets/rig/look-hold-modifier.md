<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LookHoldModifier

**Inherits:** `SkeletonModifier3D`

Holds what is drawn of a model, and never the model itself.

## Description

It is the look of a hit-stop whose Where is Only the look (multiplayer choice C4). EntityRigComponent.hold_look puts it on the skeleton as its last modifier. Each frame it draws the bones from where they were drawn last, moved by `look_scale` of how far the animation moved them: 0 holds the pose still, 1 moves it with the animation. When the hold lets go, it fades out (its influence goes to 0 over FADE_TIME, so the drawn pose glides back to the true one) and frees itself.

Godot puts the pose of the animation back on the bones after each drawing, so the animation tree, its timers, the bones and every point the game reads (EntityRigComponent.get_attachment_point_node, sync_true_pose) keep the true pose. A hold changes nothing of the game. See docs/systems/time-scale-plan.md, Built (phase 5: hit-stop extras).

## Variables

| | | |
|---|---|---|
| `float` | [look_scale](#var-look-scale) | `0.0` |

## Methods

| | |
|---|---|
| `void` | [hold](#method-hold)( `scale: float` ) |
| `void` | [let_go](#method-let-go)() |
| `bool` | [is_holding](#method-is-holding)() |

## Constants

- `float` **FADE_TIME** = `0.12` - How long the drawn pose takes to glide back to the true pose when the hold lets go (seconds)

## Variable descriptions

### float look_scale = 0.0 {#var-look-scale}

How fast the drawn pose follows the animation now: 0 = it stands still, 1 = it moves as the animation does

## Method descriptions

### void hold( scale: float ) {#method-hold}

Holds (again): the drawn pose follows the animation at `scale` (a fade out stops: the pose goes on from where it is drawn)

### void let_go() {#method-let-go}

Lets go: the drawn pose moves with the animation again and glides back to the true pose over FADE_TIME, then this frees itself

### bool is_holding() {#method-is-holding}

Does it hold now (false while it fades out)?

