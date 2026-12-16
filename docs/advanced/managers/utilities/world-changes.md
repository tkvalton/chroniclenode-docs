<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldChanges

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What events changed in the world the party is in, through a save (finding S18 of the save audit). An event does its work once: after a load it does not run again, so what it set is saved here and put back.

## Description

Saved (the "world_changes" section of the world part):

- `weather`: the weather an event set for the world and for zones, and the intensity scale (WeatherSystem.to_save_data)
- `look`: the sky and the environment of the event layer, with the seconds a held one still holds (LookLayers.to_save_data)
- `sun`: a sun setup an event set (one that is not the world's own)
- `sound`: the music and ambience an event plays, and the state and intensity of the Dynamic Music (AudioManager.event_sound_to_save_data)

They are of the world the party is in: the next world starts without them, as in play. Not saved (yet): a screen look, the levels an event holds on the ground, looping effects an event made, a time slowdown an event holds (the Time session's), the active Time config (S20).

## Methods

| | |
|---|---|
| `Dictionary` | [save](#method-save)( `system_hub: GameHost.SystemHub` ) *static* |
| `void` | [restore](#method-restore)( `system_hub: GameHost.SystemHub, data: Dictionary` ) *static* |

## Method descriptions

### Dictionary save( system_hub: GameHost.SystemHub ) {#method-save}

The section of the save, built while saving (SaveLoadUtil._collect_sections)

### void restore( system_hub: GameHost.SystemHub, data: Dictionary ) {#method-restore}

Puts the section back, once the world, the party and the sound of the world are loaded (the end of SaveLoadUtil.restore_all_state_from_data)

