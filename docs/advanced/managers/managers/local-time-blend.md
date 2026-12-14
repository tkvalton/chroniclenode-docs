<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LocalTimeBlend

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

How the sources of a LOCAL TIME make one factor (LocalTime, one channel at a time; also the time zones at a point): **the slowest of the slows times the fastest of the fasts**. Two slow zones of 0.5 give 0.5 (not 0.25), two hastes of 2 give 2 (not 4), a slow of 0.5 and a haste of 2 give 1. Any source at 0 stops the thing, whatever else there is. The result is kept between 0 and LocalTime.MAX_FACTOR (3). A coder replaces the rule by extending this class and setting `LocalTime.blend = MyBlend.new()` (it is shared by every local time).

## Methods

| | |
|---|---|
| `float` | [combine](#method-combine)( `factors: Array` ) |

## Method descriptions

### float combine( factors: Array ) {#method-combine}

The factor of the given source factors (each 0 to MAX_FACTOR); 1 when there are none

