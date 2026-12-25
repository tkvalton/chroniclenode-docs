<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# KeepBox

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

A number box of the editors never changes a value of the file only because the record was opened and saved. A plain SpinBox does: it rounds a value to its step and cuts it at its ends. Every box of a setting goes through one of these, before or after its value is set in the scene, but before a value of a record is put in it:

## Description

- `number`: any value is shown and kept, also one past the ends or finer than the step. The ends and the step stay what the arrows start from.
- `within`: the ends are hard, because the game cannot take more (a probability); only a finer value is kept.
- `whole`: a whole number past the ends is shown and kept; the step stays (an int setting).

The lower end stays for who edits: a value of the record below it is shown and kept (the box goes down as far as that value and no further), but nothing below it can be typed, stepped or dragged. A box that took any value below before (allow_lesser) still does. The box itself has allow_lesser on, so a value given by the page is never cut; the end is closed for the time somebody works the box, from the value it holds then, so another record starts from the normal end again. The step of `number` and `within` becomes 0 (no rounding at all: a fine step would still move a value by its last digits) and the arrows take the old step.

- `percent`: a share stored 0 to 1 is shown and typed as a percentage: the box says "20 %" and its `value` is 0.2. The ends, the steps and everything the page reads and writes stay 0 to 1; only the text is times 100.

SpinBox then writes 16 digits ("2.2000000000000002"), so the text is written here: as short as the value allows.

## Methods

| | |
|---|---|
| `SpinBox` | [number](#method-number)( `spin: SpinBox, arrows: float = 0.0` ) *static* |
| `SpinBox` | [within](#method-within)( `spin: SpinBox, arrows: float = 0.0` ) *static* |
| `SpinBox` | [percent](#method-percent)( `spin: SpinBox, minus_means: String = ""` ) *static* |
| `SpinBox` | [with_slider](#method-with-slider)( `spin: SpinBox` ) *static* |
| `void` | [no_percent](#method-no-percent)( `spin: SpinBox` ) *static* |
| `bool` | [shows_percent](#method-shows-percent)( `spin: SpinBox` ) *static* |
| `SpinBox` | [whole](#method-whole)( `spin: SpinBox` ) *static* |
| `SpinBox` | [fit](#method-fit)( `spin: SpinBox, hard: bool = false` ) *static* |
| `bool` | [keeps](#method-keeps)( `spin: SpinBox` ) *static* |
| `void` | [takes_lower](#method-takes-lower)( `spin: SpinBox, any: bool` ) *static* |
| `String` | [text_of](#method-text-of)( `value: float` ) *static* |
| `void` | [refresh](#method-refresh)( `spin: SpinBox` ) *static* |

## Method descriptions

### SpinBox number( spin: SpinBox, arrows: float = 0.0 ) {#method-number}

*No description yet.*

### SpinBox within( spin: SpinBox, arrows: float = 0.0 ) {#method-within}

*No description yet.*

### SpinBox percent( spin: SpinBox, minus_means: String = "" ) {#method-percent}

Shows a value stored 0 to 1 as a percentage (after its ends and step are set). `minus_means`: what a value below 0 means ("no limit"); it is shown and typed as it is

### SpinBox with_slider( spin: SpinBox ) {#method-with-slider}

A percentage box with a thin slider along its lower edge, when both of its ends are hard (from 0 to 100 %)

### void no_percent( spin: SpinBox ) {#method-no-percent}

The box shows its value as it is again

### bool shows_percent( spin: SpinBox ) {#method-shows-percent}

*No description yet.*

### SpinBox whole( spin: SpinBox ) {#method-whole}

*No description yet.*

### SpinBox fit( spin: SpinBox, hard: bool = false ) {#method-fit}

For a box made from options or a range hint, after its ends and step are set and before its value: a probability or share (its end is 1 or less, or 100 %) keeps hard ends; a box with a step below 1 holds a float, one with a step of 1 an int. `hard`: the ends stay (a count that makes objects, a level)

### bool keeps( spin: SpinBox ) {#method-keeps}

Is it a box of `number` or `within` (its step is 0 and stays so)?

### void takes_lower( spin: SpinBox, any: bool ) {#method-takes-lower}

Says after the fact whether a box takes values below its lower end (a setting of the record decides, as "allow negative values")

### String text_of( value: float ) {#method-text-of}

The text of a value: a whole number without ".0", a number that came from a float of 32 bits (a vector, a color) as that float is written

### void refresh( spin: SpinBox ) {#method-refresh}

Writes the text again, after a value that was set without a signal

