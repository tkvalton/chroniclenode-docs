<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# QuestGiverMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The quest givers of the world by the state of their quests, as far as the quest system can say: an NPC or object whose Conversation offers quests (Offer quests) or takes them in (Hand-in quests), or that grants a quest (Grant Quest interaction).

## Description

- **quest_complete**: a quest it takes in is ready to hand in;
- **quest_available**: a quest it offers can be started and the player meets its requirements;
- **quest_in_progress**: a quest it offers or takes in is running;
- nothing otherwise.

It follows the quest system's signals (a quest started, completed, failed, given up, an objective done) and looks again every two seconds (a requirement such as the player's level has no signal). Off while Gameplay settings &gt; Quest markers is off. A quest given by an event action inside a conversation is not seen (the conversation does not list it).

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [refresh](#method-refresh)() |
| `void` | [scan](#method-scan)( `thing: Variant` ) |
| `Dictionary` | [quests_of](#method-quests-of)( `thing: Object` ) *static* |
| `GiverState` | [giver_state](#method-giver-state)( `offers: Array, hand_ins: Array, player: Entity` ) *static* |

## Enumerations

### enum GiverState {#enum-giverstate}

- **NONE** = `0`
- **IN_PROGRESS** = `1`
- **AVAILABLE** = `2`
- **COMPLETE** = `3`

## Constants

- `Dictionary` **STATE_ICONS** = `{` - The icon of each state

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void refresh() {#method-refresh}

Called every `refresh_interval` seconds (real time) when it is above 0: for what has no signal *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void scan( thing: Variant ) {#method-scan}

Reads the quests a thing gives and takes in again, and makes, changes or removes its marker

### Dictionary quests_of( thing: Object ) {#method-quests-of}

The quests a thing gives and takes in (ids): &#123;"offers": [...], "hand_ins": [...]&#125;

### GiverState giver_state( offers: Array, hand_ins: Array, player: Entity ) {#method-giver-state}

The state of a giver from its quests (the running copies of the quest system) and the player who would take them

