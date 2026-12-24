<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SaveFormat

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The layout of a save, and the steps that bring an older save up to it. A save is one Dictionary in three parts:

## Description

```gdscript
"version": FORMAT_VERSION, the layout as a whole
"header": what the save menu shows without reading the rest: its name, when it was made (Unix seconds), the version of the game (Project Settings >
    Application > Config > Version), the world, whose save it is ("character": the id of the person at the machine, else of the character in
    control; the menu groups the saves by it), how long the game was played ("play_seconds") and one line per character (id, name, level, class,
    dead)
"world": what the host owns: the clock, the worlds and their objects, the party (who is in it, in which order, who is in control, where each one
    stands), the fights, events and quests, factions, the crafting and skill trees of the party
"characters": one part per character, by its permanent id as text (PartyManager.new_character_id): the character ("player", Player.to_save_data
    without its place, which is the world's), its own crafting and skill trees when they belong to each character, the lists of the person who plays
    it ("events": the quests they track and the popups they saw, EventManager.get_character_save_data; a person is the character they had first), and
    the personal data of the person at the machine that saved ("personal": map discovery and fog, followed things and waypoints, the wait of free
    travel, the chat), and its own streaks of the random styles ("random_styles", RandomStyleStates: bad-luck protection). A part stands on its own: it
    can be read and written alone (SaveStorage.load_character).
```

Each part has a version number of its own. An older part is brought up to date here, one step at a time; a part of a newer game is refused, with a message (decision D5). A save of the first layout ("1.0", one section per system) is converted when it is read, so old saves load; it is written in this layout the next time the game is saved.

A new save is made the same way: the systems give their data as they always did (the first layout), and `split` puts each piece in its part. So the step that converts an old save is the one every save goes through.

## Methods

| | |
|---|---|
| `Dictionary` | [split](#method-split)( `sections: Dictionary, save_name: String = ""` ) *static* |
| `Dictionary` | [upgrade](#method-upgrade)( `data: Dictionary, save_name: String = ""` ) *static* |
| `Dictionary` | [world_of](#method-world-of)( `data: Dictionary` ) *static* |
| `Dictionary` | [party_of](#method-party-of)( `data: Dictionary` ) *static* |
| `Array[String]` | [character_ids](#method-character-ids)( `data: Dictionary` ) *static* |
| `Dictionary` | [character_part](#method-character-part)( `data: Dictionary, character_id: String` ) *static* |
| `Dictionary` | [player_data_of](#method-player-data-of)( `data: Dictionary, character_id: String` ) *static* |
| `Array[Dictionary]` | [players_of](#method-players-of)( `data: Dictionary` ) *static* |
| `Dictionary` | [personal_of](#method-personal-of)( `data: Dictionary` ) *static* |
| `Dictionary` | [world_container_of](#method-world-container-of)( `data: Dictionary` ) *static* |
| `Dictionary` | [event_manager_of](#method-event-manager-of)( `data: Dictionary` ) *static* |
| `Dictionary` | [mail_manager_of](#method-mail-manager-of)( `data: Dictionary` ) *static* |
| `Dictionary` | [crafting_of](#method-crafting-of)( `data: Dictionary` ) *static* |
| `Array` | [skill_holders_of](#method-skill-holders-of)( `data: Dictionary` ) *static* |
| `Dictionary` | [random_styles_of](#method-random-styles-of)( `data: Dictionary` ) *static* |
| `int` | [world_id_of](#method-world-id-of)( `data: Dictionary` ) *static* |

## Constants

- `String` **FORMAT_VERSION** = `"2.0"` - The version of the layout. A save whose major number (before the dot) is higher is of a newer game and is refused
- `int` **HEADER_VERSION** = `1` - The version of each part. A part with a higher number is of a newer game and is refused
- `int` **WORLD_VERSION** = `1`
- `int` **CHARACTER_VERSION** = `1`
- `Array[String]` **PERSONAL_WORLD_KEYS** = `["map_discovery", "map_navigation", "fast_travel", "fog_exploration_cache"]` - The keys of WorldContainer.to_save_data that are the player's, not the world's: they go in the part of the character in control
- `Array[String]` **PLACE_KEYS** = `["position", "rotation"]` - The keys of a character's save that are its place in the world: they go in the world part, so a character part has no place of its own

## Method descriptions

### Dictionary split( sections: Dictionary, save_name: String = "" ) {#method-split}

Puts the data of the systems, given as one section per system (the first layout: "chrono_manager", "world_container", "party_manager", "combat_manager", "event_manager", "chat_manager", "faction_manager", "crafting_manager", "skill_holders", "random_styles"), in the parts of this layout. `save_name` goes in the header. Also the step that converts a save of the first layout

### Dictionary upgrade( data: Dictionary, save_name: String = "" ) {#method-upgrade}

A save read from its file, brought to this layout: &#123;"data": the save, "reason": ""&#125; when it can be loaded, else &#123;"data": &#123;&#125;, "reason": a SaveLoadUtil.LOAD_FAILED_ text&#125;. A save of the first layout is converted; a save or a part of a newer game is refused

### Dictionary world_of( data: Dictionary ) {#method-world-of}

The world part of a save (empty when it has none)

### Dictionary party_of( data: Dictionary ) {#method-party-of}

The party of the world part: "members", "reserve" (character ids), "current" (the id of the one in control), "places" (by id) and the party's own values

### Array[String] character_ids( data: Dictionary ) {#method-character-ids}

The ids of the characters of the party, members first, then the reserve

### Dictionary character_part( data: Dictionary, character_id: String ) {#method-character-part}

The part of one character (empty when the save has none for this id)

### Dictionary player_data_of( data: Dictionary, character_id: String ) {#method-player-data-of}

The save of one character as Player.from_save_data reads it: its part with its place in the world put back (empty when the save has no such character)

### Array[Dictionary] players_of( data: Dictionary ) {#method-players-of}

The saves of the characters of the party that are in the save, members first, then the reserve: [&#123;"id", "data" (as player_data_of), "member"&#125;]

### Dictionary personal_of( data: Dictionary ) {#method-personal-of}

The personal data of the player: in the part of the person at the machine that saved (or of the character in control), or, when that part has none, the first part that has it

### Dictionary world_container_of( data: Dictionary ) {#method-world-container-of}

The data of WorldContainer.from_save_data: the world's, with the personal data of the player

### Dictionary event_manager_of( data: Dictionary ) {#method-event-manager-of}

The data of EventManager.from_save_data: the world's events and stories, with the lists of each person from the parts of their characters ("personal") and the person at the machine that saved ("local_person")

### Dictionary mail_manager_of( data: Dictionary ) {#method-mail-manager-of}

The data of MailManager.from_save_data: the mailbox of each person, by person id

### Dictionary crafting_of( data: Dictionary ) {#method-crafting-of}

The data of CraftingManager.from_save_data: the set of the party and the sets of the characters

### Array skill_holders_of( data: Dictionary ) {#method-skill-holders-of}

The data of SkillHolders.restore_from_save_data: the holders of the party and of each character

### Dictionary random_styles_of( data: Dictionary ) {#method-random-styles-of}

The data of RandomStyleStates.load_all: the streaks of the world part with each character's own put back under its user key (&#123;&#125; for a save without them)

### int world_id_of( data: Dictionary ) {#method-world-id-of}

The id of the world the save was made in (-1 when it does not say)

