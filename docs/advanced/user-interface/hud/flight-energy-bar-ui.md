<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FlightEnergyBarUI

**Inherits:** [HUDUIElement](/advanced/user-interface/hud/hudui-element) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The energy the player has for flying (Gameplay Config &gt; Flying): its own, or the one of the mount it flies on. The bar shows while it is not full, and turns the color of `empty_color` when it ran out and has to come back first.

## Properties

| | | |
|---|---|---|
| `bool` | [hide_when_full](#prop-hide-when-full) | `true` |
| `Color` | [empty_color](#prop-empty-color) | `Color(1.0, 0.55, 0.25)` |

## Property descriptions

### bool hide_when_full = true {#prop-hide-when-full}

Show the bar only while the energy is not full

### Color empty_color = Color(1.0, 0.55, 0.25) {#prop-empty-color}

The color of the bar while the energy has to come back before one can fly again

