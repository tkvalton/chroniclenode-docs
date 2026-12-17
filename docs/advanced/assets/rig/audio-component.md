<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AudioComponent

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

AudioComponent - Unified audio playback system for entities and interactables Handles motion sounds, entity voice sounds, voicelines, and effect sounds using AudioManager's pooled system.

## Description

This component creates RemoteTransform3D nodes to position audio in 3D space, then borrows AudioStreamPlayer3D instances from AudioManager's pools.

Features:

- Motion audio (footsteps) - uses SFX bus
- Entity voice audio (combat barks: attack, hit, pain) - uses Voice bus, requires entity setup
- Voiceline audio (dialogue) - uses Voice bus, works with any character name, single player tracked
- Effect audio (impacts, spells, etc.) - uses SFX bus
- Automatic cleanup and return of audio players
- Support for exclusive playback and fade effects
- The entity's own sounds (footsteps, effect sounds played with `own`: its casts) follow its local time (SfxPlayerPool.own_sound_factor)

The entity's own sounds follow its local time: slowed by a Time Dilation or a Time Zone, paused while it is stopped, faster with the party's Player speed in slow motion (never above normal pitch); its hit-stops are left out. The sounds of its casts keep to the cast: the Player speed counts for them only when the style's Player speed also covers casts and attacks; its footsteps and motion sounds keep the Player speed. The sounds of effects on it as a target follow only the world's time. What it says (its voice calls and barks, its voice lines: the Voice bus) is never pitched by time, the world's or its own (SfxPlayerPool.VOICE_BUS); the world's pause pauses it.

## Variables

| | | |
|---|---|---|
| `Array[RemoteTransform3D]` | [motion_remotes](#var-motion-remotes) | `[]` |
| `Array[RemoteTransform3D]` | [voice_remotes](#var-voice-remotes) | `[]` |
| `Array[RemoteTransform3D]` | [effect_remotes](#var-effect-remotes) | `[]` |
| `RemoteTransform3D` | [voiceline_remote](#var-voiceline-remote) | `null` |
| `AudioStreamPlayer3D` | [active_voiceline_player](#var-active-voiceline-player) | `null` |
| `Dictionary` | [active_players](#var-active-players) | `{}  # player -> {remote: RemoteTransform3D, requester_id:...` |
| `Dictionary` | [active_exclusive_effects](#var-active-exclusive-effects) | `{}  # sound_path -> player` |
| `String` | [entity_type](#var-entity-type) | `""` |
| `String` | [voice_type](#var-voice-type) | `""` |
| `bool` | [hit_audio_on_cooldown](#var-hit-audio-on-cooldown) | `false` |
| `AudioManager` | [audio_manager](#var-audio-manager) |  |
| `ChronoManager` | [chrono_manager](#var-chrono-manager) |  |

## Methods

| | |
|---|---|
| `void` | [setup_for_entity](#method-setup-for-entity)( `owning_entity: Entity` ) |
| `void` | [setup_for_interactable](#method-setup-for-interactable)() |
| `bool` | [play_motion_audio](#method-play-motion-audio)( `surface: String, movement: String, variation: SoundVariation = null` ) |
| `bool` | [play_entity_voice_audio](#method-play-entity-voice-audio)( `action: String, volume: float = -5.0, pitch: float = 1.0, variation: SoundVariation = null` ) |
| `bool` | [play_voice_call](#method-play-voice-call)( `call_name: String, volume: float = -10.0, pitch: float = 1.0, ability: bool = false, variation: SoundVariation = null` ) |
| `String` | [resolve_voice_call](#method-resolve-voice-call)( `call_name: String` ) |
| `bool` | [play_voiceline_audio](#method-play-voiceline-audio)( `character_name: String, file_name: String = "", volume: float = -5.0, speaker_name: String = ""` ) |
| `void` | [stop_voice_line_audio](#method-stop-voice-line-audio)() |
| `bool` | [play_hit_voice](#method-play-hit-voice)() |
| `bool` | [play_hit_long_voice](#method-play-hit-long-voice)() |
| `bool` | [play_hit_reaction_voice](#method-play-hit-reaction-voice)( `heavy: bool` ) |
| `bool` | [play_pain_voice](#method-play-pain-voice)() |
| `bool` | [play_death_voice](#method-play-death-voice)() |
| `bool` | [play_trigger_voice](#method-play-trigger-voice)( `record: TriggerRecord` ) |
| `bool` | [play_aggro_voice](#method-play-aggro-voice)() |
| `bool` | [play_jump_start_voice](#method-play-jump-start-voice)() |
| `bool` | [play_jump_end_voice](#method-play-jump-end-voice)() |
| `bool` | [play_sound_stream](#method-play-sound-stream)( `stream: AudioStream, volume_db: float = 0.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", own: bool = false` ) |
| `bool` | [play_selection_stream](#method-play-selection-stream)( `selection: SFXSelection, stream: AudioStream, volume_modifier: float = 0.0, own: bool = false` ) |
| `bool` | [play_effect](#method-play-effect)( `sound: AudioStream, exclusive: bool = false, volume_db: float = 0.0, pitch_scale: float = 1.0, max_distance: float = 20.0, unit_size: float = 10.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", own: bool = false` ) |
| `bool` | [play_sfx_selection](#method-play-sfx-selection)( `sfx_selection: SFXSelection, volume_modifier: float = 0.0` ) |
| `bool` | [stop_effect](#method-stop-effect)( `sound: AudioStream` ) |
| `void` | [stop_all_audio](#method-stop-all-audio)() |

## Constants

- `int` **MOTION_REMOTE_COUNT** = `4      # For footsteps (left/right foot)` - Number of RemoteTransform3D nodes to create for different audio types
- `int` **VOICE_REMOTE_COUNT** = `4` - For voice lines and combat sounds
- `int` **EFFECT_REMOTE_COUNT** = `4` - For various effects

## Variable descriptions

### Array[RemoteTransform3D] motion_remotes = [] {#var-motion-remotes}

The remote transforms the footstep sounds play from.

### Array[RemoteTransform3D] voice_remotes = [] {#var-voice-remotes}

The remote transforms the voice sounds play from.

### Array[RemoteTransform3D] effect_remotes = [] {#var-effect-remotes}

The remote transforms the effect sounds play from.

### RemoteTransform3D voiceline_remote = null {#var-voiceline-remote}

Dedicated voiceline remote and tracking

### AudioStreamPlayer3D active_voiceline_player = null {#var-active-voiceline-player}

The player of the voice line that plays now.

### Dictionary active_players =   # player -&gt; remote: RemoteTransform3D, requester_id: Strin {#var-active-players}

Track which audio players are currently in use

### Dictionary active_exclusive_effects =   # sound_path -&gt; player {#var-active-exclusive-effects}

Track exclusive effect sounds to prevent duplicates

### String entity_type = "" {#var-entity-type}

The kind of entity, for its footsteps (humanoid ...).

### String voice_type = "" {#var-voice-type}

The voice of the entity.

### bool hit_audio_on_cooldown = false {#var-hit-audio-on-cooldown}

True while the hit sound waits before it can play again.

### AudioManager audio_manager {#var-audio-manager}

SystemManager refs

### ChronoManager chrono_manager {#var-chrono-manager}

The manager of timers.

## Method descriptions

### void setup_for_entity( owning_entity: Entity ) {#method-setup-for-entity}

Setup for Entity usage - configures entity-specific audio properties

### void setup_for_interactable() {#method-setup-for-interactable}

Setup for Interactable usage - no entity-specific configuration needed

### bool play_motion_audio( surface: String, movement: String, variation: SoundVariation = null ) {#method-play-motion-audio}

Play a motion sound (footsteps, etc.) - Entity only. It varies as the footsteps of the surface (`variation`: its own; else the setting of the list "footsteps/&lt;entity type&gt;/&lt;surface&gt;", else the Footsteps and motion row)

### bool play_entity_voice_audio( action: String, volume: float = -5.0, pitch: float = 1.0, variation: SoundVariation = null ) {#method-play-entity-voice-audio}

Play an entity voice sound (combat barks: attack, hit, pain, etc.) Requires entity_type and voice_type to be set via setup_for_entity(). It varies as the voice (`variation`: its own; else the setting of the voice's list "voices/&lt;entity type&gt;/&lt;voice&gt;", else the Entity voices row)

### bool play_voice_call( call_name: String, volume: float = -10.0, pitch: float = 1.0, ability: bool = false, variation: SoundVariation = null ) {#method-play-voice-call}

Plays a voice call by its name (see VoiceCalls): the call, its older names and the calls it falls back to, the first one the voice has files for. A voice that has none of them is silent (no warning: a voice without a dodge sound is allowed; the Entity Voices editor lists what is missing). `ability` true: a voice sound of an ability, whose name no voice need have, warns when nothing is found

### String resolve_voice_call( call_name: String ) {#method-resolve-voice-call}

The folder of the voice that a call plays: the call, its older name or the call it falls back to, whichever the voice has files for first. "" when the voice has none of them

### bool play_voiceline_audio( character_name: String, file_name: String = "", volume: float = -5.0, speaker_name: String = "" ) {#method-play-voiceline-audio}

Play a voiceline (dialogue) for a specific character Can get random voiceline or specific file by name Only one voiceline can play at a time - automatically stops previous voiceline

### void stop_voice_line_audio() {#method-stop-voice-line-audio}

Stop all voice line audio from this component

### bool play_hit_voice() {#method-play-hit-voice}

Play a hit sound with cooldown

### bool play_hit_long_voice() {#method-play-hit-long-voice}

Play a heavy hit sound with cooldown (a voice without one uses the hit sound)

### bool play_hit_reaction_voice( heavy: bool ) {#method-play-hit-reaction-voice}

The sound of being hit: the heavy one for a hit that takes a quarter of the health at once, else the light one. One a second at most

### bool play_pain_voice() {#method-play-pain-voice}

Play a pain sound with cooldown

### bool play_death_voice() {#method-play-death-voice}

The sound of dying (a voice without one uses Pain, then Hit)

### bool play_trigger_voice( record: TriggerRecord ) {#method-play-trigger-voice}

The voice call of a trigger that fired on the entity (a dodge, a parry, a block, a critical strike ... any trigger with "Has a voice call"): the call is named by its slot, a voice without it uses the call the trigger falls back to. One every half second per trigger at most

### bool play_aggro_voice() {#method-play-aggro-voice}

The sound of starting a fight (one every eight seconds at most)

### bool play_jump_start_voice() {#method-play-jump-start-voice}

Play a jump start voice

### bool play_jump_end_voice() {#method-play-jump-end-voice}

Play a jump end voice

### bool play_sound_stream( stream: AudioStream, volume_db: float = 0.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", own: bool = false ) {#method-play-sound-stream}

Plays a sound stream where this object is (doors and containers use this name). `variation`, `kind` and `list_key`: how it varies (none: exactly as given)

### bool play_selection_stream( selection: SFXSelection, stream: AudioStream, volume_modifier: float = 0.0, own: bool = false ) {#method-play-selection-stream}

Plays the file a sound selection already picked where this object is (doors, chests, switches, traps, the on-cast sound of an ability), at the selection's volume (plus `volume_modifier`), pitch and reach (`max_distance`, `unit_size`), varied as the selection (its own variation, else its list's, else the row of its kind). With no selection: the stream at `volume_modifier` dB and pitch 1, exactly as given, with play_sound_stream's reach (20 m, unit size 10). `own`: a sound of the entity's own (the on-cast sound of its ability), whose pitch follows its local time (see play_effect)

### bool play_effect( sound: AudioStream, exclusive: bool = false, volume_db: float = 0.0, pitch_scale: float = 1.0, max_distance: float = 20.0, unit_size: float = 10.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", own: bool = false ) {#method-play-effect}

Play an effect sound with various options. `variation`, `kind` (a category of the library or a row) and `list_key`: how it varies (none: exactly as given). `own`: a sound the entity makes itself (its cast, its swing), whose pitch follows its local time as its cast does (without the party's Player speed unless that covers casts and attacks: SfxPlayerPool.own_sound_factor); false (the sound of an effect on this entity as a target, an interactable's sound): the world's time only

### bool play_sfx_selection( sfx_selection: SFXSelection, volume_modifier: float = 0.0 ) {#method-play-sfx-selection}

Play an SFX selection (for interactables), varied as the selection (its own variation, else its list's, else the row of its kind)

### bool stop_effect( sound: AudioStream ) {#method-stop-effect}

Stop a specific effect sound

### void stop_all_audio() {#method-stop-all-audio}

Stop all audio from this component

