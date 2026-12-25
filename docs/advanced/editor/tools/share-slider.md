<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ShareSlider

**Inherits:** [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The thin slider along the lower edge of a percentage box (KeepBox.with_slider), as the number fields of the Godot editor have one: a drag or a click sets whole percents, the wheel stays the box's. It only follows the box: a value that is finer than a whole percent stays as it is until somebody drags.

## Methods

| | |
|---|---|
| `ShareSlider` | [on](#method-on)( `box: SpinBox` ) *static* |
| `float` | [part](#method-part)() |

## Method descriptions

### ShareSlider on( box: SpinBox ) {#method-on}

Puts a slider on a box whose two ends are hard

### float part() {#method-part}

How far along the box its value is, 0 to 1

