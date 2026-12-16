<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PetCommandAbilityEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

PetCommandAbilityEffect is a specialized effect that commands a specific pet to use a specified ability. This effect allows for complex pet management and coordination between the player and their pets in combat or other scenarios.

## Properties

| | | |
|---|---|---|
| `int` | [ability_id](#prop-ability-id) |  |
| `int` | [pet_id](#prop-pet-id) |  |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |

## Property descriptions

### int ability_id {#prop-ability-id}

The ability the pet will be called to use

### int pet_id {#prop-pet-id}

id of the pet to call ability use

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Applies the specific logic for this effect, commanding the pet to use an ability. The pet turns to the command's target and uses the ability on it (N85: it used it on the owner's selected target). A point of the ground is faced; the pet's target stays as it was

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

### bool is_one_off_application() {#method-is-one-off-application}

What this effect does it does once, when it is applied: a loaded save does not do it again

