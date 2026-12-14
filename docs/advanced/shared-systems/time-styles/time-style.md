<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeStyle

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A style of slow motion or of a stop: how slow, how long, how it eases in and out and what the sounds of the world do. A request of the time scale is usually made from one (`TimeScale.current.pulse(&"slam", style)`, `hold(&"boss", style, TimeScale.Kind.STORY)`); the caller adds the key and the kind. Saved as the database type `time_style` (src/data/time_styles/&lt;id&gt;.tres): the presets are made and tried in Types &amp; Groups &gt; Time Styles (eight ship with the toolkit, see TimeStyles); a field that picks a preset refers to it, a style made in a field is inline (TimeStyleField). See docs/systems/time-scale-plan.md.

## Properties

| | | |
|---|---|---|
| `float` | [scale](#prop-scale) | `0.3` |
| `float` | [hold_seconds](#prop-hold-seconds) | `0.0` |
| `float` | [ease_in_seconds](#prop-ease-in-seconds) | `0.0` |
| `float` | [ease_out_seconds](#prop-ease-out-seconds) | `0.0` |
| `TimeScale.Sounds` | [sounds](#prop-sounds) | `TimeScale.Sounds.FOLLOW` |

## Methods

| | |
|---|---|
| `Dictionary` | [to_options](#method-to-options)() |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |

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

## Method descriptions

### Dictionary to_options() {#method-to-options}

The fields of a request this style gives (TimeScale.hold / pulse read them): scale, hold, ease_in, ease_out, sounds

### String describe() {#method-describe}

A short text: "0.30, 4 s, ease 0.2 / 0.3 s, sounds follow"

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings (the Time Styles tab and the field of an inline style show them)

