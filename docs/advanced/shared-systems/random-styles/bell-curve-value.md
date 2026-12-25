<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# BellCurveValue

**Inherits:** [ValueStyle](/advanced/shared-systems/random-styles/value-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A bell curve (normal distribution) over the range: the numbers near the center come up most, the ends seldom. A result past an end is clamped to it, so the result is always in the range.

## Properties

| | | |
|---|---|---|
| `float` | [center](#prop-center) | `0.5` |
| `float` | [spread](#prop-spread) | `0.2` |

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `float` | [roll](#method-roll)( `rng: RandomStream, low: float, high: float, _state: Dictionary` ) |
| `int` | [roll_int](#method-roll-int)( `rng: RandomStream, low: int, high: int, state: Dictionary` ) |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |

## Property descriptions

### float center = 0.5 {#prop-center}

Where the peak is, 0 to 1 of the range (0.5 = the middle)

### float spread = 0.2 {#prop-spread}

How wide the bell is: the standard deviation as a share of the range (0.2 = a fifth of the range; smaller = more results near the center)

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### float roll( rng: RandomStream, low: float, high: float, _state: Dictionary ) {#method-roll}

A number from `low` to `high` *(from [ValueStyle](/advanced/shared-systems/random-styles/value-style))*

### int roll_int( rng: RandomStream, low: int, high: int, state: Dictionary ) {#method-roll-int}

A whole number from `low` to `high`, both in *(from [ValueStyle](/advanced/shared-systems/random-styles/value-style))*

### String describe() {#method-describe}

A short text of the style and its settings, for summaries and the event editor ("Pity timer: +5 % a failure, up to 100 %") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings: &#123;variable name: sentence&#125; *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

