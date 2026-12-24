<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CastState

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What a unit casts now: a cast, a channel, or a step of an ability that has it stand and wait. Since when, how long, at whom, what it cost, and how it ended. Read it from `Entity.cast_state` (null: nothing) and hear of it from `Entity.cast_state_changed`: when it begins, when a drawn shot is held at full draw, and when it ends. The cast bars, the frames and any script read it here, never from the timers of the ability. A state that is kept after its end keeps what it said: how far it came, and why it ended. Co-op, phase 2 (AE74): a guest's own look that begins before the host says yes belongs here (`begin_look`, `confirm`, `reject`); `number` is what the two games would call the cast by. None of it is built.

## Variables

| | | |
|---|---|---|
| `int` | [number](#var-number) | `0` |
| `AbilityInstance` | [ability](#var-ability) |  |
| `Kind` | [kind](#var-kind) | `Kind.CAST` |
| `Phase` | [phase](#var-phase) | `Phase.RUNNING` |
| `End` | [end](#var-end) | `End.NONE` |
| `float` | [started_at](#var-started-at) | `0.0` |
| `float` | [length](#var-length) | `0.0` |
| `Vector3` | [aim](#var-aim) | `Vector3.ZERO` |
| `Variant` | [target](#var-target) |  |
| `Dictionary` | [paid](#var-paid) | `{}` |
| `bool` | [open_ended](#var-open-ended) | `false` |

## Methods

| | |
|---|---|
| `CastState` | [begin](#method-begin)( `of: AbilityInstance, as_kind: Kind, timer: Timer` ) *static* |
| `CastState` | [of_timer](#method-of-timer)( `timer: Timer` ) *static* |
| `float` | [get_progress](#method-get-progress)() |
| `float` | [get_time_left](#method-get-time-left)() |
| `float` | [get_world_time_left](#method-get-world-time-left)() |
| `bool` | [is_over](#method-is-over)() |
| `bool` | [is_interruptible](#method-is-interruptible)() |
| `int` | [get_interrupt_shield](#method-get-interrupt-shield)() |
| `void` | [hold](#method-hold)() |
| `void` | [note_end](#method-note-end)( `how: End` ) |

## Enumerations

### enum Kind {#enum-kind}

- **CAST** = `0` - The effects come when it is over
- **CHANNEL** = `1` - The effects come while it lasts
- **STEP** = `2` - A Wait of an ability with steps that has the caster stand (AbilityRun). The caster's `casting_ability` is null

### enum Phase {#enum-phase}

- **RUNNING** = `0`
- **HELD** = `1` - A drawn shot at full draw: it waits for the key to be let go
- **ENDED** = `2`

### enum End {#enum-end}

Why it ended

- **NONE** = `0` - It has not
- **DONE** = `1` - It ran to its end (a held shot was loosed)
- **EARLY** = `2` - Finished before its end, and it works: a charged ability, a shot loosed half drawn
- **CANCELLED** = `3` - Stopped by the caster (moving, the key let go too early), an order, or because the ability was taken away
- **REPLACED** = `4` - Another ability was used
- **INTERRUPTED** = `5` - An interrupt effect
- **CONTROLLED** = `6` - A status that does not let the caster cast (a stun, a silence)
- **LOST_SIGHT** = `7` - The target could not be seen any more
- **DIED** = `8` - The caster died

## Constants

- `Array[int]` **QUIET_ENDS** = `[End.DONE, End.EARLY, End.REPLACED, End.DIED]` - The ends that worked, or that the caster chose for something else: nothing to warn about

## Variable descriptions

### int number = 0 {#var-number}

Every cast has its own (of this run of the game)

### AbilityInstance ability {#var-ability}

*No description yet.*

### Kind kind = Kind.CAST {#var-kind}

*No description yet.*

### Phase phase = Phase.RUNNING {#var-phase}

*No description yet.*

### End end = End.NONE {#var-end}

*No description yet.*

### float started_at = 0.0 {#var-started-at}

Game seconds (TimeScale.game_seconds) at its begin

### float length = 0.0 {#var-length}

Seconds it takes at the caster's normal speed (their cast speed is counted in; a slowed local time is not: see get_world_time_left)

### Vector3 aim = Vector3.ZERO {#var-aim}

The way the caster aimed it (flat, one metre long); ZERO when it was not aimed

### Variant target {#var-target}

What it is aimed at: a unit, a place, a list of places. Null: nothing, or a unit that is gone

### Dictionary paid =  {#var-paid}

What it cost: &#123;"pool_id", "amount"&#125;, empty when nothing

### bool open_ended = false {#var-open-ended}

It ends when something is done, `length` at the latest (a step that waits until the one before is done): no countdown to show

## Method descriptions

### CastState begin( of: AbilityInstance, as_kind: Kind, timer: Timer ) {#method-begin}

*No description yet.*

### CastState of_timer( timer: Timer ) {#method-of-timer}

A state of a timer alone, with no ability (a bar shows an activity with it)

### float get_progress() {#method-get-progress}

How far it is, 0 to 1. A slowed or stopped local time does not make it jump

### float get_time_left() {#method-get-time-left}

Seconds it still takes at the caster's normal speed (0 when it is held or over)

### float get_world_time_left() {#method-get-world-time-left}

Seconds of the world it still takes, with the caster's local time as it is now (INF while that stands still)

### bool is_over() {#method-is-over}

*No description yet.*

### bool is_interruptible() {#method-is-interruptible}

Can an interrupt effect stop it (perhaps only after its shield is used up)?

### int get_interrupt_shield() {#method-get-interrupt-shield}

How many interrupts it still takes before one stops it

### void hold() {#method-hold}

A drawn shot is at full draw (Entity tells of it)

### void note_end( how: End ) {#method-note-end}

How it is about to end. The first word counts, and what was reached is kept from here: the timer goes back to the pool before the end is told

