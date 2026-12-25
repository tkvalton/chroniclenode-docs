<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectSentence

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the number of an effect does, in one sentence: "Decrease Armor by 0.5% for 12s, for each stack, 3 stacks at most." The words are those of the tooltip in the game (Effect.get_effect_description), so the two never say different things; only the stacks and the sum of the ticks are added here. "" for an effect without a number

## Methods

| | |
|---|---|
| `String` | [of](#method-of)( `effect: Effect` ) *static* |
| `bool` | [has_number](#method-has-number)( `effect: Effect` ) *static* |
| `int` | [times](#method-times)( `effect: Effect` ) *static* |
| `bool` | [last_is_unsure](#method-last-is-unsure)( `effect: Effect` ) *static* |

## Method descriptions

### String of( effect: Effect ) {#method-of}

Effects whose text says what their number does

### bool has_number( effect: Effect ) {#method-has-number}

*No description yet.*

### int times( effect: Effect ) {#method-times}

How often at most an effect that ticks is applied until it ends: at its start and at every tick. 0 when it does not tick or has no end

### bool last_is_unsure( effect: Effect ) {#method-last-is-unsure}

Does the last tick fall on the moment the effect ends? Then it comes or it does not: the game runs the two timers in either order

