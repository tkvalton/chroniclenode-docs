<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LocalTimeTriggers

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the triggers Entity Local Time Changed and Player Local Time Changed share: the choices, the state of a character's own time, and the watch of one of them.

## Methods

| | |
|---|---|
| `float` | [factor_of](#method-factor-of)( `local_time: LocalTime, channel: int, count_hit_stops: bool` ) *static* |
| `int` | [state_of](#method-state-of)( `factor: float` ) *static* |
| `bool` | [matches](#method-matches)( `wanted: int, state: int` ) *static* |
| `String` | [objective_text](#method-objective-text)( `wanted: int, who: String` ) *static* |

## Enumerations

### enum Change {#enum-change}

The state a character's time goes into (ANY = every change of state)

- **SLOWED** = `0`
- **SPED_UP** = `1`
- **STOPPED** = `2`
- **NORMAL** = `3`
- **ANY** = `4`

### enum ChannelFilter {#enum-channelfilter}

The part of the time that is looked at

- **ANY** = `0`
- **MOVEMENT** = `1`
- **ANIMATION** = `2`
- **ACTIONS** = `3`
- **VFX** = `4`
- **TIMERS** = `5`

## Constants

- `String` **HIT_STOP_PREFIX** = `"hitstop:"` - The hit-stops' sources begin with this (HitStopReactor)
- `Dictionary` **CHANNEL_OF** = `{`

## Method descriptions

### float factor_of( local_time: LocalTime, channel: int, count_hit_stops: bool ) {#method-factor-of}

The factor of a local time as the trigger sees it: of one channel, or of all (a stopped one first, then the slowest, then the fastest; 1 = all normal)

### int state_of( factor: float ) {#method-state-of}

The state of a factor (a Change; never ANY)

### bool matches( wanted: int, state: int ) {#method-matches}

Does going into `state` count for the choice?

### String objective_text( wanted: int, who: String ) {#method-objective-text}

The line of a quest objective

