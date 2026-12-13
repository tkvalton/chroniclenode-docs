<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# StreakBreakerChance

**Inherits:** [ChanceStyle](/advanced/shared-systems/random-styles/chance-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The chance stays the same, but after a number of failures in a row the next roll is a success for certain (it takes no draw).

## Properties

| | | |
|---|---|---|
| `int` | [guarantee_after](#prop-guarantee-after) | `5` |

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `bool` | [is_guaranteed](#method-is-guaranteed)( `_chance: float, failures: int` ) |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |

## Property descriptions

### int guarantee_after = 5 {#prop-guarantee-after}

Failures in a row after which the next roll always succeeds

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### bool is_guaranteed( _chance: float, failures: int ) {#method-is-guaranteed}

Is the roll after `failures` failures in a row a success without a draw? (override: the base never guarantees) *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

### String describe() {#method-describe}

A short text of the style and its settings, for summaries and the event editor ("Pity timer: +5 % a failure, up to 100 %") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings: &#123;variable name: sentence&#125; *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

