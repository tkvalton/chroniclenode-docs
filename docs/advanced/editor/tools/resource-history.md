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
| `void` | [apply](#method-apply)( `resource: Resource, state: Resource, generation: int` ) |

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

### void apply( resource: Resource, state: Resource, generation: int ) {#method-apply}

Puts the resource back as `state` has it, saves it and shows it. Nothing happens when its file is gone, holds another object by now (a change of type), or was written by somebody else since (newer work stays)

