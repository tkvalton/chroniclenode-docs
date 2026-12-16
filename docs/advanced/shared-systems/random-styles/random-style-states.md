<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomStyleStates

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The states of the users of one random style: &#123;user key: state Dictionary&#125;. A resource that holds a style (a loot line, a condition, a spawn table) is shared by every NPC, player and event that uses it, so it keeps one state per user here, never one for all. The user is whatever the caller rolls for: the looter, the entity or event a condition is evaluated for, the spawner. The key is the same in every session for a character ("character:&lt;id&gt;"), an NPC placed in a world ("npc:&lt;id&gt;") and a resource of the project; any other object is keyed by its instance id; "" without a user, or the text given (a number becomes "#&lt;number&gt;"). Ids of freed users are dropped now and then, so the dictionary does not grow without end.

## Description

Saved with the game (bad-luck protection, decision D16 of the save audit): states made with their holder (RandomStyleStates.new(self, "field")) are kept by the holder's key (save_key), for every user whose key is the same in the next session. A character's streaks go in its part of the save, the others in the world part (SaveFormat.split). A load gives every holder what the save has; a game from a save without them starts every streak again.

## Methods

| | |
|---|---|
| `Dictionary` | [state_for](#method-state-for)( `user: Variant, style: RandomStyle` ) |
| `bool` | [has_state](#method-has-state)( `user: Variant` ) |
| `void` | [reset](#method-reset)( `user: Variant = null` ) |
| `int` | [size](#method-size)() |
| `String` | [save_key](#method-save-key)() |
| `Variant` | [user_key](#method-user-key)( `user: Variant` ) *static* |
| `Dictionary` | [save_all](#method-save-all)() *static* |
| `void` | [load_all](#method-load-all)( `saved: Variant` ) *static* |

## Constants

- `String` **CHARACTER_PREFIX** = `"character:"` - The key of a user that is a character: this text and its permanent id
- `String` **NPC_PREFIX** = `"npc:"` - The key of a user that is an NPC placed in a world: this text and its unique id

## Method descriptions

### Dictionary state_for( user: Variant, style: RandomStyle ) {#method-state-for}

The state of a user for a style (made with the style's make_state() on first use; &#123;&#125; for no style)

### bool has_state( user: Variant ) {#method-has-state}

Does a user have a state yet?

### void reset( user: Variant = null ) {#method-reset}

Forgets the state of one user, or of every user when none is given

### int size() {#method-size}

How many users have a state

### String save_key() {#method-save-key}

The key these states are saved by: the class, id and field of a database resource ("LootTable#7741/pick"), or the path of another resource of the project and the field. "" when there is no holder or it has neither (made while the game runs): then they are not saved

### Variant user_key( user: Variant ) {#method-user-key}

The key of a user: a character, a placed NPC or a resource of the project by what it is in every session, any other object by its instance id, the text or the number itself, "" for none

### Dictionary save_all() {#method-save-all}

The states to keep in a save: &#123;holder key: &#123;user key: state (SaveValues)&#125;&#125;, for the users that are the same in the next session (every key that is text). SaveFormat.split puts the streaks of each character in its part

### void load_all( saved: Variant ) {#method-load-all}

The states of a loaded game (save_all; &#123;&#125; for a new game or a save without them): every holder forgets what it had and has what the save has

