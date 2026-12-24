<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ComboStep

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

One step of a combo ability after the first (the first is the ability itself). Whatever is left empty is taken from the ability.

## Properties

| | | |
|---|---|---|
| `Array[int]` | [effect_ids](#prop-effect-ids) | `[]` |
| `bool` | [own_cost](#prop-own-cost) | `false` |
| `float` | [cost](#prop-cost) | `0.0` |
| `CompressedTexture2D` | [icon](#prop-icon) | `null` |
| `String` | [display_name](#prop-display-name) | `""` |
| `String` | [name_key](#prop-name-key) | `""` |

## Property descriptions

### Array[int] effect_ids = [] {#prop-effect-ids}

The effects of the step, by id. Empty = the on-use effects of the ability

### bool own_cost = false {#prop-own-cost}

The step has a cost of its own. Off = it costs what the ability costs

### float cost = 0.0 {#prop-cost}

What the step costs, with a cost of its own (0 = nothing)

### CompressedTexture2D icon = null {#prop-icon}

The icon while this is the next step. Empty = the icon of the ability

### String display_name = "" {#prop-display-name}

The name while this is the next step. Empty = the name of the ability

### String name_key = "" {#prop-name-key}

What the translations of the name are found by (`ability/<id>/combo_names/<key>`). Empty = the place of the step, as long as no step before it was moved, copied or removed: the editor then writes it down, so the translations stay with their step

