<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeStyle

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A style of slow motion or of a stop: how slow, how long, how it eases in and out and what the sounds of the world do; and (phase 5, 2026-12-16) how fast the party moves in it, how muffled the world sounds and how loud the music is (TimeScaleExtras puts them on the game). A request of the time scale is usually made from one (`TimeScale.current.pulse(&"slam", style)`, `hold(&"boss", style, TimeScale.Kind.STORY)`); the caller adds the key and the kind. Saved as the database type `time_style` (src/data/time_styles/&lt;id&gt;.tres): the presets are made and tried in Types &amp; Groups &gt; Time Styles (eight ship with the toolkit, see TimeStyles); a field that picks a preset refers to it, a style made in a field is inline (TimeStyleField). See docs/systems/time-scale-plan.md.

## Properties

| | | |
|---|---|---|
| `float` | [scale](#prop-scale) | `0.3` |
| `float` | [hold_seconds](#prop-hold-seconds) | `0.0` |
| `float` | [ease_in_seconds](#prop-ease-in-seconds) | `0.0` |
| `float` | [ease_out_seconds](#prop-ease-out-seconds) | `0.0` |
| `TimeScale.Sounds` | [sounds](#prop-sounds) | `TimeScale.Sounds.FOLLOW` |
| `float` | [player_speed](#prop-player-speed) | `0.0` |
| `bool` | [player_speed_covers_actions](#prop-player-speed-covers-actions) | `false` |
| `float` | [muffle](#prop-muffle) | `0.0` |
| `float` | [music_volume](#prop-music-volume) | `1.0` |

## Methods

| | |
|---|---|
| `Dictionary` | [to_options](#method-to-options)() |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |
| `Dictionary` | [get_field_display](#method-get-field-display)() |

## Constants

- `Array[String]` **EXTRA_FIELDS** = `["player_speed", "player_speed_covers_actions", "muffle", "music_volume"]` - The settings of the group "Player speed and sound" (the Time Styles tab draws them under their own heading)

## Property descriptions

### float scale = 0.3 {#prop-scale}

How fast the world runs (0 = stopped, 1 = normal). A hit-stop uses 0.05 rather than 0: a spark that starts during it still shows, and physics never sees a delta of 0

### float hold_seconds = 0.0 {#prop-hold-seconds}

Seconds it stays at its scale after the ease in (play time). 0 = until it is released (a pulse with 0 lasts TimeScale.PULSE_DEFAULT_HOLD)

### float ease_in_seconds = 0.0 {#prop-ease-in-seconds}

Seconds it takes to go from normal time to its scale (play time). Hit-stops use 0

### float ease_out_seconds = 0.0 {#prop-ease-out-seconds}

Seconds it takes to come back to normal time when it ends or is released (play time)

### TimeScale.Sounds sounds = TimeScale.Sounds.FOLLOW {#prop-sounds}

What the sounds of the world do while it is the slowest request: follow the scale (pitched down, never below half), keep (a hit-stop: the impact must sound) or pause

*Player speed and sound*

### float player_speed = 0.0 {#prop-player-speed}

How fast the party moves and animates while this style sets the scale, as a share of normal speed (0 = they slow with the world). At 0.3 with 0.6 the party moves at 0.6 while the world crawls, with its pets and the mounts it rides. Only movement and animation (unless player_speed_covers_actions): casts, cooldowns and effects stay on game time. Never more than 3 times the world

### bool player_speed_covers_actions = false {#prop-player-speed-covers-actions}

The player speed also covers casts and attacks: the party's casts, channels, swing timer, cooldowns and global cooldown run at the player speed too (the Actions and Timers channels of its local time), with its pets and mounts, and a cast's animation plays at its own speed (it keeps to the cast by itself). Off by default. On, the party casts and attacks faster in real seconds while the world crawls: a balance choice, above all in co-op, where every player's character gets it. Effects, their durations and ticks stay on game time

### float muffle = 0.0 {#prop-muffle}

How muffled the sounds of the world are (a low-pass filter on the SFX and Ambience buses): 0 = not at all, 1 = strongly. It eases in and out with the style

### float music_volume = 1.0 {#prop-music-volume}

The volume of the music while it lasts (the Music bus): 1 = untouched, 0.5 = half, 0 = silent. It eases in and out with the style

## Method descriptions

### Dictionary to_options() {#method-to-options}

The fields of a request this style gives (TimeScale.hold / pulse read them): scale, hold, ease_in, ease_out, sounds, player_speed, player_speed_covers_actions, muffle, music_volume

### String describe() {#method-describe}

A short text: "0.30, 4 s, ease 0.2 / 0.3 s, sounds follow" (then "player 60 %" or "player 60 % with casts", "muffled 60 %", "music 50 %" when the style changes them)

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings (the Time Styles tab and the field of an inline style show them)

### Dictionary get_field_display() {#method-get-field-display}

How the editor shows the settings (ResourcePropertyForm): the extras as percent

