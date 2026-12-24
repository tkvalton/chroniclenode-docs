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
| `AbilityRun` | [prepare](#method-prepare)( `ability_instance: AbilityInstance, on: Variant` ) *static* |
| `void` | [release](#method-release)() |
| `void` | [start](#method-start)( `on: Variant, use_record: CastRecord` ) |
| `void` | [apply](#method-apply)( `effect_ids: Array, step: AbilityStep` ) |
| `void` | [show_step](#method-show-step)( `step: ShowAbilityStep` ) |
| `void` | [watch](#method-watch)( `instance: EffectInstance` ) |
| `void` | [wait_until_done](#method-wait-until-done)( `step: WaitAbilityStep, longest: float, caster_rule: int` ) |
| `void` | [wait](#method-wait)( `seconds: float, caster_rule: int = 0` ) |
| `void` | [wait_for](#method-wait-for)( `step: WaitForAbilityStep` ) |
| `bool` | [holds_still](#method-holds-still)() |
| `void` | [stop](#method-stop)( `cut: bool = true` ) |

## Constants

- `int` **MAX_STEPS** = `32` - The most steps a list holds (those inside a Repeat too)
- `int` **MAX_RUN_STEPS** = `200` - The most steps one run does, its repeats counted
- `int` **MAX_DEPTH** = `4` - Runs started by runs (a step whose effect uses another ability) go this deep
- `float` **MOVED** = `0.2` - A caster that moved further than this has moved (a Wait that moving ends)
- `int` **MAX_TARGETS** = `40` - A step that applies to what was hit applies to this many units at most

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

The place of the step that is being done (ActiveAbilityDefinition.flat_steps)

## Method descriptions

### void begin( ability_instance: AbilityInstance, on: Variant, use_record: CastRecord ) {#method-begin}

Starts the list of the ability, when it has one

### AbilityRun prepare( ability_instance: AbilityInstance, on: Variant ) {#method-prepare}

The run of a use, before its effects on use are applied (null: no list). `start` or `release` it

### void release() {#method-release}

Lets go of the outlet

### void start( on: Variant, use_record: CastRecord ) {#method-start}

*No description yet.*

### void apply( effect_ids: Array, step: AbilityStep ) {#method-apply}

Applies effects of the ability, as on use: with what a talent took away, not with what one added. A target that is gone gets nothing. `step` says on what (AbilityStep.to): several units get one effect each

### void show_step( step: ShowAbilityStep ) {#method-show-step}

Shows what a Show step holds

### void watch( instance: EffectInstance ) {#method-watch}

An effect of the run is about to start (AbilityInstance._apply_single_effect)

### void wait_until_done( step: WaitAbilityStep, longest: float, caster_rule: int ) {#method-wait-until-done}

Holds the list until the step before is done, `longest` seconds at the most

### void wait( seconds: float, caster_rule: int = 0 ) {#method-wait}

Holds the list for `seconds` of the caster's own time; `caster_rule` is a WaitAbilityStep.Caster

### void wait_for( step: WaitForAbilityStep ) {#method-wait-for}

Holds the list until what the step awaits happens, `longest` seconds at the most. What cannot happen any more is "not in time" at once

### bool holds_still() {#method-holds-still}

Holds the caster still now? (Entity.is_immobile)

### void stop( cut: bool = true ) {#method-stop}

Ends the list and frees the ability. Every way out ends here. `cut`: before its end, so the warnings it shows are taken away

