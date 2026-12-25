<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ResourceHistory

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Undo for a resource editor, through Godot's own undo. The editors write straight into the resource and save it; this keeps how the open resource was when it was last saved, and makes each save a step that can be taken back: the whole resource as it was, its own sub-resources included. What a step made elsewhere (a new effect file, say) stays: undo takes back what the resource says.

## Variables

| | | |
|---|---|---|
| `Object` | [undo_redo](#var-undo-redo) | `null` |
| `Callable` | [reload](#var-reload) | `Callable()` |

## Methods

| | |
|---|---|
| `void` | [track](#method-track)( `resource: Resource` ) |
| `void` | [before_save](#method-before-save)( `resource: Resource` ) |
| `void` | [changed](#method-changed)( `resource: Resource` ) |
| `void` | [step](#method-step)( `resource: Resource` ) |
| `PackedStringArray` | [unsaved](#method-unsaved)( `resource: Resource` ) |
| `bool` | [holds_text](#method-holds-text)( `text: String` ) |
| `void` | [apply](#method-apply)( `resource: Resource, state: Resource, generation: int` ) |
| `Error` | [write](#method-write)( `resource: Resource, path: String` ) *static* |

## Variable descriptions

### Object undo_redo = null {#var-undo-redo}

The EditorUndoRedoManager in the editor. (A test gives an UndoRedo)

### Callable reload = Callable() {#var-reload}

Shows a resource again after a step was taken back or done anew: (resource) -&gt; void

## Method descriptions

### void track( resource: Resource ) {#method-track}

The resource that is open now, as it is

### void before_save( resource: Resource ) {#method-before-save}

Called before a save. A file that somebody else wrote since it was read holds newer work: the save that follows makes no step, and the steps before it are not taken back any more

### void changed( resource: Resource ) {#method-changed}

Called after a save: what changed since the last time is one step

### void step( resource: Resource ) {#method-step}

What changed since the last time is one step. The file may be written later (SaveSoon)

### PackedStringArray unsaved( resource: Resource ) {#method-unsaved}

The properties of the open resource that differ from what was last saved. Empty too when the file is gone or somebody else wrote it since (newer work stays), and when the file already says the same (another editor saved it)

### bool holds_text( text: String ) {#method-holds-text}

Does the open resource hold this text already (in itself, or in what lives inside it)? A field that shows it has nothing of its own to take back

### void apply( resource: Resource, state: Resource, generation: int ) {#method-apply}

Puts the resource back as `state` has it, saves it and shows it. Nothing happens when its file is gone, holds another object by now (a change of type), or was written by somebody else since (newer work stays)

### Error write( resource: Resource, path: String ) {#method-write}

Writes the file of a resource, with its texts as they were written (not the translation of the moment). A file that says already what is written now is nobody else's work: Godot writes a changed record itself when a scene is saved

