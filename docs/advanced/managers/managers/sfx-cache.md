<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SfxCache

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The loaded gameplay sounds (abilities, footsteps, voices), taken out of AudioManager. The cache is a plain dictionary that AudioManager owns (`gameplay_sfx_cache`): category -&gt; type -&gt; [streams], "footsteps" -&gt; entity type -&gt; surface -&gt; movement -&gt; [streams], "voices" -&gt; entity type -&gt; voice -&gt; call -&gt; [streams]. This class fills it from the audio library (DatabaseAudio) and looks sounds up in it. A sound is picked with the pick of the sound variation it plays with (SoundVariations.pick_file: its own, its list's or its row's; one state per list of files).

## Methods

| | |
|---|---|
| `void` | [load_all](#method-load-all)( `cache: Dictionary` ) *static* |
| `void` | [load_footsteps](#method-load-footsteps)( `cache: Dictionary` ) *static* |
| `void` | [load_voices](#method-load-voices)( `cache: Dictionary` ) *static* |
| `AudioStream` | [find_sfx](#method-find-sfx)( `cache: Dictionary, category: String, type: String, variation: SoundVariation = null` ) *static* |
| `AudioStream` | [find_footstep](#method-find-footstep)( `cache: Dictionary, entity_type: String, surface: String, movement: String, variation: SoundVariation = null` ) *static* |
| `AudioStream` | [find_voice](#method-find-voice)( `cache: Dictionary, voice: String, action: String, variation: SoundVariation = null, state: Dictionary = {}` ) *static* |
| `bool` | [has_voice](#method-has-voice)( `cache: Dictionary, voice: String, action: String` ) *static* |

## Constants

- `Array[String]` **GAMEPLAY_CATEGORIES** = `["casting", "cast", "shoot", "impact", "status_effects", "spawns"]` - The categories of the audio library (DatabaseAudio.SFX_CATEGORIES) whose sounds load into the cache: the sounds of abilities and effects, and of spawns. The other categories load from the library when they play (AudioManager.get_sfx asks it); footsteps and voices have loaders of their own

## Method descriptions

### void load_all( cache: Dictionary ) {#method-load-all}

Loads every gameplay sound from the audio library into the cache

### void load_footsteps( cache: Dictionary ) {#method-load-footsteps}

Loads the footstep sounds into the cache

### void load_voices( cache: Dictionary ) {#method-load-voices}

Loads the voice sounds into the cache

### AudioStream find_sfx( cache: Dictionary, category: String, type: String, variation: SoundVariation = null ) {#method-find-sfx}

A random sound of a category and type, or null (`variation`: the sound's own, else the list's or the category's row)

### AudioStream find_footstep( cache: Dictionary, entity_type: String, surface: String, movement: String, variation: SoundVariation = null ) {#method-find-footstep}

A random footstep of an entity type, a surface and a movement, or null (`variation`: the sound's own, else the surface's list's or the Footsteps and motion row)

### AudioStream find_voice( cache: Dictionary, voice: String, action: String, variation: SoundVariation = null, state: Dictionary = &#123;&#125; ) {#method-find-voice}

A random sound of a call of a voice ("entity type/variant"), or null. It is picked with the variation the voice plays with (`variation`, else the voice's list's, else the Entity voices row), with the caller's `state` (one per entity and call)

### bool has_voice( cache: Dictionary, voice: String, action: String ) {#method-has-voice}

Does the voice have a sound for this call?

