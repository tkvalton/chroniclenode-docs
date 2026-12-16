<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ChronoManager

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Centralized timer pool and game time management system. Provides reusable timers and tracks in-game time with configurable day/night cycles. It is the time manager of the game: it also holds the time scale (slow motion and the pause, see below).

## Description

TIMER POOL SYSTEM: Pre-allocates a pool of Timer nodes that can be requested, used, and returned. Eliminates runtime instantiation costs and prevents timer node proliferation.

- get_timer(name, duration, one_shot, clock) - Request timer from pool (clock: TimeScale.Clock.GAME follows the time scale, the default; PLAY and REAL ignore it

while time is slowed or stopped, and a PLAY timer waits while the game is paused)

- return_timer(timer) - Return timer to pool when done
- Automatic signal disconnection on return
- Pool size warning when running low

GAME TIME SYSTEM: Tracks in-game time with day/night cycles, configurable speed, and time events.

- 24-hour cycle (0.0 to 24.0 hours)
- Configurable day length (real seconds = game 24hrs)
- Time multiplier for acceleration/slow-motion
- Signals for minute/hour changes
- Stops when the game is stopped (a time scale of 0 gives a delta of 0)

INITIALIZATION: Call initialize(system_hub) to keep the hub.

USAGE: Timers: Get from pool, use, return when done (or let callback return automatically) Time: apply_time_config() to set day length and starting time Events: Connect to game_minute_passed / game_hour_passed signals

TIME SCALE: `time_scale` (a TimeScale, made here; `TimeScale.current` while this is in the tree) holds the requests that slow or stop time: the pause menu, a popup that pauses, later effects, events and hit-stops. The ChronoManager moves it on every frame (first of all nodes: it also measures the real and play time of the frame) and is the only thing that writes `Engine.time_scale` and the pitch of the world's sounds under it. `extras` (a TimeScaleExtras) puts what a time style does besides the scale on the game: the party's speed in slow motion (a source of local time on every character of the party), the muffle of the SFX and Ambience buses and the volume of the Music bus.

PAUSE HANDLING: The game clock runs on game time: it slows with slow motion and stops with the time scale (the pause is a time scale of 0). The PLAY clock (play_hours) and second_passed run on play time (TimeScale.play_delta: real seconds, stopped while the game is paused), so slow motion does not slow them. `is_paused` stops everything here (a coder's own stop; the game's pause no longer sets it).

## Variables

| | | |
|---|---|---|
| `Callable` | [real_time_provider](#var-real-time-provider) | `Callable()` |
| `float` | [play_hours](#var-play-hours) | `0.0` |
| `TimeConfig` | [current_time_config](#var-current-time-config) |  |
| `float` | [game_time](#var-game-time) | `8.0` |
| `float` | [total_game_hours](#var-total-game-hours) | `8.0` |
| `float` | [day_length](#var-day-length) | `10800.0` |
| `float` | [time_multiplier](#var-time-multiplier) | `1.0` |
| `String` | [time_display](#var-time-display) | `"12:00"` |
| `float` | [time_since_last_update](#var-time-since-last-update) | `0.0` |
| `int` | [previous_minute](#var-previous-minute) | `-1` |
| `int` | [previous_hour](#var-previous-hour) | `-1` |
| `bool` | [is_paused](#var-is-paused) | `false` |
| `TimeScale` | [time_scale](#var-time-scale) |  |
| `TimeScaleExtras` | [extras](#var-extras) | `TimeScaleExtras.new()` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) | `null` |
| `Array[Timer]` | [available_timers](#var-available-timers) | `[]` |

## Methods

| | |
|---|---|
| `bool` | [try_style](#method-try-style)( `options: Dictionary` ) |
| `Array` | [get_party_players](#method-get-party-players)() |
| `void` | [initialize](#method-initialize)( `hub: GameHost.SystemHub` ) |
| `void` | [step](#method-step)( `delta: float, real_delta: float` ) |
| `float` | [get_real_seconds](#method-get-real-seconds)() |
| `float` | [get_hours](#method-get-hours)( `source: TimeSource` ) |
| `float` | [hours_until_hour_of_day](#method-hours-until-hour-of-day)( `hour: int, source: TimeSource` ) |
| `void` | [update_time_display](#method-update-time-display)() |
| `void` | [check_time_events](#method-check-time-events)() |
| `void` | [set_time_from_string](#method-set-time-from-string)( `time_string: String` ) |
| `void` | [set_time](#method-set-time)( `hours: int, minutes: int` ) |
| `void` | [advance_time](#method-advance-time)( `hours: int, minutes: int` ) |
| `void` | [initialize_timer_pool](#method-initialize-timer-pool)() |
| `Timer` | [get_timer](#method-get-timer)( `timer_name: String = "NoNameDefined", timer_duration: float = 0.5, timer_one_shot: bool = true, clock: int = TimeScale.Clock.GAME` ) |
| `void` | [set_timer_clock](#method-set-timer-clock)( `timer: Timer, clock: int` ) |
| `int` | [get_timer_clock](#method-get-timer-clock)( `timer: Timer` ) |
| `void` | [return_timer](#method-return-timer)( `timer: Timer` ) |
| `int` | [get_available_timer_count](#method-get-available-timer-count)() |
| `int` | [get_total_timer_count](#method-get-total-timer-count)() |
| `void` | [apply_time_config](#method-apply-time-config)( `config: TimeConfig, reset_clock: bool = true` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |
| `void` | [register_pool_for_ticking](#method-register-pool-for-ticking)( `pool: PoolInstance` ) |
| `void` | [unregister_pool_from_ticking](#method-unregister-pool-from-ticking)( `pool: PoolInstance` ) |
| `int` | [get_ticking_pool_count](#method-get-ticking-pool-count)() |

## Signals

### game_time_updated( game_time: float ) {#signal-game-time-updated}

Time related signals

### game_minute_passed( game_time: float, time_display: String, minute: int ) {#signal-game-minute-passed}

Emitted each minute of game time: the time, its text and the minute.

### game_hour_passed( game_time: float, time_display: String, hour: int ) {#signal-game-hour-passed}

Emitted each hour of game time: the time, its text and the hour.

### second_passed() {#signal-second-passed}

Emitted every second of play time (the game runs, not paused; slow motion does not slow it): what checks a cooldown of the play or real clock

### timer_pool_low( available_count: int ) {#signal-timer-pool-low}

Signal emitted when the timer pool is running low (less than 10% available)

## Enumerations

### enum TimeSource {#enum-timesource}

========== TIME SOURCES ========== The clocks a feature that waits for hours across saves can use (quest cooldowns, vendor restocks)

- **GAME** = `0` - Hours of the game world: follow the length of the day and the Advance Time action; stop when the game is paused
- **PLAY** = `1` - Hours of play: real time, but only while the game runs (not paused, not closed): play time, so slow motion does not slow it
- **REAL** = `2` - The real clock (UTC): keeps counting while the game is closed. A server game sets real_time_provider to give the time of the server

## Constants

- `int` **TIMER_POOL_SIZE** = `300` - ========== TIMER POOL SETTINGS ========== Number of timers to pre-allocate in the pool
- `int` **TIMER_POOL_GROWTH** = `100` - Timers added when the pool runs out
- `float` **POOL_TICK_INTERVAL** = `0.1` - ========== SHARED POOL TICK ========== Pools that regenerate, decay or lose overfill are ticked from here (one tick for all of them) instead of owning a timer each
- `StringName` **CLOCK_META** = `&"time_clock"` - The meta of a pooled timer on real or play time (its TimeScale.Clock; the time scale switches it)

## Variable descriptions

### Callable real_time_provider = Callable() {#var-real-time-provider}

Real seconds since 1970 (UTC), for the real clock. Empty = the clock of the computer. A multiplayer game gives it a function that returns the time of its server

### float play_hours = 0.0 {#var-play-hours}

Hours of play since the game started: real time while the game runs, not paused (play time; saved)

### TimeConfig current_time_config {#var-current-time-config}

========== TIME MANAGEMENT ==========

### float game_time = 8.0 {#var-game-time}

Current game time (hours since game start)

### float total_game_hours = 8.0 {#var-total-game-hours}

Game hours since the start of the game: it never wraps (game_time is the hour of the day), so anything that waits N hours uses this one (saved)

### float day_length = 10800.0 {#var-day-length}

3 hours real time = 24 hours game time

### float time_multiplier = 1.0 {#var-time-multiplier}

Time multiplier (1.0 = normal, 2.0 = twice as fast)

### String time_display = "12:00" {#var-time-display}

Formatted time string

### float time_since_last_update = 0.0 {#var-time-since-last-update}

Track time since last update

### int previous_minute = -1 {#var-previous-minute}

Track previous time values to detect changes

### int previous_hour = -1 {#var-previous-hour}

The hour of the last tick.

### bool is_paused = false {#var-is-paused}

========== PAUSE STATE ========== Stops the clocks and the pool tick here while true (a coder's own stop: the game's pause stops them by the time scale)

### TimeScale time_scale {#var-time-scale}

========== TIME SCALE ========== The time scale of the game: the requests that slow or stop time and the game, play and real clocks of the frame (see TimeScale)

### TimeScaleExtras extras = TimeScaleExtras.new() {#var-extras}

What the time styles do besides the scale, put on the game: the party's speed, the muffle and the music volume (see TimeScaleExtras)

### GameHost.SystemHub system_hub = null {#var-system-hub}

The hub of the game systems.

### Array[Timer] available_timers = [] {#var-available-timers}

========== TIMER POOL STORAGE ========== Array of available timers

## Method descriptions

### bool try_style( options: Dictionary ) {#method-try-style}

Plays a time style tried from the editor (the fields of TimeStyles.try_options) as a Story pulse with the key TimeStyles.TRY_KEY. False when it was refused

### Array get_party_players() {#method-get-party-players}

The characters of the party (every one: the player speed of a style is for all of them, in co-op every player's). Empty with no party

### void initialize( hub: GameHost.SystemHub ) {#method-initialize}

Keeps the hub. (The clocks stop by the time scale: the pause is a scale of 0, and play time stops with it; a menu that lets the world run must not stop them)

### void step( delta: float, real_delta: float ) {#method-step}

Moves time on by a game delta (scaled) and a real delta: the time scale and its clocks, then the clocks of the game (_process calls it every frame; a test may call it with its own numbers)

### float get_real_seconds() {#method-get-real-seconds}

The real clock in seconds since 1970 (UTC). It never goes back

### float get_hours( source: TimeSource ) {#method-get-hours}

The time of a clock in hours, as a number that only grows (what a feature stores to know when it is over)

### float hours_until_hour_of_day( hour: int, source: TimeSource ) {#method-hours-until-hour-of-day}

Hours from now until the clock of the day next reads this hour (a full day when it reads it now). The real clock is UTC; the play clock has no hour of the day and uses the one of the game

### void update_time_display() {#method-update-time-display}

Update the time display string

### void check_time_events() {#method-check-time-events}

Check for minute and hour changes and emit appropriate signals

### void set_time_from_string( time_string: String ) {#method-set-time-from-string}

Set game time from a string in "HH:MM" format

### void set_time( hours: int, minutes: int ) {#method-set-time}

Set game time using hours and minutes

### void advance_time( hours: int, minutes: int ) {#method-advance-time}

Advance time by a specific number of hours and minutes

### void initialize_timer_pool() {#method-initialize-timer-pool}

Makes the pool of timers that others borrow.

### Timer get_timer( timer_name: String = "NoNameDefined", timer_duration: float = 0.5, timer_one_shot: bool = true, clock: int = TimeScale.Clock.GAME ) {#method-get-timer}

Returns a timer from the pool or null if none are available. `clock` (TimeScale.Clock): GAME (the default) follows the time scale; REAL ignores it while time is slowed or stopped (Timer.ignore_time_scale; while nothing slows time it counts like any timer); PLAY too, and it waits while the game is paused. The clock is reset when the timer is returned

### void set_timer_clock( timer: Timer, clock: int ) {#method-set-timer-clock}

Sets the clock a pooled timer counts in (TimeScale.Clock)

### int get_timer_clock( timer: Timer ) {#method-get-timer-clock}

The clock a pooled timer counts in (TimeScale.Clock)

### void return_timer( timer: Timer ) {#method-return-timer}

Return a timer back to the pool

### int get_available_timer_count() {#method-get-available-timer-count}

Get the number of available timers in the pool

### int get_total_timer_count() {#method-get-total-timer-count}

Get total number of timers in the pool

### void apply_time_config( config: TimeConfig, reset_clock: bool = true ) {#method-apply-time-config}

Apply a TimeConfig to control time flow `reset_clock` true (the start of a game): the clock of the day and the running clock both start at the config's starting time. False (a world was loaded): the running clock is never set back (timed worlds and cooldowns count on it); only when the config is a different one (a dream, a frozen dungeon) does the time of day go to its starting time, forwards, the same way set_time does

### Dictionary to_save_data() {#method-to-save-data}

Save time state

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Load time state

### void register_pool_for_ticking( pool: PoolInstance ) {#method-register-pool-for-ticking}

========== SHARED POOL TICK ==========

### void unregister_pool_from_ticking( pool: PoolInstance ) {#method-unregister-pool-from-ticking}

Stops a pool from regenerating or decaying over time.

### int get_ticking_pool_count() {#method-get-ticking-pool-count}

How many pools are on the shared tick right now

