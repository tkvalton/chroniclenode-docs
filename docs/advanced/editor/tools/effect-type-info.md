<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectTypeInfo

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the editors say about an effect type: its name to read, what it does, and the words it is found by

## Methods

| | |
|---|---|
| `String` | [readable_name](#method-readable-name)( `type: String` ) *static* |
| `String` | [description](#method-description)( `type: String` ) *static* |
| `bool` | [matches](#method-matches)( `type: String, search: String` ) *static* |
| `void` | [sort_by_name](#method-sort-by-name)( `types: Array` ) *static* |

## Constants

- `Dictionary` **NAMES** = `{`
- `Dictionary` **DESCRIPTIONS** = `{` - For the types whose own description speaks of one effect and its values, or that have none
- `Dictionary` **SEARCH_WORDS** = `{` - Words a developer may look for that are not in the name

## Method descriptions

### String readable_name( type: String ) {#method-readable-name}

*No description yet.*

### String description( type: String ) {#method-description}

*No description yet.*

### bool matches( type: String, search: String ) {#method-matches}

Every word of `search` is in the name, the class name, the description or the search words

### void sort_by_name( types: Array ) {#method-sort-by-name}

Sorts names as a reader does: no case, 2 before 10

