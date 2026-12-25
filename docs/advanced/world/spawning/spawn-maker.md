<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SpawnMaker

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Makes what a line of a spawn table says: an NPC or a group of them, an interactable, items or money on the ground. The Spawner node uses it for every thing it makes, and the *Spawn From Table* event action uses it to make things at a place on the spot. A line that came up is turned into a **plan** (`plan_of`: the kind, the target, how many, the level, the amount, whether the group fights as one), and a plan is turned into nodes at a place (`make`). See docs: World &gt; Spawners.

## Methods

| | |
|---|---|
| `Dictionary` | [plan_of](#method-plan-of)( `entry: SpawnEntry, rng: RandomNumberGenerator` ) *static* |
| `Array[Node]` | [make](#method-make)( `plan: Dictionary, place: Vector3, system_hub: GameHost.SystemHub, rng: RandomNumberGenerator, rotation: Vector3 = Vector3.ZERO, from_spawner: bool = false` ) *static* |
| `NPC` | [make_member](#method-make-member)( `plan: Dictionary, place: Vector3, system_hub: GameHost.SystemHub, index: int, keep_out: bool = false` ) *static* |
| `Vector3` | [ring_spot](#method-ring-spot)( `place: Vector3, index: int, count: int` ) *static* |
| `Vector3` | [group_spot](#method-group-spot)( `system_hub: GameHost.SystemHub, place: Vector3, index: int, count: int` ) *static* |
| `Vector3` | [spot_near](#method-spot-near)( `system_hub: GameHost.SystemHub, place: Vector3, offset: Callable, same_side: bool = true` ) *static* |
| `Vector3` | [offset_spot](#method-offset-spot)( `system_hub: GameHost.SystemHub, place: Vector3, offset: Vector3` ) *static* |
| `bool` | [has_room](#method-has-room)( `scene: Node3D, spot: Vector3` ) *static* |
| `Variant` | [standing_spot](#method-standing-spot)( `system_hub: GameHost.SystemHub, place: Vector3, wanted: Vector3, same_side: bool = false` ) *static* |
| `Dictionary` | [drops_of](#method-drops-of)( `kind: int, target_id: int, amount: int, system_hub: GameHost.SystemHub, rng: RandomNumberGenerator` ) *static* |
| `int` | [item_level](#method-item-level)( `system_hub: GameHost.SystemHub` ) *static* |
| `EncounterGroup` | [make_group](#method-make-group)( `plan: Dictionary, members: Array[Node], system_hub: GameHost.SystemHub, key: int` ) *static* |

## Constants

- `float` **GROUP_RADIUS** = `1.5` - How far (meters) from the place the members of a group stand.
- `float` **GROUP_APART** = `0.85` - How far apart the middles of two members of a group are at least: two bodies of the usual radius of 0.4 m, and a little
- `float` **SPOT_RADIUS** = `0.3` - How much room a thing that is spawned needs (meters, measured a meter above the ground)
- `float` **SPOT_LIFT** = `0.05` - How far above the ground a spot is (meters): the feet of a character start just over it
- `int` **SPOT_TRIES** = `12` - How often something that picks a random spot looks for another one when the first is in a wall or has no ground

## Method descriptions

### Dictionary plan_of( entry: SpawnEntry, rng: RandomNumberGenerator ) {#method-plan-of}

The plan of a line that came up: &#123;"kind", "target_id", "count", "level", "amount", "group"&#125;. Null for no line or a line of Nothing.

### Array[Node] make( plan: Dictionary, place: Vector3, system_hub: GameHost.SystemHub, rng: RandomNumberGenerator, rotation: Vector3 = Vector3.ZERO, from_spawner: bool = false ) {#method-make}

Makes what a plan says at a place and gives the nodes. `rotation` turns an interactable. With `from_spawner` the nodes get the meta "spawner_made" (the object registry leaves them out of the save: the spawner makes them again).

### NPC make_member( plan: Dictionary, place: Vector3, system_hub: GameHost.SystemHub, index: int, keep_out: bool = false ) {#method-make-member}

Makes the member `index` of the group of a plan. `keep_out`: only built, not in the game yet (NPC.let_in)

### Vector3 ring_spot( place: Vector3, index: int, count: int ) {#method-ring-spot}

Where the member i of a group of count stands: the place itself for one, a ring round it for more.

### Vector3 group_spot( system_hub: GameHost.SystemHub, place: Vector3, index: int, count: int ) {#method-group-spot}

Where that member really stands: the ring, on the ground there. One that would be in a wall, or on the other side of it, stands somewhere else round the place: closer in, between the others or further out, never in one of the members before it. The place itself when there is no room anywhere

### Vector3 spot_near( system_hub: GameHost.SystemHub, place: Vector3, offset: Callable, same_side: bool = true ) {#method-spot-near}

A random spot beside a place for something that chooses its own: `offset` (a Callable that gives a Vector3) is asked until the spot is a good one (standing_spot), and the place itself when there is none. Everything that spreads what it makes uses this: Spawn From Table, summons, what a fighter throws down

### Vector3 offset_spot( system_hub: GameHost.SystemHub, place: Vector3, offset: Vector3 ) {#method-offset-spot}

A place at a set offset from a character: the ground at that side of it, on its side of a wall (a character on a slope, or beside a wall), plus the height of the offset. The character's own place when there is no room there

### bool has_room( scene: Node3D, spot: Vector3 ) {#method-has-room}

Is there room for a thing on the ground at `spot`: no wall, rock, crate or other object there?

### Variant standing_spot( system_hub: GameHost.SystemHub, place: Vector3, wanted: Vector3, same_side: bool = false ) {#method-standing-spot}

A spot beside a place, put on the ground there (a place on a slope: the spot is higher or lower), or null when it is in a wall, a rock or a crate, or there is no ground. `same_side`: nor with a wall between the two. Round a place in the air everything stays at its height

### Dictionary drops_of( kind: int, target_id: int, amount: int, system_hub: GameHost.SystemHub, rng: RandomNumberGenerator ) {#method-drops-of}

What lies on the ground for a line: &#123;"items": [...], "currency": &#123;...&#125;&#125; as the loot code gives them.

### int item_level( system_hub: GameHost.SystemHub ) {#method-item-level}

The level of the items that are made: the item level of the world, else the level of the player in control.

### EncounterGroup make_group( plan: Dictionary, members: Array[Node], system_hub: GameHost.SystemHub, key: int ) {#method-make-group}

The NPCs that appear together from one line fight as one encounter (a new group that only lives as long as they do). `key` makes the name of the node different from another group's.

