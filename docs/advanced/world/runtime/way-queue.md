<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WayQueue

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Whose turn it is to look for a way. One search looks at all the ground of the map (5 ms in a village, 25 and more in a large terrain), so fifty who set off in the same step stood the game still for a second. A NavigationController that needs a way asks here and gets its turn: at least one search in every physics step, more while they have taken less than budget_usec together. First the characters a person controls, then who is in a fight, then the rest, each in the order they asked; every PATIENCE_STEPS of waiting count as one rank, so nobody waits for ever. With nobody else waiting the turn comes at once. Asked again while it waits, it keeps its place: the search is for the goal it has then. Who is gone or has stopped when its turn comes is left out.

## Variables

| | | |
|---|---|---|
| `int` | [budget_usec](#var-budget-usec) | `2000` |

## Methods

| | |
|---|---|
| `void` | [ask](#method-ask)( `way: NavigationController` ) *static* |
| `void` | [leave](#method-leave)( `way: NavigationController` ) *static* |
| `bool` | [had_its_turn](#method-had-its-turn)( `way: NavigationController` ) *static* |
| `int` | [how_many_wait](#method-how-many-wait)() *static* |

## Constants

- `int` **PATIENCE_STEPS** = `60`

## Variable descriptions

### int budget_usec = 2000 {#var-budget-usec}

What the searches of one step may take together (microseconds) before the others wait for the next step. 0 = one search a step

## Method descriptions

### void ask( way: NavigationController ) {#method-ask}

*No description yet.*

### void leave( way: NavigationController ) {#method-leave}

*No description yet.*

### bool had_its_turn( way: NavigationController ) {#method-had-its-turn}

Has it had its turn? (Whoever asks first in a step makes the searches of that step, in their order)

### int how_many_wait() {#method-how-many-wait}

*No description yet.*

