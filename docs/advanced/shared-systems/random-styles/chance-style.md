<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ChanceStyle

**Inherits:** [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [IndependentChance](/advanced/shared-systems/random-styles/independent-chance), [PityTimerChance](/advanced/shared-systems/random-styles/pity-timer-chance), [SoftHardPityChance](/advanced/shared-systems/random-styles/soft-hard-pity-chance), [StreakBreakerChance](/advanced/shared-systems/random-styles/streak-breaker-chance), [TruePrdChance](/advanced/shared-systems/random-styles/true-prd-chance)

The family of the chance styles: how a chance from 0 to 1 becomes true or false. The base rolls each time on its own (Independent); a style that smooths out luck overrides `chance_after` (the chance after a number of failures in a row) and, for a guarantee, `is_guaranteed`. A style that needs more than the failure count overrides `roll`, `current_chance` and `average_chance` itself.

## Description

The state of a user is &#123;"failures": failures in a row&#125;. A null style is Independent: `ChanceStyle.roll_with(null, ...)` is `rng.chance(chance)`.

## Methods

| | |
|---|---|
| `StringName` | [get_family](#method-get-family)() |
| `Dictionary` | [make_state](#method-make-state)() |
| `bool` | [roll](#method-roll)( `rng: RandomStream, chance: float, state: Dictionary` ) |
| `float` | [current_chance](#method-current-chance)( `chance: float, state: Dictionary` ) |
| `float` | [chance_after](#method-chance-after)( `chance: float, _failures: int` ) |
| `bool` | [is_guaranteed](#method-is-guaranteed)( `_chance: float, _failures: int` ) |
| `void` | [record](#method-record)( `success: bool, state: Dictionary` ) |
| `int` | [failures_of](#method-failures-of)( `state: Dictionary` ) *static* |
| `float` | [average_chance](#method-average-chance)( `chance: float` ) |
| `int` | [longest_streak](#method-longest-streak)( `chance: float` ) |
| `bool` | [roll_with](#method-roll-with)( `style: ChanceStyle, rng: RandomStream, chance: float, state: Dictionary` ) *static* |
| `float` | [current_chance_with](#method-current-chance-with)( `style: ChanceStyle, chance: float, state: Dictionary` ) *static* |
| `String` | [describe_suffix](#method-describe-suffix)( `style: ChanceStyle` ) *static* |
| `String` | [percent](#method-percent)( `value: float` ) *static* |

## Constants

- `int` **MAX_STEPS** = `100000`

## Method descriptions

### StringName get_family() {#method-get-family}

The family of the style: RandomStyles.CHANCE, PICK, VALUE or PLACEMENT (the family bases set it) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary make_state() {#method-make-state}

A new state for one user: a plain Dictionary (so it can be saved later). A style without memory returns &#123;&#125;. The rolls must also work with a state that is empty or was made by another style (read it with state.get(key, default)) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### bool roll( rng: RandomStream, chance: float, state: Dictionary ) {#method-roll}

True or false for a chance from 0 to 1, on the stream `rng`, for the user whose state this is (the state is updated). A guaranteed success takes no draw; every other roll takes one

### float current_chance( chance: float, state: Dictionary ) {#method-current-chance}

The chance the next roll of this user has, 0 to 1 (for a tooltip or a debug panel)

### float chance_after( chance: float, _failures: int ) {#method-chance-after}

The chance of a roll after `failures` failures in a row (override: the base does not change it)

### bool is_guaranteed( _chance: float, _failures: int ) {#method-is-guaranteed}

Is the roll after `failures` failures in a row a success without a draw? (override: the base never guarantees)

### void record( success: bool, state: Dictionary ) {#method-record}

Counts the roll in the state: a success starts the count of failures again

### int failures_of( state: Dictionary ) {#method-failures-of}

The failures in a row of a state

### float average_chance( chance: float ) {#method-average-chance}

The share of rolls that succeed in the long run, 0 to 1 (the editor's "real average chance"). Computed from chance_after and is_guaranteed: one over the expected number of rolls to a success, since a success starts the count again

### int longest_streak( chance: float ) {#method-longest-streak}

The most rolls in a row without a success there can be (-1: no limit)

### bool roll_with( style: ChanceStyle, rng: RandomStream, chance: float, state: Dictionary ) {#method-roll-with}

A roll with a style, or Independent when there is none (exactly `rng.chance(chance)`, so data without a style rolls as before)

### float current_chance_with( style: ChanceStyle, chance: float, state: Dictionary ) {#method-current-chance-with}

The chance of the next roll with a style (the chance itself when there is none)

### String describe_suffix( style: ChanceStyle ) {#method-describe-suffix}

The text after a chance in a description: "" for Independent, " (Pity timer: ...)" for the others

### String percent( value: float ) {#method-percent}

A percent for the texts (0.25 -&gt; "25%", 0.006 -&gt; "0.6%")

