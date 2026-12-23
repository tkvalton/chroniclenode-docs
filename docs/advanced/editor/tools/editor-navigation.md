<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EditorNavigation

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Goes from one editor of the Database to another: opens the definition you clicked in its own editor.

## Methods

| | |
|---|---|
| `bool` | [open](#method-open)( `from: Node, resource: Resource` ) *static* |
| `void` | [inspect](#method-inspect)( `resource: Object, property: String = ""` ) *static* |
| `bool` | [has_own_file](#method-has-own-file)( `resource: Resource` ) *static* |

## Method descriptions

### bool open( from: Node, resource: Resource ) {#method-open}

Opens a definition in its own editor of the Database. `from` is any control inside it. What has no editor there (or no file of its own) opens in the Inspector

### void inspect( resource: Object, property: String = "" ) {#method-inspect}

Shows a resource in the Inspector, at one of its fields when that is given

### bool has_own_file( resource: Resource ) {#method-has-own-file}

Does the resource have a file of its own (it does not live inside another resource)?

