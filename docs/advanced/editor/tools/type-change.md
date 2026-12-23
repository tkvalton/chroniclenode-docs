<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TypeChange

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Changing the type of an ability, an effect or a strategy without losing what was filled in: every field that both types have (the same name and the same kind of value) is kept, and what cannot be kept is named in a window that asks first.

## Methods

| | |
|---|---|
| `Dictionary` | [filled_in](#method-filled-in)( `resource: Resource` ) *static* |
| `Array[String]` | [lost](#method-lost)( `resource: Resource, new_script: GDScript` ) *static* |
| `void` | [change](#method-change)( `resource: Resource, new_script: GDScript` ) *static* |
| `Resource` | [converted](#method-converted)( `resource: Resource, new_script: GDScript` ) *static* |
| `void` | [ask](#method-ask)( `owner: Node, resource: Resource, new_script: GDScript, on_change: Callable, on_cancel: Callable = Callable()` ) *static* |
| `Array[Dictionary]` | [stored_fields](#method-stored-fields)( `resource: Resource` ) *static* |
| `bool` | [same_value](#method-same-value)( `a: Variant, b: Variant` ) *static* |

## Constants

- `Array[String]` **TYPE_FIELDS** = `["use_type", "target_type"]` - Written by each type itself: which type it is

## Method descriptions

### Dictionary filled_in( resource: Resource ) {#method-filled-in}

The fields that were filled in: &#123;name: &#123;value, info&#125;&#125; of every stored field that is not at its default

### Array[String] lost( resource: Resource, new_script: GDScript ) {#method-lost}

The names of the fields that are filled in and that the new type does not have

### void change( resource: Resource, new_script: GDScript ) {#method-change}

Changes the type of a resource in place (it stays the same resource, with its file)

### Resource converted( resource: Resource, new_script: GDScript ) {#method-converted}

A resource of the new type with what was filled in on another

### void ask( owner: Node, resource: Resource, new_script: GDScript, on_change: Callable, on_cancel: Callable = Callable() ) {#method-ask}

Changes at once when nothing is lost, else asks first and names what would be lost. `on_cancel` puts the list of types back

### Array[Dictionary] stored_fields( resource: Resource ) {#method-stored-fields}

The stored fields of the script of a resource

### bool same_value( a: Variant, b: Variant ) {#method-same-value}

Are two values the same? Resources are compared by what is in them

