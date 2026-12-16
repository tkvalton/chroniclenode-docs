# Random numbers: how they are built

Every chance roll, random range, weighted pick and shuffle of ChronicleNode goes through one class, [RandomStream](/advanced/shared-systems/random-numbers/random-stream). It **extends** Godot's `RandomNumberGenerator`, so a stream has everything the engine's generator has (`seed`, `state`, `randi`, `randf`, `randi_range`, `randf_range`, `randfn`, `rand_weighted`, `randomize`) and can be passed to any function that asks for a `RandomNumberGenerator`.

## Streams

Each system rolls on a stream of its own, so the rolls of one system never move the results of another (a new animation pick does not change which loot drops after it):

| Stream | Rolls |
|---|---|
| `RandomStream.combat()` | Hits and glancing hits, damage and amount variance, procs, conditional effects, reflect, random targets, curved projectiles |
| `RandomStream.loot()` | Loot tables, item generation, crafting, durability, items lost on death, dropped items |
| `RandomStream.spawns()` | Spawn tables, spawners, respawn times |
| `RandomStream.behaviour()` | NPC tasks, attack logic, combat actions, encounters, formations |
| `RandomStream.events()` | The Random chance condition, conversation dice |
| `RandomStream.world()` | Weather tables |
| `RandomStream.audio()` | Which sound plays, album order, gaps and delays |
| `RandomStream.visual()` | Animation picks, VFX variance, light flicker |
| `RandomStream.shared()` | Anything else |

`RandomStream.stream(&"my_system")` makes a stream for a name of your own. The streams start from a random seed, like Godot's global `randf()`, so nothing repeats unless you ask for it.

## Using it

```gdscript
if RandomStream.combat().chance(crit_chance):            # every chance is 0 to 1
    crit = true
if RandomStream.loot().chance(0.25):                     # 25 %
    drop_bonus()
var amount: int = RandomStream.loot().int_range(2, 5)    # 2, 3, 4 or 5
var target: Entity = RandomStream.behaviour().pick(enemies)
var index: int = RandomStream.world().weighted_index([1.0, 3.0, 0.0])   # 1 three times as often as 0, never 2
RandomStream.combat().shuffle(targets)
```

A roll that smooths out bad luck (a pity timer, a streak breaker, True PRD), a shuffle bag, dice or spaced points is a **random style**, a class of its own that rolls on the stream you give it: see [Random styles](/advanced/shared-systems/random-styles). (`luck_roll` and `LuckMode` were replaced by the chance styles on 2026-12-13.)

Chance **stats** follow the same scale: Critical Strike, Multistrike, Parry and Block Chance store `0.05` for a 5 % chance and show `5%` ([Chance stats](/basic/entity-stats/stats#chance-stats)), so `crit_chance` above can be the stat's value as it is.

| Function | What it does |
|---|---|
| `chance(p)` | True with a probability from 0 to 1 (0.25 is 25 %). 0 or less is never, 1 or more is always |
| `int_range(low, high)`, `float_range(low, high)` | Both ends included; ends given the wrong way round are swapped |
| `int_between(a, b)`, `float_between(a, b)` | The same, under the older names |
| `spread(value, variance)`, `jitter(amount)`, `jitter_xz(amount)` | value plus or minus up to variance; -amount to +amount; a ground offset within `amount`, round and evenly spread |
| `angle()`, `point_in_circle(radius)`, `direction_xz()` | 0 to TAU; an evenly spread point in a circle on the ground (the one helper for every random point in a circle); a ground direction of length 1 |
| `dice(count, sides)` | The sum of the dice |
| `pick(items, fallback)`, `pick_index(size)` | A random item (the fallback, or -1, when the list is empty) |
| `shuffle(array)` | Shuffles in place on the stream (`Array.shuffle()` uses Godot's global generator) |
| `weighted_index(weights)`, `weighted_pick(items, weights, fallback)` | A pick by weight through `rand_weighted`. Negative weights count as 0; -1 / the fallback when nothing has a weight |

### A function that takes a generator

Many toolkit functions take an optional generator (`LootTable.roll_drops({"rng": ...})`, `ItemGenerator.roll`, `SpawnTableDefinition.roll`, `WeatherTable.pick`). Write your own the same way:

```gdscript
func roll(rng: RandomNumberGenerator = null) -> int:
    return RandomStream.of(rng, RandomStream.LOOT).weighted_index(weights)
```

`RandomStream.of` gives the generator itself when it is a stream, the named stream when there is none, and for a plain `RandomNumberGenerator` a stream seeded from it (the same seed gives the same result).

`RandomStream.split(RandomStream.SPAWNS)` gives an object a generator of its own, seeded from the stream (spawners, crafting schools and ambient sounds do this).

## Seeding and saving

```gdscript
RandomStream.seed_all(1234)                       # every stream, now and later, from one number
var saved: Dictionary = RandomStream.save_states()   # {"combat": "8684680034543233", ...}: each state as text
# ... roll ...
RandomStream.load_states(saved)                   # the same rolls again
RandomStream.randomize_all()                      # back to random
```

This is for tests and for a game that wants rolls to repeat (a replay, or the same loot after reloading a save). ChronicleNode's save files do not store the states: add `save_states()` to your own save data if you want that. The states are written as text, because a JSON number would lose their last digits; `load_states` reads text or numbers.

Only give `load_states` (or `state`) values that came from `save_states` (or `state`): Godot's generator needs a state it made itself. Seed with `seed_all` for a number of your own.

## What does not use the streams

- **Ids** (database ids, item instance ids, dropped item ids) must never repeat, even when a test seeds the streams, so they use Godot's global generator.
- **Results seeded by their input** (terrain clutter placement, the garbled words of a language you do not speak) must be the same for the same input whatever happened before, so they make a generator seeded from the input.

## Writing a subclass

Two GDScript rules if you extend `RandomStream` (or `RandomNumberGenerator`) yourself:

- You cannot define a function with the name of an engine function (`func randf()` is a parse error).
- Inside the class, a bare `randf()` calls Godot's **global** generator. Write `self.randf()`.
