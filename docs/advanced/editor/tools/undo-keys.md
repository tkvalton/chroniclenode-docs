<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UndoKeys

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Undo and redo by the keyboard on the pages of the toolkit. A text field takes these keys for itself (a number field does nothing with them, a name goes back letter by letter), and a window of its own never gives them to Godot. Here they go to Godot's undo, where each change of a record is one step.

## Methods

| | |
|---|---|
| `void` | [watch](#method-watch)( `viewport: Viewport` ) *static* |
| `bool` | [handle](#method-handle)( `event: InputEvent, page: Control, floating: bool, send: Callable` ) *static* |

## Method descriptions

### void watch( viewport: Viewport ) {#method-watch}

A text of more lines remembers how it was when it got the focus: what is typed from there on is its own

### bool handle( event: InputEvent, page: Control, floating: bool, send: Callable ) {#method-handle}

Takes the key when it is for a step of the toolkit: `send` gets the event (the undo of the editor). True when it was taken

