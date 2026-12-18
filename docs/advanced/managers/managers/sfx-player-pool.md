<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SfxPlayerPool

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

The pools of players of the sound effects, taken out of AudioManager: 3D players for sounds at a place (hits, footsteps, voices), 2D players for sounds from nowhere and a few players of the interface bus. A sound takes a player that is free (the first one when all are busy: it is cut); a request for a 3D player is set up with its volume, pitch, reach, bus and the RemoteTransform3D that moves it with its owner. AudioManager makes the pool and passes the calls on (play_sfx_at_position, request_3d_audio_player ...), so the callers did not change.

## Description

**Sound variation.** Every sound of the pool can carry a variation, a kind and a list (SoundVariations.resolve says which variation it plays with: its own, its list's, its row's; none for dialogue, music and ambience, and for a sound with neither a kind nor a list). The pool changes the pitch and the volume of each play (SoundVariation.vary on the audio stream, a state per list: pitch = the sound's pitch x (1 + change), volume = its volume + change) and keeps the copies of one list under the variation's limit: a new copy over the limit stops the oldest copy of the same list (its owners hear "finished", as if it had ended). The pitch a player plays with is kept on it (meta "played_pitch"), so the time scale of the game multiplies it instead of replacing it (AudioManager.update_entity_sfx_time_scale). A 3D sound that starts during slow motion gets the time scale's factor at once (`time_factor`), and one that starts while the world's sounds are paused starts paused. (A 3D player hands its sound to the audio server on the next physics frame, and a pause asked before that is lost: pause_player keeps such a player muted and pauses it again each frame until the pause holds.) A paused player is busy: the pool does not take it for another sound.

**An entity's own sounds follow its own time** (2026-12-16). A 3D sound that an entity makes itself (its footsteps, the sounds of its casts: AudioPlayerRequest.sound_owner, which AudioComponent sets) plays at the world's speed times the entity's local time, the factor its animation runs at (LocalTime, ANIMATION channel: Time Dilation, a Time Zone, the party's Player speed in slow motion of a time style), never below TimeScale.MIN_SOUND_PITCH and never above 1 (a haste does not make it squeak). An entity stopped at 0 has its own sounds paused until it moves again. Hit-stops are left out (a hit-stop leaves the sounds alone). Sounds at a target (impacts, the sounds of effects on a target) and the world's sounds follow the world only. See own_sound_factor; AudioComponent asks again (refresh_time) when the entity's local time changes, the AudioManager when the world's does. **At a place and from nowhere** (2026-12-17): a sound an entity makes that is not played through its AudioComponent can carry its owner too (`sound_owner` of play_at_position and play_global; AudioManager.play_sfx_at_position, play_sfx_global and their selection forms): it follows the same rule, at once and on every change of the owner's local time (the pool listens to it: refresh_owned_by) and of the world's. Without an owner a sound at a place or from nowhere is the world's. An owner that is not an entity has no time of its own. The Spawn Sound action at an entity uses it. **The world's sounds from nowhere follow the world's time** (2026-12-18). A 2D sound of the pool that no entity owns (play_global: the Play SFX Global action, a sound of a speech with no speaker) takes the same factor as the world's 3D sounds (`time_factor`): its pitch goes down with the scale, never below TimeScale.MIN_SOUND_PITCH; a request that keeps the sounds keeps it; it is paused under a Pause request (or a request that pauses the sounds) and plays on after it; one already playing follows every change (refresh_2d_time). An interface sound played as a 2D sound (`interface`: a UISFXSelection of the Play SFX Global action) keeps no time, as the interface sounds of their own players: never pitched, never paused by a Pause request. The interface players and the AudioManager's narrator line are not of this pool's 2D players and keep no time. The AudioManager's pause_all_audio (a cinematic, a cutscene) pauses the 2D sounds that play (pause_all_2d): a change of time never plays them on, and resume_all_2d puts the time back on them (still paused while a Pause request lives). **The 3D sounds the same** (2026-12-18): pause_all_3d pauses the 3D sounds that play (the pool's, spoken lines among them, and the AmbientSounds the AudioManager passes) and holds them: no change of the world's time, of an owner's time or the pause menu plays them on (refresh_time gives them their pitch only). resume_all_3d gives them back to the time: they play on at the time of now, or stay paused while the world's sounds are (a Pause request). A sound started meanwhile follows the time as any. **The sounds of a cast keep to the cast** (2026-12-17). The sounds of an entity's ability (its casting or channel sound, its on-cast sound or swing: AudioPlayerRequest.of_cast, which AudioComponent.play_effect sets for an own sound) follow the time of the cast, as its animation does: the same factor without the party's Player speed source (TimeScaleExtras.PLAYER_SPEED_KEY), since casts stay on game time. When the style's Player speed also covers casts and attacks (the source is on the Actions channel too) the cast is sped up, and its sounds follow the player speed with it. Footsteps and motion sounds keep the player speed.

**Spoken lines are never pitched** (2026-12-16, decision 7 of the time scale plan: music, interface sounds and dialogue are never pitched). A 3D player on the Voice bus (VOICE_BUS: a voice line of a conversation or at a place, an entity's voice calls and barks, the voice sound of an ability) plays at its own pitch whatever the world's time or its speaker's: no slow motion, Time Dilation or Player speed changes it, and a stopped speaker does not pause it. Only the world's pause pauses it (its sounds at 0), as it pauses every sound of the pool. A narrator's line (AudioManager.play_voice_global) is 2D and never touched.

## Variables

| | | |
|---|---|---|
| `Array[AudioStreamPlayer3D]` | [sfx_3d_players](#var-sfx-3d-players) | `[]      # For positional SFX` |
| `float` | [time_factor](#var-time-factor) | `1.0` |
| `Array[AudioStreamPlayer]` | [sfx_2d_players](#var-sfx-2d-players) | `[]` |
| `Array[AudioStreamPlayer]` | [ui_audio_players](#var-ui-audio-players) | `[]` |

## Methods

| | |
|---|---|
| `void` | [create](#method-create)( `ui_volume_db: float` ) |
| `AudioStreamPlayer3D` | [get_available_3d_player](#method-get-available-3d-player)() |
| `AudioStreamPlayer` | [get_available_2d_player](#method-get-available-2d-player)() |
| `AudioStreamPlayer` | [get_available_ui_player](#method-get-available-ui-player)() |
| `bool` | [play_at_position](#method-play-at-position)( `audio: AudioStream, position: Vector3, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", sound_owner: Node = null` ) |
| `bool` | [play_global](#method-play-global)( `audio: AudioStream, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", sound_owner: Node = null, interface: bool = false` ) |
| `bool` | [play_ui](#method-play-ui)( `audio: AudioStream, volume_db: float, variation: SoundVariation = null, kind: String = "", list_key: String = ""` ) |
| `AudioStreamPlayer3D` | [request_3d_audio_player](#method-request-3d-audio-player)( `request: AudioPlayerRequest` ) |
| `void` | [refresh_time](#method-refresh-time)( `player: Node` ) |
| `void` | [set_sound_owner](#method-set-sound-owner)( `player: Node, sound_owner: Node` ) |
| `void` | [refresh_owned_by](#method-refresh-owned-by)( `owner_id: int` ) |
| `void` | [refresh_2d_time](#method-refresh-2d-time)() |
| `void` | [pause_all_2d](#method-pause-all-2d)() |
| `void` | [resume_all_2d](#method-resume-all-2d)() |
| `void` | [pause_all_3d](#method-pause-all-3d)( `others: Array = []` ) |
| `void` | [resume_all_3d](#method-resume-all-3d)() |
| `float` | [factor_for](#method-factor-for)( `player: Node` ) |
| `float` | [own_sound_factor](#method-own-sound-factor)( `entity: Entity, world_factor: float, of_cast: bool = false` ) *static* |
| `Array` | [cast_time_prefixes](#method-cast-time-prefixes)( `entity: Entity` ) *static* |
| `bool` | [is_voice](#method-is-voice)( `player: Node` ) *static* |
| `bool` | [is_busy](#method-is-busy)( `player: Node` ) *static* |
| `void` | [pause_player](#method-pause-player)( `player: AudioStreamPlayer3D` ) |
| `void` | [stop_audio_from_requester](#method-stop-audio-from-requester)( `requester_id: String` ) |
| `void` | [return_3d_audio_player](#method-return-3d-audio-player)( `player: AudioStreamPlayer3D` ) |
| `Dictionary` | [vary_sound](#method-vary-sound)( `audio: AudioStream, volume_db: float, pitch_scale: float, variation: SoundVariation = null, kind: String = "", list_key: String = ""` ) |
| `Array` | [copies_of](#method-copies-of)( `list_key: String` ) |
| `void` | [set_played_pitch](#method-set-played-pitch)( `player: Node, pitch: float` ) *static* |
| `float` | [played_pitch_of](#method-played-pitch-of)( `player: Node` ) *static* |

## Constants

- `StringName` **VOICE_BUS** = `&"Voice"` - The bus of spoken lines: a 3D player on it is never pitched by time (see the top of the class)
- `StringName` **PLAYED_PITCH_META** = `&"played_pitch"` - The meta of a player with the pitch it plays with, before the time scale of the game
- `StringName` **LIST_META** = `&"sound_list"` - The meta of a player with the list its copy counts in (only for a variation with a limit)
- `StringName` **REQUESTER_META** = `&"requester_id"` - The meta of a 3D player with the requester that asked for it (AudioPlayerRequest.requester_id), while it plays for it
- `StringName` **OWNER_META** = `&"sound_owner"` - The meta of a 3D player with the entity whose own sound it plays (its instance id; AudioPlayerRequest.sound_owner): its pitch follows that entity's local time too
- `StringName` **CAST_META** = `&"sound_of_cast"` - The meta of a 3D player whose sound is of a cast (AudioPlayerRequest.of_cast): it leaves the Player speed out unless that covers casts (see the top of the class)
- `StringName` **INTERFACE_META** = `&"interface_sound"` - The meta of a 2D player that plays an interface sound (play_global's `interface`): it keeps no time (see the top of the class)
- `Array[String]` **SILENT_TIME_PREFIXES** = `["hitstop:", "hitstop_look:"]` - The sources of an entity's local time that its sounds leave out: the hit-stops (HitStopReactor's keys "hitstop:&lt;number&gt;"; its "hitstop_look:" keys are on effects, never on an entity, and are left out all the same)
- `StringName` **PAUSE_VOLUME_META** = `&"volume_before_pause"` - The meta of a 3D player waiting for its pause to hold, with the volume it is muted from
- `float` **MUTED_DB** = `-80.0` - The volume of a player while its pause waits to hold
- `int` **SFX_3D_POOL_SIZE** = `50`
- `int` **SFX_2D_POOL_SIZE** = `20`
- `int` **UI_AUDIO_POOL_SIZE** = `5`

## Variable descriptions

### Array[AudioStreamPlayer3D] sfx_3d_players = []      # For positional SFX {#var-sfx-3d-players}

*No description yet.*

### float time_factor = 1.0 {#var-time-factor}

What the pitch of a 3D sound that starts now is multiplied by: the factor of the time scale's sounds rule (AudioManager.update_entity_sfx_time_scale sets it). 0 = the sounds of the world are paused: a new one starts paused

### Array[AudioStreamPlayer] sfx_2d_players = [] {#var-sfx-2d-players}

For UI/global SFX

### Array[AudioStreamPlayer] ui_audio_players = [] {#var-ui-audio-players}

Dedicated UI audio players

## Method descriptions

### void create( ui_volume_db: float ) {#method-create}

Makes the players. `ui_volume_db` is the volume of the interface players

### AudioStreamPlayer3D get_available_3d_player() {#method-get-available-3d-player}

Get available 3D audio player from pool

### AudioStreamPlayer get_available_2d_player() {#method-get-available-2d-player}

Get available 2D audio player from pool

### AudioStreamPlayer get_available_ui_player() {#method-get-available-ui-player}

Get available UI audio player from pool

### bool play_at_position( audio: AudioStream, position: Vector3, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", sound_owner: Node = null ) {#method-play-at-position}

Play SFX at a 3D position. `variation`, `kind` and `list_key`: how it varies (see the top of the class); none of them = exactly as asked `sound_owner`: the entity whose own sound this is (it follows its time, see the top of the class); null = a sound of the world

### bool play_global( audio: AudioStream, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", sound_owner: Node = null, interface: bool = false ) {#method-play-global}

Play SFX globally (2D). `variation`, `kind` and `list_key`: how it varies; none of them = exactly as asked `sound_owner`: the entity whose own sound this is (it follows its time, see the top of the class); null = a sound of the world (it follows the world's time) `interface`: an interface sound (a UISFXSelection, the ui_sfx category): it keeps no time

### bool play_ui( audio: AudioStream, volume_db: float, variation: SoundVariation = null, kind: String = "", list_key: String = "" ) {#method-play-ui}

Plays an interface sound on a player of the interface bus (`volume_db`: the volume of the interface sounds and the sound's own). Its pitch is 1, changed by its variation (the Interface row is Off by default)

### AudioStreamPlayer3D request_3d_audio_player( request: AudioPlayerRequest ) {#method-request-3d-audio-player}

Request a configured 3D audio player with automatic setup and RemoteTransform3D positioning

### void refresh_time( player: Node ) {#method-refresh-time}

Puts a 3D player's time on it now: its pitch at its played pitch times factor_for, or paused at 0 (and playing again when the factor is back above 0). The AudioManager calls it for every 3D player when the world's time changes, an AudioComponent for its sounds when its entity's local time changes

### void set_sound_owner( player: Node, sound_owner: Node ) {#method-set-sound-owner}

Makes the sound of a player of the pool (or of a sound spawned in the world) the own sound of `sound_owner`: an entity, whose local time it follows from now (refresh_time puts it on); anything else, or null, makes it a sound of the world

### void refresh_owned_by( owner_id: int ) {#method-refresh-owned-by}

Puts the time on every sound that is the own sound of the entity with the instance id `owner_id`: the 3D players (and spawned sounds) and the 2D players

### void refresh_2d_time() {#method-refresh-2d-time}

Puts the time on every 2D player (the world's sounds from nowhere and the entities' own; the AudioManager calls it when the world's time changes)

### void pause_all_2d() {#method-pause-all-2d}

Pauses the 2D players that play (AudioManager.pause_all_audio: a cinematic, a cutscene). The free ones stay free, for the sounds played meanwhile; a change of time does not play the paused ones on (_refresh_2d)

### void resume_all_2d() {#method-resume-all-2d}

Lets the 2D players go that pause_all_2d paused (AudioManager.resume_all_audio): each plays on at the time of now, or stays paused while the world's sounds are (a Pause request)

### void pause_all_3d( others: Array = [] ) {#method-pause-all-3d}

Pauses the 3D players of the pool that play and the `others` (the AmbientSounds of the world) that play, and holds them (AudioManager.pause_all_audio: a cinematic, a cutscene): a change of time does not play them on (refresh_time). The free ones stay free, for the sounds played meanwhile

### void resume_all_3d() {#method-resume-all-3d}

Lets go of the 3D players pause_all_3d held (AudioManager.resume_all_audio): each plays on at the time of now (refresh_time), or stays paused while the world's sounds are (a Pause request) or its entity is stopped. The others are left to the time as they are

### float factor_for( player: Node ) {#method-factor-for}

What the pitch of a player's sound (3D or 2D) is multiplied by now (0 = paused): the time scale's factor (time_factor); for an entity's own sound (OWNER_META), the factor of that entity's own time on top (own_sound_factor); for a spoken line (is_voice) 1, or 0 while the world's sounds are paused; for an interface sound from nowhere (INTERFACE_META) always 1

### float own_sound_factor( entity: Entity, world_factor: float, of_cast: bool = false ) {#method-own-sound-factor}

The factor of the pitch of an entity's own sound, from the world's (`world_factor`: the factor of the time scale's sounds rule, 0 when they are paused) and the entity's local time (its ANIMATION factor without its hit-stops, SILENT_TIME_PREFIXES). At 1 (or with no entity) it is the world's factor, exactly as any sound of the world. Stopped at 0 it is 0: its sounds pause, and play on when it moves again. Otherwise it is the speed of the world's sounds (the scale while they follow it, 1 while a request keeps them) times its factor, between TimeScale.MIN_SOUND_PITCH and 1: at a scale of 0.3 a party member with Player speed 60 % (factor 2) sounds at 0.6, a target of a Time Dilation of 0.5 at 0.5, a haste of 2 at 1. `of_cast`: a sound of its cast, which also leaves out the Player speed source unless it covers the Actions channel (cast_time_prefixes): the party's cast at 0.3 sounds at the world's 0.5, not 0.6

### Array cast_time_prefixes( entity: Entity ) {#method-cast-time-prefixes}

The sources a sound of an entity's cast leaves out: the hit-stops and, unless it also covers casts and attacks (the Actions channel), the Player speed

### bool is_voice( player: Node ) {#method-is-voice}

Does a player speak a line (it plays on the Voice bus, 3D or 2D)? Its pitch never follows time (see the top of the class)

### bool is_busy( player: Node ) {#method-is-busy}

Is a player busy: playing, about to play, or paused (a paused player reads as not playing)

### void pause_player( player: AudioStreamPlayer3D ) {#method-pause-player}

Pauses a 3D player, also one whose sound starts on the next physics frame (its pause would be lost): that one is muted and paused again each frame until the pause holds, then its volume comes back. It is let go when the world's sounds play again (time_factor above 0) or it stops

### void stop_audio_from_requester( requester_id: String ) {#method-stop-audio-from-requester}

Stop all audio from a specific requester (for exclusive playback)

### void return_3d_audio_player( player: AudioStreamPlayer3D ) {#method-return-3d-audio-player}

Manual cleanup for a specific player (when stopping mid-playback)

### Dictionary vary_sound( audio: AudioStream, volume_db: float, pitch_scale: float, variation: SoundVariation = null, kind: String = "", list_key: String = "" ) {#method-vary-sound}

How a sound plays: &#123;"volume_db", "pitch_scale", "variation" (the one it plays with, null = exact), "copies_key" (the list its copy counts in, "" = no limit), "max_at_once"&#125;. Rolls on the audio stream with the state of the list (a sound without a list: of its file)

### Array copies_of( list_key: String ) {#method-copies-of}

The players that play a copy of a list now, oldest first

### void set_played_pitch( player: Node, pitch: float ) {#method-set-played-pitch}

Keeps the pitch a player plays with (before the time scale of the game)

### float played_pitch_of( player: Node ) {#method-played-pitch-of}

The pitch a player plays with before the time scale of the game: the one kept, else its pitch now (kept from now on)

