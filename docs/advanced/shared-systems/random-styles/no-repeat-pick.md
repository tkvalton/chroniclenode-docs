<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# NoRepeatPick

**Inherits:** [PickStyle](/advanced/shared-systems/random-styles/pick-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Never the same item as last time (or as the last few times), by weight otherwise. With a weight decay an item that came up recently is also less likely for a while.

## Description

State: &#123;"recent": the last picks, newest last, "factors": &#123;index: how much of its weight an item has now&#125;&#125;.

## Properties

| | | |
|---|---|---|
| `int` | [avoid_last](#prop-avoid-last) | `1` |
| `float` | [weight_decay](#prop-weight-decay) | `0.0` |
| `float` | [recovery](#prop-recovery) | `0.25` |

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

### int avoid_last = 1 {#prop-avoid-last}

How many of the latest picks cannot come up again (1 = never the same twice in a row). Always leaves at least one item that can come up

### float weight_decay = 0.0 {#prop-weight-decay}

0 to 1: after a pick, the item's weight is cut by this much (0 = off) and grows back by the recovery each later pick

### float recovery = 0.25 {#prop-recovery}

0 to 1: how much of the cut weight comes back after each pick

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

