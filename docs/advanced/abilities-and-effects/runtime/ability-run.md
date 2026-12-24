<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityRun

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

One run of the steps of an ability (ActiveAbilityDefinition.steps): where the list is and what it waits for. The ability instance holds it while it runs (AbilityInstance.step_run) and is busy meanwhile. Not saved. Every way out goes through stop().

## Variables

| | | |
|---|---|---|
| `int` | [number](#var-number) | `0` |
| `int` | [depth](#var-depth) | `1` |
| `AbilityInstance` | [ability](#var-ability) |  |
| `ActiveAbilityDefinition` | [definition](#var-definition) |  |
| `Entity` | [user](#var-user) |  |
| `Variant` | [target](#var-target) |  |
| `CastRecord` | [record](#var-record) |  |
| `int` | [index](#var-index) | `0` |

## Methods

| | |
|---|---|
| `void` | [begin](#method-begin)( `ability_instance: AbilityInstance, on: Variant, use_record: CastRecord` ) *static* |
| `void` | [apply](#method-apply)( `effect_ids: Array` ) |
| `void` | [wait](#method-wait)( `seconds: float, caster_rule: int = 0` ) |
| `bool` | [holds_still](#method-holds-still)() |
| `void` | [stop](#method-stop)() |

## Constants

- `int` **MAX_STEPS** = `32` - The most steps of one run
- `int` **MAX_DEPTH** = `4` - Runs started by runs (a step whose effect uses another ability) go this deep
- `float` **MOVED** = `0.2` - A caster that moved further than this has moved (a Wait that moving ends)

## Variable descriptions

### int number = 0 {#var-number}

*No description yet.*

### int depth = 1 {#var-depth}

*No description yet.*

### AbilityInstance ability {#var-ability}

*No description yet.*

### ActiveAbilityDefinition definition {#var-definition}

What the ability was when the list began (a morph meanwhile does not change the list)

### Entity user {#var-user}

*No description yet.*

### Variant target {#var-target}

*No description yet.*

### CastRecord record {#var-record}

The record of the use: what its effects did (shared with the effects on use)

### int index = 0 {#var-index}

*No description yet.*

## Method descriptions

### void begin( ability_instance: AbilityInstance, on: Variant, use_record: CastRecord ) {#method-begin}

Starts the list of the ability, when it has one

### void apply( effect_ids: Array ) {#method-apply}

Applies effects of the ability, as on use: with what a talent took away, not with what one added. A target that is gone gets nothing

### void wait( seconds: float, caster_rule: int = 0 ) {#method-wait}

Holds the list for `seconds` of the caster's own time; `caster_rule` is a WaitAbilityStep.Caster

### bool holds_still() {#method-holds-still}

Holds the caster still now? (Entity.is_immobile)

### void stop() {#method-stop}

Ends the list and frees the ability. Every way out ends here

