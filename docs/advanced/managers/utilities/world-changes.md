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
- `time_config`: a Time config an event set (one that is not the world's own; the clock itself is saved by the ChronoManager)

They are of the world the party is in: the next world starts without them, as in play. A time slowdown an event holds is saved by the time scale (TimeScale.to_save_data).

The looping effects and the looping sounds events made (Create VFX with a loop, Spawn Sound with Loop) are part of what their world remembers, as its doors are: they are in the world's own state (world_to_save_data / restore_world, WorldContainer), so a Persistent world makes them again when the party comes back and an Instance world starts over without them. What was stopped meanwhile, or whose object or NPC is gone, is not made again.

Each remembers which action of which event made it (source_of). When that action runs again (an event that repeats on every visit) its new one takes the place of the old one, as a sound with a name does. Two actions with the same effect have two, and one at another place is another one.

## Methods

| | |
|---|---|
| `void` | [note_event_vfx](#method-note-event-vfx)( `system_hub: GameHost.SystemHub, selection: VFXSelection, position: Vector3, nodes: Array, source: String` ) *static* |
| `void` | [note_event_sound](#method-note-event-sound)( `action: SpawnSoundAction, node: AmbientSound, source: String` ) *static* |
| `String` | [source_of](#method-source-of)( `action: EventAction` ) *static* |
| `void` | [forget_event_vfx](#method-forget-event-vfx)() *static* |
| `void` | [end_event_vfx](#method-end-event-vfx)( `system_hub: GameHost.SystemHub` ) *static* |
| `Dictionary` | [world_to_save_data](#method-world-to-save-data)() *static* |
| `void` | [restore_world](#method-restore-world)( `system_hub: GameHost.SystemHub, data: Dictionary` ) *static* |
| `Dictionary` | [save](#method-save)( `system_hub: GameHost.SystemHub` ) *static* |
| `void` | [restore](#method-restore)( `system_hub: GameHost.SystemHub, data: Dictionary` ) *static* |

## Method descriptions

### void note_event_vfx( system_hub: GameHost.SystemHub, selection: VFXSelection, position: Vector3, nodes: Array, source: String ) {#method-note-event-vfx}

An event made an effect at a place (CreateVFXAction): a loop that is still there when the game is saved is made again after a load. The one the same action made there before ends

### void note_event_sound( action: SpawnSoundAction, node: AmbientSound, source: String ) {#method-note-event-sound}

An event started a looping sound (SpawnSoundAction). The one the same action started at the same place before ends

### String source_of( action: EventAction ) {#method-source-of}

Which action of which event, quest or quest line this is, in words that hold through a save: "event 12/actions/0", "event -5/..." for the local event 5 of the world. The same action of the same event has the same after a load, when the events are new copies. "" when nobody holds it (an action made by a script): it is then no other's

### void forget_event_vfx() {#method-forget-event-vfx}

Forgets the effects events made (a new game, a world that unloads take them away)

### void end_event_vfx( system_hub: GameHost.SystemHub ) {#method-end-event-vfx}

The world is left: the looping effects and sounds events made in it stop (they are no part of the next world; its own state keeps them, world_to_save_data)

### Dictionary world_to_save_data() {#method-world-to-save-data}

What the world the party is in remembers of them (part of its state, WorldContainer)

### void restore_world( system_hub: GameHost.SystemHub, data: Dictionary ) {#method-restore-world}

Makes them again, once the objects of the world are back

### Dictionary save( system_hub: GameHost.SystemHub ) {#method-save}

The section of the save, built while saving (SaveLoadUtil._collect_sections)

### void restore( system_hub: GameHost.SystemHub, data: Dictionary ) {#method-restore}

Puts the section back, once the world, the party and the sound of the world are loaded (the end of SaveLoadUtil.restore_all_state_from_data)

