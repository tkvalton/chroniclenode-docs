# Exporting your game

Exporting turns your project into a program that players run without Godot. It is Godot's own export; this page says what to set so that a ChronicleNode game finds all of its content.

## What has been tried

A **Windows release build made with Godot 4.8**, with the official export templates. It started at the main menu and opened the demo world. Automated checks run inside the built game covered the main menu, a new game, a change of world, saving and loading, and the main systems of the game.

**Not tried:** other platforms, a debug export, the other script export modes, the icon of the `.exe`, the sound as a person hears it, long play and speed. Test your own game on every platform you release it on.

## Steps

### 1. Open the project in the editor once

Open the project in Godot with the ChronicleNode plugin enabled before you export. The toolkit then makes the built-in resources that a game needs, such as the health pool and the player faction. An exported game cannot make them: if one is missing, the game reports an error with the list of them.

### 2. Install the export templates

In Godot choose **Editor > Manage Export Templates** and download the templates for your version of Godot.

### 3. Make a preset

Choose **Project > Export**, click **Add...** and pick your platform, for example **Windows Desktop**.

### 4. Export all resources

On the **Resources** tab set **Export Mode** to **Export all resources in the project**.

Do not choose a mode that exports only selected scenes. The toolkit finds items, sounds, meshes and worlds by their folder, and Godot cannot see that from a scene.

### 5. Set the filters

| Filter | What to write |
|---|---|
| **To exclude files** | `tests/*, tools/*, docs/*, backlog/*`, for the ones of these folders your project has |
| **To include non-resource files** | Nothing for the toolkit. Add a line only for files that your own scripts read as text, for example `*.txt` |

::: warning Do not exclude the editor components
Leave `addons/chroniclenode/editor_components/*` in the export. The game uses a few of the scripts in that folder too.
:::

### 6. Keep the script export mode

On the **Scripts** tab keep the default, **compressed binary tokens**.

### 7. Export and start the game

Click **Export Project**, untick **Export With Debug** for a release build and save. Start the program and look at these:

- the main menu appears;
- a new game starts in your starting map, and the character wears its equipment;
- the world has its terrain, buildings and water, and the minimap and nameplates show;
- abilities, items, loot and quests of your game work;
- you can save, quit and load again;
- the settings menu has all its tabs.

If something is missing, look at the log of the game in the `logs` folder of its user folder (`user://logs`).

::: tip The size of your game
How large the export is depends on your art and sound. [Build size](/basic/assets/build-size) shows what takes the room.
:::

## Your own code

An export converts and moves files, so some code that works in the editor finds nothing in the built game.

| In the built game | What to do |
|---|---|
| A folder of `res://` lists `sword.tres` as `sword.tres.remap`, and `step.ogg` as `step.ogg.import`. `load` still takes the old name | List folders with [`ProjectFiles`](/advanced/managers/utilities/project-files)`.in_folder(folder)`, not with `DirAccess` |
| `FileAccess.file_exists` does not find those files | Ask with `ProjectFiles.has(path)` |
| Nothing can be written to `res://` | Write to `user://`. `ProjectFiles.is_exported()` tells you where you are |
| The classes of the editor, such as `EditorInterface`, do not exist | Never name one in a script that the game loads, not even behind `Engine.is_editor_hint()`: the whole script then fails to load. Use `ProjectFiles.editor()`, which is null in the game |
| Files such as `.txt` and `.cfg` are left out | Name them in the include filter |
| A typed array inside a dictionary (`Array[Material]`) can come back without its type | Copy it into a new typed array with `assign` before you pass it on |

Loading every resource of a folder of your own:

```gdscript
const FOLDER: String = "res://src/data/my_recipes/"

func load_all() -> Array[Resource]:
	var found: Array[Resource] = []
	for file_name: String in ProjectFiles.in_folder(FOLDER):
		if file_name.get_extension() == "tres":
			found.append(load(FOLDER.path_join(file_name)))
	return found
```

A tool script that the game loads too, reaching the editor safely:

```gdscript
@tool
extends Node3D

func select_in_editor() -> void:
	var editor: Object = ProjectFiles.editor()
	if editor == null:
		return
	editor.get_selection().add_node(self)
```
