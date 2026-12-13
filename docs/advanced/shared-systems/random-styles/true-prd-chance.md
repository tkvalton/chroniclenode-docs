<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TruePrdChance

**Inherits:** [ChanceStyle](/advanced/shared-systems/random-styles/chance-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

True pseudo-random distribution (the Dota style): the roll after n failures in a row has the chance C x (n + 1), and C is worked out from the chance P so that the share of successes in the long run is P. A 25 % proc still procs 25 % of the time, but long droughts and quick repeats are both rare.

## Description

C is found by bisection on the exact expected number of rolls (cached per chance). Under a chance of 1 % the exact sum gets long, so C = P² x PI / 2 is used there (the limit of the same formula; at 1 % it is 0.000157 against the exact 0.000156).

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `float` | [chance_after](#method-chance-after)( `chance: float, failures: int` ) |
| `float` | [average_chance](#method-average-chance)( `chance: float` ) |
| `String` | [describe](#method-describe)() |
| `float` | [constant_for](#method-constant-for)( `chance: float` ) *static* |

## Constants

- `float` **SMALL** = `0.01`

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### float chance_after( chance: float, failures: int ) {#method-chance-after}

The chance of a roll after `failures` failures in a row (override: the base does not change it) *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

### float average_chance( chance: float ) {#method-average-chance}

The share of rolls that succeed in the long run, 0 to 1 (the editor's "real average chance"). Computed from chance_after and is_guaranteed: one over the expected number of rolls to a success, since a success starts the count again *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

### String describe() {#method-describe}

A short text of the style and its settings, for summaries and the event editor ("Pity timer: +5 % a failure, up to 100 %") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### float constant_for( chance: float ) {#method-constant-for}

The constant C of a chance P (0 to 1)

