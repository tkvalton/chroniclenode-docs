<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SfxPlayerPool

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

The pools of players of the sound effects, taken out of AudioManager: 3D players for sounds at a place (hits, footsteps, voices), 2D players for sounds from nowhere and a few players of the interface bus. A sound takes a player that is free (the first one when all are busy: it is cut); a request for a 3D player is set up with its volume, pitch, reach, bus and the RemoteTransform3D that moves it with its owner. AudioManager makes the pool and passes the calls on (play_sfx_at_position, request_3d_audio_player ...), so the callers did not change.

## Description

**Sound variation.** Every sound of the pool can carry a variation, a kind and a list (SoundVariations.resolve says which variation it plays with: its own, its list's, its row's; none for dialogue, music and ambience, and for a sound with neither a kind nor a list). The pool changes the pitch and the volume of each play (SoundVariation.vary on the audio stream, a state per list: pitch = the sound's pitch x (1 + change), volume = its volume + change) and keeps the copies of one list under the variation's limit: a new copy over the limit stops the oldest copy of the same list (its owners hear "finished", as if it had ended). The pitch a player plays with is kept on it (meta "played_pitch"), so the time scale of the game multiplies it instead of replacing it (AudioManager.update_entity_sfx_time_scale). A 3D sound that starts during slow motion gets the time scale's factor at once (`time_factor`), and one that starts while the world's sounds are paused starts paused. (A 3D player hands its sound to the audio server on the next physics frame, and a pause asked before that is lost: pause_player keeps such a player muted and pauses it again each frame until the pause holds.) A paused player is busy: the pool does not take it for another sound.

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
| `bool` | [play_at_position](#method-play-at-position)( `audio: AudioStream, position: Vector3, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = ""` ) |
| `bool` | [play_global](#method-play-global)( `audio: AudioStream, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = ""` ) |
| `bool` | [play_ui](#method-play-ui)( `audio: AudioStream, volume_db: float, variation: SoundVariation = null, kind: String = "", list_key: String = ""` ) |
| `AudioStreamPlayer3D` | [request_3d_audio_player](#method-request-3d-audio-player)( `request: AudioPlayerRequest` ) |
| `bool` | [is_busy](#method-is-busy)( `player: Node` ) *static* |
| `void` | [pause_player](#method-pause-player)( `player: AudioStreamPlayer3D` ) |
| `void` | [stop_audio_from_requester](#method-stop-audio-from-requester)( `requester_id: String` ) |
| `void` | [return_3d_audio_player](#method-return-3d-audio-player)( `player: AudioStreamPlayer3D` ) |
| `Dictionary` | [vary_sound](#method-vary-sound)( `audio: AudioStream, volume_db: float, pitch_scale: float, variation: SoundVariation = null, kind: String = "", list_key: String = ""` ) |
| `Array` | [copies_of](#method-copies-of)( `list_key: String` ) |
| `void` | [set_played_pitch](#method-set-played-pitch)( `player: Node, pitch: float` ) *static* |
| `float` | [played_pitch_of](#method-played-pitch-of)( `player: Node` ) *static* |

## Constants

- `StringName` **PLAYED_PITCH_META** = `&"played_pitch"` - The meta of a player with the pitch it plays with, before the time scale of the game
- `StringName` **LIST_META** = `&"sound_list"` - The meta of a player with the list its copy counts in (only for a variation with a limit)
- `StringName` **REQUESTER_META** = `&"requester_id"` - The meta of a 3D player with the requester that asked for it (AudioPlayerRequest.requester_id), while it plays for it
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

### bool play_at_position( audio: AudioStream, position: Vector3, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "" ) {#method-play-at-position}

Play SFX at a 3D position. `variation`, `kind` and `list_key`: how it varies (see the top of the class); none of them = exactly as asked

### bool play_global( audio: AudioStream, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "" ) {#method-play-global}

Play SFX globally (2D). `variation`, `kind` and `list_key`: how it varies; none of them = exactly as asked

### bool play_ui( audio: AudioStream, volume_db: float, variation: SoundVariation = null, kind: String = "", list_key: String = "" ) {#method-play-ui}

Plays an interface sound on a player of the interface bus (`volume_db`: the volume of the interface sounds and the sound's own). Its pitch is 1, changed by its variation (the Interface row is Off by default)

### AudioStreamPlayer3D request_3d_audio_player( request: AudioPlayerRequest ) {#method-request-3d-audio-player}

Request a configured 3D audio player with automatic setup and RemoteTransform3D positioning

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

