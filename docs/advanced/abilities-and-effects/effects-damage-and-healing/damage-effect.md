<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DamageEffect

**Inherits:** [CombatResultEffect](/advanced/abilities-and-effects/effects-base/combat-result-effect) < [ScalingEffect](/advanced/abilities-and-effects/effects-base/scaling-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

DamageEffect is a an effect that applies damage to the target entity.

## Properties

| | | |
|---|---|---|
| `int` | [damage_type](#prop-damage-type) | `0` |
| `bool` | [use_weapon_damage_type](#prop-use-weapon-damage-type) | `false` |
| `float` | [threat_multiplier](#prop-threat-multiplier) | `1.0` |
| `float` | [protective_pool_multiplier](#prop-protective-pool-multiplier) | `1.0` |
| `bool` | [scales_with_charge](#prop-scales-with-charge) | `false` |
| `float` | [min_charge_multiplier](#prop-min-charge-multiplier) | `0.3` |
| `bool` | [can_be_avoided](#prop-can-be-avoided) | `true` |
| `float` | [leech_percentage](#prop-leech-percentage) | `0.0` |
| `TriggerTagDefinition` | [repeat_tag](#prop-repeat-tag) |  |
| `float` | [repeat_damage_percent](#prop-repeat-damage-percent) | `50.0` |
| `CombatOptions.BasisChoice` | [threat_basis](#prop-threat-basis) | `CombatOptions.BasisChoice.PROJECT_DEFAULT` |
| `CombatOptions.BasisChoice` | [leech_basis](#prop-leech-basis) | `CombatOptions.BasisChoice.PROJECT_DEFAULT` |
| `HitStopMode` | [hit_stop_mode](#prop-hit-stop-mode) | `HitStopMode.DEFAULT` |
| `TimeStyle` | [hit_stop](#prop-hit-stop) |  |
| `TriggerTagDefinition.HitStopWhere` | [hit_stop_where](#prop-hit-stop-where) | `TriggerTagDefinition.HitStopWhere.DEFAULT` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `TimeStyle` | [get_hit_stop_style](#method-get-hit-stop-style)() |
| `Dictionary` | [get_style_default](#method-get-style-default)( `property: StringName` ) |
| `TimeStyle` | [get_default_time_style](#method-get-default-time-style)( `property: StringName` ) |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |

## Enumerations

### enum HitStopMode {#enum-hitstopmode}

The hit-stop of this effect's hits (the short freeze that makes a hit feel heavy: Gameplay Config &gt; Combat &gt; Hit-stop)

- **DEFAULT** = `0` - As for any hit: its trigger tags, a kill, a heavy hit, the player hurt badly
- **NONE** = `1` - This effect's hits never make a hit-stop, not even a kill (a weak hit, many small hits)
- **STYLE** = `2` - This effect's hits always ask for the style of Hit-stop (a slam): with the tags, the kill and the heavy hit of the hit, the longest plays

## Property descriptions

### int damage_type = 0 {#prop-damage-type}

Type of damage dealt (physical, fire, cold, poison, etc.)

### bool use_weapon_damage_type = false {#prop-use-weapon-damage-type}

If true, uses equipped weapon's damage type instead of damage_type

### float threat_multiplier = 1.0 {#prop-threat-multiplier}

Multiplier for threat generation (1.0 = normal, 2.0 = double threat)

### float protective_pool_multiplier = 1.0 {#prop-protective-pool-multiplier}

Damage dealt to protective pools (shields, mana shields) is multiplied by this: 4 = a shield loses four points for every point of damage it absorbs (1 = normal)

### bool scales_with_charge = false {#prop-scales-with-charge}

The damage scales with how far a drawn shot was drawn (a bow released early hits for less)

### float min_charge_multiplier = 0.3 {#prop-min-charge-multiplier}

Share of the damage of a shot released at once (1 = fully drawn)

### bool can_be_avoided = true {#prop-can-be-avoided}

Whether this damage can be dodged, parried, or blocked

### float leech_percentage = 0.0 {#prop-leech-percentage}

Percentage of damage dealt that heals the originator

### TriggerTagDefinition repeat_tag {#prop-repeat-tag}

Repeat hits (multistrike): when this trigger tag fires on the hit, its magnitude is the number of extra hits. The tag is fired by a stat (a trigger with this tag) or forced by a trigger rule on this effect (always, magnitude 2 = two extra hits)

### float repeat_damage_percent = 50.0 {#prop-repeat-damage-percent}

The damage of each extra hit, as a percentage of this effect's damage

### CombatOptions.BasisChoice threat_basis = CombatOptions.BasisChoice.PROJECT_DEFAULT {#prop-threat-basis}

Which number of the hit generates threat. Project default: GameplayConfig, Combat, Damage Results

### CombatOptions.BasisChoice leech_basis = CombatOptions.BasisChoice.PROJECT_DEFAULT {#prop-leech-basis}

Which number of the hit the life leech is taken from. Project default: GameplayConfig, Combat, Damage Results

### HitStopMode hit_stop_mode = HitStopMode.DEFAULT {#prop-hit-stop-mode}

The hit-stop of this effect's hits: Default (as for any hit), None (never one), or Style (always the style below, when the hit lands). Every rule of Gameplay Config &gt; Combat &gt; Hit-stop still counts: whose hits, the minimum gap, the switches of General &gt; Time, the player's own Hit-stop setting. The ticks of a damage over time and reflected damage never make one

### TimeStyle hit_stop {#prop-hit-stop}

The style of the hit-stop with Hit-stop mode on Style: a preset of Types &amp; Groups &gt; Time Styles or a style of its own. Default: the preset Hit-stop light

### TriggerTagDefinition.HitStopWhere hit_stop_where = TriggerTagDefinition.HitStopWhere.DEFAULT {#prop-hit-stop-where}

What the hit-stop of this effect freezes, with Hit-stop mode on Style: as the Gameplay Config says (Default), the whole world, only the two fighters, or only their look (the one for online games)

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Applies the specific logic for this effect

### String get_effect_description() {#method-get-effect-description}

Calculates damage for tooltip display

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

### TimeStyle get_hit_stop_style() {#method-get-hit-stop-style}

The style a hit of this effect asks for: its own, else Hit-stop light (with Hit-stop mode on Style; null otherwise)

### Dictionary get_style_default( property: StringName ) {#method-get-style-default}

What Default of the Hit-stop field stands for (the time style field of the editor)

### TimeStyle get_default_time_style( property: StringName ) {#method-get-default-time-style}

The style an own style of the editor starts from

### bool is_one_off_application() {#method-is-one-off-application}

What this effect does it does once, when it is applied: a loaded save does not do it again

