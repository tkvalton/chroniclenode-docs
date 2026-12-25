<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LongNames

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

A long name never widens a page: a button or drop-down of the Database view whose words need more than MOST pixels is cut with "..." and says the whole in its tooltip (where there is room it is still shown whole), and a label that long goes onto more lines. Short words are left as they are. It watches the controls as the forms make them.

## Methods

| | |
|---|---|
| `void` | [watch](#method-watch)( `view: Control` ) *static* |

## Constants

- `float` **MOST** = `260.0`
- `StringName` **WATCHED** = `&"long_names_watched"`

## Method descriptions

### void watch( view: Control ) {#method-watch}

Watches every control under `view`, the ones made later too

