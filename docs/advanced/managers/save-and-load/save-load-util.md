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
| `Array` | [refused_saves](#method-refused-saves)() *static* |
| `void` | [set_refused](#method-set-refused)( `save_file_name: String, refused: bool` ) *static* |
| `bool` | [save_game](#method-save-game)( `system_hub: GameHost.SystemHub, save_file_name: String` ) *static* |
| `Image` | [take_picture](#method-take-picture)( `width: int = 320` ) *static* |
| `Image` | [picture_of](#method-picture-of)( `image: Image, width: int = 320` ) *static* |
| `void` | [remember_picture](#method-remember-picture)() *static* |
| `Image` | [read_picture](#method-read-picture)( `save_file_name: String` ) *static* |
| `Error` | [write_text_safely](#method-write-text-safely)( `path: String, text: String, is_good: Callable = Callable()` ) *static* |
| `Dictionary` | [read_save_checked](#method-read-save-checked)( `save_file_name: String, from_backup: bool = false` ) *static* |
| `String` | [missing_character](#method-missing-character)( `save_data: Dictionary` ) *static* |
| `Dictionary` | [read_save](#method-read-save)( `save_file_name: String, from_backup: bool = false` ) *static* |
| `bool` | [has_good_backup](#method-has-good-backup)( `save_file_name: String` ) *static* |
| `bool` | [create_player_entities_from_save](#method-create-player-entities-from-save)( `system_hub: GameHost.SystemHub, save_file_name: String` ) *static* |
| `bool` | [create_player_entities_from_data](#method-create-player-entities-from-data)( `system_hub: GameHost.SystemHub, save_data: Dictionary` ) *static* |
| `bool` | [restore_all_state_from_save](#method-restore-all-state-from-save)( `system_hub: GameHost.SystemHub, save_file_name: String` ) *static* |
| `bool` | [restore_all_state_from_data](#method-restore-all-state-from-data)( `system_hub: GameHost.SystemHub, save_data: Dictionary` ) *static* |
| `bool` | [save_file_exists](#method-save-file-exists)( `save_file_name: String` ) *static* |
| `bool` | [delete_save_file](#method-delete-save-file)( `save_file_name: String` ) *static* |
| `Array[String]` | [get_save_file_list](#method-get-save-file-list)() *static* |
| `String` | [save_folder](#method-save-folder)() *static* |
| `String` | [check_save_name](#method-check-save-name)( `save_name: String` ) *static* |
| `bool` | [is_quick_save](#method-is-quick-save)( `save_name: String` ) *static* |
| `String` | [clean_save_name](#method-clean-save-name)( `save_name: String` ) *static* |
| `bool` | [is_autosave](#method-is-autosave)( `save_name: String` ) *static* |
| `String` | [character_id_of](#method-character-id-of)( `system_hub: GameHost.SystemHub` ) *static* |
| `Array[String]` | [autosaves_of](#method-autosaves-of)( `character_id: String` ) *static* |
| `String` | [quick_save_name](#method-quick-save-name)( `character_id: String` ) *static* |
| `String` | [newest_quick_save](#method-newest-quick-save)( `character_id: String` ) *static* |
| `String` | [new_autosave_name](#method-new-autosave-name)( `character_id: String, msec: int = 0` ) *static* |
| `Dictionary` | [read_header](#method-read-header)( `save_file_name: String` ) *static* |
| `Array[String]` | [own_saves_of](#method-own-saves-of)( `character_id: String` ) *static* |
| `int` | [get_world_id_from_save](#method-get-world-id-from-save)( `save_file_name: String` ) *static* |
| `int` | [get_world_id_from_data](#method-get-world-id-from-data)( `save_data: Dictionary` ) *static* |

## Constants

- `String` **QUICK_SAVE_NAME** = `"quicksave"` - The name of the quick save (Gameplay Config &gt; Saving &gt; Quick Save): quicksave_&lt;character id&gt;
- `String` **SAVE_FILE_PATH** = `"user://saves"` - The folder the saves go in when Gameplay Config &gt; Saving &gt; Save Directory says none (see save_folder)
- `String` **AUTOSAVE_PREFIX** = `"autosave"` - The name of an autosave starts with this: autosave_&lt;character id&gt;_&lt;time&gt;. (A save called just "autosave" is one of before phase 3: one for every character)
- `String` **SAVE_FILE_EXTENSION** = `".json"` - The extension of a save file.
- `String` **BACKUP_EXTENSION** = `".bak"` - Added to the path of a file for the last good copy of it, beside it: &lt;name&gt;.json.bak. Saving over a save that can be read keeps that one here
- `String` **TEMP_EXTENSION** = `".tmp"` - Added to the path of a file while it is written: &lt;name&gt;.json.tmp. It takes the place of the file only once it is whole
- `String` **SAVE_FAILED** = `"The game could not be saved. Your last save is kept." # Localization.t("The ...` - The texts the player is shown when a save is not written or a save is not loaded. A word of the interface is found by its English text, so that text is the key: show it with Localization.t(text). (The Localization tab reads the scripts for `Localization.t("...")`: the comment behind each one puts it in the table)
- `String` **CHARACTER_CREATION_SETTINGS** = `"res://src/data/config_data/character_creation_config.tres"`
- `String` **LOAD_FAILED_TITLE** = `"The game could not be loaded." # Localization.t("The game could not be loade...`
- `String` **LOAD_FAILED_MISSING** = `"This save does not exist." # Localization.t("This save does not exist.")`
- `String` **LOAD_FAILED_DAMAGED** = `"This save is damaged and cannot be read." # Localization.t("This save is dam...`
- `String` **LOAD_FAILED_NOT_A_SAVE** = `"This file is not a save of this game." # Localization.t("This file is not a ...`
- `String` **LOAD_FAILED_WORLD_GONE** = `"The place this save was made in is no longer in the game." # Localization.t(...`
- `String` **LOAD_FAILED_BUSY** = `"The game cannot be loaded while it loads or the map changes." # Localization...`
- `String` **LOAD_BACKUP_FOUND** = `"A backup copy of this save was found. You can load it instead." # Localizati...`
- `String` **LOAD_BACKUP_BUTTON** = `"Load the backup copy" # Localization.t("Load the backup copy")`
- `String` **LOAD_FAILED_EDITED** = `"This save was changed outside the game and cannot be loaded." # Localization...`
- `String` **LOAD_FAILED_CHARACTER** = `"This save has a character that is not in the game any more. The save was not...`
- `String` **LOAD_FAILED_NEWER** = `"This save was made with a newer version of the game." # Localization.t("This...`
- `String` **SAVED** = `"Game saved." # Localization.t("Game saved.")`
- `String` **QUICK_SAVED** = `"Quick save done." # Localization.t("Quick save done.")`
- `String` **NO_QUICK_SAVE** = `"There is no quick save yet." # Localization.t("There is no quick save yet.")`
- `String` **NAME_EMPTY** = `"Give the save a name." # Localization.t("Give the save a name.")`
- `String` **NAME_TOO_LONG** = `"The name is too long." # Localization.t("The name is too long.")`
- `String` **NAME_SIGNS** = `"A name cannot have these signs: / \\ : * ? \" < > |" # Localization.t("A nam...`
- `String` **NAME_KEPT** = `"This name cannot be used." # Localization.t("This name cannot be used.")`
- `int` **MAX_NAME_LENGTH** = `60` - The longest name a save can have
- `String` **REFUSED_KEY** = `"chroniclenode_refused_saves"` - The key of the refused saves in the account data (SaveStorage.load_account): so they are known after a restart too

## Variable descriptions

### SaveStorage storage = SaveStorage.new() {#var-storage}

Where the saves are kept: local files by default. A team that keeps them elsewhere sets its own class here once at start (see SaveStorage)

## Method descriptions

### Array refused_saves() {#method-refused-saves}

The names of the saves a load has refused: the game does not delete or write over one by itself. The rotation of the autosaves passes over it, the quick save takes the next free name and the quick load the newest that is not refused. A save written under the name, a load of it that works, or deleting it takes it off

### void set_refused( save_file_name: String, refused: bool ) {#method-set-refused}

Notes that a load refused this save, or takes the note off

### bool save_game( system_hub: GameHost.SystemHub, save_file_name: String ) {#method-save-game}

Saves the game state to a JSON file. The file is written beside the old one first and takes its place only once it was read back whole; the old one is kept as the backup copy (&lt;name&gt;.json.bak) when it could be read. A save that cannot be written leaves the old file as it was, sends SystemHub.save_failed and tells the player. Whether a save is allowed now is the hub's (SystemHub.save_game): this writes

### Image take_picture( width: int = 320 ) {#method-take-picture}

The game as it is on the screen now, made `width` pixels wide (its height follows the window). Null when there is no picture to take (a game without a window, the headless tests)

### Image picture_of( image: Image, width: int = 320 ) {#method-picture-of}

A copy of an image at `width` pixels wide, its height in the same shape, in plain RGB (what a JPEG holds)

### void remember_picture() {#method-remember-picture}

Takes the picture of the game now, for the saves made while the menu is open (the in-game interface calls it when the menu opens; it does nothing with Save Pictures off)

### Image read_picture( save_file_name: String ) {#method-read-picture}

The picture of a save, or null when it has none (the save menu shows it)

### Error write_text_safely( path: String, text: String, is_good: Callable = Callable() ) {#method-write-text-safely}

Writes a text file so that a write cut off halfway never takes the place of the file that was there: the text goes to &lt;path&gt;.tmp, is read back, and only a whole copy is put in place. The file it replaces becomes the backup copy &lt;path&gt;.bak when it is good (`is_good` is called with its text; empty Callable: a JSON dictionary); a file that is not good is dropped, so the backup copy stays the last good one. Returns OK, or the error: then the file at `path` is as it was

### Dictionary read_save_checked( save_file_name: String, from_backup: bool = false ) {#method-read-save-checked}

Reads a save and checks that it can be loaded, before anything of the running game is touched: &#123;"data": the save, "reason": ""&#125; when it can, else &#123;"data": &#123;&#125;, "reason": one of the LOAD_FAILED_ texts (show it with Localization.t)&#125;. The save must exist, be JSON, be a save (a party with players), not be of a newer game, its world must be in the database (a save without a world loads in the starting map) and every character of the party and the reserve must be one that can be made again, its player class too (else "detail" says which one and what is not there). A save of an older layout comes back in the layout of now (SaveFormat). `from_backup`: the backup copy of the save (&lt;name&gt;.json.bak)

### String missing_character( save_data: Dictionary ) {#method-missing-character}

The first character of a save (a member of the party or a companion in reserve) that cannot be made again, as a line for the developer: a custom character whose creation profile is not there, or a character whose record is not. "" when every one can be made. A load would go on without it, and what it holds would be gone at the next save. A character whose player class is not there is one too: the talents learned in the trees of the class would be gone. A character that never had a class (0) is let through. (A model that is not there gives a warning and no body.)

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

### String save_folder() {#method-save-folder}

The folder the saves go in: Gameplay Config &gt; Saving &gt; Save Directory (a user:// path), else user://saves

### String check_save_name( save_name: String ) {#method-check-save-name}

Can the player give a save this name (finding S25: a name is a file name)? The key of a text (see the constants above) that says why not, "" when it can. The name is checked as the player typed it with the spaces at its ends taken off (clean_save_name)

### bool is_quick_save( save_name: String ) {#method-is-quick-save}

Is this the name of a quick save (quicksave_&lt;character id&gt;)?

### String clean_save_name( save_name: String ) {#method-clean-save-name}

A name as it is kept: without the spaces at its ends

### bool is_autosave( save_name: String ) {#method-is-autosave}

Is this the name of an autosave (one of a character, or the old one for all)?

### String character_id_of( system_hub: GameHost.SystemHub ) {#method-character-id-of}

The character a save of now is of: the person at this machine when they are in the party, else the character in control (as the save's header says it, SaveFormat). "" without a party

### Array[String] autosaves_of( character_id: String ) {#method-autosaves-of}

The autosaves of a character, oldest first (their names end in the time they were made)

### String quick_save_name( character_id: String ) {#method-quick-save-name}

The name of the quick save of a character: quicksave_&lt;id&gt;, or quicksave_&lt;id&gt;_2 (and so on) while that one was refused by a load

### String newest_quick_save( character_id: String ) {#method-newest-quick-save}

The quick save of a character that a quick load takes: the newest that no load has refused. When all were refused the first one, which is asked again and says why. "" when there is none

### String new_autosave_name( character_id: String, msec: int = 0 ) {#method-new-autosave-name}

The name a new autosave of a character gets: its time in milliseconds (now, or `msec`), 13 digits, so the names sort by time

### Dictionary read_header( save_file_name: String ) {#method-read-header}

The header of a save (who it is of, where, when: SaveFormat), without loading the game. Empty when it cannot be read

### Array[String] own_saves_of( character_id: String ) {#method-own-saves-of}

The saves of the player's own (not autosaves or the quick save) that are of a character, by the headers

### int get_world_id_from_save( save_file_name: String ) {#method-get-world-id-from-save}

Read world ID from save file without loading the entire game Returns -1 if file doesn't exist or can't be read

### int get_world_id_from_data( save_data: Dictionary ) {#method-get-world-id-from-data}

The id of the world a save was made in (-1 when it does not say: the starting map is loaded then). `save_data` as read_save gives it

