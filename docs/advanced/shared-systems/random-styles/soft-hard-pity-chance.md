<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SoftHardPityChance

**Inherits:** [ChanceStyle](/advanced/shared-systems/random-styles/chance-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The gacha style: the chance stays flat until the soft start, then grows by a step each roll, and the roll at the hard cap is always a success. Rolls are counted since the last success (the first roll after a success is roll 1).

## Properties

| | | |
|---|---|---|
| `int` | [soft_start](#prop-soft-start) | `74` |
| `float` | [step](#prop-step) | `0.06` |
| `int` | [hard_cap](#prop-hard-cap) | `90` |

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

### int soft_start = 74 {#prop-soft-start}

The roll (counted since the last success) from which the chance starts to grow

### float step = 0.06 {#prop-step}

How much the chance grows each roll from the soft start on (6 percentage points are stored as 0.06)

### int hard_cap = 90 {#prop-hard-cap}

The roll that always succeeds (counted since the last success)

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

