<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DatabaseFileActions

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Delete and Duplicate of the lists of the Database: which type a resource is, what uses it, and the copy.

## Methods

| | |
|---|---|
| `void` | [tell_bin_refused](#method-tell-bin-refused)( `parent: Node, what: String` ) *static* |
| `String` | [type_of](#method-type-of)( `resource: Resource` ) *static* |
| `bool` | [is_in_every_project](#method-is-in-every-project)( `resource: Resource` ) *static* |
| `DatabaseResource` | [make_copy](#method-make-copy)( `resource: DatabaseResource` ) *static* |
| `Array[String]` | [users_of](#method-users-of)( `resource: DatabaseResource` ) *static* |
| `bool` | [searches_id](#method-searches-id)( `resource: DatabaseResource` ) *static* |

## Constants

- `String` **DATA_PATH** = `"res://src/data/"`

## Method descriptions

### void tell_bin_refused( parent: Node, what: String ) {#method-tell-bin-refused}

Says in a window that the recycle bin did not take the file of `what` (for the editors that have no line for messages)

### String type_of( resource: Resource ) {#method-type-of}

The database type of a resource, by the folder of its file ("" when it is not a file of the database)

### bool is_in_every_project( resource: Resource ) {#method-is-in-every-project}

Resources that every project has: the toolkit makes them again when they are gone

### DatabaseResource make_copy( resource: DatabaseResource ) {#method-make-copy}

A copy with an id and a file of its own (null when it cannot be saved). Nothing inside it is shared with the first

### Array[String] users_of( resource: DatabaseResource ) {#method-users-of}

The files of the data that mention a resource, by its path or by its id, a readable line each. The id is a number in the text of the file, so a line is a place to look at. A short id (a number that could be any amount) is looked for by its path only: see `searches_id`

### bool searches_id( resource: DatabaseResource ) {#method-searches-id}

*No description yet.*

