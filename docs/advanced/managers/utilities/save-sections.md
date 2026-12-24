<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SaveSections

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Saving your own systems (save plan D19): register a section with a save and a load function, and it goes into every save and comes back with every load, in the part of the save it belongs to.

## Description

```gdscript
func _ready() -> void:
    SaveSections.register("my_farm", _save_farm, _load_farm)                                      # the world: save() -> data, load(data)
    SaveSections.register("my_pet_names", _save_names, _load_names, SaveSections.Scope.CHARACTER)  # each character: save(player) -> data, load(player, data)
    SaveSections.register("my_unlocks", _save_unlocks, _load_unlocks, SaveSections.Scope.ACCOUNT)  # across games: save() -> data, load(data)
    SaveSections.events.before_save.connect(func(save_name: String) -> void: print("saving ", save_name))
```

- **World** sections go in the world part of the save (under "custom"): what the host keeps for everyone (a farm, a town's state).
- **Character** sections go in the part of each character (under "custom"), by its id: they come back to the same character, also in another order or

in another party. save is called with each Player of the party and the reserve; load with each one the save has data for.

- **Account** sections are kept apart from the saves, in account.data in the save folder (SaveStorage.load_account): settings or unlocks that go across

games. They are written each time a game is saved, and loaded when they are registered (and with each load of a game).

The data must be plain JSON values: Dictionaries, Arrays, text, numbers and true/false (no objects or Vector3; SaveValues helps with resources). A whole number comes back as a whole number. A save function that gives null leaves the section out; a section of a save that is not registered now is kept out of the load quietly (it is not lost from the file until the game is saved again). `phase` says when a section loads (Phase); within a phase, in the order they were registered. Register from code that runs before the save and the load (an autoload, or a node of the game that is always there).

## Variables

| | | |
|---|---|---|
| `SaveSections` | [events](#var-events) | `SaveSections.new()` |

## Methods

| | |
|---|---|
| `void` | [register](#method-register)( `key: String, save_function: Callable, load_function: Callable, scope: Scope = Scope.WORLD, phase: Phase = Phase.LAST` ) *static* |
| `void` | [unregister](#method-unregister)( `key: String` ) *static* |
| `bool` | [is_registered](#method-is-registered)( `key: String` ) *static* |
| `void` | [clear](#method-clear)() *static* |
| `Dictionary` | [save_world](#method-save-world)() *static* |
| `Dictionary` | [save_character](#method-save-character)( `player: Player` ) *static* |
| `Error` | [store_account](#method-store-account)() *static* |
| `void` | [load_phase](#method-load-phase)( `phase: Phase, world_sections: Dictionary, character_sections: Dictionary, players: Dictionary` ) *static* |

## Signals

### before_save( save_name: String ) {#signal-before-save}

A game is about to be saved under this name (before anything is collected): the place to make data ready

### saved( save_name: String, ok: bool ) {#signal-saved}

A save was written (ok) or failed

### loaded( save_name: String ) {#signal-loaded}

A save was loaded and everything in it is back (after the LAST phase)

## Enumerations

### enum Scope {#enum-scope}

Where a section goes

- **WORLD** = `0` - the world part: one for the game
- **CHARACTER** = `1` - the part of each character, by its id
- **ACCOUNT** = `2` - account.data in the save folder: across games

### enum Phase {#enum-phase}

When a section is loaded (SaveLoadUtil.restore_all_state_from_data)

- **EARLY** = `0` - right after the clock, before the world objects and the party are put back
- **AFTER_ENTITIES** = `1` - after the NPCs, the objects and the party (with their effects) and the mounts, before fights, events and crafting
- **LAST** = `2` - at the end, after the events and what events changed in the world (the default)

## Constants

- `String` **SAVE_KEY** = `"custom"` - The key under which the sections are kept in the world part and in each character part

## Variable descriptions

### SaveSections events = SaveSections.new() {#var-events}

The signals of saving and loading (SaveSections.events.before_save.connect(...))

## Method descriptions

### void register( key: String, save_function: Callable, load_function: Callable, scope: Scope = Scope.WORLD, phase: Phase = Phase.LAST ) {#method-register}

Registers (or replaces) a section. key: a name of your own, the same in every version of your game (two systems with one key replace each other). World and account: save() -&gt; data, load(data). Character: save(player: Player) -&gt; data, load(player: Player, data). An account section that has data kept is loaded at once

### void unregister( key: String ) {#method-unregister}

Takes a section out: it is no longer saved or loaded

### bool is_registered( key: String ) {#method-is-registered}

Is a section of this key registered?

### void clear() {#method-clear}

Takes every section out (tests, a game going back to its first state)

### Dictionary save_world() {#method-save-world}

The world sections for a save: &#123;key: data&#125;

### Dictionary save_character( player: Player ) {#method-save-character}

The character sections of one player: &#123;key: data&#125;

### Error store_account() {#method-store-account}

Writes the account sections (with what account.data held of sections that are not registered now). OK, or the error

### void load_phase( phase: Phase, world_sections: Dictionary, character_sections: Dictionary, players: Dictionary ) {#method-load-phase}

Loads the sections of one phase: the world's from `world_sections`, each character's from `character_sections` (&#123;character id: &#123;key: data&#125;&#125;) with the players by id (&#123;character id: Player&#125;); the account sections in the LAST phase from account.data

