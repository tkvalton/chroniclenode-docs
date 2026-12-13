<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UniformPick

**Inherits:** [PickStyle](/advanced/shared-systems/random-styles/pick-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Every item that can come up is as likely as the others: the weights only say whether an item can come up (above 0) or not.

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `int` | [pick_index](#method-pick-index)( `rng: RandomStream, weights: PackedFloat32Array, _state: Dictionary` ) |

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### int pick_index( rng: RandomStream, weights: PackedFloat32Array, _state: Dictionary ) {#method-pick-index}

The index that comes up (-1 when no weight is above 0). The state is the user's and is updated *(from [PickStyle](/advanced/shared-systems/random-styles/pick-style))*

