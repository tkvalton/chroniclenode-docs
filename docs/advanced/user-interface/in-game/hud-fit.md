<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# HudFit

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Keeps the pieces of the HUD off each other and inside the window of the game. Each piece keeps its corner (its pivot) and the scale the player chose; where two would lie over each other, the bigger drawn of the two gets smaller, just so much that they do not. With more room they get their size back.

## Description

A piece takes part when it is a HUDUIElement that is visible, follows the interface scale and has `makes_room` on. What counts is what a piece draws, not its rect: an empty quest tracker takes no room. Two pieces that lie over each other even at the smallest scale are meant to, and are left alone. A piece that stands outside the window is moved in.

## Methods

| | |
|---|---|
| `void` | [release](#method-release)( `pieces: Array[Control]` ) *static* |
| `void` | [arrange](#method-arrange)( `pieces: Array[Control], room: Vector2` ) *static* |
| `Rect2` | [drawn_box](#method-drawn-box)( `piece: Control` ) *static* |

## Constants

- `float` **SMALLEST** = `0.4` - No piece is drawn smaller than this to make room
- `float` **STEP** = `0.98` - How much smaller a piece gets in one step

## Method descriptions

### void release( pieces: Array[Control] ) {#method-release}

Puts the pieces that were moved in back where they belong. First of all: their size and their pivot are only right there

### void arrange( pieces: Array[Control], room: Vector2 ) {#method-arrange}

Arranges the pieces, after `release`. They have the scale the player chose (HUDUIElement.apply_ui_scale)

### Rect2 drawn_box( piece: Control ) {#method-drawn-box}

What a piece draws, in its own coordinates (an area without size when it draws nothing)

