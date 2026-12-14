<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeDilationEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

TimeDilationEffect (Time Dilation; named Time Slow until 2026-12-14, renamed because it also speeds time up) changes the OWN TIME of its target: below 1 the entity moves, animates, casts and attacks slower, the effects on it play slower and its buffs, damage over time and cooldowns run slower, while the rest of the world runs on; above 1 (a haste of time, up to LocalTime.MAX_FACTOR = 3) all of that runs faster. At 0 it stands still in its pose: it cannot move, turn, attack, cast or use anything (a running cast waits, its buffs and cooldowns are paused), but it can still be hit. It is a source of the entity's LocalTime with the key `effect:<instance id>`; with several sources (other Time Dilations, a time zone) the slowest slow times the fastest haste counts (LocalTimeBlend). See docs/systems/time-scale-plan.md, Local time.

## Description

- What it changes can be picked: movement, animation, actions, VFX, timers (all by default).
- It can ease in and out (seconds of game time).
- Its own duration is world time (it never follows the time it changes, or a stop at 0 would never end: can_follow_local_time) and it is taken off cleanly when

it ends, is dispelled, on death and when a map change removes it.

- Gameplay Config &gt; General &gt; Time &gt; Local time effects off: it changes no one's time (LocalTime.effects_enabled).

## Properties

| | | |
|---|---|---|
| `float` | [time_factor](#prop-time-factor) | `0.5` |
| `float` | [ease_in](#prop-ease-in) | `0.0` |
| `float` | [ease_out](#prop-ease-out) | `0.0` |
| `bool` | [affects_movement](#prop-affects-movement) | `true` |
| `bool` | [affects_animation](#prop-affects-animation) | `true` |
| `bool` | [affects_actions](#prop-affects-actions) | `true` |
| `bool` | [affects_vfx](#prop-affects-vfx) | `true` |
| `bool` | [affects_timers](#prop-affects-timers) | `true` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `int` | [get_channels](#method-get-channels)() |
| `bool` | [can_follow_local_time](#method-can-follow-local-time)() |
| `StringName` | [source_key](#method-source-key)( `effect_instance: EffectInstance` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `Array[Dictionary]` | [validate](#method-validate)() |

## Constants

- `String` **KEY_PREFIX** = `"effect:"` - The prefix of the source's key: "effect:&lt;instance id&gt;"
- `String` **TARGET_KEY** = `"time_dilation_target"` - The key of the changed entity in the instance's custom data

## Property descriptions

*Time Dilation*

### float time_factor = 0.5 {#prop-time-factor}

How fast the target's own time runs: 0.5 is half speed, 0 stops it in its pose (it can still be hit), 2 is twice as fast (a haste of time, at most 3)

### float ease_in = 0.0 {#prop-ease-in}

Seconds (game time) over which the change comes in (0: at once)

### float ease_out = 0.0 {#prop-ease-out}

Seconds (game time) over which the target goes back to normal speed when the effect ends (0: at once)

### bool affects_movement = true {#prop-affects-movement}

Changes walking, running, swimming, flying, falling, knockbacks and turning

### bool affects_animation = true {#prop-affects-animation}

Changes the animations (the whole animation tree)

### bool affects_actions = true {#prop-affects-actions}

Changes casts, channels, the draw of a shot, the swing timer and timed uses

### bool affects_vfx = true {#prop-affects-vfx}

Changes the visual effects on the target (particles, animation players)

### bool affects_timers = true {#prop-affects-timers}

Changes the durations and ticks of the effects on the target (buffs, damage and heals over time; those with Follows local time) and its cooldowns

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Changes the target's own time (a tick of a periodic effect does not change it again)

### int get_channels() {#method-get-channels}

The channels it changes (a mask of LocalTime.Channel)

### bool can_follow_local_time() {#method-can-follow-local-time}

Its own duration is world time: it does not follow the time it changes (a stop at 0 would never end)

### StringName source_key( effect_instance: EffectInstance ) {#method-source-key}

The key of an instance's source ("effect:&lt;id&gt;")

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

The effect ended: the target goes back to normal speed (over the ease out)

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does (with a warning when the local time effects are off).

### Array[Dictionary] validate() {#method-validate}

Validation

