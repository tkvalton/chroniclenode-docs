<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# QuestGiverVFXSet

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The loops over a quest giver, one for each state of its quests (J of docs/systems/vfx-hooks-plan.md). In the Gameplay Config for every quest giver, and on an NPC to have its own (a state it leaves empty is the config's). Everything empty at first: nothing is shown. A look alone, for the person at this screen (QuestGiverLooks).

## Properties

| | | |
|---|---|---|
| `VFXSelectionLoop` | [available](#prop-available) |  |
| `VFXSelectionLoop` | [waiting](#prop-waiting) |  |
| `VFXSelectionLoop` | [ready](#prop-ready) |  |

## Methods

| | |
|---|---|
| `bool` | [is_empty](#method-is-empty)() |
| `VFXSelectionLoop` | [of_state](#method-of-state)( `state: int` ) |

## Property descriptions

### VFXSelectionLoop available {#prop-available}

A quest it offers can be started

### VFXSelectionLoop waiting {#prop-waiting}

Its quest is running, nothing to hand in yet

### VFXSelectionLoop ready {#prop-ready}

A quest it takes in is ready to hand in

## Method descriptions

### bool is_empty() {#method-is-empty}

*No description yet.*

### VFXSelectionLoop of_state( state: int ) {#method-of-state}

The loop of a state of a quest giver (QuestGiverMarkerSource.GiverState), null when it has none

