<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeScale

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The time scale of the game: the requests that slow or stop time, how they combine, and the three clocks. It is part of the ChronoManager, the time manager of the game: the ChronoManager makes one, holds it (`system_hub.chrono_manager.time_scale`), moves it on every frame and is the only thing that writes `Engine.time_scale` (from scale_changed) and the pitch of the world's sounds (from sound_factor_changed). `TimeScale.current` is the one of the ChronoManager that is in the tree (null in the editor and in a test that made none). See docs/systems/time-scale-plan.md.

## Description

**Requests.** Everything that wants time slower or stopped makes a request with a key: the pause menu (`"menu"`), a popup that pauses (`"popup"`), later an effect, an event, a window. A second request with the same key replaces the first, so releasing a key never ends someone else's request. A request has a kind (Kind), a scale (0 to 1), a hold (seconds; 0 = until released) counted in play or game time, an ease in and out (seconds of the same clock), a sounds rule (Sounds) and, for a Story request, "holds off gameplay".

**How they combine.** Any Pause request makes the scale 0 and stops play time (the other requests wait: a bullet time under the menu comes back with the time it had left). A Story request that holds off gameplay keeps the Gameplay and Hit-stop requests out. Of the rest the slowest wins (TimeScaleBlend, which a coder can replace). A hit-stop is one at a time: a new one replaces the live one (also while that eases out) only if it would end later, and none starts within `hit_stop_gap` of the last. The hit-stops of a fight are made by the HitStopReactor of the CombatManager (key "hitstop").

**Three clocks.** Game time is the engine's scaled delta (the world: movement, effects, cooldowns, AI). Play time is real seconds that stop while the game is paused (the camera, the requests' own durations, the PLAY clock of ChronoManager). Real time always runs (menus, windows, the HUD's own animations, popups). Timers and tweens on play time (ChronoManager.get_timer with Clock.PLAY, TimeScale.play_tween) wait while the game is paused.

**Opting out of the time scale.** While nothing slows time, real and play time are the engine's delta, like everything else: a long frame (a load) is cut short the same way (Godot counts at most 8 physics steps of it), so a fade started then does not jump. Only while time is slowed or stopped do the items below ignore the scale (the time scale switches them):

- a tween: `TimeScale.real_tween(node)` (real time) or `TimeScale.play_tween(node)` (play time: it stops while the game is paused)
- a timer: `ChronoManager.get_timer(name, seconds, one_shot, TimeScale.Clock.REAL)` (or PLAY), a Timer of your own through `TimeScale.real_timer(timer)`,

or a wait: `await TimeScale.wait_real(node, seconds)`

- a `_process`: `TimeScale.real_delta()` or `TimeScale.play_delta()` instead of `delta`
- a time stamp: `TimeScale.game_seconds()` / `game_msec()` (game time: it slows and stops with the world) instead of the wall clock
- a sound: play it on the Music, UI or Voice bus, or outside the group EntitySFX

**Asking for slow motion** (code): `TimeScale.current.hold(&"boss_rage", 0.4, TimeScale.Kind.STORY, {"ease_in": 0.3})`, `release(&"boss_rage", 0.5)`, `pulse(&"slam", style_or_scale)`, `release_kind(kind)`, `clear_all()`; reading: `get_scale()`, `is_stopped()`, `is_paused()` (or the static `TimeScale.scale_now()`, `stopped_now()`, `paused_now()`, which also answer when no ChronoManager runs).

A map change, a load and the way back to the main menu clear the requests (GameHost.SystemHub.reset_time). The requests of events (keys "event:&lt;key&gt;": the Time Scale event action) are saved: to_save_data gives them with the time they have left, from_save_data puts them back after the load has cleared the rest . The others are not: an effect asks again when it is restored, a menu or a popup when it opens.

**The extras of a style** (phase 5, 2026-12-16). A request can also carry a *player speed* (the party, its pets and the mounts it rides move and animate at max(scale, player speed) of normal while it sets the scale: the leader of the blend), a *muffle* (a low-pass on the SFX and Ambience buses; the strongest wins) and a *music volume* (the Music bus; the quietest wins). The muffle and the music ease with the request's ease in and out. A Pause request gives none of them, and while the game is paused the muffle and the music are lifted over PAUSE_SOUND_FADE real seconds (the pause menu's music plays at its own volume). Read them with get_muffle, get_music_volume, get_player_speed and get_player_time_factor; the ChronoManager puts them on the game (TimeScaleExtras). With *Player speed also covers casts and attacks* (player_speed_covers_actions, 2026-12-17) the party's casts, swing timer and cooldowns run at the player speed too (get_player_speed_covers_actions).

**Switches.** Gameplay Config &gt; General &gt; Time has a switch per kind (KIND_SWITCHES, all on by default). A request of a kind that is off is refused (hold and pulse give false, nothing changes and no signal is sent), so the effects, actions, conditions and waits that would use it run as if time were normal: with Pause off the menu and the popups open over a running world. Turn the global kinds off for an online game; local time (LocalTime) works online.

**A shared world.** In a game several players share, every kind is off whatever the switches say (set_shared_world): stopping or slowing the whole game would do it for everyone, so the menu and the popups open over a running world (D16 of the multiplayer audit). Local time still works.

## Variables

| | | |
|---|---|---|
| `TimeScale` | [current](#var-current) |  |
| `bool` | [shared_world](#var-shared-world) | `false` |
| `TimeScaleBlend` | [blend](#var-blend) | `TimeScaleBlend.new()` |
| `float` | [hit_stop_gap](#var-hit-stop-gap) | `0.0` |
| `float` | [game_clock](#var-game-clock) | `0.0` |
| `float` | [play_clock](#var-play-clock) | `0.0` |
| `float` | [real_clock](#var-real-clock) | `0.0` |

## Methods

| | |
|---|---|
| `bool` | [hold](#method-hold)( `key: StringName, style_or_scale: Variant = 0.0, kind: int = Kind.GAMEPLAY, options: Dictionary = {}` ) |
| `bool` | [pulse](#method-pulse)( `key: StringName, style_or_scale: Variant = 0.05, kind: int = Kind.GAMEPLAY, options: Dictionary = {}` ) |
| `bool` | [release](#method-release)( `key: StringName, ease_out: float = -1.0` ) |
| `void` | [release_kind](#method-release-kind)( `kind: int, ease_out: float = -1.0` ) |
| `void` | [clear_all](#method-clear-all)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |
| `float` | [get_scale](#method-get-scale)() |
| `bool` | [is_stopped](#method-is-stopped)() |
| `bool` | [is_paused](#method-is-paused)() |
| `bool` | [is_gameplay_held_off](#method-is-gameplay-held-off)() |
| `float` | [get_real_delta](#method-get-real-delta)() |
| `float` | [get_play_delta](#method-get-play-delta)() |
| `float` | [get_game_seconds](#method-get-game-seconds)() |
| `float` | [get_sound_factor](#method-get-sound-factor)() |
| `float` | [get_muffle](#method-get-muffle)() |
| `float` | [get_music_volume](#method-get-music-volume)() |
| `float` | [get_player_speed](#method-get-player-speed)() |
| `float` | [get_player_time_factor](#method-get-player-time-factor)() |
| `bool` | [get_player_speed_covers_actions](#method-get-player-speed-covers-actions)() |
| `Request` | [get_request](#method-get-request)( `key: StringName` ) |
| `bool` | [has_request](#method-has-request)( `key: StringName` ) |
| `Array[Request]` | [get_requests](#method-get-requests)() |
| `void` | [advance](#method-advance)( `real: float, game: float` ) |
| `void` | [track_real_timer](#method-track-real-timer)( `timer: Timer` ) |
| `void` | [track_play_timer](#method-track-play-timer)( `timer: Timer` ) |
| `void` | [untrack_timer](#method-untrack-timer)( `timer: Timer` ) |
| `void` | [track_real_tween](#method-track-real-tween)( `tween: Tween` ) |
| `void` | [track_play_tween](#method-track-play-tween)( `tween: Tween` ) |
| `float` | [real_delta](#method-real-delta)() *static* |
| `float` | [play_delta](#method-play-delta)() *static* |
| `float` | [game_seconds](#method-game-seconds)() *static* |
| `int` | [game_msec](#method-game-msec)() *static* |
| `float` | [game_elapsed](#method-game-elapsed)() *static* |
| `float` | [scale_now](#method-scale-now)() *static* |
| `bool` | [stopped_now](#method-stopped-now)() *static* |
| `bool` | [paused_now](#method-paused-now)() *static* |
| `Tween` | [real_tween](#method-real-tween)( `node: Node` ) *static* |
| `Tween` | [play_tween](#method-play-tween)( `node: Node` ) *static* |
| `Timer` | [real_timer](#method-real-timer)( `timer: Timer` ) *static* |
| `void` | [wait_real](#method-wait-real)( `node: Node, seconds: float` ) *static* |
| `String` | [clock_name](#method-clock-name)( `clock: int` ) *static* |
| `String` | [kind_name](#method-kind-name)( `kind: int` ) *static* |
| `bool` | [is_kind_enabled](#method-is-kind-enabled)( `kind: int` ) *static* |
| `void` | [set_shared_world](#method-set-shared-world)( `on: bool` ) *static* |

## Signals

### scale_changed( scale: float, previous: float ) {#signal-scale-changed}

The scale changed (after the requests and their eases): the ChronoManager writes it to Engine.time_scale

### sound_factor_changed( factor: float ) {#signal-sound-factor-changed}

What the pitch of the world's sounds is multiplied by changed (0 = they are paused): the ChronoManager passes it to AudioManager.update_entity_sfx_time_scale

### request_started( key: StringName, kind: int ) {#signal-request-started}

A request started (a new key, or a key made again)

### request_ended( key: StringName, kind: int ) {#signal-request-ended}

A request ended: its hold ran out, it was released (after its ease out), replaced or cleared

### paused_changed( paused: bool ) {#signal-paused-changed}

The game was paused (a Pause request came) or goes on (the last one went): play time stops or runs again

### muffle_changed( muffle: float ) {#signal-muffle-changed}

How muffled the sounds of the world are changed (0 = not at all, 1 = strongest): the ChronoManager puts it on the SFX and Ambience buses (TimeScaleExtras)

### music_volume_changed( volume: float ) {#signal-music-volume-changed}

The volume of the music changed (1 = untouched): the ChronoManager puts it on the Music bus (TimeScaleExtras)

### player_time_factor_changed( factor: float ) {#signal-player-time-factor-changed}

How much faster than the world the party runs changed (1 = with the world; 2 at a scale of 0.3 with a player speed of 0.6): the ChronoManager gives every character of the party a source of local time with it (TimeScaleExtras)

## Enumerations

### enum Kind {#enum-kind}

The kind of a request: how it counts with the others

- **PAUSE** = `0` - The menu, a popup that pauses, a window set to Stop: makes the scale 0 whatever else is asked, and play time stops
- **STORY** = `1` - Event actions, cutscenes: the slowest wins; may hold off Gameplay and Hit-stop requests
- **GAMEPLAY** = `2` - Effects (bullet time): the slowest wins
- **HIT_STOP** = `3` - The short freeze of a hit: the slowest wins; one at a time (a new one replaces the live one only if it would end later)
- **INTERFACE** = `4` - A window set to Slow, the menu in its Slow style: the slowest wins

### enum Clock {#enum-clock}

The clocks a duration or a timer can count in

- **GAME** = `0` - Seconds of the slowed world (the engine's scaled delta): stops at a scale of 0
- **PLAY** = `1` - Real seconds, but stopped while a Pause request lives
- **REAL** = `2` - Real seconds, always

### enum Sounds {#enum-sounds}

What the sounds of the world (the group EntitySFX: the 3D sounds of the pool, footsteps, AmbientSound; and the 2D sounds of the pool) do under a request. Spoken lines (the Voice bus: voice lines, voice calls, barks) are never pitched; only a pause (Pause, or a factor of 0) pauses them (SfxPlayerPool.VOICE_BUS)

- **FOLLOW** = `0` - Their pitch goes down with the scale (never below MIN_SOUND_PITCH); at 0 they pause
- **KEEP** = `1` - Untouched (a hit-stop: the impact must sound)
- **PAUSE** = `2` - Paused while it lasts

## Constants

- `float` **MIN_SOUND_PITCH** = `0.5` - The lowest a sound's pitch goes when it follows the scale (a speech-like sound still reads at half its pitch)
- `float` **MAX_REAL_DELTA** = `0.25` - The longest real frame counted while the real time is measured (seconds): a hitch or a load does not jump the real and play clocks
- `float` **PULSE_DEFAULT_HOLD** = `0.1` - The hold of a pulse when neither its style nor its options give one (seconds)
- `float` **PAUSE_SOUND_FADE** = `0.25` - The real seconds the pause takes to lift the muffle and the music volume of the styles, and to give them back when it ends
- `float` **HIT_STOP_NO_PLAYER_SPEED** = `0.001` - Beside a hit-stop, a party speed factor this close to 1 is 1
- `Dictionary` **KIND_SWITCHES** = `{` - The switch of each kind in Gameplay Config &gt; General &gt; Time (a config with no such field counts as on)
- `String` **SAVED_KEY_PREFIX** = `"event:"` - The keys of the requests that are saved start with this (the requests of events: TimeScaleAction.KEY_PREFIX)
- `Array[String]` **SAVED_FIELDS** = `["scale", "hold", "counts_in", "ease_in", "ease_out", "sounds", "holds_off_ga...` - The fields of a request that a save keeps (with its key and kind). Its age and release age are its time so far in its own clock: hold - age is the time it has left

## Variable descriptions

### TimeScale current {#var-current}

The time scale of the ChronoManager that runs now (null in the editor, between games and in a test that made none)

### bool shared_world = false {#var-shared-world}

Is this a world several players share (a co-op game)? Then every kind of request is off, whatever the switches of Gameplay Config say (is_kind_enabled). Set it with set_shared_world when the session starts and ends

### TimeScaleBlend blend = TimeScaleBlend.new() {#var-blend}

How the requests that count make one scale

### float hit_stop_gap = 0.0 {#var-hit-stop-gap}

Seconds of play time after a hit-stop ends before another may start (0 = none; the HitStopReactor sets it from Gameplay Config &gt; Combat &gt; Hit-stop)

### float game_clock = 0.0 {#var-game-clock}

Seconds of game time (the engine's scaled delta, added up) since the time scale was made

### float play_clock = 0.0 {#var-play-clock}

Seconds of play time (real, stopped while paused) since the time scale was made

### float real_clock = 0.0 {#var-real-clock}

Real seconds since the time scale was made

## Method descriptions

### bool hold( key: StringName, style_or_scale: Variant = 0.0, kind: int = Kind.GAMEPLAY, options: Dictionary = &#123;&#125; ) {#method-hold}

Holds time at a scale until it is released (or for the "hold" of `options`). `style_or_scale`: a TimeStyle, or a scale (0 to 1). `options` (any of): "hold", "counts_in" (Clock.PLAY or GAME), "ease_in", "ease_out", "sounds" (Sounds), "holds_off_gameplay"; they win over the style's. A style's own hold is not used here (see pulse). Returns false when the request was refused (its kind is off in Gameplay Config &gt; General &gt; Time, a hit-stop that would end sooner than the live one, or one within the gap)

### bool pulse( key: StringName, style_or_scale: Variant = 0.05, kind: int = Kind.GAMEPLAY, options: Dictionary = &#123;&#125; ) {#method-pulse}

A request that ends by itself: the hold of its style, else options["hold"], else PULSE_DEFAULT_HOLD (a hit-stop, a pulse of slow motion). The same arguments as hold

### bool release( key: StringName, ease_out: float = -1.0 ) {#method-release}

Ends a request: it eases back to 1 over `ease_out` seconds (-1 = its own ease out; 0 = at once) and then ends. False when there is no request with the key

### void release_kind( kind: int, ease_out: float = -1.0 ) {#method-release-kind}

Ends every request of a kind (Kind), as release does

### void clear_all() {#method-clear-all}

Ends every request at once (no ease): a map change, a load, the way back to the main menu

### Dictionary to_save_data() {#method-to-save-data}

The requests of events (keys "event:&lt;key&gt;") for a save: &#123;"requests": [one dictionary per request, oldest first]&#125;. A timed one keeps the time it has left in its own clock (play or game time), one that lasts until it is released keeps lasting, one that eases in or out goes on from where it is. Plain numbers, bools and strings only (it goes into the JSON save file). The other requests (the menu, a popup, effects, hit-stops) are not in it

### void from_save_data( data: Dictionary ) {#method-from-save-data}

Puts back the requests of events from to_save_data, after a load cleared the requests (GameHost.SystemHub.reset_time). A request whose key lives already (an action that ran again first) takes the saved one's numbers in its place. Nothing is sent for them: a load is not a new start (the trigger Time Scale Changed does not fire again), and an action that waits on its request (Wait until it ends) still hears when it ends. A request of a kind that is off now (Gameplay Config &gt; General &gt; Time, or a shared world) is left out

### float get_scale() {#method-get-scale}

The scale now (what the ChronoManager writes to Engine.time_scale)

### bool is_stopped() {#method-is-stopped}

Is time stopped (0 for any reason)?

### bool is_paused() {#method-is-paused}

Does a Pause request live (play time stopped)?

### bool is_gameplay_held_off() {#method-is-gameplay-held-off}

Does a Story request hold off gameplay now (Gameplay and Hit-stop requests do not count while it lives)?

### float get_real_delta() {#method-get-real-delta}

The real seconds of this frame

### float get_play_delta() {#method-get-play-delta}

The play seconds of this frame (0 while paused)

### float get_game_seconds() {#method-get-game-seconds}

A time stamp of game time in seconds (TimeScale.game_seconds): the wall clock when the time scale was made, plus the game time since

### float get_sound_factor() {#method-get-sound-factor}

What the pitch of the world's sounds is multiplied by now (0 = they are paused)

### float get_muffle() {#method-get-muffle}

How muffled the sounds of the world are now (the SFX and Ambience buses): 0 = not at all, 1 = strongest. The strongest muffle of the requests that count, after their eases; lifted while the game is paused

### float get_music_volume() {#method-get-music-volume}

The volume of the music now (the Music bus): 1 = untouched. The quietest of the requests that count, after their eases; lifted while the game is paused

### float get_player_speed() {#method-get-player-speed}

How fast the party moves and animates now, as a share of normal speed: max(scale, the Player speed in slow motion of the request that sets the scale), at most LocalTime.MAX_FACTOR times the scale. The scale when no request gives a player speed (1 when nothing slows time), 0 while the game is stopped

### float get_player_time_factor() {#method-get-player-time-factor}

How much faster than the world the party runs now (the factor of its local time source TimeScaleExtras.PLAYER_SPEED_KEY): 1 = with the world; 2 at a scale of 0.3 with a player speed of 0.6. Never while the game is paused or stopped

### bool get_player_speed_covers_actions() {#method-get-player-speed-covers-actions}

Does the player speed also cover the party's casts and attacks now (the request that sets the scale has TimeStyle.player_speed_covers_actions, and there is a player speed)? Then TimeScaleExtras puts the party's source on the Actions and Timers channels too

### Request get_request( key: StringName ) {#method-get-request}

The request with this key, or null

### bool has_request( key: StringName ) {#method-has-request}

Is there a request with this key (also one easing out)?

### Array[Request] get_requests() {#method-get-requests}

The requests that live now, oldest first

### void advance( real: float, game: float ) {#method-advance}

Moves the clocks and the requests on by a real delta and a game delta (the ChronoManager calls it once a frame; a test may call it with its own numbers), then works out the scale again

### void track_real_timer( timer: Timer ) {#method-track-real-timer}

A timer on real time: it ignores the scale while the scale is not 1 (ChronoManager.get_timer does this for Clock.REAL; TimeScale.real_timer for any Timer)

### void track_play_timer( timer: Timer ) {#method-track-play-timer}

A timer on play time: as a real one, and it waits while the game is paused (ChronoManager.get_timer does this for Clock.PLAY)

### void untrack_timer( timer: Timer ) {#method-untrack-timer}

The timer is on game time again (it went back to its pool)

### void track_real_tween( tween: Tween ) {#method-track-real-tween}

A tween on real time (TimeScale.real_tween)

### void track_play_tween( tween: Tween ) {#method-track-play-tween}

A tween on play time (TimeScale.play_tween): it also waits while the game is paused

### float real_delta() {#method-real-delta}

The real seconds of this frame (not scaled). For the interface and anything that must not slow

### float play_delta() {#method-play-delta}

The play seconds of this frame: the real delta, 0 while the game is paused. For the camera and what should not slow but stops in the pause

### float game_seconds() {#method-game-seconds}

A time stamp of game time (the slowed world), in seconds: what gameplay uses instead of the wall clock (Time.get_unix_time_from_system). It reads like the wall clock (the time scale starts it there) and then runs with the game: slower in slow motion, not at all while the game is stopped. With no ChronoManager running it is the wall clock. Only differences of it mean anything ("never" is -INF, or 0 as before)

### int game_msec() {#method-game-msec}

The same in milliseconds (an int): what replaces Time.get_ticks_msec for a time stamp of gameplay. Compare it only with other values of game_msec

### float game_elapsed() {#method-game-elapsed}

Seconds of game time since the time scale was made (a small number): the input of a noise or a wave that should slow and stop with the world. With no ChronoManager running, the seconds since the engine started

### float scale_now() {#method-scale-now}

The time scale now (Engine.time_scale when no ChronoManager runs)

### bool stopped_now() {#method-stopped-now}

Is time stopped now (a scale of 0, for any reason)?

### bool paused_now() {#method-paused-now}

Is the game paused now (a Pause request lives: play time stops)?

### Tween real_tween( node: Node ) {#method-real-tween}

A tween on real time: it runs at its own speed in slow motion and in the pause (and like any tween while nothing slows time)

### Tween play_tween( node: Node ) {#method-play-tween}

A tween on play time: it runs at its own speed in slow motion and waits while the game is paused

### Timer real_timer( timer: Timer ) {#method-real-timer}

Puts a Timer node of your own on real time (it runs at its own speed in slow motion and in the pause) and returns it

### void wait_real( node: Node, seconds: float ) {#method-wait-real}

Waits `seconds` of real time: `await TimeScale.wait_real(self, 0.5)`. It counts the real seconds of each frame (TimeScale.real_delta: the engine's delta while nothing slows time, so a long frame counts as Godot counts it), and goes on in slow motion and in the pause

### String clock_name( clock: int ) {#method-clock-name}

The name of a clock ("game", "play", "real")

### String kind_name( kind: int ) {#method-kind-name}

The name of a kind ("Pause", "Story" ...)

### bool is_kind_enabled( kind: int ) {#method-is-kind-enabled}

Is a kind of request (Kind) turned on in Gameplay Config &gt; General &gt; Time? A request of a kind that is off is refused. On when the config has no such field. Off for every kind in a shared world (shared_world)

### void set_shared_world( on: bool ) {#method-set-shared-world}

Turns the rule of a world several players share on or off (the session does, when it starts and when it ends). On: the requests that live end at once (no ease), so nothing that was asked before stops or slows the world

