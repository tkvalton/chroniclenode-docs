<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ShuffleBagPick

**Inherits:** [PickStyle](/advanced/shared-systems/random-styles/pick-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A bag: every item goes in once, the picks take items out without putting them back, and the bag is filled again when it is empty. In a cycle of picks every item comes up exactly once (with "Copies by weight", as many times as its weight). Items that cannot come up now stay in the bag for later.

## Description

State: &#123;"bag": the indices left, "size": the length of the list the bag was made for, "last": the last pick&#125;.

## Properties

| | | |
|---|---|---|
| `bool` | [copies_by_weight](#prop-copies-by-weight) | `false` |
| `bool` | [no_repeat_across_refill](#prop-no-repeat-across-refill) | `true` |

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `Dictionary` | [make_state](#method-make-state)() |
| `int` | [pick_index](#method-pick-index)( `rng: RandomStream, weights: PackedFloat32Array, state: Dictionary` ) |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |

## Property descriptions

### bool copies_by_weight = false {#prop-copies-by-weight}

Each item goes in the bag as many times as its weight, rounded (weight 3 = three copies). Off: once each

### bool no_repeat_across_refill = true {#prop-no-repeat-across-refill}

When the bag is filled again, the item that came up last is not the first of the new cycle

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary make_state() {#method-make-state}

A new state for one user: a plain Dictionary (so it can be saved later). A style without memory returns &#123;&#125;. The rolls must also work with a state that is empty or was made by another style (read it with state.get(key, default)) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### int pick_index( rng: RandomStream, weights: PackedFloat32Array, state: Dictionary ) {#method-pick-index}

The index that comes up (-1 when no weight is above 0). The state is the user's and is updated *(from [PickStyle](/advanced/shared-systems/random-styles/pick-style))*

### String describe() {#method-describe}

A short text of the style and its settings, for summaries and the event editor ("Pity timer: +5 % a failure, up to 100 %") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings: &#123;variable name: sentence&#125; *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

