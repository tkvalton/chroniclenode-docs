<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# NeverMovesFields

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The rows "Never Moves", "Can Be Pushed" and "Opens Doors" of the NPC editor, with a line that says what a ticked box means for this NPC (NeverMoves).

## Variables

| | | |
|---|---|---|
| `NPCDefinition` | [holder](#var-holder) |  |
| `Callable` | [changed](#var-changed) |  |
| `CheckBox` | [never_moves](#var-never-moves) |  |
| `CheckBox` | [can_be_pushed](#var-can-be-pushed) |  |
| `Control` | [pushed_row](#var-pushed-row) |  |
| `CheckBox` | [opens_doors](#var-opens-doors) |  |
| `Label` | [note](#var-note) |  |

## Methods

| | |
|---|---|
| `NeverMovesFields` | [show_for](#method-show-for)( `after: Control, p_holder: Resource, p_changed: Callable` ) *static* |
| `void` | [refresh](#method-refresh)() |
| `Array[String]` | [notes_of](#method-notes-of)( `definition: NPCDefinition` ) *static* |

## Constants

- `String` **NODE_NAME** = `"NeverMovesFields"`

## Variable descriptions

### NPCDefinition holder {#var-holder}

*No description yet.*

### Callable changed {#var-changed}

*No description yet.*

### CheckBox never_moves {#var-never-moves}

*No description yet.*

### CheckBox can_be_pushed {#var-can-be-pushed}

*No description yet.*

### Control pushed_row {#var-pushed-row}

*No description yet.*

### CheckBox opens_doors {#var-opens-doors}

*No description yet.*

### Label note {#var-note}

*No description yet.*

## Method descriptions

### NeverMovesFields show_for( after: Control, p_holder: Resource, p_changed: Callable ) {#method-show-for}

Shows the rows for `p_holder`, placed after `after` (made there the first time). Hidden for anything that is not an NPC

### void refresh() {#method-refresh}

*No description yet.*

### Array[String] notes_of( definition: NPCDefinition ) {#method-notes-of}

What to know about a ticked box for this NPC

