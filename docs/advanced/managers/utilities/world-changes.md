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
- `screen`: the screen looks events put on, with the time a held one still holds (CameraLook.event_looks_to_save_data)
- `ground`: how wet and covered the ground is, what an event holds it at, and a tint an event gave (TerrainWeatherDriver.to_save_data)
- `vfx`: the looping effects events made at a place that are still there (Create VFX with a loop: note_event_vfx)
- `time_config`: a Time config an event set (one that is not the world's own; the clock itself is saved by the ChronoManager)

They are of the world the party is in: the next world starts without them, as in play. A time slowdown an event holds is saved by the time scale (TimeScale.to_save_data).

## Methods

| | |
|---|---|
| `void` | [note_event_vfx](#method-note-event-vfx)( `selection: VFXSelection, position: Vector3, nodes: Array` ) *static* |
| `void` | [forget_event_vfx](#method-forget-event-vfx)() *static* |
| `Dictionary` | [save](#method-save)( `system_hub: GameHost.SystemHub` ) *static* |
| `void` | [restore](#method-restore)( `system_hub: GameHost.SystemHub, data: Dictionary` ) *static* |

## Method descriptions

### void note_event_vfx( selection: VFXSelection, position: Vector3, nodes: Array ) {#method-note-event-vfx}

An event made an effect at a place (CreateVFXAction): a loop that is still there when the game is saved is made again after a load

### void forget_event_vfx() {#method-forget-event-vfx}

Forgets the effects events made (a new game, a world that unloads take them away)

### Dictionary save( system_hub: GameHost.SystemHub ) {#method-save}

The section of the save, built while saving (SaveLoadUtil._collect_sections)

### void restore( system_hub: GameHost.SystemHub, data: Dictionary ) {#method-restore}

Puts the section back, once the world, the party and the sound of the world are loaded (the end of SaveLoadUtil.restore_all_state_from_data)

