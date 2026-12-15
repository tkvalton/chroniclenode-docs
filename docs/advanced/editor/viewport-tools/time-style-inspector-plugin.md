<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeStyleInspectorPlugin

**Inherits:** `EditorInspectorPlugin`

Godot's Inspector shows every exported time style with the TimeStyleField of the toolkit (Default, a style of its own, the presets): the slow style of a window (PanelUI) and of a popup (PopupUI) first of all. Under Time while open of a crafting window it says what Stop does to the crafting jobs.

## Methods

| | |
|---|---|
| `String` | [warning_for](#method-warning-for)( `object: Object` ) *static* |
| `Dictionary` | [default_of](#method-default-of)( `object: Object, property: StringName` ) *static* |

## Constants

- `String` **CRAFTING_STOP_WARNING** = `"Crafting jobs run on game time, so they stop too while this window is open: ...`

## Method descriptions

### String warning_for( object: Object ) {#method-warning-for}

What the editor should know about the Time while open of a node ("" = nothing). Windows run no scripts in the editor, so this reads the node from outside

### Dictionary default_of( object: Object, property: StringName ) {#method-default-of}

What Default means for a time style of an object (&#123;"name", "text"&#125;, empty = not known) and the style it stands for (null = not known)

