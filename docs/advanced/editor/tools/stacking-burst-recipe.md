<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# StackingBurstRecipe

**Inherits:** [AbilityRecipe](/advanced/editor/tools/ability-recipe) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

## Methods

| | |
|---|---|
| `String` | [get_title](#method-get-title)() |
| `String` | [get_description](#method-get-description)() |
| `int` | [get_order](#method-get-order)() |
| `void` | [fill](#method-fill)( `ability: ActiveAbilityDefinition` ) |

## Constants

- `int` **STACKS** = `5`

## Method descriptions

### String get_title() {#method-get-title}

The line in the list of New Ability *(from [AbilityRecipe](/advanced/editor/tools/ability-recipe))*

### String get_description() {#method-get-description}

What the ability does, shown under the list *(from [AbilityRecipe](/advanced/editor/tools/ability-recipe))*

### int get_order() {#method-get-order}

Where it stands in the list *(from [AbilityRecipe](/advanced/editor/tools/ability-recipe))*

### void fill( ability: ActiveAbilityDefinition ) {#method-fill}

Fills in the new ability: its strategies, its numbers and its effects (made with effect()) *(from [AbilityRecipe](/advanced/editor/tools/ability-recipe))*

