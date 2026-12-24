<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ProjectFiles

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The files under res://, in the project and in an exported game alike. An export converts and moves files: `sword.tres` is listed as `sword.tres.remap`, `step.ogg` as `step.ogg.import`, `my_step.gd` as `my_step.gd.remap`, while `load` still takes the old name. So a folder is listed with `in_folder`, and a file is asked for with `has`: DirAccess and FileAccess alone find nothing in an exported game

## Methods

| | |
|---|---|
| `PackedStringArray` | [in_folder](#method-in-folder)( `folder: String` ) *static* |
| `bool` | [has](#method-has)( `path: String` ) *static* |
| `bool` | [is_exported](#method-is-exported)() *static* |
| `Object` | [editor](#method-editor)() *static* |

## Method descriptions

### PackedStringArray in_folder( folder: String ) {#method-in-folder}

The names of the files of a folder as they are in the project, without its folders, in the order of the folder. A folder that is not there has none. (An exported game: the engine's own list, which gives the names from before the export and leaves out what is no resource. In the project the folder itself: that list leaves out a file that the editor has not imported yet, and takes longer)

### bool has( path: String ) {#method-has}

Is there a file with this path: one that `load` takes, or one that is read as it is (a .json)?

### bool is_exported() {#method-is-exported}

Does the game run from an exported pack? Nothing can be written to res:// there. (The project file is the one file that an export never holds)

### Object editor() {#method-editor}

The editor (EditorInterface), null in an exported game. A script that the game loads asks it here: EditorInterface and the other classes of the editor do not exist in an exported game, and a script that names one of them does not load there at all, also when the line never runs

