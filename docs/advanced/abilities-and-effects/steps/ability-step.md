<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityStep

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ApplyAbilityStep](/advanced/abilities-and-effects/steps/apply-ability-step), [RepeatAbilityStep](/advanced/abilities-and-effects/steps/repeat-ability-step), [ShowAbilityStep](/advanced/abilities-and-effects/steps/show-ability-step), [WaitAbilityStep](/advanced/abilities-and-effects/steps/wait-ability-step), [WaitForAbilityStep](/advanced/abilities-and-effects/steps/wait-for-ability-step)

One step of an active ability (ActiveAbilityDefinition.steps, docs/systems/ability-steps.md). The steps run in order after the effects on use. A kind of step extends this class and overrides perform(); a project's own go in res://src/ability_steps/ (marked @tool).

## Properties

| | | |
|---|---|---|
| `Array[Condition]` | [conditions](#prop-conditions) | `[]` |
| `CheckOn` | [condition_on](#prop-condition-on) | `CheckOn.TARGET` |
| `Otherwise` | [otherwise](#prop-otherwise) | `Otherwise.SKIP` |
| `int` | [go_to_step](#prop-go-to-step) | `0` |
| `Aim` | [to](#prop-to) | `Aim.TARGET` |
| `int` | [from_step](#prop-from-step) | `0` |

## Methods

| | |
|---|---|
| `String` | [get_kind_name](#method-get-kind-name)() |
| `Array` | [get_effect_ids](#method-get-effect-ids)() |
| `bool` | [holds_effects](#method-holds-effects)() |
| `Array[AbilityStep]` | [get_child_steps](#method-get-child-steps)() |
| `bool` | [gives_place](#method-gives-place)() |
| `bool` | [uses_aim](#method-uses-aim)() |
| `bool` | [asks_a_step](#method-asks-a-step)() |
| `String` | [aim_text](#method-aim-text)( `ability: AbilityDefinition` ) |
| `String` | [step_text](#method-step-text)( `ability: AbilityDefinition, step_id: int` ) *static* |
| `void` | [perform](#method-perform)( `_run: AbilityRun` ) |
| `String` | [get_summary](#method-get-summary)( `_ability: AbilityDefinition` ) |
| `Array[String]` | [get_warnings](#method-get-warnings)( `_ability: AbilityDefinition` ) |
| `Array[Dictionary]` | [kinds](#method-kinds)() *static* |

## Enumerations

### enum CheckOn {#enum-checkon}

Who the conditions are asked about

- **TARGET** = `0`
- **CASTER** = `1`

### enum Otherwise {#enum-otherwise}

What happens when a condition is not met (LEAVE is for a step inside a Repeat: the list goes on after the Repeat)

- **SKIP** = `0`
- **STOP** = `1`
- **GO_ON** = `2`
- **LEAVE** = `3`

### enum Aim {#enum-aim}

Where a step that applies or shows something does it (`uses_aim`)

- **TARGET** = `0` - the ability's target
- **MYSELF** = `1` - the caster
- **WHAT_STEP_HIT** = `2` - every unit the step `from_step` hit, one by one; nobody: the step is skipped
- **WHERE_STEP_ENDED** = `3` - the place where the step `from_step` ended (its projectile, jump or area)
- **TARGET_PLACE** = `4` - the place where the target is now
- **MY_PLACE** = `5` - the place where the caster is now
- **TARGET_PLACE_AT_USE** = `6` - the place where the target was when the ability was used

## Constants

- `String` **BUILT_IN_FOLDER** = `"res://addons/chroniclenode/data_classes/abilities/steps/"`
- `String` **PROJECT_FOLDER** = `"res://src/ability_steps/"`

## Property descriptions

### Array[Condition] conditions = [] {#prop-conditions}

Only if: all of them must be met, or the step does what Otherwise says

### CheckOn condition_on = CheckOn.TARGET {#prop-condition-on}

*No description yet.*

### Otherwise otherwise = Otherwise.SKIP {#prop-otherwise}

*No description yet.*

### int go_to_step = 0 {#prop-go-to-step}

The step to go on from (its id), a later one. One that is gone or not later counts as Skip

### Aim to = Aim.TARGET {#prop-to}

For a kind that applies or shows something: on what or where

### int from_step = 0 {#prop-from-step}

The step (its id) that `to` asks about, an earlier one; 0: the use itself (the effects on use). One that is gone or not earlier: the step is skipped

## Method descriptions

### String get_kind_name() {#method-get-kind-name}

The name of the kind, as the editor shows it

### Array get_effect_ids() {#method-get-effect-ids}

The ids of the effects the step holds, the array itself (empty and unused for a kind without effects)

### bool holds_effects() {#method-holds-effects}

Does the kind hold effects?

### Array[AbilityStep] get_child_steps() {#method-get-child-steps}

The steps inside this one (a Repeat), the array itself

### bool gives_place() {#method-gives-place}

May a later step ask where this one ended?

### bool uses_aim() {#method-uses-aim}

Does the kind use `to` (something is applied or shown somewhere)?

### bool asks_a_step() {#method-asks-a-step}

Does `to` ask about an earlier step?

### String aim_text( ability: AbilityDefinition ) {#method-aim-text}

`to` in words, for the outline ("" for the ability's target)

### String step_text( ability: AbilityDefinition, step_id: int ) {#method-step-text}

A step by its present number

### void perform( _run: AbilityRun ) {#method-perform}

Does what the step does. `run.wait()` holds the list here for a while

### String get_summary( _ability: AbilityDefinition ) {#method-get-summary}

What the step does, in a few words for the outline

### Array[String] get_warnings( _ability: AbilityDefinition ) {#method-get-warnings}

What is wrong with the step itself

### Array[Dictionary] kinds() {#method-kinds}

The kinds of steps there are: [&#123;"name", "script"&#125;], the built-in ones and a project's own

