<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TitleUI

**Inherits:** `MarginContainer`

The title bar of a window: the name of the panel and, when `has_exit_button` is on, a button that closes it (`exit_button_pressed`).

## Properties

| | | |
|---|---|---|
| `String` | [title](#prop-title) |  |
| `bool` | [has_exit_button](#prop-has-exit-button) |  |

## Methods

| | |
|---|---|
| `void` | [set_title](#method-set-title)( `new_title: String` ) |
| `void` | [set_exit_button](#method-set-exit-button)( `shown: bool` ) |

## Signals

### exit_button_pressed() {#signal-exit-button-pressed}

Emitted when the exit button is pressed.

## Constants

- `int` **NAME_MARGIN** = `45` - The room the name leaves free at both sides for the exit button.

## Property descriptions

### String title {#prop-title}

The name shown in the title bar.

### bool has_exit_button {#prop-has-exit-button}

True shows the button that closes the window.

## Method descriptions

### void set_title( new_title: String ) {#method-set-title}

Sets the name shown in the title bar.

### void set_exit_button( shown: bool ) {#method-set-exit-button}

Shows or hides the button that closes the window. With the button the name keeps clear of it: a long name makes the window wider.

