<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PityTimerChance

**Inherits:** [ChanceStyle](/advanced/shared-systems/random-styles/chance-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The chance grows by a step after each failure in a row, up to a cap, and goes back to the base chance after a success. The cap only limits how far the pity raises the chance: a cap below the base chance never lowers it. With "Guarantee after" above 0 a success is also certain after that many failures (the old "weighted streak" mode).

## Properties

| | | |
|---|---|---|
| `float` | [step](#prop-step) | `0.05` |
| `float` | [cap](#prop-cap) | `1.0` |
| `int` | [guarantee_after](#prop-guarantee-after) | `0` |

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `float` | [chance_after](#method-chance-after)( `chance: float, failures: int` ) |
| `bool` | [is_guaranteed](#method-is-guaranteed)( `_chance: float, failures: int` ) |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |

## Property descriptions

### float step = 0.05 {#prop-step}

How much the chance grows after each failure in a row, 0 to 1 (0.05 = 5 percentage points)

### float cap = 1.0 {#prop-cap}

The most the pity raises the chance to, 0 to 1. A cap below the base chance leaves the chance as it is

### int guarantee_after = 0 {#prop-guarantee-after}

A success is certain after this many failures in a row (0 = no guarantee)

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### float chance_after( chance: float, failures: int ) {#method-chance-after}

The chance of a roll after `failures` failures in a row (override: the base does not change it) *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

### bool is_guaranteed( _chance: float, failures: int ) {#method-is-guaranteed}

Is the roll after `failures` failures in a row a success without a draw? (override: the base never guarantees) *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

### String describe() {#method-describe}

A short text of the style and its settings, for summaries and the event editor ("Pity timer: +5 % a failure, up to 100 %") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings: &#123;variable name: sentence&#125; *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

