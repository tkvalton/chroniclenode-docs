<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# StatModifierEffect

**Inherits:** [ScalingEffect](/advanced/abilities-and-effects/effects-base/scaling-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

StatModifierEffect modifies stats using the new stats system Can optionally tap into DamageDoneCalculation for enhanced effects It changes one stat, or every stat of a stat group at once ("all Primary stats +10 %"): see StatGroupDefinition

## Properties

| | | |
|---|---|---|
| `Targets` | [target_mode](#prop-target-mode) | `Targets.SINGLE_STAT` |
| `int` | [stat_to_modify](#prop-stat-to-modify) | `0` |
| `int` | [stat_group_id](#prop-stat-group-id) | `0` |
| `Array[int]` | [excluded_stats](#prop-excluded-stats) | `[]` |
| `CalculationType` | [calculation_type](#prop-calculation-type) | `CalculationType.ADD` |
| `CalculationPipeline` | [calculation_pipeline](#prop-calculation-pipeline) | `CalculationPipeline.NONE` |

## Methods

| | |
|---|---|
| `Array[int]` | [resolve_stat_ids](#method-resolve-stat-ids)( `target_entity: Variant` ) |
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [restore_after_load](#method-restore-after-load)( `effect_instance: EffectInstance` ) |
| `bool` | [holds_state](#method-holds-state)() |
| `void` | [on_stack_reapply](#method-on-stack-reapply)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `Dictionary` | [get_stat_contributions](#method-get-stat-contributions)( `effect_instance: EffectInstance` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Enumerations

### enum CalculationPipeline {#enum-calculationpipeline}

The options of calculation pipeline: none, damage done, healing done.

- **NONE** = `0`
- **DAMAGE_DONE** = `1`
- **HEALING_DONE** = `2`

### enum CalculationType {#enum-calculationtype}

The options of calculation type: add, multiply, percentage increase, percentage decrease, set base, set multiplier.

- **ADD** = `0`
- **MULTIPLY** = `1`
- **PERCENTAGE_INCREASE** = `2`
- **PERCENTAGE_DECREASE** = `3`
- **SET_BASE** = `4`

### enum Targets {#enum-targets}

The options of targets: single stat, stat group.

- **SINGLE_STAT** = `0` - the stat chosen below
- **STAT_GROUP** = `1` - every stat of a stat group the target has

## Property descriptions

*Stat Modification*

### Targets target_mode = Targets.SINGLE_STAT {#prop-target-mode}

One stat, or every stat of a stat group

### int stat_to_modify = 0 {#prop-stat-to-modify}

Id of the the stat instance to modify

### int stat_group_id = 0 {#prop-stat-group-id}

The stat group whose stats are all modified (group mode). The stats are looked up when the effect starts and remembered, so the same ones are put back when it ends

### Array[int] excluded_stats = [] {#prop-excluded-stats}

Stats of the group that are left out (group mode)

### CalculationType calculation_type = CalculationType.ADD {#prop-calculation-type}

The form of calcuation

### CalculationPipeline calculation_pipeline = CalculationPipeline.NONE {#prop-calculation-pipeline}

Use a calculation pipeline for this effect

## Method descriptions

### Array[int] resolve_stat_ids( target_entity: Variant ) {#method-resolve-stat-ids}

The ids of the stats the effect changes on this target (one stat, or every stat of a group).

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

What the effect does to its target when it is applied.

### void restore_after_load( effect_instance: EffectInstance ) {#method-restore-after-load}

After a load the stats get the stacks they carried when the game was saved. Without Reapply On Stack that is not every stack of the effect: the ones added later changed nothing (applied_stacks, see _apply_stat_modification)

### bool holds_state() {#method-holds-state}

It holds something for as long as it lasts: a tick or a new stack does not put it on again

### void on_stack_reapply( effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int ) {#method-on-stack-reapply}

Handle custom stack reapply logic - calculates delta between old and new stack totals

### Dictionary get_stat_contributions( effect_instance: EffectInstance ) {#method-get-stat-contributions}

What this running effect adds to the stats of its target now, as its removal would take it away: &#123;stat_id: &#123;"bonus": float, "multiplier": float&#125;&#125;. A stat it sets outright (Set base, Set multiplier) is left out: that cannot be taken apart. The worn gear rule uses it to leave out what an item gives itself

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Handle effect removal (for temporary effects)

### String get_effect_description() {#method-get-effect-description}

Tooltip

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

