<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomStyleStates

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The states of the users of one random style: &#123;user key: state Dictionary&#125;. A resource that holds a style (a loot line, a condition, a spawn table) is shared by every NPC, player and event that uses it, so it keeps one state per user here, never one for all. The user is whatever the caller rolls for: the looter, the entity or event a condition is evaluated for, the spawner. The key is the object's instance id (the owner of a stat effect's context), "" without a user, or the text given (a number becomes "#&lt;number&gt;"). Ids of freed users are dropped now and then, so the dictionary does not grow without end.

## Description

Not saved: a game that reloads starts every streak again (the states are plain Dictionaries, so saving them later is possible).

## Methods

| | |
|---|---|
| `Dictionary` | [state_for](#method-state-for)( `user: Variant, style: RandomStyle` ) |
| `bool` | [has_state](#method-has-state)( `user: Variant` ) |
| `void` | [reset](#method-reset)( `user: Variant = null` ) |
| `int` | [size](#method-size)() |
| `Variant` | [user_key](#method-user-key)( `user: Variant` ) *static* |

## Method descriptions

### Dictionary state_for( user: Variant, style: RandomStyle ) {#method-state-for}

The state of a user for a style (made with the style's make_state() on first use; &#123;&#125; for no style)

### bool has_state( user: Variant ) {#method-has-state}

Does a user have a state yet?

### void reset( user: Variant = null ) {#method-reset}

Forgets the state of one user, or of every user when none is given

### int size() {#method-size}

How many users have a state

### Variant user_key( user: Variant ) {#method-user-key}

The key of a user: the instance id of an object (the owner of a stat effect's context), the text or the number itself, "" for none

