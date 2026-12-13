<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# IndependentChance

**Inherits:** [ChanceStyle](/advanced/shared-systems/random-styles/chance-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Each roll on its own: a 25 % chance is 25 % every time, whatever came before. The default of every chance (a field with no style rolls this way).

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `Dictionary` | [make_state](#method-make-state)() |
| `bool` | [roll](#method-roll)( `rng: RandomStream, chance: float, _state: Dictionary` ) |
| `float` | [current_chance](#method-current-chance)( `chance: float, _state: Dictionary` ) |
| `float` | [average_chance](#method-average-chance)( `chance: float` ) |
| `int` | [longest_streak](#method-longest-streak)( `chance: float` ) |

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary make_state() {#method-make-state}

*Overrides this function of [ChanceStyle](/advanced/shared-systems/random-styles/chance-style).*

### bool roll( rng: RandomStream, chance: float, _state: Dictionary ) {#method-roll}

True or false for a chance from 0 to 1, on the stream `rng`, for the user whose state this is (the state is updated). A guaranteed success takes no draw; every other roll takes one *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

### float current_chance( chance: float, _state: Dictionary ) {#method-current-chance}

The chance the next roll of this user has, 0 to 1 (for a tooltip or a debug panel) *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

### float average_chance( chance: float ) {#method-average-chance}

The share of rolls that succeed in the long run, 0 to 1 (the editor's "real average chance"). Computed from chance_after and is_guaranteed: one over the expected number of rolls to a success, since a success starts the count again *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

### int longest_streak( chance: float ) {#method-longest-streak}

The most rolls in a row without a success there can be (-1: no limit) *(from [ChanceStyle](/advanced/shared-systems/random-styles/chance-style))*

