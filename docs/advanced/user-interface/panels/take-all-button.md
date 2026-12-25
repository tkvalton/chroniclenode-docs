<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TakeAllButton

**Inherits:** [Button](https://docs.godotengine.org/en/stable/classes/class_button.html)

The "Take all" button of a window that gives things (a corpse, a chest, a letter). It shows the key that presses it: the input action `take_all`, which the player can change in the keybinds menu. The key works while the button is on the screen, and is not used up otherwise

## Methods

| | |
|---|---|
| `void` | [refresh_text](#method-refresh-text)() |

## Constants

- `String` **ACTION** = `"take_all"` - The input action of the key

## Method descriptions

### void refresh_text() {#method-refresh-text}

Writes the text again: "Take all [R]", without the key when there is none

