<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeScaleBlend

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

How the requests of the time scale that count make one scale: **the slowest wins** (two slow motions of 0.5 give 0.5, not 0.25), so no mix of requests can freeze the game by accident. The TimeScale has already taken out what does not count: a Pause request (it always gives 0, whatever this rule says) and the Gameplay and Hit-stop requests a Story request holds off. The same goes for the extras of the styles (phase 5): the strongest muffle and the quietest music win, and the party's speed comes from sound_leader, the request that sets the scale. A coder replaces the rule by extending this class and setting `TimeScale.current.blend = MyBlend.new()`.

## Methods

| | |
|---|---|
| `float` | [combine](#method-combine)( `requests: Array` ) |
| `TimeScale.Request` | [sound_leader](#method-sound-leader)( `requests: Array` ) |
| `float` | [combine_muffle](#method-combine-muffle)( `requests: Array` ) |
| `float` | [combine_music_volume](#method-combine-music-volume)( `requests: Array` ) |

## Method descriptions

### float combine( requests: Array ) {#method-combine}

The scale from the requests that count (each one's scale after its ease: TimeScale.Request.get_eased_scale); 1 when there are none

### TimeScale.Request sound_leader( requests: Array ) {#method-sound-leader}

The request whose sounds rule (Follow / Keep / Pause) the sounds of the world follow, and whose Player speed in slow motion the party gets: the slowest (the first of two equal ones), the one that sets the scale. Null when none counts

### float combine_muffle( requests: Array ) {#method-combine-muffle}

How muffled the sounds of the world are from the requests that count (each one's muffle after its ease: TimeScale.Request.get_eased_muffle): the strongest wins. 0 when none muffles

### float combine_music_volume( requests: Array ) {#method-combine-music-volume}

The volume of the music from the requests that count (each one's after its ease: TimeScale.Request.get_eased_music_volume): the quietest wins. 1 when none lowers it

