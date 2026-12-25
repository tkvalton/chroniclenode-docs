<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CastRecord

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the effects of one cast (one use of an ability, or one root effect) did so far: the damage dealt, the healing done and the damage the shields of the targets absorbed, in total and per effect. Every effect instance of a cast shares one record, so an effect can react to what an earlier effect of the same cast did ("heal for half the damage this ability dealt"): see AmountSource, the cast kinds. An effect only sees what the effects before it did, so the order of the effects decides.

## Variables

| | | |
|---|---|---|
| `Vector3` | [aimed_direction](#var-aimed-direction) | `Vector3.ZERO` |
| `bool` | [on_user_marker](#var-on-user-marker) | `false` |
| `float` | [marker_distance](#var-marker-distance) | `0.0` |

## Methods

| | |
|---|---|
| `void` | [add](#method-add)( `kind: Kind, effect_id: int, amount: float` ) |
| `void` | [add_damage_result](#method-add-damage-result)( `effect_id: int, result: DamageResult` ) |
| `void` | [add_healing_result](#method-add-healing-result)( `effect_id: int, result: HealingResult` ) |
| `bool` | [has_hit_outcome](#method-has-hit-outcome)( `target: Object` ) |
| `int` | [get_hit_outcome](#method-get-hit-outcome)( `target: Object` ) |
| `void` | [set_hit_outcome](#method-set-hit-outcome)( `target: Object, outcome: int` ) |
| `float` | [get_total](#method-get-total)( `kind: Kind, effect_id: int = 0` ) |

## Enumerations

### enum Kind {#enum-kind}

What a number of a record measures

- **DAMAGE** = `0` - Damage that reached the targets after their defenses (the number the pools took)
- **HEALING** = `1` - Healing that was applied
- **ABSORBED** = `2` - Damage the shields and protective pools of the targets absorbed

## Variable descriptions

### Vector3 aimed_direction = Vector3.ZERO {#var-aimed-direction}

The way the person who aimed this cast aimed it (flat, one meter long); ZERO when nobody aimed it. An area that follows the originator's direction, and a hitscan with no one target, go this way (what the marker showed is what happens)

### bool on_user_marker = false {#var-on-user-marker}

The marker of the aim sat on the user, this far along the aim: the areas of the use land there, not round the clicked point

### float marker_distance = 0.0 {#var-marker-distance}

*No description yet.*

## Method descriptions

### void add( kind: Kind, effect_id: int, amount: float ) {#method-add}

Adds `amount` of `kind` done by the effect with this id

### void add_damage_result( effect_id: int, result: DamageResult ) {#method-add-damage-result}

Keeps the outcome of a damage hit: the damage taken and the damage the shields absorbed

### void add_healing_result( effect_id: int, result: HealingResult ) {#method-add-healing-result}

Keeps the outcome of a heal: the healing that was applied

### bool has_hit_outcome( target: Object ) {#method-has-hit-outcome}

Has the cast already decided the hit outcome (hit, miss ...) for this target?

### int get_hit_outcome( target: Object ) {#method-get-hit-outcome}

The hit outcome the cast decided for this target (0 when none).

### void set_hit_outcome( target: Object, outcome: int ) {#method-set-hit-outcome}

Remembers the hit outcome for a target, so every effect of the cast agrees.

### float get_total( kind: Kind, effect_id: int = 0 ) {#method-get-total}

The total of a kind, or of one effect (`effect_id` 0 = every effect of the cast)

