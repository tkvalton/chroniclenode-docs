<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LocalBranchTree

**Inherits:** [EventTreeBuilder](/advanced/editor/events/event-tree-builder) < [TreeBuilder](/advanced/editor/events/tree-builder) < `MarginContainer`

The event editor's tree for one If or Switch of a Local Events row: the branches, their conditions and actions, with the same right click menus

## Methods

| | |
|---|---|
| `LocalBranchTree` | [make](#method-make)() *static* |
| `void` | [show_row](#method-show-row)( `action: EventAction` ) |

## Constants

- `String` **SCENE** = `"res://addons/chroniclenode/editor_components/editors/events/tree_builders/tr...`
- `Array[int]` **LIST_ENTRIES** = `[301, 302, 303, 304]` - The menu entries for an action in a list (Duplicate, Delete, Move). The row itself is changed in the Local Events tab

## Method descriptions

### LocalBranchTree make() {#method-make}

*No description yet.*

### void show_row( action: EventAction ) {#method-show-row}

The row whose branches the tree shows

