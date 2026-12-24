<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AddHealthPoolEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

"Absorb Shield": adds a temporary health pool (shield/barrier) to the target entity; with no pool chosen it is the built-in Shield pool, which absorbs the first X damage of any hit before health does. The pool is removed when the effect ends. Value can be scaled through combat calculation pipelines (supports crits, bonuses, etc.)

## Properties

| | | |
|---|---|---|
| `int` | [pool_definition_id](#prop-pool-definition-id) | `0` |
| `float` | [base_value](#prop-base-value) | `100.0` |
| `int` | [stat_id](#prop-stat-id) | `0` |
| `float` | [stat_multiplier](#prop-stat-multiplier) | `1.0` |
| `CalculationPipeline` | [calculation_pipeline](#prop-calculation-pipeline) | `CalculationPipeline.NONE` |
| `StackBehavior` | [stack_behavior](#prop-stack-behavior) | `StackBehavior.REFRESH` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [tick](#method-tick)( `effect_instance: EffectInstance` ) |
| `void` | [stacks_changed](#method-stacks-changed)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `void` | [on_stack_reapply](#method-on-stack-reapply)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `Dictionary` | [get_spent](#method-get-spent)( `effect_instance: EffectInstance` ) |
| `void` | [set_spent](#method-set-spent)( `effect_instance: EffectInstance, spent: Dictionary` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Enumerations

### enum CalculationPipeline {#enum-calculationpipeline}

The options of calculation pipeline: none, damage done, healing done.

- **NONE** = `0`
- **DAMAGE_DONE** = `1`

### enum StackBehavior {#enum-stackbehavior}

The options of stack behavior: refresh, add to value, new pool, replace.

- **REFRESH** = `0`
- **ADD_TO_VALUE** = `1`
- **NEW_POOL** = `2`

## Property descriptions

*Pool Configuration*

### int pool_definition_id = 0 {#prop-pool-definition-id}

The pool definition to create (defines color, behavior, overfill rules, absorption priority, etc.). 0 = the built-in Shield pool (Database.ID_SHIELD_POOL), which makes this effect a plain "absorb X damage" shield

### float base_value = 100.0 {#prop-base-value}

Base value for both current and max of the created pool

### int stat_id = 0 {#prop-stat-id}

Scale base_value with originator stat (0 = disabled)

### float stat_multiplier = 1.0 {#prop-stat-multiplier}

Multiplier applied to stat value before adding to base_value

*Calculation Pipeline*

### CalculationPipeline calculation_pipeline = CalculationPipeline.NONE {#prop-calculation-pipeline}

Run the final value through a combat calculation pipeline before applying

*Stack Behavior*

### StackBehavior stack_behavior = StackBehavior.REFRESH {#prop-stack-behavior}

What happens when the effect is applied again (refresh, add the values ...).

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

What the effect does to its target when it is applied.

### void tick( effect_instance: EffectInstance ) {#method-tick}

A tick or another application on the running effect does what Stack Behavior says to the pool that is there; when it is used up and gone, a new one comes. Everything it put up goes at its end

### void stacks_changed( effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int ) {#method-stacks-changed}

The stacks changed from `old_stack_count` to `new_stack_count`: a new stack or, with the same number twice, another application at full stacks (both only with Reapply On Stack), or stacks that left (fewer than before). The default calls `on_stack_reapply` and then, unless stacks left or the effect holds something, does again what the start did *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

### void on_stack_reapply( effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int ) {#method-on-stack-reapply}

Stacks that leave take their share of the pool along (Add To Value)

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Called when the effect ends: takes back what it did.

### Dictionary get_spent( effect_instance: EffectInstance ) {#method-get-spent}

How much of the shield is gone, for worn gear (GearGifts). Of a pool that was there before only its own part counts

### void set_spent( effect_instance: EffectInstance, spent: Dictionary ) {#method-set-spent}

The effect, just started, goes on with this used of it (`get_spent`) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

