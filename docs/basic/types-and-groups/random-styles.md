# Random styles

A **random style** says *how* a random roll is made. A 25 % chance can be rolled fresh every time, or it can get likelier after each miss so a player never waits too long. A loot line can come up by its weight, or from a shuffled bag so every line drops once before any drops twice. A random amount can be even, mostly in the middle, or a roll of dice. Random places can fall anywhere in a circle, or keep a distance apart. A repeated sound can vary a little in pitch and volume each time it plays.

Every place in the editors that rolls something a designer cares about has a **style field**. Leave it on **Default** and the roll works as it always did. Pick a style to change how it feels, without changing the numbers.

## The five families

| Family | What it rolls | Styles that come with ChronicleNode | Default |
|---|---|---|---|
| **Chance** | Yes or no, for a chance from 0 to 1 | Independent, True PRD, Pity timer, Streak breaker, Soft and hard pity | Independent |
| **Pick** | Which item of a list | Uniform, Weighted, Shuffle bag, No repeats | Weighted (by the weights of the list) |
| **Value** | A number between a least and a most | Flat range, Bell curve, Dice | Flat range |
| **Placement** | Points in a circle on the ground | Even circle, Poisson-disk spacing | Even circle |
| **Sound** | The pitch and volume of one play of a sound, which file of its list plays, and how many copies of one list play at once | Off, Varied | The setting of the sound's list, else the row of its kind: see [Sound variation](/basic/audio/sound-variation) |

### Chance styles

| Style | What it does | Settings |
|---|---|---|
| **Independent** | Each roll on its own: the chance is the same every time. Long runs of misses can happen | None |
| **True PRD** | The "pseudo-random distribution" of many action games: the first roll is less likely than the chance, each miss raises it by a fixed step, a hit starts it again. Over many rolls it comes up exactly as often as the chance, but misses and hits come in short, even runs | None: the step is worked out from the chance |
| **Pity timer** | Each miss adds a step to the chance, up to a cap. A hit starts it again. The cap only limits how far pity raises the chance: it never lowers a chance above it | **Step**, **Cap**, **Guarantee after** (certain after this many misses in a row; 0 = never) |
| **Streak breaker** | The chance stays the same, but after a number of misses in a row the next roll is certain | **Guarantee after** |
| **Soft and hard pity** | The gacha rule: the chance stays flat until the **soft start** roll, then grows by a step each roll, and the roll at the **hard cap** is certain | **Soft start**, **Step**, **Hard cap** |

Under a chance style the field shows the **real average chance**: how often the roll comes up over many rolls, for the chance of the same line. A 10 % chance with a pity timer of +5 % a miss comes up about 22 % of the time; a True PRD chance comes up exactly as often as its chance. It also says the longest run of misses there can be (for the styles that have one).

### Pick styles

| Style | What it does |
|---|---|
| **Uniform** | Every item that can come up is as likely as the others, whatever the weights |
| **Weighted** | By weight: an item of weight 3 comes up three times as often as an item of weight 1 |
| **Shuffle bag** | Every item once (or once per point of weight, with **Copies by weight**) before any comes again, like drawing cards and shuffling the deck when it is empty. **No repeat across refill** keeps the last card of a deck from being the first of the next |
| **No repeats** | Never the item of the last pick (or the last few: **Avoid last**). **Weight decay** makes a picked item rarer for a while; **Recovery** is how fast it comes back |

### Value styles

| Style | What it does | Settings |
|---|---|---|
| **Flat range** | Every number from the least to the most is as likely | None |
| **Bell curve** | Mostly the middle, rarely the ends, never outside the range | **Center** (0 = the least, 1 = the most), **Spread** |
| **Dice** | A roll of dice, like `2d6 + 1`: the dice make their own range, the least and most of the line are not used (unless **Clamp to range** is on) | **Count**, **Sides**, **Modifier**, **Roll mode** (normal, advantage: the better of two rolls, disadvantage: the worse), **Exploding** (a top face rolls again and adds), **Keep highest** (4d6 keep the highest 3) |

### Placement styles

| Style | What it does | Settings |
|---|---|---|
| **Even circle** | Anywhere in the circle, spread evenly over its area | None |
| **Poisson-disk spacing** | The points of one batch (a group, a drop) keep a least distance apart. When the circle is too small it still places every point, as far from the others as it can | **Min spacing** (metres), **Attempts**, **Memory** (how many of the last points a spawner keeps apart from) |

## Where the fields are

| Field | Family | Where |
|---|---|---|
| **Chance style** of a proc effect (on hit, on crit, on kill, ...) | Chance | Abilities & Effects > Effects, under the chance |
| **Chance style** of the Random chance effect | Chance | Abilities & Effects > Effects |
| **Chance style** of the Random chance condition | Chance | Any condition list (events, dialogue, quests), the condition window of behaviours and scripts |
| **Chance style** of a loot line | Chance | Items > Loot Tables, the window of a line |
| **Pick style**, **Item count style** of a loot table; **Quantity style** of a loot line | Pick, Value | Items > Loot Tables; an inline loot table (an NPC's loot rules) has the same, with **Chance style** and **Quantity style** of a line under its **Styles** button |
| **Pick style** of a spawn table; **Spread together**, **Spread amount** of a line | Pick, Value | Entities > Spawn Tables |
| **Pick style** of a music album (True random and Weighted orders) | Pick | Audio > Music Albums |
| **Sound variation** rows (Footsteps and motion, Entity voices, Impacts, Effects and abilities, World, Interface) | Sound | Game Settings > Gameplay Config > General > Sound variation |
| **Placement style** of a spawner (Volume mode, round shape) | Placement | The Unique Object panel of the spawner |
| **Scatter style** of a group formation | Placement | The encounter reactions of a placed NPC group |
| **Placement style** of the Area: random targets effect | Placement | Abilities & Effects > Effects |
| **Dropped items placement style** | Placement | Game Settings > Gameplay Config > Items & Inventory > Dropped Items |
| **Chance Style** of a stat's trigger (critical strike, multistrike, dodge, parry, block); the **Crit PRD** preset is made for the critical strike (the demo's Critical Strike Chance uses it) | Chance | Entity Stats, the stat's Calculation Trigger Effect, under "How much" |
| **Hit chance style**, **Glancing chance style** | Chance | Game Settings > Gameplay Config > Combat > Hit Rules |
| **Weapon damage style** (a weapon hit between its least and most damage) | Value | Game Settings > Gameplay Config > Combat > Damage Results |
| **Durability loss chance style** | Chance | Game Settings > Gameplay Config > Items & Inventory > Durability |
| **Death item loss chance style** | Chance | Game Settings > Gameplay Config > Combat > Death & Revival |
| **Voiceline pick style** (a random voiceline of a character) | Pick | Game Settings > Gameplay Config > General > Voices |
| **Sound variation** of a list of sounds (an SFX type, the footsteps of a surface, a voice); **Variation** of a sound selection | Sound | Audio > Sound Library; Audio > Entity Voices; the sound selection window |
| **Reflect chance style** of an Ability Reflect effect; **Base success chance style** of a lockpick or pickpocket effect | Chance | Abilities & Effects > Effects |
| **Spread style** of an amount (damage, healing, stat modifier effects) | Value | Abilities & Effects > Effects, the amount |
| **Apply chance style** of a damage type | Chance | Types & Groups > Damage Types |
| **Pick style** of a weather table; **Time spread** of a line | Pick, Value | World Configs > Weather Tables |
| **Respawn style** of a spawner | Value | The Unique Object panel of the spawner |
| **Spread level** of an NPC line | Value | Entities > Spawn Tables |
| **Spread style** of the Spawn From Table action | Placement | The event window |
| **Gap spread** of a music album; **Pause spread** of a looping track of a sound source | Value | Audio > Music Albums; any music or ambience field (worlds, zones, weathers) |
| **Delay style**, **Pitch style** of a 3D sound; **Delay style** of the Spawn Sound action | Value | The Unique Object panel of the sound; the event window |
| **Skill-up chance style** of a craft school (skill-ups mode); **Extra output style**, **Materials back style** of a specialization | Chance | Items > Craft Schools |

The style is remembered **per user**: each player keeps their own pity count on a loot line, each spawner its own shuffle bag, each NPC its own last bark, each attacker its own crit streak, each zone its own weather bag, each crafter its own skill-up streak. One style can be shared by every line of the game and nobody's luck leaks into anyone else's.

The counts are saved with the game: after loading, each character's pity count on a loot line is where it was, and so is each placed NPC's. A character's counts go with the character (its part of the save). A new game starts every count again, and so does loading a save made before the counts were saved. Counts of things that are made again each session (a spawned NPC, a projectile) start again after a load.

## Presets

A style chosen in a field belongs to that field: its settings are kept there. To use the same style in many places, make a **preset** in **Types & Groups > Random Styles**:

1. Click **New** and choose the family and the style (for example *Chance > True PRD*).
2. Name it (`Crit PRD`), write what it is for, and set its settings. For a chance preset, **Try a chance** shows the real average for any chance.
3. In any style field, pick the preset in the drop-down (it is listed under **Presets**).

A field that picks a preset **refers** to it: change the preset and every field that uses it changes. **Used by** lists them. To change one place only, click **Copy here to change it** in the field: it gets a copy with its own settings.

ChronicleNode ships four **Sound** presets, used by the rows of [Sound variation](/basic/audio/sound-variation#the-rows-and-the-presets) by default: **Footstep**, **Impact**, **Voice** and **Subtle**. The demo project has three more presets: **Crit PRD** (True PRD for critical strikes and procs; the Critical Strike Chance stat's trigger uses it), **Rare drop pity** (a pity timer for rare loot lines) and **Bark no-repeat** (an NPC never says the same line twice in a row).

## Example: a rare drop that never takes too long

1. Open the loot table of the boss in **Items > Loot Tables** and open the line of the rare sword.
2. Set **Chance** to `0.02` (2 %).
3. In **Chance style** pick **Pity timer**, with **Step** `0.01` and **Guarantee after** `60`.
4. The field shows the real average chance (about 8.8 %) and that no player misses more than 60 times in a row. Each player who loots the boss keeps their own count.

## Write your own style

A style is a GDScript class that extends one of the four family bases. The editors find it by its `class_name`, wherever the script is in the project: it appears in every style field of its family and in **New** of the Random Styles tab. Its exported variables are its settings, drawn by the field.

The family bases and what to override:

| Base | Override | The caller gives |
|---|---|---|
| `ChanceStyle` | `roll(rng, chance, state) -> bool`, or only `chance_after(chance, failures)` and `is_guaranteed(chance, failures)` for a style that counts misses | the chance (0 to 1) |
| `PickStyle` | `pick_index(rng, weights, state) -> int` (-1 when nothing can come up; a weight of 0 cannot come up now) | the weights of the whole list |
| `ValueStyle` | `roll(rng, low, high, state) -> float` and `roll_int(rng, low, high, state) -> int` | the least and the most |
| `PlacementStyle` | `next_point(rng, radius, state) -> Vector3` (and `begin_batch(state)` if it remembers points) | the radius |

Rules:

- Roll only on the `rng` you are given (a [RandomStream](/advanced/shared-systems/random-numbers)). The caller chooses the stream, so tests can seed it.
- Keep nothing in the style itself: one style is shared by many users. What a style must remember goes in the `state` Dictionary, made by `make_state()`. The caller keeps one state per user and gives it back on each roll. Read it with defaults (`state.get("count", 0)`), because a state can be empty.
- Give it a name and a one-line description (`get_style_name()`, `get_style_description()`), and `describe()` for a short text with the settings.
- `is_listed()` returning false keeps a style out of the drop-downs (for a style only your code uses).

A full example: a chance that rests for a few rolls after a success, and that is certain after a number of misses.

```gdscript
@tool
class_name CooldownChance extends ChanceStyle
## A chance that rests after a success: the next rolls cannot succeed for a while, then it is the plain chance again.

## How many rolls after a success cannot succeed
@export_range(0, 20, 1) var rest_rolls: int = 2
## Certain after this many failures in a row (0 = never)
@export_range(0, 100, 1) var guarantee_after: int = 0


func get_style_name() -> String:
	return "Cooldown chance"


func get_style_description() -> String:
	return "After a success the chance rests for a few rolls, then it is the plain chance again."


func make_state() -> Dictionary:
	return {"rest": 0, "failures": 0}


func roll(rng: RandomStream, chance: float, state: Dictionary) -> bool:
	var rest: int = int(state.get("rest", 0))
	if rest > 0:
		# (a resting roll fails without a draw and does not count toward the guarantee)
		state["rest"] = rest - 1
		return false
	var failures: int = int(state.get("failures", 0))
	var success: bool = (guarantee_after > 0 and failures >= guarantee_after) or rng.chance(chance)
	state["failures"] = 0 if success else failures + 1
	if success:
		state["rest"] = rest_rolls
	return success


## What the next roll's chance is (the editor and tooltips use it)
func current_chance(chance: float, state: Dictionary) -> float:
	if int(state.get("rest", 0)) > 0:
		return 0.0
	return 1.0 if guarantee_after > 0 and int(state.get("failures", 0)) >= guarantee_after else chance


## The long-run share of successes, for the readout under the field: one over the rolls of a whole cycle (the rest, then the rolls to a success)
func average_chance(chance: float) -> float:
	var expected_rolls: float = 0.0
	var no_success_yet: float = 1.0
	var limit: int = guarantee_after if guarantee_after > 0 else 100000
	for i: int in limit:
		expected_rolls += no_success_yet
		no_success_yet *= 1.0 - clampf(chance, 0.0, 1.0)
		if no_success_yet < 1e-12:
			break
	if guarantee_after > 0:
		expected_rolls += no_success_yet   # the certain roll
	return 1.0 / (expected_rolls + rest_rolls) if expected_rolls > 0.0 else 0.0


## The longest run of failures there can be (-1 = no limit), for the readout
func longest_streak(_chance: float) -> int:
	return rest_rolls + guarantee_after if guarantee_after > 0 else -1


func describe() -> String:
	return "Cooldown chance (rests %d rolls)" % rest_rolls
```

Save it anywhere in the project. The chance style fields now offer **Cooldown chance**, with **Rest rolls** and **Guarantee after** as its settings. The real average chance under the field comes from `average_chance(chance)` and `longest_streak(chance)`. The base class works them out from `chance_after` and `is_guaranteed`, so a style that only overrides those two gets them for free; a style that overrides `roll` (like this one) gives its own, as above.

To roll a style from your own code, use the family's static helper, which falls back to the default when the field is empty:

```gdscript
@export var chance: float = 0.25
@export var chance_style: ChanceStyle
var _states: RandomStyleStates = RandomStyleStates.new()   # one state per user

func try_proc(user: Node) -> bool:
    return ChanceStyle.roll_with(chance_style, RandomStream.combat(), chance, _states.state_for(user, chance_style))
```

`PickStyle.pick_index_with`, `ValueStyle.roll_int_with` and `PlacementStyle.points_with` do the same for the other families. With no style they roll exactly as the plain `RandomStream` functions do.

## See also

- [Random numbers](/advanced/shared-systems/random-numbers): the streams the styles roll on
- [Random styles: how they are built](/advanced/shared-systems/random-styles)
