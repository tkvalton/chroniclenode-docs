<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CreateItemEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Creates items and puts them in the inventory of its target: all of them, or none when there is no room for all

## Properties

| | | |
|---|---|---|
| `int` | [item_id](#prop-item-id) | `0` |
| `int` | [quantity](#prop-quantity) | `1` |
| `bool` | [validate_item_exists](#prop-validate-item-exists) | `true` |
| `int` | [item_level](#prop-item-level) | `0` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [create_item](#method-create-item)( `effect_instance: EffectInstance` ) |
| `void` | [stacks_changed](#method-stacks-changed)( `effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int` ) |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `bool` | [is_item_valid](#method-is-item-valid)() |
| `void` | [set_item](#method-set-item)( `new_item_id: int, new_quantity: int = 1` ) |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |

## Property descriptions

*Item Configuration*

### int item_id = 0 {#prop-item-id}

Item ID to create (0 = no item)

### int quantity = 1 {#prop-quantity}

Quantity to create (must be positive)

*Target*

### bool validate_item_exists = true {#prop-validate-item-exists}

Whether to validate that the item ID exists in the database

### int item_level = 0 {#prop-item-level}

For an item that is generated (it rolls or scales): its item level. 0 = the level of the entity that gets it

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

What the effect does to its target when it is applied.

### void create_item( effect_instance: EffectInstance ) {#method-create-item}

Makes the item and puts it in the bag of the target.

### void stacks_changed( effect_instance: EffectInstance, old_stack_count: int, new_stack_count: int ) {#method-stacks-changed}

The items once for each new stack (and once for an application at full stacks)

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### bool is_item_valid() {#method-is-item-valid}

Check if the configured item ID exists in the database

### void set_item( new_item_id: int, new_quantity: int = 1 ) {#method-set-item}

Set the item and quantity

### bool is_one_off_application() {#method-is-one-off-application}

What this effect does it does once, when it is applied: a loaded save does not do it again

