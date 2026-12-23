<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AudioManager

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Centralized audio system managing music, ambience, and sound effects with pooled players and phased initialization for fast startup.

## Description

PHASED INITIALIZATION:

- Phase 1 (_init): Makes the players and pools for fast startup
- Phase 2 (initialize_gameplay): Loads all gameplay audio when entering game

AUDIO SYSTEMS:

- Music: Dual-player crossfading system for seamless transitions
- Ambience: Separate crossfading for environmental soundscapes
- SFX: Pooled 3D/2D audio players for positional and global sounds
- Sound sources: the music and ambience come from layers (menu, world, zone, weather, shelter, event) that hold a track or a Music Album (SoundLayers, SoundSource, SoundAlbum)

SOUND EFFECTS:

- Cache (SfxCache): the sounds of abilities and spawns (SfxCache.GAMEPLAY_CATEGORIES), footsteps and voices, loaded by initialize_gameplay()
- 3D audio: Positional sound with entity attachment support
- Requests: an AudioPlayerRequest (volume, pitch, reach, bus, a RemoteTransform3D to follow, a requester for exclusive playback) for request_3d_audio_player()
- Automatic pooling: Players return to pool when finished

USAGE:

- Startup: _init() runs automatically
- Gameplay: Call initialize_gameplay() when entering game
- Music: setup_audio_for_state("main_menu" ...) for a menu, start_world_sound(world) for a world; zones, weather and events set their layers
- SFX by name: play_sfx_at_position_by_name(category, type, position) / play_sfx_global_by_name(category, type) pick a file of a folder of the library and play it varied as its list and category
- get_sfx(category, type) gives the picked file only: play_sfx_at_position() / play_sfx_global() play it exactly as given unless they get its kind (the category) and list (SoundVariations.sfx_list_key(category, type))
- A sound selection: play_sfx_selection_at_position() / play_sfx_selection_global() (its volume, pitch and variation)
- Sound variation: the play calls take an optional variation, kind and list (SoundVariations.resolve: the sound's own, its list's, its row's); a raw stream with none of them plays exactly as given. Dialogue (voice lines), music and ambience are never varied. See docs/systems/sound-variation.md
- 3D Audio: make an AudioPlayerRequest and call request_3d_audio_player() (the player follows the request's RemoteTransform3D)

VOLUME CONTROL: Separate volume controls via setters: music_volume_db, ambience_volume_db, ui_sfx_volume_db

## Variables

| | | |
|---|---|---|
| `Dictionary` | [gameplay_sfx_cache](#var-gameplay-sfx-cache) | `{}` |
| `SfxPlayerPool` | [sfx_pool](#var-sfx-pool) |  |
| `Array[AudioStreamPlayer3D]` | [sfx_3d_players](#var-sfx-3d-players) |  |
| `Array[AudioStreamPlayer]` | [sfx_2d_players](#var-sfx-2d-players) |  |
| `Array[AudioStreamPlayer]` | [ui_audio_players](#var-ui-audio-players) |  |
| `AudioStreamPlayer                    # Music player A (for crossfading)` | [music_player_a](#var-music-player-a) |  |
| `AudioStreamPlayer` | [music_player_b](#var-music-player-b) |  |
| `AudioStreamPlayer` | [ambience_player_a](#var-ambience-player-a) |  |
| `AudioStreamPlayer` | [ambience_player_b](#var-ambience-player-b) |  |
| `DynamicMusicPlayer` | [dynamic_player](#var-dynamic-player) |  |
| `AudioStreamPlayer` | [active_music_player](#var-active-music-player) |  |
| `AudioStreamPlayer` | [active_ambience_player](#var-active-ambience-player) |  |
| `Tween` | [music_crossfade_tween](#var-music-crossfade-tween) |  |
| `Tween` | [ambience_crossfade_tween](#var-ambience-crossfade-tween) |  |
| `SoundLayers` | [sound_layers](#var-sound-layers) | `SoundLayers.new()` |
| `SoundLayers` | [combat_layers](#var-combat-layers) | `SoundLayers.new()` |
| `bool` | [party_in_combat](#var-party-in-combat) | `false` |
| `bool` | [is_night](#var-is-night) | `false` |
| `bool` | [ui_sfx_initialized](#var-ui-sfx-initialized) | `false` |
| `bool` | [gameplay_sfx_initialized](#var-gameplay-sfx-initialized) | `false` |
| `bool` | [world_audio_initialized](#var-world-audio-initialized) | `false` |
| `bool` | [in_combat](#var-in-combat) | `false` |
| `String` | [current_game_state](#var-current-game-state) | `"main_menu"` |
| `float` | [music_volume_db](#var-music-volume-db) | `0.0 : set = set_music_volume` |
| `float` | [ambience_volume_db](#var-ambience-volume-db) | `0.0 : set = set_ambience_volume` |
| `float` | [ui_sfx_volume_db](#var-ui-sfx-volume-db) | `-10.0 : set = set_ui_sfx_volume` |
| `Dictionary` | [spawned_sounds](#var-spawned-sounds) | `{}` |

## Methods

| | |
|---|---|
| `void` | [initialize_gameplay](#method-initialize-gameplay)() |
| `void` | [set_music_volume](#method-set-music-volume)( `value: float` ) |
| `void` | [set_ambience_volume](#method-set-ambience-volume)( `value: float` ) |
| `void` | [set_ui_sfx_volume](#method-set-ui-sfx-volume)( `value: float` ) |
| `AudioStreamPlayer` | [get_inactive_music_player](#method-get-inactive-music-player)() |
| `AudioStreamPlayer` | [get_inactive_ambience_player](#method-get-inactive-ambience-player)() |
| `void` | [crossfade_music](#method-crossfade-music)( `new_track: AudioStream, target_volume_db: float, fade_duration: float = FADE_DURATION` ) |
| `void` | [crossfade_ambience](#method-crossfade-ambience)( `new_track: AudioStream, target_volume_db: float, fade_duration: float = FADE_DURATION` ) |
| `void` | [switch_music_immediate](#method-switch-music-immediate)( `new_track: AudioStream, target_volume_db: float` ) |
| `void` | [switch_ambience_immediate](#method-switch-ambience-immediate)( `new_track: AudioStream, target_volume_db: float` ) |
| `void` | [play_music](#method-play-music)( `use_crossfade: bool = true, fade_duration: float = FADE_DURATION` ) |
| `void` | [play_ambience](#method-play-ambience)( `use_crossfade: bool = true, fade_duration: float = FADE_DURATION` ) |
| `void` | [fade_stop_music](#method-fade-stop-music)( `fade_duration: float = FADE_DURATION` ) |
| `void` | [fade_stop_ambience](#method-fade-stop-ambience)( `fade_duration: float = FADE_DURATION` ) |
| `void` | [stop_music](#method-stop-music)() |
| `void` | [stop_ambience](#method-stop-ambience)() |
| `void` | [set_sound_layer](#method-set-sound-layer)( `layer: SoundLayers.Layer, music_tracks: PackedStringArray, ambience_tracks: PackedStringArray, music_db: float = 0.0, ambience_db: float = 0.0, fade_duration: float = FADE_DURATION, loop: bool = true` ) |
| `void` | [clear_sound_layers](#method-clear-sound-layers)() |
| `void` | [set_sound_channel](#method-set-sound-channel)( `layer: SoundLayers.Layer, channel: StringName, tracks: PackedStringArray, volume_db: float = 0.0, fade_duration: float = FADE_DURATION, loop: bool = true` ) |
| `void` | [clear_sound_channel](#method-clear-sound-channel)( `layer: SoundLayers.Layer, channel: StringName, fade_duration: float = FADE_DURATION` ) |
| `void` | [clear_sound_layer](#method-clear-sound-layer)( `layer: SoundLayers.Layer, fade_duration: float = FADE_DURATION` ) |
| `void` | [drop_event_track](#method-drop-event-track)( `channel: StringName` ) |
| `AmbientSound` | [spawn_sound](#method-spawn-sound)( `parent: Node, audio: AudioStream, world_position: Vector3, sound_name: String = "", loop: bool = true` ) |
| `bool` | [stop_sound](#method-stop-sound)( `sound_name: String, fade_seconds: float = 1.0` ) |
| `void` | [start_world_sound](#method-start-world-sound)( `world_data: WorldData` ) |
| `void` | [preload_tracks](#method-preload-tracks)( `paths: PackedStringArray` ) |
| `void` | [set_party_in_combat](#method-set-party-in-combat)( `value: bool` ) |
| `void` | [connect_time](#method-connect-time)( `chrono: ChronoManager, sun: WorldSun` ) |
| `void` | [refresh_time_of_day](#method-refresh-time-of-day)( `instant: bool = false` ) |
| `void` | [set_night](#method-set-night)( `night: bool, instant: bool = false` ) |
| `void` | [connect_party](#method-connect-party)( `party: PartyManager` ) |
| `void` | [set_sound_sources](#method-set-sound-sources)( `layer: SoundLayers.Layer, music: SoundSource, ambience: SoundSource, fade_duration: float = -1.0, ambience_gain_db: float = 0.0` ) |
| `void` | [set_combat_source](#method-set-combat-source)( `layer: SoundLayers.Layer, source: SoundSource, fade_duration: float = -1.0` ) |
| `void` | [set_sound_source_channel](#method-set-sound-source-channel)( `layer: SoundLayers.Layer, channel: StringName, source: SoundSource, fade_duration: float = -1.0` ) |
| `void` | [clear_combat_layers](#method-clear-combat-layers)() |
| `bool` | [set_music_state](#method-set-music-state)( `state_name: String, dynamic_id: int = 0` ) |
| `void` | [set_music_intensity](#method-set-music-intensity)( `value: float, instant: bool = false` ) |
| `Dictionary` | [event_sound_to_save_data](#method-event-sound-to-save-data)() |
| `void` | [event_sound_from_save_data](#method-event-sound-from-save-data)( `data: Dictionary` ) |
| `bool` | [play_stinger](#method-play-stinger)( `stinger_name: String, dynamic_id: int = 0` ) |
| `void` | [combat_music_start](#method-combat-music-start)() |
| `void` | [combat_music_end](#method-combat-music-end)() |
| `void` | [setup_audio_for_state](#method-setup-audio-for-state)( `game_state: String, world_id: String = "", play_now: bool = true` ) |
| `SoundSource` | [get_menu_source](#method-get-menu-source)( `game_state: String` ) |
| `void` | [switch_to_pause_menu](#method-switch-to-pause-menu)() |
| `bool` | [is_pause_menu_music_on](#method-is-pause-menu-music-on)() |
| `void` | [return_from_pause_menu](#method-return-from-pause-menu)() |
| `String` | [get_ui_sound_name](#method-get-ui-sound-name)( `sound: UISound` ) *static* |
| `AudioStreamPlayer` | [get_available_ui_player](#method-get-available-ui-player)() |
| `bool` | [play_ui_sound](#method-play-ui-sound)( `sound: UISound, volume_modifier: float = 0.0` ) |
| `bool` | [play_ui_effect](#method-play-ui-effect)( `display_name: String, volume_modifier: float = 0.0, variation: SoundVariation = null` ) |
| `Array[String]` | [get_available_ui_sfx_types](#method-get-available-ui-sfx-types)() |
| `AudioStreamPlayer3D` | [get_available_3d_player](#method-get-available-3d-player)() |
| `AudioStreamPlayer` | [get_available_2d_player](#method-get-available-2d-player)() |
| `AudioStreamPlayer3D` | [request_3d_audio_player](#method-request-3d-audio-player)( `request: AudioPlayerRequest` ) |
| `void` | [stop_audio_from_requester](#method-stop-audio-from-requester)( `requester_id: String` ) |
| `void` | [return_3d_audio_player](#method-return-3d-audio-player)( `player: AudioStreamPlayer3D` ) |
| `AudioStream` | [get_sfx](#method-get-sfx)( `category: String, type: String, variation: SoundVariation = null` ) |
| `bool` | [has_voice](#method-has-voice)( `voice: String, action: String` ) |
| `AudioStream` | [get_footstep](#method-get-footstep)( `entity_type: String, surface: String, movement: String, variation: SoundVariation = null` ) |
| `AudioStream` | [get_voice](#method-get-voice)( `voice: String, action: String, pick_state: Dictionary = {}, variation: SoundVariation = null` ) |
| `bool` | [play_sfx_at_position](#method-play-sfx-at-position)( `audio: AudioStream, position: Vector3, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", sound_owner: Node = null` ) |
| `bool` | [play_sfx_selection_at_position](#method-play-sfx-selection-at-position)( `selection: SFXSelection, position: Vector3, stream: AudioStream = null, sound_owner: Node = null` ) |
| `bool` | [play_sfx_selection_global](#method-play-sfx-selection-global)( `selection: SFXSelection, stream: AudioStream = null, sound_owner: Node = null` ) |
| `bool` | [play_voice_global](#method-play-voice-global)( `audio: AudioStream, volume_db: float = 0.0` ) |
| `void` | [stop_voice_global](#method-stop-voice-global)() |
| `bool` | [play_voice_selection_global](#method-play-voice-selection-global)( `hub: GameHost.SystemHub, selection: SFXSelection` ) |
| `bool` | [play_voice_selection_at_position](#method-play-voice-selection-at-position)( `hub: GameHost.SystemHub, selection: SFXSelection, position: Vector3` ) |
| `bool` | [play_sfx_global](#method-play-sfx-global)( `audio: AudioStream, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", sound_owner: Node = null` ) |
| `void` | [set_sound_owner](#method-set-sound-owner)( `sound: AudioStreamPlayer3D, sound_owner: Node` ) |
| `bool` | [play_sfx_at_position_by_name](#method-play-sfx-at-position-by-name)( `category: String, type: String, position: Vector3, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null` ) |
| `bool` | [play_sfx_global_by_name](#method-play-sfx-global-by-name)( `category: String, type: String, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null` ) |
| `void` | [update_entity_sfx_time_scale](#method-update-entity-sfx-time-scale)( `time_scale: float` ) |
| `void` | [refresh_sfx_time](#method-refresh-sfx-time)( `audio_player: AudioStreamPlayer3D` ) |
| `void` | [stop_all_audio](#method-stop-all-audio)() |
| `void` | [pause_all_audio](#method-pause-all-audio)() |
| `void` | [resume_all_audio](#method-resume-all-audio)() |

## Signals

### time_of_day_changed( night: bool ) {#signal-time-of-day-changed}

The sun went down or came up (the sources with a night version have crossfaded)

## Enumerations

### enum UISound {#enum-uisound}

- **CLICK** = `0`
- **ERROR_CLICK** = `1`
- **HOVER** = `2`
- **PANEL** = `3`
- **LOOT_OPEN** = `4`
- **LOOT_CLOSE** = `5`
- **PURCHASE** = `6`
- **SELL** = `7`
- **CONFIRM** = `8`
- **CANCEL** = `9`
- **NAVIGATION** = `10`
- **TAB_SWITCH** = `11`
- **WINDOW_OPEN** = `12`
- **WINDOW_CLOSE** = `13`
- **INVENTORY_MOVE** = `14`
- **EQUIP_ITEM** = `15`
- **QUEST_COMPLETE** = `16`
- **QUEST_FAILED** = `17`
- **GAME_OVER** = `18`
- **CHARACTER_SELECT** = `19`
- **LEVEL_UP** = `20`
- **NOTIFICATION** = `21`
- **ITEM_DROP** = `22`
- **ITEM_USE** = `23`
- **MONEY** = `24`
- **CRAFT_COMPLETE** = `25`
- **ITEM_BREAK** = `26`
- **ITEM_REPAIR** = `27`
- **MAP_OPEN** = `28`
- **MAP_CLOSE** = `29`
- **JOURNAL_UPDATE** = `30`
- **ACHIEVEMENT** = `31`
- **CANT_DO** = `32`
- **MAIL** = `33` - a letter arrived

## Constants

- `float` **FADE_DURATION** = `3.0` - Pool sizes How many players of 2D sound effects are made. How many players of interface sounds are made. How many seconds a crossfade takes.
- `const` **AudioPlayerRequest** = `SfxPlayerPool.AudioPlayerRequest` - AudioPlayerRequest structure for requesting configured audio players

## Variable descriptions

### Dictionary gameplay_sfx_cache =  {#var-gameplay-sfx-cache}

Gameplay SFX (abilities, footsteps, voices)

### SfxPlayerPool sfx_pool {#var-sfx-pool}

The pools of the players of the sound effects (SfxPlayerPool); the lists below are its lists

### Array[AudioStreamPlayer3D] sfx_3d_players {#var-sfx-3d-players}

For positional SFX

### Array[AudioStreamPlayer] sfx_2d_players {#var-sfx-2d-players}

For UI/global SFX

### Array[AudioStreamPlayer] ui_audio_players {#var-ui-audio-players}

Dedicated UI audio players

### AudioStreamPlayer                    # Music player A (for crossfading) music_player_a {#var-music-player-a}

*No description yet.*

### AudioStreamPlayer music_player_b {#var-music-player-b}

Music player B (for crossfading)

### AudioStreamPlayer ambience_player_a {#var-ambience-player-a}

Ambience player A (for crossfading)

### AudioStreamPlayer ambience_player_b {#var-ambience-player-b}

Ambience player B (for crossfading)

### DynamicMusicPlayer dynamic_player {#var-dynamic-player}

The player of a Dynamic Music (a music source that changes with the game; see DynamicMusicPlayer)

### AudioStreamPlayer active_music_player {#var-active-music-player}

Track which players are currently active

### AudioStreamPlayer active_ambience_player {#var-active-ambience-player}

The ambience player that plays now (the other one fades in).

### Tween music_crossfade_tween {#var-music-crossfade-tween}

Crossfade tweens

### Tween ambience_crossfade_tween {#var-ambience-crossfade-tween}

The tween of the ambience crossfade.

### SoundLayers sound_layers = SoundLayers.new() {#var-sound-layers}

The layers of the music and the ambience: the world, the zone, the weather, a shelter and an event can each say what plays (see SoundLayers)

### SoundLayers combat_layers = SoundLayers.new() {#var-combat-layers}

The layers of the combat music: the world, the zone and the encounter (the encounter wins). It plays instead of the music while the party is in combat

### bool party_in_combat = false {#var-party-in-combat}

True while a member of the party is in combat (PartyManager.party_combat_changed), and for a few seconds after

### bool is_night = false {#var-is-night}

Is it night (the sun has set)? The sources that have a night version play it, the albums leave out the tracks that play by day only, and a Dynamic Music with a state called Night goes to it (see TimeOfDay)

### bool ui_sfx_initialized = false {#var-ui-sfx-initialized}

*No description yet.*

### bool gameplay_sfx_initialized = false {#var-gameplay-sfx-initialized}

True once the sound effects of the game are ready.

### bool world_audio_initialized = false {#var-world-audio-initialized}

True once the music and ambience layers are in use (a menu or a world has started its sound).

### bool in_combat = false {#var-in-combat}

*No description yet.*

### String current_game_state = "main_menu" {#var-current-game-state}

The part of the game that is on ("main_menu", "character_creation", "loading_screen", "main_game"), which picks the menu music.

### float music_volume_db = 0.0 : set = set_music_volume {#var-music-volume-db}

Volume settings

### float ambience_volume_db = 0.0 : set = set_ambience_volume {#var-ambience-volume-db}

The volume of the ambience, in decibels.

### float ui_sfx_volume_db = -10.0 : set = set_ui_sfx_volume {#var-ui-sfx-volume-db}

The volume of the sounds of the interface, in decibels.

### Dictionary spawned_sounds =  {#var-spawned-sounds}

The sounds that events spawned and that play under a name: name -&gt; AmbientSound

## Method descriptions

### void initialize_gameplay() {#method-initialize-gameplay}

Initialize gameplay SFX - call this when starting/loading a game

### void set_music_volume( value: float ) {#method-set-music-volume}

Set music volume

### void set_ambience_volume( value: float ) {#method-set-ambience-volume}

Set ambience volume

### void set_ui_sfx_volume( value: float ) {#method-set-ui-sfx-volume}

Set UI SFX volume

### AudioStreamPlayer get_inactive_music_player() {#method-get-inactive-music-player}

Get the inactive music player (for crossfading)

### AudioStreamPlayer get_inactive_ambience_player() {#method-get-inactive-ambience-player}

Get the inactive ambience player (for crossfading)

### void crossfade_music( new_track: AudioStream, target_volume_db: float, fade_duration: float = FADE_DURATION ) {#method-crossfade-music}

Crossfade to new music track

### void crossfade_ambience( new_track: AudioStream, target_volume_db: float, fade_duration: float = FADE_DURATION ) {#method-crossfade-ambience}

Crossfade to new ambience track

### void switch_music_immediate( new_track: AudioStream, target_volume_db: float ) {#method-switch-music-immediate}

Immediate music switch (no crossfade)

### void switch_ambience_immediate( new_track: AudioStream, target_volume_db: float ) {#method-switch-ambience-immediate}

Immediate ambience switch (no crossfade)

### void play_music( use_crossfade: bool = true, fade_duration: float = FADE_DURATION ) {#method-play-music}

Plays what the music layers say now (a menu, the world, a zone, a weather, a shelter, an event; the combat music while the party fights), with a crossfade when something plays

### void play_ambience( use_crossfade: bool = true, fade_duration: float = FADE_DURATION ) {#method-play-ambience}

Plays what the ambience layers say now (the same)

### void fade_stop_music( fade_duration: float = FADE_DURATION ) {#method-fade-stop-music}

Smoothly fade out current music track

### void fade_stop_ambience( fade_duration: float = FADE_DURATION ) {#method-fade-stop-ambience}

Smoothly fade out current ambience

### void stop_music() {#method-stop-music}

Stop current music track immediately

### void stop_ambience() {#method-stop-ambience}

Stop ambient sound track immediately

### void set_sound_layer( layer: SoundLayers.Layer, music_tracks: PackedStringArray, ambience_tracks: PackedStringArray, music_db: float = 0.0, ambience_db: float = 0.0, fade_duration: float = FADE_DURATION, loop: bool = true ) {#method-set-sound-layer}

Sets a layer: the music and ambience tracks it plays (file paths; an empty list leaves that channel to the layers below), how loud, and the seconds the sound takes to change. `loop` false: the track plays once

### void clear_sound_layers() {#method-clear-sound-layers}

Takes every layer off without changing what plays (the world is left: its zone, weather, shelter and event tracks go with it; the next world sets its own)

### void set_sound_channel( layer: SoundLayers.Layer, channel: StringName, tracks: PackedStringArray, volume_db: float = 0.0, fade_duration: float = FADE_DURATION, loop: bool = true ) {#method-set-sound-channel}

Sets one channel of a layer (an event plays a music track and an ambience track on their own): the tracks, how loud, whether they loop, and the seconds the sound takes to change

### void clear_sound_channel( layer: SoundLayers.Layer, channel: StringName, fade_duration: float = FADE_DURATION ) {#method-clear-sound-channel}

Takes one channel of a layer off: what is under it comes back over the seconds

### void clear_sound_layer( layer: SoundLayers.Layer, fade_duration: float = FADE_DURATION ) {#method-clear-sound-layer}

Takes a layer off: what is under it (another layer, or the album) comes back over the seconds

### void drop_event_track( channel: StringName ) {#method-drop-event-track}

An event stopped the music or the ambience: its track is dropped without bringing anything else back (what is under it plays again only when a layer next changes)

### AmbientSound spawn_sound( parent: Node, audio: AudioStream, world_position: Vector3, sound_name: String = "", loop: bool = true ) {#method-spawn-sound}

Spawns a 3D sound under a node at a place. A sound given a name replaces the one that plays under it

### bool stop_sound( sound_name: String, fade_seconds: float = 1.0 ) {#method-stop-sound}

Fades out the sound spawned under a name and takes it away. False when nothing plays under the name

### void start_world_sound( world_data: WorldData ) {#method-start-world-sound}

The world's sound starts: the music, the ambience and the combat music the world says are its layer, and every track the world can need is asked for in the background (or waited for: Gameplay Config &gt; Audio)

### void preload_tracks( paths: PackedStringArray ) {#method-preload-tracks}

Asks for files to be loaded in the background, so a source that starts later finds them ready (a world with many zones loads its albums while the party plays). In the mode "wait" the call waits for them

### void set_party_in_combat( value: bool ) {#method-set-party-in-combat}

The party enters or leaves a fight (PartyManager). The combat music starts at once and ends after a few seconds without a fight (Gameplay Config &gt; Audio)

### void connect_time( chrono: ChronoManager, sun: WorldSun ) {#method-connect-time}

Listens to the clock and the sun: each game minute it looks whether the sun has set or risen (called once by the game host)

### void refresh_time_of_day( instant: bool = false ) {#method-refresh-time-of-day}

Looks at the sun and the clock now: night between the sunset and the sunrise of the sun in use, and a static sun is always day. `instant` changes the sound at once, with no fade

### void set_night( night: bool, instant: bool = false ) {#method-set-night}

The sound goes to the night (or the day): the sources with a night version crossfade to it, the cursors of the albums that play pick tracks that fit the time from now on (the track that plays goes on to its end), and a Dynamic Music that is in its Day or Night state goes to the other

### void connect_party( party: PartyManager ) {#method-connect-party}

Listens to the party (called once by the game host)

### void set_sound_sources( layer: SoundLayers.Layer, music: SoundSource, ambience: SoundSource, fade_duration: float = -1.0, ambience_gain_db: float = 0.0 ) {#method-set-sound-sources}

A layer says what plays (a zone, a weather ...): a music source and an ambience source (null = nothing of its own). `ambience_gain_db` makes the ambience quieter or louder (the weather's, by its intensity)

### void set_combat_source( layer: SoundLayers.Layer, source: SoundSource, fade_duration: float = -1.0 ) {#method-set-combat-source}

A layer says what its combat music is (a zone, an encounter): null takes it off

### void set_sound_source_channel( layer: SoundLayers.Layer, channel: StringName, source: SoundSource, fade_duration: float = -1.0 ) {#method-set-sound-source-channel}

One channel of a layer says what plays (an event): a source, null takes the channel off. The sound changes over the seconds (-1 = the project's default)

### void clear_combat_layers() {#method-clear-combat-layers}

The combat layers are cleared (the world is left)

### bool set_music_state( state_name: String, dynamic_id: int = 0 ) {#method-set-music-state}

Changes the state of the Dynamic Music that plays (an event, a boss phase). With `dynamic_id` the music is started in that state when it is not the one that plays (as the music of the event layer). False when there is no such state or no Dynamic Music plays

### void set_music_intensity( value: float, instant: bool = false ) {#method-set-music-intensity}

The intensity (0 to 1) of the Dynamic Music that plays: the layers whose "from intensity" is at most this play

### Dictionary event_sound_to_save_data() {#method-event-sound-to-save-data}

What events set for the sound, through a save (finding S18 of the save audit): the event layer (the music and ambience an event plays) and the state and intensity of the Dynamic Music that plays. Empty when there is nothing

### void event_sound_from_save_data( data: Dictionary ) {#method-event-sound-from-save-data}

Puts back what event_sound_to_save_data saved (after the world and its sound are loaded): the event layer plays at once, and the Dynamic Music that plays takes its saved state and intensity when it is the same music

### bool play_stinger( stinger_name: String, dynamic_id: int = 0 ) {#method-play-stinger}

Plays a stinger of the Dynamic Music that plays, or of the one with this id, over the music. False when there is none

### void combat_music_start() {#method-combat-music-start}

Start combat music immediately with crossfade

### void combat_music_end() {#method-combat-music-end}

End combat music with crossfade (the music of the place comes back)

### void setup_audio_for_state( game_state: String, world_id: String = "", play_now: bool = true ) {#method-setup-audio-for-state}

The music of a menu or the game: "main_menu", "character_creation", "loading_screen", "pause_menu" (over the game) or "main_game" (the world with this id starts its sound). The menus play what Gameplay Config &gt; Audio says (a sound source: a track, or a Music Album). `play_now` false sets the music without playing it (the main menu starts it after the splash screen: play_music())

### SoundSource get_menu_source( game_state: String ) {#method-get-menu-source}

The sound source of a menu, from the Gameplay Config (null = the menu has no music of its own)

### void switch_to_pause_menu() {#method-switch-to-pause-menu}

Switch to the pause menu (it plays over the game: the music of the game comes back with return_from_pause_menu)

### bool is_pause_menu_music_on() {#method-is-pause-menu-music-on}

Does the pause menu's music play now, over the game? (the ChronoManager asks every frame: while it plays, the music duck of the time styles is lifted, TimeScaleExtras.set_menu_music)

### void return_from_pause_menu() {#method-return-from-pause-menu}

Return from the pause menu: the menu's music goes and what the game plays comes back

### String get_ui_sound_name( sound: UISound ) {#method-get-ui-sound-name}

Convert UISound enum to database folder name

### AudioStreamPlayer get_available_ui_player() {#method-get-available-ui-player}

Get available UI audio player from pool

### bool play_ui_sound( sound: UISound, volume_modifier: float = 0.0 ) {#method-play-ui-sound}

Play UI effect using enum

### bool play_ui_effect( display_name: String, volume_modifier: float = 0.0, variation: SoundVariation = null ) {#method-play-ui-effect}

Enhanced UI effect playing with database integration (modular approach). Its sound variation is the Interface row's (Off by default) or its list's

### Array[String] get_available_ui_sfx_types() {#method-get-available-ui-sfx-types}

Get all available UI SFX types from database

### AudioStreamPlayer3D get_available_3d_player() {#method-get-available-3d-player}

Get available 3D audio player from pool

### AudioStreamPlayer get_available_2d_player() {#method-get-available-2d-player}

Get available 2D audio player from pool

### AudioStreamPlayer3D request_3d_audio_player( request: AudioPlayerRequest ) {#method-request-3d-audio-player}

Request a configured 3D audio player with automatic setup and RemoteTransform3D positioning

### void stop_audio_from_requester( requester_id: String ) {#method-stop-audio-from-requester}

Stop all audio from a specific requester (for exclusive playback)

### void return_3d_audio_player( player: AudioStreamPlayer3D ) {#method-return-3d-audio-player}

Manual cleanup for a specific player (when stopping mid-playback)

### AudioStream get_sfx( category: String, type: String, variation: SoundVariation = null ) {#method-get-sfx}

A random file of a folder of the audio library: a category of sound effects (cast, impact, interactables, environmental, ui_sfx ...) and its type, picked with the sound's variation (`variation`, else its list's, else its category's row); null with a warning when the folder has none. The sounds of abilities and spawns come from the cache once initialize_gameplay() ran (SfxCache.GAMEPLAY_CATEGORIES), the others from the library. Only the file: to play it varied in pitch and volume too, use play_sfx_at_position_by_name / play_sfx_global_by_name

### bool has_voice( voice: String, action: String ) {#method-has-voice}

Does the voice ("entity type/variant") have files for this action?

### AudioStream get_footstep( entity_type: String, surface: String, movement: String, variation: SoundVariation = null ) {#method-get-footstep}

Get random footstep audio from cache (picked with the footsteps' variation: `variation`, else the surface's list's, else the Footsteps and motion row)

### AudioStream get_voice( voice: String, action: String, pick_state: Dictionary = &#123;&#125;, variation: SoundVariation = null ) {#method-get-voice}

Get random voice audio from cache, picked with the voice's variation (`variation`, else the voice's list's, else the Entity voices row). `pick_state`: the caller's, one per entity and call

### bool play_sfx_at_position( audio: AudioStream, position: Vector3, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", sound_owner: Node = null ) {#method-play-sfx-at-position}

Play SFX at a 3D position. `variation`, `kind` (a category of the library or a row) and `list_key` ("sfx/impact/sword"): how the sound varies (its own, its list's, its kind's row); none of them = exactly as asked `sound_owner`: the entity whose own sound this is (it follows the entity's local time: SfxPlayerPool, "An entity's own sounds"); null = a sound of the world

### bool play_sfx_selection_at_position( selection: SFXSelection, position: Vector3, stream: AudioStream = null, sound_owner: Node = null ) {#method-play-sfx-selection-at-position}

Plays a sound selection at a point of the world with its volume, pitch and variation. `stream`: the file when it is already picked (else the selection picks one) `sound_owner`: the entity whose own sound this is (null = a sound of the world)

### bool play_sfx_selection_global( selection: SFXSelection, stream: AudioStream = null, sound_owner: Node = null ) {#method-play-sfx-selection-global}

Plays a sound selection from nowhere (2D) with its volume, pitch and variation. `stream`: the file when it is already picked (else the selection picks one) `sound_owner`: the entity whose own sound this is (null = a sound of the world, which follows the world's time)

### bool play_voice_global( audio: AudioStream, volume_db: float = 0.0 ) {#method-play-voice-global}

Plays a spoken line that is heard from nowhere (the voice of a quest, a narrator) on the Voice bus. One line at a time: a new line replaces the one that plays.

### void stop_voice_global() {#method-stop-voice-global}

Stops the line that plays with `play_voice_global`.

### bool play_voice_selection_global( hub: GameHost.SystemHub, selection: SFXSelection ) {#method-play-voice-selection-global}

Plays a voice line selection heard from nowhere on the Voice bus and shows its subtitle (the quest voice lines, the Play Voice Line action without a speaker). Does nothing for a selection that is not a voice line. Returns true when something played.

### bool play_voice_selection_at_position( hub: GameHost.SystemHub, selection: SFXSelection, position: Vector3 ) {#method-play-voice-selection-at-position}

Plays a voice line selection from a point of the world (3D, on the Voice bus) and shows its subtitle. Does nothing for a selection that is not a voice line. Returns true when something played.

### bool play_sfx_global( audio: AudioStream, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null, kind: String = "", list_key: String = "", sound_owner: Node = null ) {#method-play-sfx-global}

Play SFX globally (2D). `variation`, `kind` and `list_key`: how the sound varies; none of them = exactly as asked `sound_owner`: the entity whose own sound this is (it follows the entity's local time); null = a sound of the world, which follows the world's time as the world's 3D sounds do (the interface sounds, an interface sound played here by its selection or by name, and play_voice_global keep none)

### void set_sound_owner( sound: AudioStreamPlayer3D, sound_owner: Node ) {#method-set-sound-owner}

Makes a sound spawned in the world (an AmbientSound) the own sound of an entity: it follows the entity's local time from now (null: the world's)

### bool play_sfx_at_position_by_name( category: String, type: String, position: Vector3, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null ) {#method-play-sfx-at-position-by-name}

Play SFX by category/type at position (varied as its list, else its category's row; `variation`: its own)

### bool play_sfx_global_by_name( category: String, type: String, volume_db: float = 0.0, pitch_scale: float = 1.0, variation: SoundVariation = null ) {#method-play-sfx-global-by-name}

Play SFX by category/type globally (varied as its list, else its category's row; `variation`: its own)

### void update_entity_sfx_time_scale( time_scale: float ) {#method-update-entity-sfx-time-scale}

Update pitch scale for time scaling: each sound of the entities and the world plays at its own pitch (the one it was played with, varied or not) times the time scale; 0 pauses them. The ChronoManager calls it with the factor of its time scale's sounds rule (the scale, never below TimeScale.MIN_SOUND_PITCH; 1 for a hit-stop that keeps the sounds; 0 for a pause). A sound that starts later gets the same factor from the pool (SfxPlayerPool.time_factor). An entity's own sound (its footsteps, casts) follows that entity's local time on top (SfxPlayerPool.own_sound_factor); the ChronoManager calls this again when the scale changes, for those. A spoken line (the Voice bus: voice lines, voice calls, barks) is never pitched; only a pause (0) pauses it (SfxPlayerPool.VOICE_BUS)

### void refresh_sfx_time( audio_player: AudioStreamPlayer3D ) {#method-refresh-sfx-time}

Puts the time on one 3D sound again (its pitch, or paused): an AudioComponent calls it for its entity's own sounds when the entity's local time changes

### void stop_all_audio() {#method-stop-all-audio}

Stop all audio (emergency stop)

### void pause_all_audio() {#method-pause-all-audio}

Pause all audio (a cinematic, a cutscene: UIManager). The sounds of the pool and the AmbientSounds that play are held: a change of time does not play them on until resume_all_audio (SfxPlayerPool.pause_all_3d, pause_all_2d)

### void resume_all_audio() {#method-resume-all-audio}

Resume all audio. The sounds of the pool and the AmbientSounds go back to the time: they play on at the time of now, or stay paused while a Pause request lives (SfxPlayerPool.resume_all_3d, resume_all_2d)

