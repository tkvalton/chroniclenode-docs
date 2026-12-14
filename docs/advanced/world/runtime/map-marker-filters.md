<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapMarkerFilters

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The kinds of map marker the player has turned off in the world map window (its legend: a tick per kind). Kept for the player in a file of the user folder (user://map_filters.cfg), so they stay the same in every game and every world. A kind not listed is shown (a new kind starts shown).

## Variables

| | | |
|---|---|---|
| `String` | [path](#var-path) | `DEFAULT_PATH` |
| `Array[StringName]` | [hidden_kinds](#var-hidden-kinds) | `[]` |

## Methods

| | |
|---|---|
| `bool` | [is_shown](#method-is-shown)( `kind: StringName` ) |
| `void` | [set_shown](#method-set-shown)( `kind: StringName, shown: bool` ) |
| `MapMarkerFilters` | [load_filters](#method-load-filters)() |
| `void` | [save](#method-save)() |

## Constants

- `String` **DEFAULT_PATH** = `"user://map_filters.cfg"` - The file the filters are kept in

## Variable descriptions

### String path = DEFAULT_PATH {#var-path}

The file of these filters (a test uses its own)

### Array[StringName] hidden_kinds = [] {#var-hidden-kinds}

The kinds turned off

## Method descriptions

### bool is_shown( kind: StringName ) {#method-is-shown}

Is a kind shown?

### void set_shown( kind: StringName, shown: bool ) {#method-set-shown}

Turns a kind on or off and keeps it in the file

### MapMarkerFilters load_filters() {#method-load-filters}

Reads the file (no file = every kind shown)

### void save() {#method-save}

Writes the file

