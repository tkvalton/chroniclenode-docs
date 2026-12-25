<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FlightControl

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What limits the flight of one entity: a ceiling, a place where nobody may fly, the energy it has for flying, the fly key of its player. An entity gets one (`Entity.flight`) when it gets its first claim of the mode Fly, and everything here is off until a world, a zone, a volume or the Gameplay Config (Flying) asks for it: without them an entity flies as its Flight effect or its mount says.

## Description

A flight that is stopped is not taken away: the entity comes down gently (`Stop`), walks when it touches the ground (`landed`: its flying claims do not count), and flies again when nothing stops it any more. A weightless room (the claim of a movement volume) is no flight: nothing here is about it.

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |
| `Stop` | [stop](#var-stop) | `Stop.NONE` |
| `bool` | [landed](#var-landed) | `false` |
| `bool` | [wanted](#var-wanted) | `false` |
| `float` | [energy](#var-energy) | `-1.0` |
| `bool` | [exhausted](#var-exhausted) | `false` |

## Methods

| | |
|---|---|
| `bool` | [is_flight](#method-is-flight)( `claim: MovementClaim` ) *static* |
| `MovementClaim` | [get_flight](#method-get-flight)() |
| `void` | [update](#method-update)( `delta: float` ) |
| `void` | [shape](#method-shape)( `claim: MovementClaim, delta: float` ) |
| `bool` | [needs_key](#method-needs-key)() |
| `void` | [want](#method-want)( `value: bool` ) |
| `bool` | [uses_energy](#method-uses-energy)() |
| `float` | [get_energy_maximum](#method-get-energy-maximum)() |
| `float` | [get_energy](#method-get-energy)() |
| `void` | [restore_energy](#method-restore-energy)( `seconds: float = INF` ) |
| `void` | [show_energy](#method-show-energy)( `seconds: float` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |
| `float` | [get_ceiling](#method-get-ceiling)( `at: Vector3` ) |
| `float` | [get_hover_height](#method-get-hover-height)() |
| `float` | [ground_under](#method-ground-under)( `at: Vector3` ) |
| `float` | [hover_level](#method-hover-level)( `at: Vector3, over: float = -INF` ) |
| `Vector3` | [reachable](#method-reachable)( `at: Vector3` ) |
| `Player` | [get_person](#method-get-person)() |
| `void` | [warn](#method-warn)( `key: String` ) |

## Signals

### stopped( reason: Stop ) {#signal-stopped}

The flight is stopped (`reason`: a Stop), or goes on again (Stop.NONE)

### energy_changed( current: float, maximum: float ) {#signal-energy-changed}

The energy changed (seconds left, seconds in all)

## Enumerations

### enum Stop {#enum-stop}

Why the entity may not fly now

- **NONE** = `0`
- **NO_FLY** = `1`
- **NO_ENERGY** = `2`
- **KEY** = `3`

## Constants

- `float` **GENTLE_SPEED** = `3.0` - How fast an entity comes down that may not fly (units per second; no faster than half of what it does by itself)
- `float` **GENTLE_PULL** = `8.0` - How fast it gets to that speed
- `float` **CEILING_DEPTH** = `6.0` - This far below a ceiling the way up starts to slow down
- `float` **CEILING_CHECK** = `0.25` - How often the zone is looked up for its ceiling (seconds)
- `float` **EDGE** = `0.6` - A place that holds flyers back: how near the edge they come, and how far ahead (seconds) it is looked at
- `float` **EDGE_SECONDS** = `0.15`
- `float` **EDGE_SLIP** = `3.0` - Who gets this far into it all the same (meters) is pushed out again; further in it comes down
- `int` **WARN_AGAIN** = `8000` - The same warning is not said again for this long (milliseconds of the game)
- `float` **LOW_ENERGY** = `0.2` - The player is warned when this share of the energy is left

## Variable descriptions

### Entity entity {#var-entity}

*No description yet.*

### Stop stop = Stop.NONE {#var-stop}

Why the entity may not fly now

### bool landed = false {#var-landed}

It came down and stands (or swims): its flying claims do not count until nothing stops it any more

### bool wanted = false {#var-wanted}

With the fly key (Gameplay Config &gt; Flying): the player wants to fly

### float energy = -1.0 {#var-energy}

Seconds of energy left. -1 = full

### bool exhausted = false {#var-exhausted}

The energy ran out and not enough of it is back

## Method descriptions

### bool is_flight( claim: MovementClaim ) {#method-is-flight}

Is this claim a flight (an effect, a mount), and not a weightless room?

### MovementClaim get_flight() {#method-get-flight}

The flight that would decide how the entity moves if nothing stopped it. Null when it has none

### void update( delta: float ) {#method-update}

Every physics step, before the entity moves

### void shape( claim: MovementClaim, delta: float ) {#method-shape}

The last word on the velocity of a flight, just before the entity is moved (after its FlightLogic)

### bool needs_key() {#method-needs-key}

Does this entity wait for the fly key of a player? A creature nobody steers never does

### void want( value: bool ) {#method-want}

The fly key: take off (true) or land. Says why not where one may not fly

### bool uses_energy() {#method-uses-energy}

Does flying cost this entity energy? (Gameplay Config &gt; Flying; a mount counts as its rider)

### float get_energy_maximum() {#method-get-energy-maximum}

*No description yet.*

### float get_energy() {#method-get-energy}

The seconds of energy left

### void restore_energy( seconds: float = INF ) {#method-restore-energy}

Gives energy back (a potion, a place to rest): all of it without a number

### void show_energy( seconds: float ) {#method-show-energy}

Shows the energy of an entity that is only shown here (the machine that has its rules counts it)

### Dictionary to_save_data() {#method-to-save-data}

What a save keeps: empty when there is nothing to say

### void from_save_data( data: Dictionary ) {#method-from-save-data}

*No description yet.*

### float get_ceiling( at: Vector3 ) {#method-get-ceiling}

The height of the ceiling over (or under) a point, in the world. INF = none

### float get_hover_height() {#method-get-hover-height}

How high a creature hovers by itself (its Flight effect). 0 = it does not: nobody asked, or it fights

### float ground_under( at: Vector3 ) {#method-ground-under}

The ground (or the roof, the bridge) under a point. NAN when there is none

### float hover_level( at: Vector3, over: float = -INF ) {#method-hover-level}

The height one that hovers wants to be at over a point: so high above the ground, and above `over` when it follows someone

### Vector3 reachable( at: Vector3 ) {#method-reachable}

A place an entity is sent to: over the ground when it hovers, and brought under the ceiling

### Player get_person() {#method-get-person}

The person who flies this entity: the entity itself, or who steers the mount that it is. Null for a creature

### void warn( key: String ) {#method-warn}

A message on the screen of the person who flies (not the same one again and again)

