<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# HealAbsorbEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

HealAbsorbEffect puts a "heal absorb" on its target: the next `absorb_amount` of healing the target receives is soaked up and does not reach its health. When the amount is used up, or the duration ends, the effect ends.

## Description

It is the opposite of a shield (a shield soaks damage). Use it for a curse that stops a healer: "the next 500 healing on this target is lost". The soaked amount is shown in the combat log, and healing that was soaked makes no overheal. The absorb is kept by the target's StatsComponent (heal_absorbs); several absorbs on one target soak in the order they were applied.

## Properties

| | | |
|---|---|---|
| `float` | [absorb_amount](#prop-absorb-amount) | `100.0` |

## Methods

| | |
|---|---|
| `void` | [restore_after_load](#method-restore-after-load)( `effect_instance: EffectInstance` ) |
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [on_stack_reapply](#method-on-stack-reapply)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `Dictionary` | [get_spent](#method-get-spent)( `effect_instance: EffectInstance` ) |
| `void` | [set_spent](#method-set-spent)( `effect_instance: EffectInstance, spent: Dictionary` ) |
| `bool` | [holds_state](#method-holds-state)() |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Property descriptions

*Heal Absorb*

### float absorb_amount = 100.0 {#prop-absorb-amount}

How much healing the effect soaks up before it is used up

## Method descriptions

### void restore_after_load( effect_instance: EffectInstance ) {#method-restore-after-load}

After a load the absorb soaks what was left of it when the game was saved, not a full one

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

What the effect does to its target when it is applied.

### void on_stack_reapply( effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int ) {#method-on-stack-reapply}

Another application fills it up again (one absorb, as large as its stacks make it)

### Dictionary get_spent( effect_instance: EffectInstance ) {#method-get-spent}

What of it is used, for worn gear that comes off and goes on again (GearGifts)

### void set_spent( effect_instance: EffectInstance, spent: Dictionary ) {#method-set-spent}

The effect, just started, goes on with this used of it (`get_spent`) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

### bool holds_state() {#method-holds-state}

It holds something for as long as it lasts: a tick or a new stack does not put it on again

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Called when the effect ends: takes back what it did.

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

