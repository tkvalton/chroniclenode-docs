# Random styles: how they are built

A random style is a resource that says how a roll is made. The [Basic guide](/basic/types-and-groups/random-styles) lists the styles, where their fields are, the presets, and how to write a style of your own.

## The classes

Every style extends [RandomStyle](/advanced/shared-systems/random-styles/random-style), which extends [`DatabaseResource`](/advanced/data-and-database/database-classes/database-resource), so a style can be saved in the database as a preset (type `random_style`, `res://src/data/random_styles/<id>.tres`). A style chosen in a field is an inline sub-resource with id 0; a preset picked in a field is an external reference to the preset's file.

| Family base | Roll | Static helper (null style = the default) |
|---|---|---|
| [ChanceStyle](/advanced/shared-systems/random-styles/chance-style) | `roll(rng, chance, state) -> bool` | `ChanceStyle.roll_with(style, rng, chance, state)` = `rng.chance(chance)` |
| [PickStyle](/advanced/shared-systems/random-styles/pick-style) | `pick_index(rng, weights, state) -> int`, `pick(rng, items, weights, state, fallback)` | `PickStyle.pick_index_with(...)` = `rng.weighted_index(weights)` |
| [ValueStyle](/advanced/shared-systems/random-styles/value-style) | `roll(rng, low, high, state) -> float`, `roll_int(...) -> int` | `ValueStyle.roll_with` / `roll_int_with` = `rng.float_range` / `rng.int_range` |
| [PlacementStyle](/advanced/shared-systems/random-styles/placement-style) | `points(rng, count, radius, state)`, `next_point(rng, radius, state)`, `begin_batch(state)` | `PlacementStyle.points_with` / `next_point_with` = `rng.point_in_circle(radius)` |

With no style every helper takes exactly the draws of the plain [RandomStream](/advanced/shared-systems/random-numbers) function, so data that has no style rolls as it did before styles existed.

The caller always gives the stream: a style never picks one.

## State

A style keeps nothing: one preset can be used by every proc of the game. A style that must remember (a miss count, a shuffle bag, the last pick, the placed points) makes a plain Dictionary in `make_state()`, and the caller keeps one per user:

| Holder | Where the state is | The user |
|---|---|---|
| `RandomChanceCondition` | a [RandomStyleStates](/advanced/shared-systems/random-styles/random-style-states) | the argument the condition is evaluated for (an entity, a stat context's owner) |
| `LootEntry` | a `RandomStyleStates` | the looter |
| `LootTable` (pick style) | a `RandomStyleStates` | the looter |
| `SpawnTableDefinition` | a `RandomStyleStates` | the spawner |
| `ProcEffect`, `RandomChanceConditionalEffect`, `AreaRandomizeTargetEffect` | the effect instance's `custom_effect_data` | the effect instance |
| `AlbumCursor` | the cursor | the player of the album |
| `AudioComponent` (voices) | one state per call | the entity |
| `Spawner` | the spawner node | the spawner |

`RandomStyleStates.user_key(user)` is the same in every session for a character (`character:<id>`), a placed NPC (`npc:<id>`) and a resource of the project (its database class and id, or its path); any other object is its instance id; a text is itself, a number `#n`, `""` for none.

**Saved with the game.** A holder makes its states with itself and the name of the field: `var _pick_states := RandomStyleStates.new(self, "pick")`. Its key (`save_key()`) is the class, id and field of a database resource (`LootTable#7741/pick`) or the path of another resource and the field. The states of one key are kept in one place, so a holder made again, or a copy of it, has the same streaks. `RandomStyleStates.save_all()` gives every streak of a user whose key is text; the save puts a character's in the character's part and the others in the world part (see [Save and load](/advanced/save-and-load)). `load_all(saved)` runs first in a load and with `{}` in a new game. States made without a holder (`RandomStyleStates.new()`) are not saved: use that for what should start again each session.

## Discovery

[RandomStyles](/advanced/shared-systems/random-styles/random-styles)`.find_styles(family)` walks `ProjectSettings.get_global_class_list()`: every class whose chain of bases reaches the family base, that is not abstract and not a base itself, wherever its script is. The toolkit's styles come first, then the others by name. The list is cached; in the editor it is cleared when the script classes change (`EditorFileSystem.script_classes_updated`). `is_listed()` false hides a style from the drop-downs but not from `find_styles(family, true)`.

Other functions of `RandomStyles`: `family_of(value)`, `family_of_property(property_info)` (a property whose class is a family base), `presets(family)`, `create_preset(script, name)`, `inline_copy(preset)`, `users_of(preset)` (the data files under `res://src/data` that refer to the preset), `chance_style_from_legacy(values)`.

## The field

[RandomStyleField](/advanced/editor/factory/random-style-field) is a `ConfigField`: bind it to a resource and give the property and the family (`RandomStyleField.make(family, property, label)`, or `RandomStyleField.for_property(resource, property_info, label, on_changed)` from a generic form). It is used by the effect editor's generic panel, `ResourcePropertyForm`, the config editors (Gameplay Config), the Unique Object panel, the condition and encounter action windows, the loot line window, the spawn table and music album editors, and Godot's own Inspector (`RandomStyleInspectorPlugin`). A new exported property of a family type gets the field in any of these without more code.

## Data from before the styles

Before 2026-12-13 a chance with bad-luck protection was an enum (`rng_mode`: pure random, pity timer, streak breaker, weighted streak) with `pity_increase`, `max_pity_chance` / `pity_max_chance` and `max_failures` / `streak_max_failures` on `RandomChanceCondition`, `RandomChanceConditionalEffect` and `ProcEffect`, and `RandomStream.luck_roll`. A resource saved with those fields loads into an inline style with the same maths (pity timer: [PityTimerChance](/advanced/shared-systems/random-styles/pity-timer-chance); streak breaker: [StreakBreakerChance](/advanced/shared-systems/random-styles/streak-breaker-chance); weighted streak: a pity timer with **Guarantee after**), and `ProcEffect.success_chance` loads into `chance`. Saved again, the old names are gone. `luck_roll`, `luck_chance` and `LuckMode` were removed from `RandomStream`.

## Classes

<!-- classes:shared-systems/random-styles -->
| Class | What it is |
|---|---|
| [BellCurveValue](/advanced/shared-systems/random-styles/bell-curve-value) | A bell curve (normal distribution) over the range: the numbers near the centre come up most, the ends seldom. |
| [ChanceStyle](/advanced/shared-systems/random-styles/chance-style) | The family of the chance styles: how a chance from 0 to 1 becomes true or false. |
| [DiceValue](/advanced/shared-systems/random-styles/dice-value) | Dice: the sum of a number of dice plus a modifier ("2d6 + 1"). |
| [EvenCirclePlacement](/advanced/shared-systems/random-styles/even-circle-placement) | Each point anywhere in the circle, spread evenly over its area (the square root of a draw for the distance). |
| [FlatRangeValue](/advanced/shared-systems/random-styles/flat-range-value) | Every number of the range is as likely as any other (the default: a field with no style rolls this way). |
| [IndependentChance](/advanced/shared-systems/random-styles/independent-chance) | Each roll on its own: a 25 % chance is 25 % every time, whatever came before. |
| [NoRepeatPick](/advanced/shared-systems/random-styles/no-repeat-pick) | Never the same item as last time (or as the last few times), by weight otherwise. |
| [OffSoundVariation](/advanced/shared-systems/random-styles/off-sound-variation) | Off: the sound plays exactly as it is, as the toolkit played it before the sound variations: its own pitch and volume, any file of the list each time on its own (the same draw as before), no limit of copies. |
| [PickStyle](/advanced/shared-systems/random-styles/pick-style) | The family of the pick styles: which item of a list comes up. |
| [PityTimerChance](/advanced/shared-systems/random-styles/pity-timer-chance) | The chance grows by a step after each failure in a row, up to a cap, and goes back to the base chance after a success. |
| [PlacementStyle](/advanced/shared-systems/random-styles/placement-style) | The family of the placement styles: random points in a circle on the ground (y = 0) around the origin. |
| [PoissonDiskPlacement](/advanced/shared-systems/random-styles/poisson-disk-placement) | Points that keep a minimum spacing from the other points of their batch (Poisson-disk sampling by dart throwing): each point tries a number of places and takes the first that is far enough from the others. |
| [RandomStyle](/advanced/shared-systems/random-styles/random-style) | The base of the **random styles**: how a random roll is made, as a resource of its own. |
| [RandomStyles](/advanced/shared-systems/random-styles/random-styles) | Finds the random styles and their presets. |
| [RandomStyleStates](/advanced/shared-systems/random-styles/random-style-states) | The states of the users of one random style: &#123;user key: state Dictionary&#125;. |
| [ShuffleBagPick](/advanced/shared-systems/random-styles/shuffle-bag-pick) | A bag: every item goes in once, the picks take items out without putting them back, and the bag is filled again when it is empty. |
| [SoftHardPityChance](/advanced/shared-systems/random-styles/soft-hard-pity-chance) | The gacha style: the chance stays flat until the soft start, then grows by a step each roll, and the roll at the hard cap is always a success. |
| [SoundVariation](/advanced/shared-systems/random-styles/sound-variation) | The family of the **sound variations**, and its plain style (Varied): how a sound that plays again and again changes each time, so a footstep, a sword hit or a bark does not sound the same every time. |
| [StreakBreakerChance](/advanced/shared-systems/random-styles/streak-breaker-chance) | The chance stays the same, but after a number of failures in a row the next roll is a success for certain (it takes no draw). |
| [TruePrdChance](/advanced/shared-systems/random-styles/true-prd-chance) | True pseudo-random distribution (the Dota style): the roll after n failures in a row has the chance C x (n + 1), and C is worked out from the chance P so that the share of successes in the long run is P. |
| [UniformPick](/advanced/shared-systems/random-styles/uniform-pick) | Every item that can come up is as likely as the others: the weights only say whether an item can come up (above 0) or not. |
| [ValueStyle](/advanced/shared-systems/random-styles/value-style) | The family of the value styles: a random number. |
| [WeightedPick](/advanced/shared-systems/random-styles/weighted-pick) | An item by its weight: weight 3 comes up three times as often as weight 1. |
<!-- /classes -->
