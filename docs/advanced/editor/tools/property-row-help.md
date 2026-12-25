<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PropertyRowHelp

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the panels that make their fields from a script share: the comment of a field as its tooltip, a row for a field that has no control, and what class a field takes.

## Methods

| | |
|---|---|
| `void` | [finish](#method-finish)( `container: Container, before: int, object: Object, property: String, docs: Dictionary` ) *static* |
| `bool` | [is_class_or_child](#method-is-class-or-child)( `type: String, base: String` ) *static* |

## Method descriptions

### void finish( container: Container, before: int, object: Object, property: String, docs: Dictionary ) {#method-finish}

Called after a field was added to `container` (it had `before` children): the new row gets the comment of the field as its tooltip, unless it has one. When nothing was added, a gray row says that the field cannot be edited here, with a button to the Inspector

### bool is_class_or_child( type: String, base: String ) {#method-is-class-or-child}

Is a class (a script with a class_name or a class of the engine) this class or one that extends it?

