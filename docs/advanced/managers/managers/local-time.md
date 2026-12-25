<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LocalTime

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

LOCAL TIME of one thing in the world: how fast the own time of an entity (or a projectile, or an effect) runs, from 0 (stopped) through 1 (normal) to MAX_FACTOR (3 times as fast). A time zone (TimeZoneEffect) or a Time Dilation (TimeDilationEffect) slows or speeds up the movement, animations, actions, effects and timers of what is in it or on it (2026-12-14). See docs/systems/time-scale-plan.md, Local time.

## Description

- It works ON TOP of the global time scale (TimeScale, which the ChronoManager owns): the engine already slows everything by the global scale, this changes one thing more. A 0.5 here during a global 0.5 is a quarter of real time. Nothing here writes Engine.time_scale.
- **Sources.** Anything can change the thing's time with a key and a factor (0..MAX_FACTOR), like the global requests: `set_source(&"my_key", 0.5)`, `remove_source(&"my_key")`. Several make one factor by the rule of LocalTimeBlend: the slowest of the slows times the fastest of the fasts (two slows of 0.5 give 0.5, a slow of 0.5 and a haste of 2 give 1), any 0 stops; a hit-stop holds what it says (the player speed does not count beside it). The Time Dilation effect uses `effect:<instance id>`, a time zone `zone:<instance id>:<count>`.
- **Channels.** A source says what it changes: MOVEMENT (walking, falling, knockbacks, turning), ANIMATION (the whole animation tree), ACTIONS (casts, channels, the swing timer, a timed use), VFX (the effects on the thing) and TIMERS (the durations and ticks of the effects on it, its cooldowns). Every system reads `factor(channel)`; `factor_changed` tells when one changes.
- **Timers and tweens** are counted in local time with `track_timer` / `start_timer` / `track_tween`: when the factor changes, a running timer keeps how far along it is (its time left is multiplied by old / new; at 0 it is paused), so a cast or a buff slowed half way slows from that moment and speeds up again when it is released. A timer started while the factor is not 1 starts at its seconds / the factor.
- What stays on world time: the timers of the AI, the internal cooldowns of procs, combo windows and the time effects themselves; any effect can keep world time with Effect.follows_local_time off.

It is per thing, so it works in multiplayer the same way: no global state but the list of time zones (for the projectiles and the effects that are not on an entity) and the rule that blends the sources. Gameplay Config &gt; General &gt; Time &gt; Local time effects (on by default) turns the Time Dilation and Time Zone effects and the hit-stops of Only the fighters (HitStopReactor, sources "hitstop:&lt;number&gt;") off (effects_enabled); a source of your own code still works.

## Variables

| | | |
|---|---|---|
| `LocalTimeBlend` | [blend](#var-blend) | `LocalTimeBlend.new()` |

## Methods

| | |
|---|---|
| `void` | [set_source](#method-set-source)( `key: StringName, factor: float, channels: int = ALL_CHANNELS` ) |
| `void` | [remove_source](#method-remove-source)( `key: StringName` ) |
| `void` | [ease_source](#method-ease-source)( `key: StringName, factor: float, channels: int, seconds: float, node: Node, remove_at_end: bool = false` ) |
| `bool` | [has_source](#method-has-source)( `key: StringName` ) |
| `float` | [get_source_factor](#method-get-source-factor)( `key: StringName` ) |
| `int` | [get_source_channels](#method-get-source-channels)( `key: StringName` ) |
| `Array` | [get_source_keys](#method-get-source-keys)() |
| `void` | [clear](#method-clear)() |
| `float` | [factor](#method-factor)( `channel: int = Channel.MOVEMENT` ) |
| `float` | [factor_without](#method-factor-without)( `channel: int, prefixes: Array` ) |
| `bool` | [is_stopped](#method-is-stopped)( `channel: int = Channel.MOVEMENT` ) |
| `bool` | [is_normal](#method-is-normal)() |
| `Timer` | [track_timer](#method-track-timer)( `timer: Timer, channel: int = Channel.ACTIONS` ) |
| `Timer` | [start_timer](#method-start-timer)( `timer: Timer, seconds: float, channel: int = Channel.TIMERS` ) |
| `float` | [local_time_left](#method-local-time-left)( `timer: Timer` ) *static* |
| `void` | [untrack_timer](#method-untrack-timer)( `timer: Timer` ) |
| `bool` | [is_tracking_timer](#method-is-tracking-timer)( `timer: Timer` ) |
| `void` | [release_timer](#method-release-timer)( `timer: Timer` ) *static* |
| `Tween` | [track_tween](#method-track-tween)( `tween: Tween, channel: int = Channel.ANIMATION` ) |
| `bool` | [effects_enabled](#method-effects-enabled)() *static* |
| `void` | [add_zone](#method-add-zone)( `zone: Zone` ) *static* |
| `void` | [remove_zone](#method-remove-zone)( `key: StringName` ) *static* |
| `Zone` | [get_zone](#method-get-zone)( `key: StringName` ) *static* |
| `bool` | [has_zones](#method-has-zones)() *static* |
| `Array[Zone]` | [get_zones](#method-get-zones)() *static* |
| `float` | [zone_factor_at](#method-zone-factor-at)( `point: Vector3, originator: Variant = null, for_vfx: bool = false` ) *static* |
| `void` | [clear_zones](#method-clear-zones)() *static* |
| `bool` | [shape_contains](#method-shape-contains)( `shape: Shape3D, xform: Transform3D, point: Vector3` ) *static* |

## Signals

### factor_changed( channel: int, factor: float ) {#signal-factor-changed}

A factor of a channel changed (0 = stopped, 1 = normal)

### changed() {#signal-changed}

Any factor changed

## Enumerations

### enum Channel {#enum-channel}

What a source changes

- **MOVEMENT** = `1` - Walking, running, swimming, flying, gravity and falling, knockbacks and movement effects, turning
- **ANIMATION** = `2` - The whole animation tree (locomotion, ability one-shots, status animations) and its blend fades and finish timers
- **ACTIONS** = `4` - Casts, channels, the draw of a shot, the delay of an ability's effects, the swing timer of a weapon, a timed use of an object
- **VFX** = `8` - The effects on the thing: particles and animation players
- **TIMERS** = `16` - The durations and ticks of the effects on it (buffs, damage and heals over time), its cooldowns and its global cooldown

## Constants

- `int` **ALL_CHANNELS** = `31` - All five channels
- `Array[int]` **CHANNELS** = `[Channel.MOVEMENT, Channel.ANIMATION, Channel.ACTIONS, Channel.VFX, Channel.T...` - The channels, one by one
- `float` **MAX_FACTOR** = `3.0` - The fastest a local time runs (a haste of time): 3 times as fast. Faster, a step of movement gets long enough to skip through thin walls, the animations blur and a 10 s buff is gone in 2 s
- `StringName` **EFFECTS_SWITCH** = `&"local_time_effects"` - The switch of Gameplay Config &gt; General &gt; Time that turns the local time effects (Time Dilation, Time Zone, the hit-stops of Only the fighters) on or off
- `StringName` **TIMER_OWNER_META** = `&"local_time_owner"` - The metas of a tracked timer: who tracks it, its channel, the factor its times are counted at now, and whether it waits at 0
- `StringName` **TIMER_CHANNEL_META** = `&"local_time_channel"`
- `StringName` **TIMER_FACTOR_META** = `&"local_time_factor"`
- `StringName` **TIMER_STOPPED_META** = `&"local_time_stopped"`
- `Array[StringName]` **TIMER_METAS** = `[TIMER_OWNER_META, TIMER_CHANNEL_META, TIMER_FACTOR_META, TIMER_STOPPED_META]`

## Variable descriptions

### LocalTimeBlend blend = LocalTimeBlend.new() {#var-blend}

How the sources make one factor (shared by every local time and the time zones). A coder sets their own rule with `LocalTime.blend = MyBlend.new()`

## Method descriptions

### void set_source( key: StringName, factor: float, channels: int = ALL_CHANNELS ) {#method-set-source}

Changes the thing's time: `factor` 0 (stopped), below 1 (slower), 1 (normal) or above (faster, up to MAX_FACTOR) for the `channels` (a mask of Channel; all by default). The same key again replaces its source

### void remove_source( key: StringName ) {#method-remove-source}

Takes a source away (nothing when there is none)

### void ease_source( key: StringName, factor: float, channels: int, seconds: float, node: Node, remove_at_end: bool = false ) {#method-ease-source}

Moves a source to `factor` over `seconds` of game time (a tween of `node`, as an ease in or out); `remove_at_end` takes it away when it gets there (an ease out to 1). No node or no seconds: at once

### bool has_source( key: StringName ) {#method-has-source}

Is there a source with this key?

### float get_source_factor( key: StringName ) {#method-get-source-factor}

The factor of a source (1 when there is none)

### int get_source_channels( key: StringName ) {#method-get-source-channels}

The channels of a source (a mask of Channel; 0 when there is none)

### Array get_source_keys() {#method-get-source-keys}

The keys of the sources

### void clear() {#method-clear}

Takes every source away (death, a reset): the thing runs at normal speed again

### float factor( channel: int = Channel.MOVEMENT ) {#method-factor}

How fast a channel runs now: 1 normal, 0 stopped, above 1 faster (the sources blended by LocalTimeBlend)

### float factor_without( channel: int, prefixes: Array ) {#method-factor-without}

How fast a channel runs without the sources whose key begins with one of `prefixes` (blended by the same rule). The sounds of an entity follow its animation without its hit-stops (SfxPlayerPool.own_sound_factor leaves out HitStopReactor's "hitstop:" sources: a hit-stop leaves the sounds alone)

### bool is_stopped( channel: int = Channel.MOVEMENT ) {#method-is-stopped}

Is the channel stopped (a factor of 0)?

### bool is_normal() {#method-is-normal}

Do all channels run at normal speed?

### Timer track_timer( timer: Timer, channel: int = Channel.ACTIONS ) {#method-track-timer}

Counts a timer in local time, at the factor of `channel`: its time left and its wait time are divided by the factor (a running timer keeps how far along it is; at 0 it waits, paused). Call it before or after start() of a timer whose wait time was just set (ChronoManager.get_timer); to start it again with other seconds, use start_timer. A pooled timer is let go when it is returned (ChronoManager.return_timer)

### Timer start_timer( timer: Timer, seconds: float, channel: int = Channel.TIMERS ) {#method-start-timer}

Starts a timer for `seconds` of local time at the factor of `channel` (it is tracked from now on: a later change of the factor stretches or shortens it). For a timer that is started again with new seconds (the global cooldown); at 0 it starts paused

### float local_time_left( timer: Timer ) {#method-local-time-left}

The seconds of local time left on a timer (its time left times the factor it is counted at; a timer no local time tracks: its time left). For saves: a buff saved while slowed comes back with what was left of it

### void untrack_timer( timer: Timer ) {#method-untrack-timer}

Lets a timer go: it counts at normal speed again (its time left back at a factor of 1)

### bool is_tracking_timer( timer: Timer ) {#method-is-tracking-timer}

Is the timer stretched by this local time?

### void release_timer( timer: Timer ) {#method-release-timer}

Forgets a timer's local time (the ChronoManager calls it when a pooled timer comes back)

### Tween track_tween( tween: Tween, channel: int = Channel.ANIMATION ) {#method-track-tween}

Runs a tween at the factor of `channel` (Tween.set_speed_scale). Gives the tween back

### bool effects_enabled() {#method-effects-enabled}

Do the local time effects (Time Dilation, Time Zone, the hit-stops of Only the fighters) change time? Gameplay Config &gt; General &gt; Time &gt; Local time effects; on when the config has no such field

### void add_zone( zone: Zone ) {#method-add-zone}

Adds a zone to the list (a zone with the same key is replaced)

### void remove_zone( key: StringName ) {#method-remove-zone}

Takes a zone off the list

### Zone get_zone( key: StringName ) {#method-get-zone}

The zone with this key (null when there is none)

### bool has_zones() {#method-has-zones}

Are there time zones now? (A quick check before asking where)

### Array[Zone] get_zones() {#method-get-zones}

The zones now

### float zone_factor_at( point: Vector3, originator: Variant = null, for_vfx: bool = false ) {#method-zone-factor-at}

How fast time runs at a point for a projectile of `originator` (`for_vfx`: an effect that plays there): the zones that have the point and change it, blended like sources (LocalTimeBlend: the slowest slow times the fastest haste, any 0 stops), else 1

### void clear_zones() {#method-clear-zones}

Ends every zone (a map change, a load, the way back to the menu): what they changed runs at normal speed again

### bool shape_contains( shape: Shape3D, xform: Transform3D, point: Vector3 ) {#method-shape-contains}

Is a point inside a shape placed at `xform`? Exact for spheres, boxes, cylinders, capsules and the flat shapes of the shape window (AreaShape); other shapes by the box round their debug mesh

