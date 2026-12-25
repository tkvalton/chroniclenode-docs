<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LookHoldModifier

**Inherits:** `SkeletonModifier3D`

Holds what is drawn of a model, and never the model itself.

## Description

It is the look of a hit-stop whose Where is Only the look (multiplayer choice C4). EntityRigComponent.hold_look puts it on the skeleton as its last modifier. Each frame it draws the bones from where they were drawn last, moved by `look_scale` of how far the animation moved them: 0 holds the pose still, 1 moves it with the animation. The drawn body is held the same way: the skeleton node (the model, with its meshes, weapons and points) stays where it was drawn, its place and its facing, while the entity's body moves and turns on. When the hold lets go, it fades out (its influence goes to 0 over FADE_TIME, so the drawn pose and body glide back to the true ones) and frees itself.

Godot puts the pose of the animation back on the bones after each drawing, so the animation tree, its timers and the bones keep the true pose. The entity's body, its collision, the rig (its rings and decals) and the nameplate are never moved. What the game reads of the model goes through EntityRigComponent.sync_true_pose, which puts the model back on the true body and pose first (restore_body); the next drawing holds it again. A hold changes nothing of the game. The steps of the feet follow the drawn legs (step_through): at 0 every step is skipped, above 0 that share of the steps is heard (see step_through). See docs/systems/time-scale-plan.md, Built (phase 5: hit-stop extras).

## Variables

| | | |
|---|---|---|
| `float` | [look_scale](#var-look-scale) | `0.0` |
| `bool` | [hold_body](#var-hold-body) | `true` |

## Methods

| | |
|---|---|
| `void` | [hold](#method-hold)( `scale: float` ) |
| `void` | [let_go](#method-let-go)() |
| `bool` | [step_through](#method-step-through)() |
| `bool` | [is_holding](#method-is-holding)() |
| `void` | [restore_body](#method-restore-body)() |

## Constants

- `float` **FADE_TIME** = `0.12` - How long the drawn pose takes to glide back to the true pose when the hold lets go (seconds)
- `float` **JUMP_DISTANCE** = `3.0` - A body that moves this far between two drawings was put somewhere (a teleport, a blink, a respawn): the drawn body starts again where the body is, with no glide (meters)

## Variable descriptions

### float look_scale = 0.0 {#var-look-scale}

How fast the drawn pose follows the animation now: 0 = it stands still, 1 = it moves as the animation does

### bool hold_body = true {#var-hold-body}

Is the drawn body held too, its place and facing? EntityRigComponent.hold_look sets it: false for a rider or a ridden mount, whose model stays on its seat (only its pose is held)

## Method descriptions

### void hold( scale: float ) {#method-hold}

Holds (again): the drawn pose follows the animation at `scale` (a fade out stops: the pose goes on from where it is drawn)

### void let_go() {#method-let-go}

Lets go: the drawn pose moves with the animation again and glides back to the true pose over FADE_TIME, then this frees itself

### bool step_through() {#method-step-through}

Is a step that the animation or the movement makes now heard, while this holds? The drawn legs move at `look_scale` of the animation, so that share of the steps is: each step adds the scale to a count, and a step is heard when the count reaches a whole step (at 0.25 one step in four, at 0.5 one in two; at 0 none). Counted on the steps themselves, not on time: a skipped step is never played later, and the steps heard keep the rhythm of the true steps (the drawn animation has no step marks of its own: it is the true pose, moved by a share of each change)

### bool is_holding() {#method-is-holding}

Does it hold now (false while it fades out)?

### void restore_body() {#method-restore-body}

Puts the model back on the true body now (what the game reads must not depend on a look: EntityRigComponent.sync_true_pose). The next drawing holds it again

