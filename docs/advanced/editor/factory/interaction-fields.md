<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# InteractionFields

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the two windows that show an interaction share (InteractionEditor, InteractionSelectionDialog). A "window" here has category_option, type_option, available_categories and interaction_categories.

## Methods

| | |
|---|---|
| `bool` | [show_type](#method-show-type)( `window: Variant, interaction: Interaction` ) *static* |
| `bool` | [is_setting](#method-is-setting)( `property: Dictionary` ) *static* |
| `void` | [carry_over](#method-carry-over)( `from: Interaction, to: Interaction` ) *static* |

## Method descriptions

### bool show_type( window: Variant, interaction: Interaction ) {#method-show-type}

Makes the Category and Type lists of a window stand on the type of `interaction` (nothing is chosen for it: no signal). False when the window does not offer it

### bool is_setting( property: Dictionary ) {#method-is-setting}

An exported setting of an interaction (not what the game keeps while it runs)

### void carry_over( from: Interaction, to: Interaction ) {#method-carry-over}

Copies to `to` the settings both types have that were set on `from` (what is as a new one of its type has it stays as `to` has it)

