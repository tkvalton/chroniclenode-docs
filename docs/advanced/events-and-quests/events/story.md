<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Story

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Whose story it is (multiplayer audit D21, G11): the quests, the quest lines, the global variables and the players' side of the reputation belong to one story, and a story has an owner: a party or one character.

## Description

A single-player game and a co-op game have one story, the party's (EventManager.story): everything works as it did before stories. A game on a server can give each character a story of its own (EventManager.add_story): its quests and quest lines are copies of their own, so each character's progress is kept apart. The EventManager's functions that are given a player (activate_quest(.., by), get_story_for) use that player's story; the ones that are given no player use the party's.

Saved as one part with its owner and a version (to_save_data), so where a story is kept can change (with the world, with a character, in a database) without changing what is in it.

## Variables

| | | |
|---|---|---|
| `OwnerKind` | [owner_kind](#var-owner-kind) | `OwnerKind.PARTY` |
| `int` | [owner_id](#var-owner-id) | `0` |
| `Dictionary` | [quests](#var-quests) | `{}       # int -> Quest` |
| `Dictionary` | [quest_lines](#var-quest-lines) | `{}  # int -> QuestLine` |
| `Array` | [active_quests](#var-active-quests) | `[]` |
| `Array` | [completed_quests](#var-completed-quests) | `[]` |
| `Array` | [active_quest_lines](#var-active-quest-lines) | `[]` |
| `Array` | [completed_quest_lines](#var-completed-quest-lines) | `[]` |
| `Dictionary` | [variables](#var-variables) | `{}` |
| `Dictionary` | [reputation](#var-reputation) | `{}` |

## Methods

| | |
|---|---|
| `String` | [get_owner_key](#method-get-owner-key)() |
| `bool` | [has_quest_object](#method-has-quest-object)( `quest: Quest` ) |
| `bool` | [has_quest_line_object](#method-has-quest-line-object)( `quest_line: QuestLine` ) |
| `void` | [clear_state](#method-clear-state)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `Array` | [read_owner](#method-read-owner)( `save_data: Dictionary` ) *static* |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary, default_variables: Dictionary = {}` ) |

## Enumerations

### enum OwnerKind {#enum-ownerkind}

Who owns a story

- **PARTY** = `0` - A party: every member shares the quests, the variables and the reputation (single player and co-op)
- **CHARACTER** = `1` - One character: their quests and variables are theirs alone (a game on a server)

## Constants

- `int` **SAVE_VERSION** = `1` - The version of the saved form of a story (to_save_data). Raised when the form changes, so an older one can be converted

## Variable descriptions

### OwnerKind owner_kind = OwnerKind.PARTY {#var-owner-kind}

Who owns the story

### int owner_id = 0 {#var-owner-id}

The id of the owner: a party's id (PartyManager.party_id) or a character's (Entity.get_unique_id). 0 = the party of this game before it had an id

### Dictionary quests =        # int -&gt; Quest {#var-quests}

The quests of this story by id (runtime copies: each story has its own, so their progress is its own)

### Dictionary quest_lines =   # int -&gt; QuestLine {#var-quest-lines}

The quest lines of this story by id (runtime copies)

### Array active_quests = [] {#var-active-quests}

The ids of the quests in progress

### Array completed_quests = [] {#var-completed-quests}

The ids of the quests that are done

### Array active_quest_lines = [] {#var-active-quest-lines}

The ids of the quest lines in progress

### Array completed_quest_lines = [] {#var-completed-quest-lines}

The ids of the quest lines that are done

### Dictionary variables =  {#var-variables}

The global variables of the story (key -&gt; value)

### Dictionary reputation =  {#var-reputation}

The players' standing with the other factions (faction id -&gt; reputation). For the party's story of a game it is the player faction's (FactionManager), and this is what was saved or loaded last; a story of one character keeps its own here

## Method descriptions

### String get_owner_key() {#method-get-owner-key}

A name for the owner, for saves and messages: "party:&lt;id&gt;" or "character:&lt;id&gt;"

### bool has_quest_object( quest: Quest ) {#method-has-quest-object}

Is this quest (the object) one of this story's copies?

### bool has_quest_line_object( quest_line: QuestLine ) {#method-has-quest-line-object}

Is this quest line (the object) one of this story's copies?

### void clear_state() {#method-clear-state}

Forgets the progress (the copies stay): for a new game

### Dictionary to_save_data() {#method-to-save-data}

The story as saved: its owner, its version, the variables (with their types), the quests and quest lines that were touched, and the reputation

### Array read_owner( save_data: Dictionary ) {#method-read-owner}

The owner of a saved story (from_save_data's data), as [kind, id]. A save from before stories (the EventManager's own data) is the party's

### void from_save_data( save_data: Dictionary, default_variables: Dictionary = &#123;&#125; ) {#method-from-save-data}

Loads a saved story (to_save_data; or the EventManager's data of a save from before stories, which has the same keys). Everything the save does not mention starts over. The variables start from `default_variables` (the database's), and what was saved is put over them

