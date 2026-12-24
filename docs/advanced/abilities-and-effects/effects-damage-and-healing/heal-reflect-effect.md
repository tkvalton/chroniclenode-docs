<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# HealReflectEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

HealReflectEffect passes a share of the healing its bearer receives on to someone else: the caster of the effect, or whoever healed the bearer. The healing counterpart of DamageReflectEffect: a "Vampiric Embrace" (heal the priest when the party is healed), a soul link, a healing mirror. The share is taken from the healing that actually landed (not the overheal) and goes through the normal healing pipeline, so the recipient's healing-done modifiers, the combat log and the result signals all apply.

## Properties

| | | |
|---|---|---|
| `float` | [percentage_of_healing](#prop-percentage-of-healing) | `20.0` |
| `Recipient` | [recipient](#prop-recipient) | `Recipient.ORIGINATOR` |
| `int` | [maximum_healing_per_reflect](#prop-maximum-healing-per-reflect) | `0` |
| `int` | [total_healing_to_reflect](#prop-total-healing-to-reflect) | `0` |
| `int` | [max_reflect_chain](#prop-max-reflect-chain) | `-1` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `Dictionary` | [get_spent](#method-get-spent)( `effect_instance: EffectInstance` ) |
| `void` | [set_spent](#method-set-spent)( `effect_instance: EffectInstance, spent: Dictionary` ) |
| `bool` | [holds_state](#method-holds-state)() |
| `void` | [on_stack_reapply](#method-on-stack-reapply)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Enumerations

### enum Recipient {#enum-recipient}

The options of recipient: originator, healer.

- **ORIGINATOR** = `0` - The entity that applied this effect (the priest who cast Vampiric Embrace)
- **HEALER** = `1` - Whoever healed the bearer

## Property descriptions

*Heal Reflect*

### float percentage_of_healing = 20.0 {#prop-percentage-of-healing}

The percent of the healing received that is passed on

### Recipient recipient = Recipient.ORIGINATOR {#prop-recipient}

Who receives the share

### int maximum_healing_per_reflect = 0 {#prop-maximum-healing-per-reflect}

The most that is passed on from one heal (0 = no limit)

### int total_healing_to_reflect = 0 {#prop-total-healing-to-reflect}

The most that is passed on in all, over the life of the effect (0 = no limit). The effect ends when it is reached

### int max_reflect_chain = -1 {#prop-max-reflect-chain}

How many reactions deep a heal may be and still be reflected. 1: a normal heal is reflected, a reflection is never reflected again. -1 = the project default (GameplayConfig, Damage Results)

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

What the effect does to its target when it is applied.

### Dictionary get_spent( effect_instance: EffectInstance ) {#method-get-spent}

What of it is used, for worn gear that comes off and goes on again (GearGifts)

### void set_spent( effect_instance: EffectInstance, spent: Dictionary ) {#method-set-spent}

The effect, just started, goes on with this used of it (`get_spent`) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

### bool holds_state() {#method-holds-state}

It holds something for as long as it lasts: a tick or a new stack does not put it on again

### void on_stack_reapply( effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int ) {#method-on-stack-reapply}

Another application starts counting its total again

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Called when the effect ends: takes back what it did.

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

