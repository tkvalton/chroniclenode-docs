<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityReflectEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A reflective ward: abilities that other entities target at the holder can be sent back at their caster.

## Description

It is an interception, not a reaction: when an ability is about to apply its effects to the holder, `AbilityInstance.apply_ability_effects` asks the holder's active reflect effects (`try_reflect`); a reflected ability applies all its effects to its own caster instead. Only abilities aimed at the holder as a target are reflected (enemy, ally and any-entity targeting): area and point abilities, abilities the holder casts itself and abilities from allies (when *Only Hostile* is on) pass through. See docs/systems/effects-and-abilities.md, section 10.

## Properties

| | | |
|---|---|---|
| `float` | [reflect_chance](#prop-reflect-chance) | `1.0` |
| `ChanceStyle` | [reflect_chance_style](#prop-reflect-chance-style) |  |
| `int` | [charges](#prop-charges) | `1` |
| `Array[int]` | [ability_schools](#prop-ability-schools) | `[]` |
| `bool` | [only_hostile](#prop-only-hostile) | `true` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `Dictionary` | [get_spent](#method-get-spent)( `effect_instance: EffectInstance` ) |
| `void` | [set_spent](#method-set-spent)( `effect_instance: EffectInstance, spent: Dictionary` ) |
| `bool` | [holds_state](#method-holds-state)() |
| `void` | [on_stack_reapply](#method-on-stack-reapply)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `bool` | [try_reflect](#method-try-reflect)( `effect_instance: EffectInstance, ability: AbilityInstance` ) |
| `bool` | [roll_reflect](#method-roll-reflect)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Property descriptions

*Reflect*

### float reflect_chance = 1.0 {#prop-reflect-chance}

Chance (25 % is stored as 0.25) that a qualifying ability is reflected

### ChanceStyle reflect_chance_style {#prop-reflect-chance-style}

How the reflect chance is rolled: none = each ability on its own (as before); a pity timer or True PRD = fewer long runs without a reflect. Each ward keeps its own

### int charges = 1 {#prop-charges}

How many abilities the ward reflects before it breaks (0 = until it ends)

### Array[int] ability_schools = [] {#prop-ability-schools}

Only abilities of these schools are reflected (none ticked = all schools)

### bool only_hostile = true {#prop-only-hostile}

Reflect only abilities cast by hostile entities (a friendly heal is not sent back)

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

Another application gives it all its charges again

### bool try_reflect( effect_instance: EffectInstance, ability: AbilityInstance ) {#method-try-reflect}

Does this ward reflect this ability? Rolls the chance and uses a charge (the ward ends with the last one)

### bool roll_reflect( effect_instance: EffectInstance ) {#method-roll-reflect}

The reflect roll of one ward: the reflect chance style with the ward's state (none: exactly the old roll on the combat stream)

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

