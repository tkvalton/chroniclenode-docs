# Sound variation

The same footstep, hit or grunt played a hundred times sounds mechanical. A **sound variation** changes every play a little: a little higher or lower, a little louder or quieter, a different file of the list, and never too many copies of one sound at once. It works on the sounds you already have; you do not need more files.

## What a variation sets

A sound variation is a [random style](/basic/types-and-groups/random-styles) of the **Sound** family. Its settings:

| Setting | What it does |
|---|---|
| **Pitch** ±% | Each play up to this much higher or lower. `6` = a little; `0` = always the sound's own pitch |
| **Volume** ±dB | Each play up to this many dB louder or quieter. `0` = always the sound's own volume |
| **Spread** | How the changes spread between the ends, a [value style](/basic/types-and-groups/random-styles#value-styles): Default = evenly; *Bell curve* = mostly near the sound's own |
| **Pick** | Which file of the list plays, a [pick style](/basic/types-and-groups/random-styles#pick-styles): Default = any file each time (the same may come twice in a row); *No repeats* = never the same file twice in a row; *Shuffle bag* = every file before any comes again |
| **At once** | How many copies of one list can play at once (`0` = no limit). A new one over the limit stops the oldest copy of the same list, so twenty hits in one second do not pile up |

A variation reads like "±6% pitch, ±2 dB, No repeats, 3 at once". The style **Off** changes nothing: the sound's own pitch and volume, any file, no limit.

The pitch and the volume of a [sound selection](/basic/audio/guides/how-audio-is-chosen) stay its base: the variation moves around them.

## Where a sound finds its variation

A sound uses the first of these that is set:

1. **Its own**: the **Variation** field of the sound selection window, under its volume and pitch.
2. **Its list**: the folder of the [Sound Library](/basic/audio/sound-library#sound-variation) it comes from (an SFX type such as *Impact / sword*, the footsteps of a surface, a voice of the [Entity Voices](/basic/audio/entity-voices)).
3. **The row of its kind** in **Game Settings > Gameplay Config > General > [Sound variation](/basic/game-settings/gameplay-config#sound-variation)**.

Each of these drop-downs has a **Default** item that says what it falls back to and what that plays, for example *Default (Impacts: Impact preset: ±8% pitch, ±2 dB, No repeats, 3 at once)*.

## The rows and the presets

| Row | The sounds of the library it covers | Default |
|---|---|---|
| **Footsteps and motion** | `motion`: footsteps, jumps, landings, swim strokes | *Footstep* |
| **Entity voices** | `entity_voices`: the grunts and shouts of a voice | *Voice* |
| **Impacts** | `impact` | *Impact* |
| **Effects and abilities** | `cast`, `casting`, `shoot`, `status_effects` | *Subtle* |
| **World** | `environmental`, `interactables`, `spawns`, `loop`, and any category you add | *Subtle* |
| **Interface** | `ui_sfx` | Off |

The presets come with ChronicleNode, in **Types & Groups > [Random Styles](/basic/types-and-groups/random-styles#presets)**:

| Preset | Pitch | Volume | Pick | At once |
|---|---|---|---|---|
| **Footstep** | ±6% | ±2 dB | No repeats | no limit |
| **Impact** | ±8% | ±2 dB | No repeats | 3 |
| **Voice** | ±2% | ±1 dB | No repeats | no limit |
| **Subtle** | ±3% | ±1 dB | No repeats | no limit |

Change a preset and every row that uses it changes. A row that you set to a style of its own, or to Off, no longer follows the preset. If you delete a preset, its rows keep playing the same numbers (built into the toolkit), and their Default says the preset is gone.

::: tip Exactly as before
Set every row to **Off** and every sound of the game plays exactly as it did before sound variation: the same files, the same pitch, the same volume.
:::

## Never varied

Voice lines and dialogue, music, ambience, music albums and the [Dynamic Music](/basic/audio/dynamic-music) are never varied: a voice line has no Variation field. A [3D sound](/basic/world/3d-sounds) placed in the world keeps its own **Pitch variation** and is not changed by the rows.

## Slow motion

When the game's time scale changes, the sounds of the world go lower or higher with it and come back to the pitch they play with, varied or not.

That counts for the sounds heard from nowhere too (Play Sfx Global): in slow motion they go lower, never below half their pitch, and the pause menu pauses them until it closes. Interface sounds never do, also one that Play SFX Global plays.

Spoken lines never do: voice lines, and an entity's [voice](/basic/audio/entity-voices) calls and barks (everything on the **Voice** bus) keep the pitch they play with in slow motion, under a Time Dilation and when their speaker is stopped. The pause menu still pauses them.

## Write your own variation

A variation is a GDScript class that extends `SoundVariation`. The editors find it by its `class_name`, as any [random style](/basic/types-and-groups/random-styles#write-your-own-style). Override what you need:

| Function | What it gives |
|---|---|
| `vary(rng, volume_db, pitch_scale, state) -> Dictionary` | `{"volume_db": ..., "pitch_scale": ...}` for one play, from the sound's own |
| `pick_index(rng, count, state) -> int` | Which of `count` files plays (`-1` = none) |
| `get_max_at_once() -> int` | Copies of one list at once (`0` = no limit) |
| `make_state()`, `make_pick_state()` | The memory of one list (for the spread and the pick) |
| `get_style_name()`, `describe()` | The name in the drop-down and the text of the readout |

```gdscript
class_name OctaveUpVariation extends SoundVariation
## Every play an octave higher, the first file of the list.

func get_style_name() -> String:
	return "Octave up"

func vary(_rng: RandomStream, volume_db: float, pitch_scale: float, _state: Dictionary) -> Dictionary:
	return {"volume_db": volume_db, "pitch_scale": pitch_scale * 2.0}

func pick_index(_rng: RandomStream, count: int, _state: Dictionary) -> int:
	return 0 if count > 0 else -1
```

From code, `AudioManager.play_sfx_at_position` and `play_sfx_global` take an optional variation, a kind (a category of the library or a row) and a list (`"sfx/impact/sword"`); `play_sfx_selection_at_position(selection, position)` and `play_sfx_selection_global(selection)` play a sound selection with its volume, pitch and variation. A sound with no kind and no list plays exactly as given.

## See also

- [Sound Library](/basic/audio/sound-library), [Entity Voices](/basic/audio/entity-voices), [How audio is chosen](/basic/audio/guides/how-audio-is-chosen).
- [Random styles](/basic/types-and-groups/random-styles), [Gameplay Config](/basic/game-settings/gameplay-config#sound-variation).
