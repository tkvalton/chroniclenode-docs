<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# GearRequirements

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The rule Switch Off Unmet Gear (Gameplay Config &gt; Items &amp; Inventory &gt; Equipment Requirements) for the worn gear of one player: a worn item whose requirements the player no longer meets is switched off (it stays worn and keeps its look, and gives nothing: EquipmentInventoryComponent.set_item_switched_off), and it is switched on again, with everything it gives, when they are met again.

## Description

Nothing is asked every frame. Each worn item with requirements says what changes can change their answer (Requirement.get_watched_changes: the level, one stat, the class, the reputation of the faction, proficiencies, professions, recipes, skill trees, abilities, what is worn). Only the signals of those changes are connected; a change marks the worn items that ask about it, and those are asked once, at the end of the frame: a buff that changes five stats is one check. What an item gives itself never counts toward its own requirements (RequirementStat.OWN_STATS_KEY). Switching an item changes stats too (a ring that needs the strength the chest gives), so a check makes passes until nothing changes; a piece switched off in a check is not switched on again in the same check, so a check always ends. A load asks nothing while the gear goes back on: TransitionManager asks every worn item once when the load is done (check_all).

The EquipmentInventoryComponent of a player makes one when the rule is on (read when the equipment gets its owner). With the rule off there is none, and nothing is connected.

## Variables

| | | |
|---|---|---|
| `Player` | [wearer](#var-wearer) | `null` |
| `int` | [checks_run](#var-checks-run) | `0` |

## Methods

| | |
|---|---|
| `void` | [set_wearer](#method-set-wearer)( `player: Player` ) |
| `void` | [watch](#method-watch)( `item: ItemInstance` ) |
| `void` | [unwatch](#method-unwatch)( `item: ItemInstance` ) |
| `bool` | [meets](#method-meets)( `item: ItemInstance, own_applied: bool = true` ) |
| `String` | [failure_message](#method-failure-message)( `item: ItemInstance` ) |
| `bool` | [starts_switched_off](#method-starts-switched-off)( `item: ItemInstance` ) |
| `void` | [check_all](#method-check-all)() |
| `void` | [disconnect_all](#method-disconnect-all)() |

## Constants

- `int` **MAX_PASSES** = `8` - The most passes one check makes (each pass asks the items that the switches of the pass before changed)
- `Dictionary` **GROUP_OF_KIND** = `{` - The groups of signals the kinds of change need (a kind -&gt; its group). A stat change ("stat:" and an id) is the group "stats"
- `Array[String]` **ALL_GROUPS** = `["stats", "level", "class", "faction", "proficiency", "crafting", "skill_tree...` - Every group (a requirement that cannot say what changes it needs them all)

## Variable descriptions

### Player wearer = null {#var-wearer}

The player whose gear this is

### int checks_run = 0 {#var-checks-run}

How many checks ran (each asks the items that were marked): a test reads it

## Method descriptions

### void set_wearer( player: Player ) {#method-set-wearer}

The player whose gear is watched. Another player: what was connected for the one before is let go

### void watch( item: ItemInstance ) {#method-watch}

An item was put on: it is watched for the changes its requirements ask about (an item without requirements is not watched)

### void unwatch( item: ItemInstance ) {#method-unwatch}

An item came off: it is not watched any more

### bool meets( item: ItemInstance, own_applied: bool = true ) {#method-meets}

Does the wearer meet the requirements of this worn item? What the item gives itself is left out (`own_applied`: what it gives is on the wearer now; an item that is just going on gives nothing yet)

### String failure_message( item: ItemInstance ) {#method-failure-message}

Why the wearer does not meet the requirements of this worn item (empty when it does)

### bool starts_switched_off( item: ItemInstance ) {#method-starts-switched-off}

Does an item that is going on now go on switched off? Never while a load puts the gear back (the end of the load asks)

### void check_all() {#method-check-all}

Asks every worn item now, and settles what switching them changes. The end of a load calls it (TransitionManager.load_saved_game): an update may have raised a requirement, and the faction or the professions may be other objects than before the load

### void disconnect_all() {#method-disconnect-all}

Lets go of every connected signal

