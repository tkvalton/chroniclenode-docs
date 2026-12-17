<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SaveStorage

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Where the saves are kept. The game reads and writes its saves only through this (SaveLoadUtil.storage). This class keeps them as local files, one JSON file per save in the save folder (SaveLoadUtil.save_folder: Gameplay Config &gt; Save Directory, else user://saves), written safely (SaveLoadUtil.write_text_safely: beside the old file first, the old one kept as a backup copy).

## Description

To keep saves somewhere else (the database of a server), make a class that extends this one, override the calls you need and set it once at start: `SaveLoadUtil.storage = MyStorage.new()`. A save is one Dictionary in the layout of SaveFormat (a header, a world part and one part per character by its id); the parts can be read and written on their own (load_world, load_character ...), so a storage that keeps them apart can load or save one character without the rest. What it is given and gives back is plain JSON data: Dictionaries, Arrays, text, numbers and true/false. Write whole numbers as whole numbers (whole_numbers): JSON gives every number back as a decimal, and Godot writes a decimal of 16 digits (a character id) with its last digit wrong.

## Methods

| | |
|---|---|
| `Array[String]` | [list_saves](#method-list-saves)() |
| `bool` | [has_save](#method-has-save)( `save_name: String, from_backup: bool = false` ) |
| `Dictionary` | [load_save](#method-load-save)( `save_name: String, from_backup: bool = false` ) |
| `Error` | [store_save](#method-store-save)( `save_name: String, data: Dictionary, is_good: Callable = Callable()` ) |
| `bool` | [delete_save](#method-delete-save)( `save_name: String` ) |
| `Dictionary` | [load_header](#method-load-header)( `save_name: String` ) |
| `int` | [get_saved_time](#method-get-saved-time)( `save_name: String` ) |
| `Dictionary` | [load_world](#method-load-world)( `save_name: String` ) |
| `Error` | [store_world](#method-store-world)( `save_name: String, world: Dictionary` ) |
| `Dictionary` | [load_character](#method-load-character)( `save_name: String, character_id: String` ) |
| `Error` | [store_character](#method-store-character)( `save_name: String, character_id: String, part: Dictionary` ) |
| `Dictionary` | [parse](#method-parse)( `text: String` ) *static* |
| `Variant` | [whole_numbers](#method-whole-numbers)( `value: Variant` ) *static* |

## Method descriptions

### Array[String] list_saves() {#method-list-saves}

Every save there is, by name

### bool has_save( save_name: String, from_backup: bool = false ) {#method-has-save}

Is there a save of this name? `from_backup`: its backup copy (the save that was there before the last save over it)

### Dictionary load_save( save_name: String, from_backup: bool = false ) {#method-load-save}

A save as it is kept: &#123;"data": the Dictionary, "reason": ""&#125;, or &#123;"data": &#123;&#125;, "reason": SaveLoadUtil.LOAD_FAILED_MISSING, _DAMAGED or _NOT_A_SAVE&#125;. It is not converted or checked here: SaveLoadUtil does that, the same for every storage

### Error store_save( save_name: String, data: Dictionary, is_good: Callable = Callable() ) {#method-store-save}

Keeps a whole save under a name. OK, or the error: then the save that was there is as it was. The save that is replaced is kept as the backup copy when it could be loaded (`is_good` is called with it: true when it can)

### bool delete_save( save_name: String ) {#method-delete-save}

Removes a save (its backup copy goes with it). False when there was none or it could not be removed

### Dictionary load_header( save_name: String ) {#method-load-header}

The header of a save (SaveFormat: who it is of, where, when), in the layout of now; empty when the save cannot be read. A storage that keeps the header apart can give it without reading the rest

### int get_saved_time( save_name: String ) {#method-get-saved-time}

When a save was written (seconds since 1970, by the clock of this computer): what the menu sorts by. 0 when there is none

### Dictionary load_world( save_name: String ) {#method-load-world}

The world part of a save, in the layout of now (empty when the save cannot be read)

### Error store_world( save_name: String, world: Dictionary ) {#method-store-world}

Replaces the world part of a save and leaves its characters as they are

### Dictionary load_character( save_name: String, character_id: String ) {#method-load-character}

The part of one character, by its id (empty when the save has none)

### Error store_character( save_name: String, character_id: String, part: Dictionary ) {#method-store-character}

Replaces or adds the part of one character and leaves the rest of the save as it is

### Dictionary parse( text: String ) {#method-parse}

The text of a save file as a Dictionary: &#123;"data", "reason"&#125; as load_save gives them

### Variant whole_numbers( value: Variant ) {#method-whole-numbers}

The data with every decimal that is a whole number (as JSON gives numbers back) made a whole number again, through Dictionaries and Arrays. Godot writes a whole number exactly, but a decimal of 16 digits with its last digit wrong (JSON.stringify of 8684680034543233.0 gives ...234.0, also with full precision): a save that was read and is written back (a part replaced, an old save converted) would change the ids it holds

