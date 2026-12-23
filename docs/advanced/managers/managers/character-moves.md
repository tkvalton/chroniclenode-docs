<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CharacterMoves

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The one place that moves a character other than by its own walking (G7 of the multiplayer plan, N28): a teleport, a respawn, travel, a swap, an event that puts someone somewhere (`place`: a jump, which must not be smoothed), and the moves over time that something else drives (a dash, a leap, a charge, an orbit, a knockback, a ladder, a ride: `begin`, `step` each frame, `end`).

## Description

Each move is told (`placed`, `forced_started`, `forced_ended`), so a network can send it to the mover's game, which plays it (C8, C10 of the multiplayer audit), and the host's check of a player's speed (D6) lets it through (`is_forced`). `check` can refuse a move (a server's rules). In a single-player game a move does exactly what writing the position did before.

## Variables

| | | |
|---|---|---|
| `Callable` | [check](#var-check) | `Callable()` |

## Methods

| | |
|---|---|
| `CharacterMoves` | [ask](#method-ask)() *static* |
| `bool` | [place](#method-place)( `entity: Node3D, to: Vector3, kind: StringName, rotation: Variant = null` ) |
| `void` | [mark_placed](#method-mark-placed)( `entity: Node3D` ) *static* |
| `bool` | [was_just_placed](#method-was-just-placed)( `entity: Node3D` ) *static* |
| `void` | [begin](#method-begin)( `entity: Node3D, kind: StringName, source: Variant = null` ) |
| `void` | [step](#method-step)( `entity: Node3D, to: Vector3` ) |
| `void` | [end](#method-end)( `entity: Node3D, source: Variant = null` ) |
| `bool` | [is_forced](#method-is-forced)( `entity: Node3D` ) |
| `StringName` | [kind_of_effect](#method-kind-of-effect)( `effect_instance: EffectInstance` ) *static* |
| `StringName` | [forced_kind](#method-forced-kind)( `entity: Node3D` ) |

## Signals

### placed( entity: Node3D, from: Vector3, to: Vector3, kind: StringName ) {#signal-placed}

A character was put somewhere at once (`kind`: one of the kinds below). Not to be smoothed: it jumped

### forced_started( entity: Node3D, kind: StringName, source: Variant ) {#signal-forced-started}

Something else moves the character for a while (`source`: the effect, the ladder, the mount)

### forced_ended( entity: Node3D, kind: StringName ) {#signal-forced-ended}

That move ended

## Constants

- `StringName` **TELEPORT** = `&"teleport"` - The kinds of move
- `StringName` **SWAP** = `&"swap"` - two characters changed places
- `StringName` **RESPAWN** = `&"respawn"` - back at a respawn point
- `StringName` **TRAVEL** = `&"travel"` - fast travel, a map change, a ride's end
- `StringName` **EVENT** = `&"event"` - an event action put it there
- `StringName` **CATCH_UP** = `&"catch_up"` - a follower too far behind was brought to its leader
- `StringName` **RESET** = `&"reset"` - an NPC went back to where it started (a reset, a respawn)
- `StringName` **MOUNT** = `&"mount"` - sits on a mount, or got off it
- `StringName` **LADDER** = `&"ladder"` - climbs a ladder
- `StringName` **PASSAGE** = `&"passage"` - went through a passage (a rabbit hole)
- `StringName` **DASH** = `&"dash"` - a dash
- `StringName` **LEAP** = `&"leap"` - a jump to a point
- `StringName` **CHARGE** = `&"charge"` - a charge to a point
- `StringName` **ORBIT** = `&"orbit"` - circles a point
- `StringName` **PUSH** = `&"push"` - a knockback, a pull, a push (an impulse)

## Variable descriptions

### Callable check = Callable() {#var-check}

A server's rules: func(entity: Node3D, kind: StringName, from: Vector3, to: Vector3) -&gt; bool; false refuses the move. Empty = every move is made

## Method descriptions

### CharacterMoves ask() {#method-ask}

The moves of the game that runs now, or moves with no game (a tool, a test with no host)

### bool place( entity: Node3D, to: Vector3, kind: StringName, rotation: Variant = null ) {#method-place}

Puts a character at a point at once (and turns it, with `rotation`: a global rotation). False when `check` refuses it

### void mark_placed( entity: Node3D ) {#method-mark-placed}

Remembered on the character for a moment: it was put where it is (or came into the world), it did not walk there

### bool was_just_placed( entity: Node3D ) {#method-was-just-placed}

*No description yet.*

### void begin( entity: Node3D, kind: StringName, source: Variant = null ) {#method-begin}

Something starts to move the character for a while (a dash, a ladder, a ride): until `end`, `is_forced` is true and `step` moves it

### void step( entity: Node3D, to: Vector3 ) {#method-step}

One step of the move over time: the character is at `to` now (not announced: the mover's game plays the move itself)

### void end( entity: Node3D, source: Variant = null ) {#method-end}

The move over time ends (only the one of `source` when given: another that started since goes on)

### bool is_forced( entity: Node3D ) {#method-is-forced}

Is something else moving the character now (a move over time; a knockback or another movement effect too)? The host's speed check lets these through

### StringName kind_of_effect( effect_instance: EffectInstance ) {#method-kind-of-effect}

The kind of move a movement effect makes (a dash, a leap, a charge, an orbit, a teleport; a push for the others)

### StringName forced_kind( entity: Node3D ) {#method-forced-kind}

The kind of the move over time now ("" = none)

