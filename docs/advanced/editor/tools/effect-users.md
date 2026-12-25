<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectUsers

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Who uses an effect. Effects are shared: abilities, items, other effects and placed things refer to them by id (or by their file). The files of the data are read once, off the main thread (two world scenes are 50 MB), and after that only the ones that changed.

## Methods

| | |
|---|---|
| `void` | [request](#method-request)( `ready: Callable` ) *static* |
| `bool` | [busy](#method-busy)() *static* |
| `void` | [stop](#method-stop)() *static* |
| `Array[String]` | [of](#method-of)( `effect: DatabaseResource` ) *static* |
| `bool` | [known](#method-known)() *static* |
| `Array` | [mentions](#method-mentions)( `id: int` ) *static* |
| `bool` | [is_named_by_file](#method-is-named-by-file)( `effect: Effect, without: String` ) *static* |
| `String` | [sentence](#method-sentence)( `users: Array[String], shown: int = 3` ) *static* |
| `void` | [mark_tree](#method-mark-tree)( `tree: Tree, column: int` ) *static* |
| `Effect` | [copy](#method-copy)( `effect: Effect` ) *static* |

## Constants

- `String` **LINE_ON_TREE** = `"used by %d"`

## Method descriptions

### void request( ready: Callable ) {#method-request}

Calls `ready` when what the files say is up to date. Never waits. (A change whose file is not written yet: after that)

### bool busy() {#method-busy}

*No description yet.*

### void stop() {#method-stop}

For an editor that closes: waits for the reading to end, and nobody is called

### Array[String] of( effect: DatabaseResource ) {#method-of}

The users of an effect, a readable line each. Only right when asked from `request`

### bool known() {#method-known}

Are the files read at least once? Before that nothing can be said about who names a record

### Array mentions( id: int ) {#method-mentions}

Where the data names a record by its id, and as what (RecordMentions). Only right when asked from `request`

### bool is_named_by_file( effect: Effect, without: String ) {#method-is-named-by-file}

Does a file other than `without` refer to the effect by its file instead of its id?

### String sentence( users: Array[String], shown: int = 3 ) {#method-sentence}

"Used by 3: Fireball (ability), ..." (the first few names)

### void mark_tree( tree: Tree, column: int ) {#method-mark-tree}

Marks the effects of a tree that more than one thing uses: "used by 3" in `column` of their rows, the names in the tooltip. The rows are those whose metadata has type "effect" and the effect

### Effect copy( effect: Effect ) {#method-copy}

A copy of the effect, saved, for one place to use alone. Its child effects stay shared

