<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EntityDeathTypeTrigger

**Inherits:** [UnitDeathTrigger](/advanced/events-and-quests/triggers-unit/unit-death-trigger) < [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The old class of UnitDeathTrigger, for files and code that name it: about one type of NPC. Use UnitDeathTrigger, and its setting `who`

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [add_kill](#method-add-kill)( `killed_entity_id: int` ) |

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name of the trigger in the editor

### void add_kill( killed_entity_id: int ) {#method-add-kill}

Counts a kill that did not happen in the world (by the ID of the definition)

