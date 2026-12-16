<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SaveLoadUtil

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

SaveLoadUtil - Manages saving and loading game state Coordinates with SystemHub to gather and restore state from all game systems Uses dependency-aware loading order to ensure entities exist before effects/AI states A save is laid out as SaveFormat says (a header, a world part and one part per character by its id) and kept by `storage` (local files by default)

## Variables

| | | |
|---|---|---|
| `SaveStorage` | [storage](#var-storage) | `SaveStorage.new()` |

## Methods

| | |
|---|---|
| `bool` | [save_game](#method-save-game)( `system_hub: GameHost.SystemHub, save_file_name: String` ) *static* |
| `Error` | [write_text_safely](#method-write-text-safely)( `path: String, text: String, is_good: Callable = Callable()` ) *static* |
| `bool` | [load_game](#method-load-game)( `system_hub: GameHost.SystemHub, save_file_name: String` ) *static* |
| `Dictionary` | [read_save_checked](#method-read-save-checked)( `save_file_name: String, from_backup: bool = false` ) *static* |
| `Dictionary` | [read_save](#method-read-save)( `save_file_name: String, from_backup: bool = false` ) *static* |
| `bool` | [has_good_backup](#method-has-good-backup)( `save_file_name: String` ) *static* |
| `bool` | [create_player_entities_from_save](#method-create-player-entities-from-save)( `system_hub: GameHost.SystemHub, save_file_name: String` ) *static* |
| `bool` | [create_player_entities_from_data](#method-create-player-entities-from-data)( `system_hub: GameHost.SystemHub, save_data: Dictionary` ) *static* |
| `bool` | [restore_all_state_from_save](#method-restore-all-state-from-save)( `system_hub: GameHost.SystemHub, save_file_name: String` ) *static* |
| `bool` | [restore_all_state_from_data](#method-restore-all-state-from-data)( `system_hub: GameHost.SystemHub, save_data: Dictionary` ) *static* |
| `bool` | [save_file_exists](#method-save-file-exists)( `save_file_name: String` ) *static* |
| `bool` | [delete_save_file](#method-delete-save-file)( `save_file_name: String` ) *static* |
| `Array[String]` | [get_save_file_list](#method-get-save-file-list)() *static* |
| `int` | [get_world_id_from_save](#method-get-world-id-from-save)( `save_file_name: String` ) *static* |
| `int` | [get_world_id_from_data](#method-get-world-id-from-data)( `save_data: Dictionary` ) *static* |

## Constants

- `String` **SAVE_FILE_PATH** = `"user://saves"` - The folder the saves go in.
- `String` **SAVE_FILE_EXTENSION** = `".json"` - The extension of a save file.
- `String` **BACKUP_EXTENSION** = `".bak"` - Added to the path of a file for the last good copy of it, beside it: &lt;name&gt;.json.bak. Saving over a save that can be read keeps that one here
- `String` **TEMP_EXTENSION** = `".tmp"` - Added to the path of a file while it is written: &lt;name&gt;.json.tmp. It takes the place of the file only once it is whole
- `String` **SAVE_FAILED** = `"The game could not be saved. Your last save is kept." # Localization.t("The ...` - The texts the player is shown when a save is not written or a save is not loaded. A word of the interface is found by its English text, so that text is the key: show it with Localization.t(text). (The Localization tab reads the scripts for `Localization.t("...")`: the comment behind each one puts it in the table)
- `String` **LOAD_FAILED_TITLE** = `"The game could not be loaded." # Localization.t("The game could not be loade...`
- `String` **LOAD_FAILED_MISSING** = `"This save does not exist." # Localization.t("This save does not exist.")`
- `String` **LOAD_FAILED_DAMAGED** = `"This save is damaged and cannot be read." # Localization.t("This save is dam...`
- `String` **LOAD_FAILED_NOT_A_SAVE** = `"This file is not a save of this game." # Localization.t("This file is not a ...`
- `String` **LOAD_FAILED_WORLD_GONE** = `"The place this save was made in is no longer in the game." # Localization.t(...`
- `String` **LOAD_FAILED_BUSY** = `"The game cannot be loaded while it loads or the map changes." # Localization...`
- `String` **LOAD_BACKUP_FOUND** = `"A backup copy of this save was found. You can load it instead." # Localizati...`
- `String` **LOAD_BACKUP_BUTTON** = `"Load the backup copy" # Localization.t("Load the backup copy")`
- `String` **LOAD_FAILED_NEWER** = `"This save was made with a newer version of the game." # Localization.t("This...`

## Variable descriptions

### SaveStorage storage = SaveStorage.new() {#var-storage}

Where the saves are kept: local files by default. A team that keeps them elsewhere sets its own class here once at start (see SaveStorage)

## Method descriptions

### bool save_game( system_hub: GameHost.SystemHub, save_file_name: String ) {#method-save-game}

Saves the game state to a JSON file. The file is written beside the old one first and takes its place only once it was read back whole; the old one is kept as the backup copy (&lt;name&gt;.json.bak) when it could be read. A save that cannot be written leaves the old file as it was, sends SystemHub.save_failed and tells the player. Whether a save is allowed now is the hub's (SystemHub.save_game): this writes

### Error write_text_safely( path: String, text: String, is_good: Callable = Callable() ) {#method-write-text-safely}

Writes a text file so that a write cut off halfway never takes the place of the file that was there: the text goes to &lt;path&gt;.tmp, is read back, and only a whole copy is put in place. The file it replaces becomes the backup copy &lt;path&gt;.bak when it is good (`is_good` is called with its text; empty Callable: a JSON dictionary); a file that is not good is dropped, so the backup copy stays the last good one. Returns OK, or the error: then the file at `path` is as it was

### bool load_game( system_hub: GameHost.SystemHub, save_file_name: String ) {#method-load-game}

Loads a save into the running game as it is, with no loading screen and no clean-up (the game loads with TransitionManager.load_saved_game). False when the save cannot be read

### Dictionary read_save_checked( save_file_name: String, from_backup: bool = false ) {#method-read-save-checked}

Reads a save and checks that it can be loaded, before anything of the running game is touched: &#123;"data": the save, "reason": ""&#125; when it can, else &#123;"data": &#123;&#125;, "reason": one of the LOAD_FAILED_ texts (show it with Localization.t)&#125;. The save must exist, be JSON, be a save (a party with players), not be of a newer game, and its world must be in the database (a save without a world loads in the starting map). A save of an older layout comes back in the layout of now (SaveFormat). `from_backup`: the backup copy of the save (&lt;name&gt;.json.bak)

### Dictionary read_save( save_file_name: String, from_backup: bool = false ) {#method-read-save}

The save as a Dictionary in the layout of now (empty when it is missing, damaged, not a save or of a newer game: read_save_checked says which)

### bool has_good_backup( save_file_name: String ) {#method-has-good-backup}

Is there a backup copy of the save (&lt;name&gt;.json.bak, the save that was there before the last save over it) that can be loaded?

### bool create_player_entities_from_save( system_hub: GameHost.SystemHub, save_file_name: String ) {#method-create-player-entities-from-save}

Create player entities from save file WITHOUT loading their state This allows NPCs to reference players when the world loads

### bool create_player_entities_from_data( system_hub: GameHost.SystemHub, save_data: Dictionary ) {#method-create-player-entities-from-data}

The first part of a load, from the save read already (read_save_checked): the clock, chat, factions and worlds, and the players as nodes with no state yet

### bool restore_all_state_from_save( system_hub: GameHost.SystemHub, save_file_name: String ) {#method-restore-all-state-from-save}

Restore all saved state after world and entities are loaded

### bool restore_all_state_from_data( system_hub: GameHost.SystemHub, save_data: Dictionary ) {#method-restore-all-state-from-data}

The second part of a load, once the world and the players exist: the state of the world objects, the players, the fights, events, crafting and skill holders

### bool save_file_exists( save_file_name: String ) {#method-save-file-exists}

Check if a save file exists

### bool delete_save_file( save_file_name: String ) {#method-delete-save-file}

Delete a save file (its backup copy goes with it)

### Array[String] get_save_file_list() {#method-get-save-file-list}

Get list of all save files

### int get_world_id_from_save( save_file_name: String ) {#method-get-world-id-from-save}

Read world ID from save file without loading the entire game Returns -1 if file doesn't exist or can't be read

### int get_world_id_from_data( save_data: Dictionary ) {#method-get-world-id-from-data}

The id of the world a save was made in (-1 when it does not say: the starting map is loaded then). `save_data` as read_save gives it

