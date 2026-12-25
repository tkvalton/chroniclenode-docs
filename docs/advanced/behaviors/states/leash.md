<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Leash

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

An NPC gives up a chase. Its leash is measured from the place where it joined the fight, on a patrol or a daily routine too. Farther than that, or with a target it has not been able to get to for a while, it leaves the fight alive (no experience, no loot; threat, phases and adds as after a wipe), walks back to that place and takes up what it did there.

## Description

On its way home (`going_home`) it takes no part in a fight: nothing hurts it, no effect of an enemy lands on it, nobody pulls it. That ends when it is there. When it cannot walk there, it is put there. How far: Gameplay Config &gt; Leash Distance, or the combat script's own (ModularCombatScript.leash).

Not for the party, pets and summoned units (they follow their owner), for one that never moves (NeverMoves), nor for one that is ridden or rides. An add a boss called stays as long as its caller.

## Variables

| | | |
|---|---|---|
| `NPC` | [entity](#var-entity) |  |
| `Vector3` | [place](#var-place) | `Vector3.ZERO` |
| `Vector3` | [facing](#var-facing) | `Vector3.ZERO` |
| `bool` | [going_home](#var-going-home) | `false` |
| `Entity` | [caller](#var-caller) | `null` |

## Methods

| | |
|---|---|
| `float` | [get_distance](#method-get-distance)() |
| `void` | [begin_fight](#method-begin-fight)() |
| `void` | [end_fight](#method-end-fight)() |
| `bool` | [watch](#method-watch)( `delta: float` ) |
| `void` | [watch_frozen](#method-watch-frozen)( `delta: float` ) |
| `void` | [give_up](#method-give-up)() |
| `void` | [walk_home](#method-walk-home)( `delta: float` ) |
| `void` | [forget](#method-forget)() |
| `bool` | [has_place_to_save](#method-has-place-to-save)() |
| `Array` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `saved: Variant` ) |

## Constants

- `float` **LOSE_INTEREST_SECONDS** = `10.0` - This long with a target it cannot get to, and it gives up (seconds)
- `float` **LOOK_INTERVAL** = `0.5` - How often it looks whether it can get at its target (seconds)
- `float` **STANDS** = `1.0` - Less than this far from where it stood is standing still (metres)
- `float` **THERE** = `1.0` - On the way home: this near is there, this long on one spot is stuck, and it never takes longer than this and a second for each metre (metres, seconds)
- `float` **STUCK_SECONDS** = `4.0`
- `float` **LONGEST_WAY_HOME** = `20.0`
- `float` **WALK_AGAIN_SECONDS** = `1.0` - How often the walk home is ordered again when it stopped (seconds)

## Variable descriptions

### NPC entity {#var-entity}

*No description yet.*

### Vector3 place = Vector3.ZERO {#var-place}

Where it joined its fight, and how it stood there

### Vector3 facing = Vector3.ZERO {#var-facing}

*No description yet.*

### bool going_home = false {#var-going-home}

*No description yet.*

### Entity caller = null {#var-caller}

The one that called it into its fight (an add): it is not left while that one fights and has a leash itself

## Method descriptions

### float get_distance() {#method-get-distance}

How far this NPC goes from where it joined the fight, in metres (0 = it never gives up)

### void begin_fight() {#method-begin-fight}

It joins a fight here

### void end_fight() {#method-end-fight}

*No description yet.*

### bool watch( delta: float ) {#method-watch}

One tick of a fight. True when it gave up

### void watch_frozen( delta: float ) {#method-watch-frozen}

One tick of an NPC with no solid ground under it (its target went so far away that the terrain here is let go: Entity.ground_locked). It cannot walk or fight, so it does not stay in its fight, whatever its leash says, and is put home

### void give_up() {#method-give-up}

Leaves the fight and goes home

### void walk_home( delta: float ) {#method-walk-home}

One tick of the way home

### void forget() {#method-forget}

It died, or left the world: nothing of this goes on

### bool has_place_to_save() {#method-has-place-to-save}

*No description yet.*

### Array to_save_data() {#method-to-save-data}

*No description yet.*

### void from_save_data( saved: Variant ) {#method-from-save-data}

(whatever it was doing before the load is over)

