<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectTextUtil

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The words of an effect inside a text: the `<Effect1>` and `<EffectText1>` placeholders of the description of an ability, and of an effect with child effects.

## Description

`<Effect1>` is the text the effect type writes itself ("deals 10 fire damage for 6s"), so it follows the numbers of the effect. `<EffectText1>` is the Description you wrote for the effect (its own placeholders are filled in too), and the type's text when the effect has none. The number counts the effects of the list that is given, from 1: for an ability, its effects and their child effects; for an effect, its own child effects.

## Methods

| | |
|---|---|
| `String` | [number](#method-number)( `value: float, decimals: int = 0` ) *static* |
| `String` | [fill](#method-fill)( `text: String, values: Array` ) *static* |
| `String` | [tidy](#method-tidy)( `text: String` ) *static* |
| `String` | [replace_placeholders](#method-replace-placeholders)( `text: String, effects: Array[Effect]` ) *static* |

## Method descriptions

### String number( value: float, decimals: int = 0 ) {#method-number}

A number for a text, with `decimals` places, and up to three more when the number would not be told right without them: 0.2 is "0.2" and never "0", 20 stays "20"

### String fill( text: String, values: Array ) {#method-fill}

Puts the values in a text, as `text % values` does, but with the numbers of `number`: "%.0f%%" with 0.2 says "0.2%". The text stays the key of its translation

### String tidy( text: String ) {#method-tidy}

The text of an effect as a player reads it: no decimals that say nothing ("4.0m" is "4m"), no two spaces in a row, no space before a full stop or at the ends

### String replace_placeholders( text: String, effects: Array[Effect] ) {#method-replace-placeholders}

Replaces the placeholders of the text, counting the given effects

