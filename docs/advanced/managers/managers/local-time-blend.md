<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LocalTimeBlend

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

How the sources of a LOCAL TIME make one factor (LocalTime, one channel at a time; also the time zones at a point): **the slowest of the slows times the fastest of the fasts**. Two slow zones of 0.5 give 0.5 (not 0.25), two hastes of 2 give 2 (not 4), a slow of 0.5 and a haste of 2 give 1. Any source at 0 stops the thing, whatever else there is. The result is kept between 0 and LocalTime.MAX_FACTOR (3). **A hit-stop holds what it says** (2026-12-18): while a source whose key begins with one of `holds` (a hit-stop of Only the fighters, "hitstop:&lt;number&gt;") is on a channel, the sources of `gives_way` (the Player speed of a slow motion, "player_speed") do not count there: a hit-stop of 0.05 on a member at twice the world is 0.05, not 0.1. They come back as the hit-stop lets go (`give_way_power`), so nothing jumps when it ends. A Time Dilation or a time zone still counts (a haste of 1.5 on top: 0.075). LocalTime gives each channel's sources to `combine_sources`; the time zones at a point only have factors (`combine`). A coder replaces the rule by extending this class and setting `LocalTime.blend = MyBlend.new()` (it is shared by every local time), or changes the lists.

## Variables

| | | |
|---|---|---|
| `Array` | [holds](#var-holds) | `[HitStopReactor.LOCAL_KEY_PREFIX]` |
| `Array` | [gives_way](#var-gives-way) | `[TimeScaleExtras.PLAYER_SPEED_KEY]` |
| `float` | [give_way_power](#var-give-way-power) | `3.0` |

## Methods

| | |
|---|---|
| `float` | [combine_sources](#method-combine-sources)( `sources: Dictionary` ) |
| `float` | [combine](#method-combine)( `factors: Array` ) |

## Variable descriptions

### Array holds = [HitStopReactor.LOCAL_KEY_PREFIX] {#var-holds}

The beginnings of the keys of the sources that hold what they say (HitStopReactor.LOCAL_KEY_PREFIX)

### Array gives_way = [TimeScaleExtras.PLAYER_SPEED_KEY] {#var-gives-way}

The keys of the sources that give way to them (TimeScaleExtras.PLAYER_SPEED_KEY)

### float give_way_power = 3.0 {#var-give-way-power}

How a source that gives way comes back while the hold lets go: it counts as its factor to the power of (the hold's factor ^ this). At a hold of 0.05 it counts as 1.0001 (nothing), at 0.5 as 1.09 (of 2), at 1 fully. Higher keeps it out longer

## Method descriptions

### float combine_sources( sources: Dictionary ) {#method-combine-sources}

The factor of one channel's sources (key -&gt; factor, each 0 to MAX_FACTOR); 1 when there are none. The sources of `gives_way` count less while one of `holds` is there (see above), then `combine` blends them

### float combine( factors: Array ) {#method-combine}

The factor of the given source factors (each 0 to MAX_FACTOR); 1 when there are none

