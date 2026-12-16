<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomStream

**Inherits:** `RandomNumberGenerator`

The toolkit's random numbers: one place for chance rolls, range picks, weighted picks, array picks and shuffles, on a generator that can be seeded and saved.

## Description

A RandomStream IS a Godot RandomNumberGenerator (it extends it), so it has seed, state, randi, randf, randi_range, randf_range, randfn, rand_weighted and randomize, and it can be passed to every function that takes a RandomNumberGenerator. It adds the rolls the toolkit's systems used to write by hand.

Streams: each system rolls on its own named stream (RandomStream.combat(), .loot(), .spawns(), ...), so the rolls of one system do not move the results of another. A test (or, later, a replay) seeds them all at once with seed_all(), and save_states() / load_states() keep and restore where each stream is. Streams start from a random seed, like Godot's global random functions, so a game that never seeds them plays as before.

Use: if RandomStream.combat().chance(crit_chance): ...   (every chance of the toolkit is 0 to 1: 0.25 is a 25 % chance) var amount: int = RandomStream.loot().int_range(entry.min_quantity, entry.max_quantity) var line: int = RandomStream.world().weighted_index(weights) var clip: String = RandomStream.visual().pick(clips, "") A function that takes a generator from its caller turns it into a stream with RandomStream.of(rng, RandomStream.LOOT). Identifiers (database ids, item instance ids) and seeded-by-input generators (terrain scatter, garbled speech) do not use the streams: see docs/systems/random-numbers.md.

Gotcha for this file: inside a script that extends RandomNumberGenerator a bare randf() / randi() / randi_range() calls Godot's GLOBAL generator (the global functions win over the inherited methods). Every engine call here is written self.randf() and so on; keep it that way.

## Variables

| | | |
|---|---|---|
| `Array[StringName]` | [local_streams](#var-local-streams) | `[AUDIO, VISUAL]` |
| `bool` | [rolls_gameplay](#var-rolls-gameplay) | `true` |

## Methods

| | |
|---|---|
| `RandomStream` | [stream](#method-stream)( `stream_name: StringName` ) *static* |
| `void` | [set_rolls_gameplay](#method-set-rolls-gameplay)( `on: bool` ) *static* |
| `void` | [add_local_stream](#method-add-local-stream)( `stream_name: StringName` ) *static* |
| `bool` | [is_local_stream](#method-is-local-stream)( `stream_name: StringName` ) *static* |
| `RandomStream` | [shared](#method-shared)() *static* |
| `RandomStream` | [combat](#method-combat)() *static* |
| `RandomStream` | [loot](#method-loot)() *static* |
| `RandomStream` | [spawns](#method-spawns)() *static* |
| `RandomStream` | [behaviour](#method-behaviour)() *static* |
| `RandomStream` | [events](#method-events)() *static* |
| `RandomStream` | [world](#method-world)() *static* |
| `RandomStream` | [audio](#method-audio)() *static* |
| `RandomStream` | [visual](#method-visual)() *static* |
| `RandomStream` | [of](#method-of)( `rng: RandomNumberGenerator, fallback: StringName = SHARED` ) *static* |
| `RandomStream` | [split](#method-split)( `stream_name: StringName = SHARED` ) *static* |
| `void` | [seed_all](#method-seed-all)( `master_seed: int` ) *static* |
| `void` | [randomize_all](#method-randomize-all)() *static* |
| `bool` | [is_seeded](#method-is-seeded)() *static* |
| `Dictionary` | [save_states](#method-save-states)() *static* |
| `void` | [load_states](#method-load-states)( `states: Dictionary` ) *static* |
| `Array[StringName]` | [stream_names](#method-stream-names)() *static* |
| `PackedFloat32Array` | [clean_weights](#method-clean-weights)( `weights: Variant` ) *static* |
| `bool` | [chance](#method-chance)( `probability: float` ) |
| `int` | [int_range](#method-int-range)( `low: int, high: int` ) |
| `float` | [float_range](#method-float-range)( `low: float, high: float` ) |
| `float` | [float_between](#method-float-between)( `a: float, b: float` ) |
| `int` | [int_between](#method-int-between)( `a: int, b: int` ) |
| `float` | [spread](#method-spread)( `value: float, variance: float` ) |
| `float` | [jitter](#method-jitter)( `amount: float` ) |
| `Vector3` | [jitter_xz](#method-jitter-xz)( `amount: float` ) |
| `float` | [angle](#method-angle)() |
| `Vector3` | [point_in_circle](#method-point-in-circle)( `radius: float` ) |
| `Vector3` | [point_in_ring](#method-point-in-ring)( `inner: float, outer: float` ) |
| `Vector3` | [direction_xz](#method-direction-xz)() |
| `int` | [dice](#method-dice)( `count: int, sides: int` ) |
| `int` | [pick_index](#method-pick-index)( `size: int` ) |
| `Variant` | [pick](#method-pick)( `items: Variant, fallback: Variant = null` ) |
| `void` | [shuffle](#method-shuffle)( `items: Array` ) |
| `int` | [weighted_index](#method-weighted-index)( `weights: Variant` ) |
| `Variant` | [weighted_pick](#method-weighted-pick)( `items: Array, weights: Variant, fallback: Variant = null` ) |

## Constants

- `StringName` **SHARED** = `&"shared"` - The named streams of the toolkit (any other name makes a stream of its own)
- `StringName` **COMBAT** = `&"combat"`
- `StringName` **LOOT** = `&"loot"`
- `StringName` **SPAWNS** = `&"spawns"`
- `StringName` **BEHAVIOUR** = `&"behaviour"`
- `StringName` **EVENTS** = `&"events"`
- `StringName` **WORLD** = `&"world"`
- `StringName` **AUDIO** = `&"audio"`
- `StringName` **VISUAL** = `&"visual"`

## Variable descriptions

### Array[StringName] local_streams = [AUDIO, VISUAL] {#var-local-streams}

The streams that roll for this machine only, never for the game itself: which sound plays, how a look varies. Every other stream rolls gameplay (what happens), which in a game several players share only the host rolls (add_local_stream adds one of a developer's own)

### bool rolls_gameplay = true {#var-rolls-gameplay}

Does this machine roll the gameplay? True in a game of one player and on the host. A guest's game sets it false when it joins: its gameplay comes from the host, so a gameplay stream asked for there is a mistake (a script that rolls what happens on the guest's machine), warned once per stream

## Method descriptions

### RandomStream stream( stream_name: StringName ) {#method-stream}

The stream of that name, made on first use (from the master seed when seed_all was called, otherwise from a random seed)

### void set_rolls_gameplay( on: bool ) {#method-set-rolls-gameplay}

Says whether this machine rolls the gameplay (rolls_gameplay): a guest's game sets false when it joins, and true again when it leaves

### void add_local_stream( stream_name: StringName ) {#method-add-local-stream}

Makes a stream of a developer's own one that rolls for this machine only (a look, a sound), so a guest's game may use it without a warning

### bool is_local_stream( stream_name: StringName ) {#method-is-local-stream}

Is the stream of that name one that rolls for this machine only (local_streams)?

### RandomStream shared() {#method-shared}

Rolls that belong to no system in particular

### RandomStream combat() {#method-combat}

Hits, misses, glancing hits, damage and amount variance, proc and trigger chances, effect chances and random targets

### RandomStream loot() {#method-loot}

Loot tables, item generation, crafting, durability and what a player loses on death

### RandomStream spawns() {#method-spawns}

Spawners and spawn tables: what comes up, how many, where and when it comes back

### RandomStream behaviour() {#method-behaviour}

NPC behaviour: tasks, attack logic, combat actions, encounters, flee and wander

### RandomStream events() {#method-events}

Events, conditions and conversation dice

### RandomStream world() {#method-world}

Weather and other world rolls

### RandomStream audio() {#method-audio}

Which sound plays and when

### RandomStream visual() {#method-visual}

Looks only: animation picks, VFX variance, light flicker, floating text

### RandomStream of( rng: RandomNumberGenerator, fallback: StringName = SHARED ) {#method-of}

The stream to roll on for a generator a caller gave: the generator itself when it is a RandomStream, the stream `fallback` when there is none, and for a plain RandomNumberGenerator a new stream seeded from one draw of it (so the same seed still gives the same rolls, and the caller's generator moves on)

### RandomStream split( stream_name: StringName = SHARED ) {#method-split}

A generator of its own for one object (a spawner, a crafting school), seeded from the stream `stream_name`. Seeding the object's generator does not touch the stream, and after seed_all() the objects made in the same order get the same seeds

### void seed_all( master_seed: int ) {#method-seed-all}

Seeds every stream from one number: the streams there are now and the ones made later. Each stream gets its own seed (the master seed hashed with its name)

### void randomize_all() {#method-randomize-all}

Back to random seeds for every stream (the default)

### bool is_seeded() {#method-is-seeded}

True after seed_all() (until randomize_all())

### Dictionary save_states() {#method-save-states}

Where every stream is now: &#123;stream name: state, as text&#125;. Give it back to load_states() to roll the same numbers again. The state is written as text: it is a 64-bit number, and a number of JSON would lose its last digits (finding C24 of the save audit)

### void load_states( states: Dictionary ) {#method-load-states}

Puts the streams back where save_states() found them (a stream that is not in the dictionary is left alone). Only give states that came from save_states(): Godot's generator needs a state it made itself

### Array[StringName] stream_names() {#method-stream-names}

The names of the streams made so far

### PackedFloat32Array clean_weights( weights: Variant ) {#method-clean-weights}

Weights for rand_weighted: negative and not-a-number weights count as 0 (rand_weighted refuses a negative weight)

### bool chance( probability: float ) {#method-chance}

True with a probability from 0 to 1 (the one chance scale of the toolkit: 0.25 is a 25 % chance). 0 or less is never, 1 or more is always. Takes one draw whatever the probability. Rolls that smooth out bad luck (pity timers, streak breakers, true PRD) are chance styles: see ChanceStyle

### int int_range( low: int, high: int ) {#method-int-range}

A whole number from `low` to `high`, both included. Ends given the wrong way round are swapped (int_range(5, 2) is 2 to 5)

### float float_range( low: float, high: float ) {#method-float-range}

A number from `low` to `high`. Ends given the wrong way round are swapped

### float float_between( a: float, b: float ) {#method-float-between}

The same as float_range (the ends in either order); kept for the callers that use the name

### int int_between( a: int, b: int ) {#method-int-between}

The same as int_range (the ends in either order, both included); kept for the callers that use the name

### float spread( value: float, variance: float ) {#method-spread}

`value`, plus or minus up to `variance`

### float jitter( amount: float ) {#method-jitter}

A number from -amount to +amount

### Vector3 jitter_xz( amount: float ) {#method-jitter-xz}

An offset on the ground within `amount` of the origin, spread evenly over the circle (y = 0). Round, not square: it never reaches past `amount` (a square offset reached 1.41 x on the diagonals). The same as point_in_circle

### float angle() {#method-angle}

An angle from 0 to TAU (radians)

### Vector3 point_in_circle( radius: float ) {#method-point-in-circle}

A point on the ground inside a circle of `radius` around the origin, spread evenly over the circle (y = 0). The distance is the square root of a draw times the radius: a plain draw times the radius bunches the points towards the centre. Every random point in a circle or a disc of the toolkit comes from here (scale x and z for an ellipse: point_in_circle(1.0) * extents)

### Vector3 point_in_ring( inner: float, outer: float ) {#method-point-in-ring}

A point on the ground in a ring around the origin, from `inner` to `outer` metres (ends in either order), spread evenly over the ring's area (the square root of a draw between the squares of the two radii: a plain draw between them bunches the points towards the inside). With `inner` 0 it is an even disc, like point_in_circle (an angle, then one draw)

### Vector3 direction_xz() {#method-direction-xz}

A direction on the ground (length 1, y = 0), every direction as likely

### int dice( count: int, sides: int ) {#method-dice}

The sum of `count` dice of `sides` sides (each from 1 to sides). 0 when there are no dice or no sides

### int pick_index( size: int ) {#method-pick-index}

A random index of a list of `size` items (-1 when it is empty)

### Variant pick( items: Variant, fallback: Variant = null ) {#method-pick}

A random item of an Array or a packed array (`fallback` when it is empty)

### void shuffle( items: Array ) {#method-shuffle}

Shuffles an Array in place on this stream (Array.shuffle() uses Godot's global generator, which cannot be seeded per system or saved)

### int weighted_index( weights: Variant ) {#method-weighted-index}

An index picked by weight, through rand_weighted (-1 when the list is empty or no weight is above 0). Negative weights count as 0

### Variant weighted_pick( items: Array, weights: Variant, fallback: Variant = null ) {#method-weighted-pick}

An item picked by weight (`weights` lines up with `items`; `fallback` when nothing can come up)

