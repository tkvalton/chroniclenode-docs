<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectUnlockInteractable

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Attempts to unlock a locked InteractableObject Can use a base success chance modified by a stat from the originator

## Properties

| | | |
|---|---|---|
| `float` | [base_success_chance](#prop-base-success-chance) | `1.0` |
| `ChanceStyle` | [base_success_chance_style](#prop-base-success-chance-style) |  |
| `bool` | [use_stat_modifier](#prop-use-stat-modifier) | `false` |
| `int` | [stat_id](#prop-stat-id) | `0` |
| `float` | [stat_per_percent](#prop-stat-per-percent) | `10.0` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `Array[Dictionary]` | [validate](#method-validate)() |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |

## Property descriptions

### float base_success_chance = 1.0 {#prop-base-success-chance}

Base chance to successfully unlock (0.0-1.0)

### ChanceStyle base_success_chance_style {#prop-base-success-chance-style}

How the success chance is rolled: none = each attempt on its own (as before); a pity timer = a long run of failures raises the chance. Each picker keeps its own

*Stat Modifier*

### bool use_stat_modifier = false {#prop-use-stat-modifier}

Whether to modify success chance based on a stat

### int stat_id = 0 {#prop-stat-id}

Name of the stat to use (e.g., "Lockpicking", "Dexterity")

### float stat_per_percent = 10.0 {#prop-stat-per-percent}

How much of the stat equals 1% success chance (e.g., 10 = 10 stat points = 1% chance). 0 or less: the stat adds nothing

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Attempt to unlock the target interactable

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

### Array[Dictionary] validate() {#method-validate}

Validation

### bool is_one_off_application() {#method-is-one-off-application}

What this effect does it does once, when it is applied: a loaded save does not do it again

