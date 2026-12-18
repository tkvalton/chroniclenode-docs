# Save and load

A save is **one JSON file** that holds the state of every system that changes while you play. The code is in [`SaveLoadUtil`](/advanced/managers/save-and-load/save-load-util) (`runtime_classes/utility/save_load_util.gd`), a static class that asks each system for its state when saving, and hands the state back in a careful order when loading. [`SaveFormat`](/advanced/managers/save-and-load/save-format) lays the file out in its parts, and [`SaveStorage`](/advanced/managers/save-and-load/save-storage) keeps it.

The files are in `user://saves/<name>.json`. **Definitions are never saved**: a save holds *ids* and *what changed* (a rank, a time left, a position), never a copy of an ability or an item. A change you make to a definition therefore reaches old saves. See [Definitions and instances](/advanced/definitions-and-instances).

## The file

One file, in three parts. Each part has a version number of its own:

```json
{
  "version": "2.0",
  "header": {
    "version": 1, "save_name": "slot_1", "saved_at": 1790000000, "game_version": "1.2", "world_id": 7778597,
    "character": "5185778092470686", "play_seconds": 7500,
    "characters": [ { "id": "5185778092470686", "name": "Anna", "level": 3, "class_id": 12, "dead": false }, ... ]
  },
  "world": {
    "version": 1,
    "party":            { "members": ["5185778092470686", ...], "reserve": [], "current": "5185778092470686",
                          "local_person": "5185778092470686", "party_id": "3150228757371851",
                          "places": { "5185778092470686": { "position": [...], "rotation": [...] } }, "max_party_size": 4, ... },
    "chrono_manager":   { "game_time": 14.5, "total_game_hours": 130.5, ... },
    "world_container":  { "current_world_id": ..., "persistent_worlds": { ... }, "map_overlays": { ... } },
    "combat_manager":   { world effects that are running },
    "event_manager":    { events, the stories (quests, quest lines, variables), what events changed },
    "faction_manager":  { reputation },
    "crafting_manager": { the crafting of the party },
    "skill_holders":    [ skill trees and points of the professions and factions of the party ],
    "random_styles":    { bad-luck streaks of placed NPCs and of no one in particular, by holder and user },
    "world_changes":    { what events set in the world the party is in: weather, event sky and environment, a sun, event sound, screen looks, the ground, looping effects, a Time config },
    "time_scale":       { "requests": [ the slow motion events asked for, with the time it has left ] },
    "play_seconds":     7500
  },
  "characters": {
    "5185778092470686": {
      "version": 1,
      "player":        { the character: Player.to_save_data without its place },
      "crafting":      [ its own crafting, when professions belong to each character ],
      "skill_holders": [ its own profession trees and points, likewise ],
      "events":        { the quests its person tracks, the popups they saw },
      "random_styles": { its own bad-luck streaks, by holder (RandomStyleStates) },
      "personal":      { map discovery and fog, followed things and waypoints, the wait of free travel, the chat }
    }
  }
}
```

| Part | What it keeps |
|---|---|
| `header` | What a save menu shows without reading the rest: the name, when it was saved (Unix seconds), the version of the game (*Project Settings > Application > Config > Version*), the world, and a line per character |
| `world` | What the host of the game owns. `party`: who is in it, by **character id**, in which order, who is in control, where each one stands, the id of the party (its story is owned by it) and the **person at the machine** that saved (`local_person`: the character they had first, [`EventManager.get_local_person_id`](/advanced/events-and-quests/runtime/event-manager)). The other sections are written by the systems: [`ChronoManager.to_save_data`](/advanced/managers/managers/chrono-manager) (the time of day, the **running clock** `total_game_hours`, the day length and speed), [`WorldContainer.to_save_data`](/advanced/world/runtime/world-container) (the current world; the **world states** by id in `persistent_worlds`: the current world exactly as it is, and the worlds the party left that remember something), [`CombatManager.save_data`](/advanced/entity-stats/combat/combat-manager) (areas and auras without an owner), [`EventManager.to_save_data`](/advanced/events-and-quests/runtime/event-manager) (see [Events & Quests](/advanced/events-and-quests/#saving)), [`FactionManager.to_save_data`](/advanced/managers/managers/faction-manager) (the standings), [`CraftingManager.to_save_data`](/advanced/items/crafting/crafting-manager) and the skill holders of the party |
| `characters` | One part per character, by its **permanent id** (made once, when the character is made, and written as text). A part stands on its own: a storage can read or write one character without the rest. `events` is the own lists of the person who plays the character (`EventManager.get_character_save_data`). `personal` is the data of the person at the machine that saved: it is in the part of their character (`local_person`), whoever was in control |

Where a character stands is in the world part, not in its own part. The crafting and profession trees go in the world part when professions belong to the party, and in each character's part when they belong to each character (*Gameplay Config > Professions belong to*).

The bad-luck streaks of the [random styles](/advanced/shared-systems/random-styles) (`RandomStyleStates.save_all`) are split the same way: a character's go in its part, those of placed NPCs and of no one in particular in the world part. The markers of placed NPCs and objects on the map are named by their ids, so a followed one is found again after a load.

### Old saves and newer saves

A save of the first layout (version `"1.0"`: one section per system, the players in a list) is converted when it is read, so old saves load. It is written in the new layout the next time the game is saved. A save, or a part of one, with a higher version than the game knows was made by a newer version of the game: it is **refused**, and the player is told so (`SaveLoadUtil.LOAD_FAILED_NEWER`). The running game is left as it is.

### Where the saves are kept

[`SaveStorage`](/advanced/managers/save-and-load/save-storage) keeps the saves as local files in the save folder (`SaveLoadUtil.save_folder()`, see below), written safely: a new save is written beside the old one first and only takes its place once it was read back whole, and the old one is kept as a backup copy (`<name>.json.bak`). To keep saves somewhere else, a server's database for example, make a class that extends `SaveStorage`, override the calls you need (`list_saves`, `has_save`, `load_save`, `store_save`, `delete_save`, and for parts on their own `load_world`, `store_world`, `load_character`, `store_character`), and set it once at start:

```gdscript
SaveLoadUtil.storage = MyStorage.new()
```

A storage is given and gives back plain JSON data. Write whole numbers as whole numbers (`SaveStorage.whole_numbers`): JSON gives every number back as a decimal, and Godot writes a decimal of 16 digits with its last digit wrong, which would change a character id.

### A world state

Each entry of `persistent_worlds` is what `_build_world_save_data` made: the id, the `exit_timestamp` (for a timed reset) and the **objects** of [`ObjectRegistry.to_save_data`](/advanced/world/runtime/object-registry):

- `placed_entities`: for each NPC placed in the scene, its unique id and its state ([`NPC.to_save_data`](/advanced/entities/runtime/npc) on top of [`Entity.to_save_data`](/advanced/entities/runtime/entity): position and rotation, the stats and pools, the effects, the abilities, the movement and action states, the equipment and inventory (which holds the loot), its target, its threat table, its conversation or vendor state, and whether it is dead or counting down to a respawn). Also what an event changed: whether it is shown (`active`; one an event hid stays hidden), the interaction an event gave (`event_interaction`) and the behaviour and combat scripts an event gave (`event_behavior_script_id`, `event_combat_script_id` in its state component; it keeps them when it is switched off and on);
- `dynamic_entities`: NPCs that were spawned while playing, with the id of their definition (they are made again on load);
- `placed_interactables`, `dynamic_interactables`: the same for objects (open or closed, locked, health, the contents of a container, an interaction an event gave);
- `spawners`: for each slot its state, the time it still waits, what it made (`plan`) and what became of each one (`members`: an NPC with its health, place and loot, alive or dead; an object with its contents; `{"gone": true}` for a body that was removed or an item that was taken). A slot that waits keeps the bodies that still lie there (`remains`). On a load the spawner makes the same things again at once and puts each saved state on them, without `spawned` (it is not a new spawn, so the spawner's events do not fire);
- `placed_encounters`: the state and active flag of each encounter;
- `known_placed`: the ids of every NPC and object placed in the scene that the world had, also the ones removed while playing (`ObjectRegistry.known_placed`). On a load, a placed one that is missing from the save is removed only when the save knew it. One it did not know was added to the world after the save was made (an update of the game) and stays. A save without the list removes every missing one: it cannot tell the two apart.

### A player

[`Player.to_save_data`](/advanced/entities/runtime/player) (on top of `Entity.to_save_data`): the character (`character_definition_id`, or for a character the player made `is_custom_character` with `custom_character_data`), its **id** (`player_slot`, the same as the key of its part), level and experience, whether it is dead or in combat, its faction, the stats and pools ([`StatsComponent.to_save_data`](/advanced/entity-stats/runtime/stats-component)), the effects with their remaining time, the abilities with their cooldowns and charges, the inventory and equipment ([`ItemInstance.to_save_data`](/advanced/items/runtime/item-instance) keeps the stack, charges, enchantments, sockets, durability), the skill trees (ranks and applied rewards), the skill point pools, the proficiencies, the equipment slots that are unlocked, the action bar, the follow and attack stances of a companion, the rewards waiting for room in the bag, and its `meta_data`. A member of the party who is dead is saved in full too, with `is_dead` true: it loads dead, and brought back it has its gear, level and abilities (only the corpse of an NPC is saved short).

## Saving

[`SystemHub.save_game(name)`](/advanced/managers/game-host/game-host) calls `SaveLoadUtil.save_game(hub, name)`: every system gives its section (`_collect_sections`), `SaveFormat.split` puts each piece in its part, and the storage keeps it. A save that cannot be written leaves the old one as it was, sends `SystemHub.save_failed` and tells the player. Before the world container builds its part, the current world is captured **as it is** whatever its persistence logic. `auto_save()` saves as `autosave`, and only when the party is not in combat. The pause menu calls it when the player goes to the main menu or quits; the load/save menu and the debug panel call `save_game` with a name.

Things to remember when you write your own `to_save_data`:

- JSON has no integers, no `Vector3`, no objects. Numbers come back as floats, dictionary keys as strings, vectors must be arrays. **Convert on load** (`int(...)`), and never store a resource: store its id (or its index in a list, as the skill trees do for rewards). A resource with no id and no file of its own (the interaction an event gives lives inside the event) is saved with `SaveValues.encode_resource`, by its class and the properties it stores, and made again with `SaveValues.decode_resource` (only project files and scripts are loaded, and only resources are made).
- Save **state**, not configuration. If the definition can supply it, do not write it.
- Do not save anything that is rebuilt by something else (VFX, timers, audio players).

## Loading

Loading is split into phases because objects depend on each other: NPCs need players to exist, effects need their originators, and a state may only be restored once everything it refers to exists. [`TransitionManager.load_saved_game`](/advanced/managers/game-host/transition-manager) runs these setup steps (see [Game host](/advanced/game-host)):

| Phase | Where | What |
|---|---|---|
| **0. Reading** | `read_save_checked` | The save is read from the storage, converted when it is of the first layout, and checked: it must be a save, not of a newer game, and its world must exist. Nothing of the running game is touched before this |
| **1. Systems** | `create_player_entities_from_save` | `ChronoManager`, `FactionManager` and the `WorldContainer` caches (the world states, and the player's own map data from the part of the character in control) are restored. They have no entity dependencies. Factions come before any entity exists, so NPCs spawn with the right attitudes |
| **2. Players** | same | The party is cleared and every member and reserve companion is **created** from the part of **its own id** (`_restore_party_entities_only`), with no state. A character whose part cannot be rebuilt is left out, and the others still get their own. A custom character is rebuilt from its saved choices (`_recreate_custom_character_definition`: find the profile by id, apply the snapshot) |
| **3. World** | `TransitionManager` | The saved world id is read (`get_world_id_from_save`) and the world scene is loaded, which registers its placed objects |
| **4. World objects** | `restore_all_state_from_save` | `ObjectRegistry.from_save_data`: placed NPCs and objects take their saved state, those the save knew and does not have are removed (one placed after the save stays), dynamic ones are spawned again, encounters take theirs |
| **5. Players' state** | same | `Player.from_save_data` for each member, from the part of its id with its place put back: now every possible originator and target exists |
| **6. The rest** | same | `CombatManager.load_data` (needs all originators), `EventManager.from_save_data` (which first resets everything to a new game and then puts the save on top), `CraftingManager.from_save_data` and the skill holders, put together from the world part and the characters' parts. A holder's trees give their rewards to their own character (the one in control for the party's holder). Then each member's action bar is settled (`Player.settle_action_bar_after_load`): a slot whose ability a tree gave back has it again, one whose ability did not come back is empty, and an item slot holds the item as it is in the bag now (with the party's shared bag every member puts the bag back in turn). Last, what events set in the world comes back at once (`WorldChanges.restore`, see below) |

The Transition Manager runs them in this order; there is no call that loads a save in one go outside of it.

### What events changed in the world

An event runs its steps once: a step it already did does not run again after a load (an event that was running goes on from the step it was on). So what events set in the world the party is in is kept in its own section, `world_changes` (`WorldChanges.save` and `WorldChanges.restore`):

- `weather`: the weather an event set for the world and for zones, and the intensity scale ([`WeatherSystem.to_save_data`](/advanced/world/runtime/weather-system)). A weather that a weather table picked is not kept: the world picks again
- `look`: the sky and the environment of the event layer, and for each the seconds a held one still holds (`LookLayers.to_save_data`)
- `sun`: a sun setup an event set, when it is not the world's own
- `sound`: the music and ambience an event plays (the event layer of [`SoundLayers`](/advanced/managers/managers/sound-layers)), and the state and intensity of the Dynamic Music that plays ([`AudioManager.event_sound_to_save_data`](/advanced/managers/managers/audio-manager))
- `screen`: the screen looks events put on (Screen Look), with the time a held one still holds ([`CameraLook.event_looks_to_save_data`](/advanced/game-settings/camera-and-controller/camera-look))
- `ground`: how wet and covered the ground is, the levels an event holds it at, and a tint an event gave it (`TerrainWeatherDriver.to_save_data`)
- `vfx`: the looping effects Create VFX made at a place that are still there; they are made again after the load
- `time_config`: a Time config an event set (Set Time Config), when it is not the world's own. The hour comes from the clock of the save, not from the config's start

They belong to the world the party is in: a new game and the next world start without them, as in play. A config made in the editor is saved by its file, one made in code by its values ([`SaveValues.encode_resource`](/advanced/managers/utilities/save-values)).

The slow motion events asked for (Time Scale actions) is kept in its own section of the world part, `time_scale` ([`TimeScale.to_save_data`](/advanced/managers/managers/time-scale)): each request of an event with the time it has left, or lasting until it is released. A load puts it back before the events go on, so a Time Scale action that waited for its slow motion to end waits on the one put back. The other requests (the menu, effects, hit-stops) are not saved: they ask again.

### After a load

The event manager does not announce again what had happened. A `GameStart` trigger does not fire again. World objects keep what the world's persistence rule says (see [World](/advanced/world/#persistence)). If a load finds no player after waiting 25 seconds (a missing or broken file) the game ends in an empty world.

## The rules of the Gameplay Config

The *Saving* tab of the Gameplay Config decides what the player may save, when the game saves by itself, and how the files are written:

| Setting | What it does |
|---|---|
| `allow_manual_save` | Off: the player cannot save from the menu (Save is grey); only the autosaves keep the game |
| `allow_save_during_combat` | Off (the default): no save the player asks for during a fight, also when the menu stops time. An autosave in a fight waits until the fight ends |
| `max_save_slots` | How many saves of their own the player can keep for each character (0 = no limit). Saving over one is always allowed; autosaves and the quick save do not count |
| `save_directory` | The folder the saves go in (a `user://` path; empty = `user://saves`): `SaveLoadUtil.save_folder()` |
| `save_on_area_transition` | Autosave when the party arrives in another map (on) |
| `autosave_on_close` | Autosave when the window is closed during a game (on) |
| `autosaves_kept` | How many autosaves each character keeps (3): a new one takes the place of the oldest |
| `quick_save_enabled` | Quick save and quick load with a key (off) |
| `save_pictures` | Each save keeps a small picture of the game, shown in the save menu (off). See [below](#pictures-of-saves) |
| `save_picture_width` | How wide that picture is, in pixels (320); its height follows the window |
| `save_compressed` | The files are written compressed (off): much smaller, not readable as text. See [below](#compressed-and-checked-files) |
| `save_checked` | The files carry a check value, and a save changed outside the game is refused (off) |
| `save_check_key` | The secret text of the check value (empty: one made from the project's name) |

`SystemHub.save_game(name)` is a save the player asks for: the rules that always count (a load or a map change under way, the whole party dead) and the rules above can refuse it (`player_save_block_reason`). `save_block_reason()` adds the pause style of the menu; the save menu greys out Save and shows it. Code that must save whatever the rules calls `SaveLoadUtil.save_game(system_hub, name)`.

### Autosaves

The [`Autosaver`](/advanced/managers/utilities/autosaver) (`system_hub.autosaver`) saves by itself: when the player leaves through the menu, after a map change, every few minutes when the player turned on *Settings > Auto Save* (`auto_save`, `auto_save_frequency`), and when the window is closed. Each character has its own autosaves, `autosave_<character id>_<time>`, and keeps the newest few. An autosave that comes in a fight is made when the fight ends; leaving and closing save at once. No autosave is made of a dead party. It also counts the play time (`play_seconds`), which the save keeps.

`SystemHub.auto_save(now = true)` makes one (`now = false`: wait for the end of a fight), and `autosaver.autosaved` is sent after each.

### Quick save

With `quick_save_enabled`, the input actions `quick_save` and `quick_load` (F5 and F9 when the project has none) call `SystemHub.quick_save()` and `quick_load()`. Each character has one quick save, `quicksave_<character id>`, saved over each time; it follows the rules of a save the player asks for.

### The save menu

The save menu (`SaveLoadMenu`) shows the saves grouped by the character they are of (the header's `character`), the character played now first, newest first, each with its details (character, level, place, play time) and the time in the player's own time. Save asks before saving over a save, and a new name is checked (`SaveLoadUtil.check_save_name`: no signs of a path, no `..`, not the name of an autosave, 60 letters at most). Delete asks first. A scene of your own can have a Button `%DeleteButton` and a ConfirmationDialog `%QuestionDialog`; without them the menu makes them.

### Pictures of saves

With `save_pictures` on, each save keeps a small JPEG of the game, `<name>.jpg` beside `<name>.json` in the save folder, and its row in the menu shows it before the name (a TextureRect `%PictureRect` of your row scene, else one the row makes). A save made from the menu shows the game as it was when the menu opened (the in-game interface calls `SaveLoadUtil.remember_picture()`), not the menu itself; an autosave and a quick save show the game when they were made. A save written with it off, or deleted, loses its picture. A storage of your own keeps pictures where it wants by overriding `store_picture`, `load_picture` and `delete_picture` of [`SaveStorage`](/advanced/managers/save-and-load/save-storage).

## Compressed and checked files

Both are off by default, and both are switches of the *Saving* tab. With either on, a save file is a small JSON wrapper instead of the save's JSON:

```json
{ "chroniclenode_save": 1, "compressed": true, "size": 163912, "body": "KLUv/WC...", "check": "9f2c..." }
```

- **Save compressed** packs the save (Zstandard, then Base64 in `body`). A save is usually a twentieth of its size or less. It is no longer readable as text, which also keeps most players from opening it.
- **Save checked** adds `check`, an HMAC-SHA256 of the body made with **Save check key**. A save whose check value does not match is refused with `SaveLoadUtil.LOAD_FAILED_EDITED` ("This save was changed outside the game"), and so is a save with no check value at all, so turn it on before your game ships: saves made before it was on stop loading. Changing the key does the same to every save made with the old one.

Saves of every kind load whatever the switches are now (a plain save loads with compression on, a compressed one with it off); only *Save checked* refuses. `SaveStorage.encode(data)` and `SaveStorage.parse(text)` do the work, so a storage of your own gets it too.

::: warning A save on the player's computer cannot be made safe
The check notices a save that was edited by hand or with a save editor. It cannot stop a determined player: the game itself holds the key, and whoever takes the game apart finds it. Use it to stop casual edits, not cheating that matters (in an online game the server must keep the saves).
:::

## Saving your own systems

[`SaveSections`](/advanced/managers/utilities/save-sections) puts the data of a system of your own into every save and gives it back with every load. Register a section once, from code that runs before the first save and load (an autoload, or a node of your game that is always there):

```gdscript
func _ready() -> void:
    # the world: save() -> data, load(data)
    SaveSections.register("my_farm", _save_farm, _load_farm)
    # each character: save(player) -> data, load(player, data)
    SaveSections.register("my_pet_names", _save_names, _load_names, SaveSections.Scope.CHARACTER)
    # across games: save() -> data, load(data)
    SaveSections.register("my_unlocks", _save_unlocks, _load_unlocks, SaveSections.Scope.ACCOUNT)

func _save_farm() -> Variant:
    return {"crops": crops, "field": field_name}

func _load_farm(data: Variant) -> void:
    crops = data.get("crops", 0)
    field_name = data.get("field", "")
```

| Scope | Where it goes | Called with |
|---|---|---|
| `WORLD` (default) | The world part of the save, under `custom` | `save()`, `load(data)` |
| `CHARACTER` | The part of each character, under `custom`, by its id: it comes back to the same character, in any order and any party | `save(player)` for each member and reserve member, `load(player, data)` for each one the save has data for |
| `ACCOUNT` | `account.data` in the save folder, apart from the saves: what goes across games (settings, unlocks) | `save()`, `load(data)`. Written with every save; loaded when the section is registered, and with every load |

A fifth argument says **when** a section loads: `Phase.EARLY` (right after the clock, before the world objects and the party come back), `Phase.AFTER_ENTITIES` (after the NPCs, objects, party and mounts, before fights, events and crafting) or `Phase.LAST` (the default: at the very end). Within a phase, sections load in the order they were registered.

- The data must be **plain JSON values**: Dictionaries, Arrays, text, numbers and true/false. Turn a Vector3 into an Array, and a resource into its path or with `SaveValues.encode_resource`. A whole number comes back as a whole number.
- A save function that returns `null` leaves the section out. A section in a save that nobody registered now is skipped quietly.
- The **key** is how a section is found again: keep it the same in every version of your game. When you change what a section holds, put a version number in its data and convert older data in your load function.
- `unregister(key)`, `is_registered(key)` and `clear()` do as they say.

Signals, on `SaveSections.events`:

| Signal | When |
|---|---|
| `before_save(save_name)` | A game is about to be saved, before anything is collected |
| `saved(save_name, ok)` | The save was written, or failed |
| `loaded(save_name)` | A save was loaded and everything in it is back |

```gdscript
SaveSections.events.loaded.connect(func(save_name: String) -> void: print("loaded ", save_name))
```

## Helpers

| Function | Does |
|---|---|
| `save_file_exists(name)`, `delete_save_file(name)` | As they say, through the storage |
| `get_save_file_list()` | The names of the saves the storage has |
| `read_save(name)`, `read_save_checked(name)` | A save in the layout of now; the checked one also says why a save cannot be loaded |
| `get_world_id_from_save(name)` | The world id of a save without loading it (`-1` if unreadable) |

## Extending the toolkit itself

`SaveSections` is the way for systems of your game. To save a new system **of the toolkit** the way its own systems are saved: give it `to_save_data()` and `from_save_data(data)`, add its section to `_collect_sections`, decide in `SaveFormat.split` whether it belongs to the world or to a character, and restore it in the right phase of `create_player_entities_from_data` or `restore_all_state_from_data` (the older path, `load_game`, runs these two). Ask whether it depends on entities (then phase 5 or 6) or not (phase 1). When you change what a part holds, raise its version in `SaveFormat` and add a step that brings an older part up to date.

## See also

- [Cloud saves](/advanced/cloud-saves): Steam Cloud and other syncs.
- [Game host](/advanced/game-host), [World: persistence](/advanced/world/#persistence), [Definitions and instances](/advanced/definitions-and-instances).
