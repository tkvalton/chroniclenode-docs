<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PickStyle

**Inherits:** [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [NoRepeatPick](/advanced/shared-systems/random-styles/no-repeat-pick), [ShuffleBagPick](/advanced/shared-systems/random-styles/shuffle-bag-pick), [UniformPick](/advanced/shared-systems/random-styles/uniform-pick), [WeightedPick](/advanced/shared-systems/random-styles/weighted-pick)

The family of the pick styles: which item of a list comes up. A pick takes the weights of the items (one per item; 0 = the item cannot come up now, such as a loot line out of its level band) and gives the index of the one that came up, or -1 when none can. The base picks by weight (Weighted).

## Description

Callers that keep a list of things that may change (a loot table that is edited) give the whole list every time, with 0 for what cannot come up, so a style that remembers indices (a bag, the last pick) stays right. A null style is the caller's default: Weighted for weighted lists, Uniform for plain lists.

## Methods

| | |
|---|---|
| `StringName` | [get_family](#method-get-family)() |
| `int` | [pick_index](#method-pick-index)( `rng: RandomStream, weights: PackedFloat32Array, _state: Dictionary` ) |
| `Variant` | [pick](#method-pick)( `rng: RandomStream, items: Array, weights: PackedFloat32Array, state: Dictionary, fallback: Variant = null` ) |
| `int` | [pick_index_with](#method-pick-index-with)( `style: PickStyle, rng: RandomStream, weights: PackedFloat32Array, state: Dictionary` ) *static* |
| `PackedFloat32Array` | [even_weights](#method-even-weights)( `size: int` ) *static* |
| `Array[int]` | [available](#method-available)( `weights: PackedFloat32Array` ) *static* |

## Method descriptions

### StringName get_family() {#method-get-family}

The family of the style: RandomStyles.CHANCE, PICK, VALUE or PLACEMENT (the family bases set it) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### int pick_index( rng: RandomStream, weights: PackedFloat32Array, _state: Dictionary ) {#method-pick-index}

The index that comes up (-1 when no weight is above 0). The state is the user's and is updated

### Variant pick( rng: RandomStream, items: Array, weights: PackedFloat32Array, state: Dictionary, fallback: Variant = null ) {#method-pick}

An item of a list (`weights` lines up with `items`; empty = all the same weight), or `fallback` when nothing can come up

### int pick_index_with( style: PickStyle, rng: RandomStream, weights: PackedFloat32Array, state: Dictionary ) {#method-pick-index-with}

A pick with a style; without one, the weighted pick of the stream (exactly `rng.weighted_index(weights)`, so data without a style picks as before)

### PackedFloat32Array even_weights( size: int ) {#method-even-weights}

Weights of 1 for a list of `size` items

### Array[int] available( weights: PackedFloat32Array ) {#method-available}

The indices that can come up now (weight above 0)

