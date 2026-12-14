<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeScaleBlend

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

How the requests of the time scale that count make one scale: **the slowest wins** (two slow motions of 0.5 give 0.5, not 0.25), so no mix of requests can freeze the game by accident. The TimeScale has already taken out what does not count: a Pause request (it always gives 0, whatever this rule says) and the Gameplay and Hit-stop requests a Story request holds off. A coder replaces the rule by extending this class and setting `TimeScale.current.blend = MyBlend.new()`.

## Methods

| | |
|---|---|
| `float` | [combine](#method-combine)( `requests: Array` ) |
| `TimeScale.Request` | [sound_leader](#method-sound-leader)( `requests: Array` ) |

## Method descriptions

### float combine( requests: Array ) {#method-combine}

The scale from the requests that count (each one's scale after its ease: TimeScale.Request.get_eased_scale); 1 when there are none

### TimeScale.Request sound_leader( requests: Array ) {#method-sound-leader}

The request whose sounds rule (Follow / Keep / Pause) the sounds of the world follow: the slowest (the first of two equal ones). Null when none counts

