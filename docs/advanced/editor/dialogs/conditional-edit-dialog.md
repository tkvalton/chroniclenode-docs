<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ConditionalEditDialog

**Inherits:** `ConfirmationDialog`

Dialog for selecting and configuring all condition types with category organization

## Methods

| | |
|---|---|
| `void` | [offer_only_entity_conditions](#method-offer-only-entity-conditions)() |
| `void` | [edit_condition](#method-edit-condition)( `condition: Condition` ) |
| `void` | [new_condition](#method-new-condition)() |
| `void` | [edit_existing_condition](#method-edit-existing-condition)( `condition: Condition` ) |

## Signals

### condition_confirmed( type_data: Dictionary, param_values: Dictionary, editing_instance: Condition ) {#signal-condition-confirmed}

## Method descriptions

### void offer_only_entity_conditions() {#method-offer-only-entity-conditions}

The window of an editor whose conditions all look at an entity: another kind would not be kept there, so it is not in the lists

### void edit_condition( condition: Condition ) {#method-edit-condition}

*No description yet.*

### void new_condition() {#method-new-condition}

External function to create a new condition

### void edit_existing_condition( condition: Condition ) {#method-edit-existing-condition}

External function to edit an existing condition

