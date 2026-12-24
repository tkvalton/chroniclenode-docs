<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SwapObjectForNPCAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Puts an NPC in the place of an object, or the object back: the chest that turns out to be a mimic. The object is not removed: it is hidden with its collision and its prompt, and it keeps its state. The NPC stands in the same place with the same facing (see ObjectStandIn)

## Properties

| | | |
|---|---|---|
| `Swap` | [swap](#prop-swap) | `Swap.OBJECT_FOR_NPC` |
| `int` | [interactable_unique_id](#prop-interactable-unique-id) | `0` |
| `int` | [entity_id](#prop-entity-id) | `0` |
| `Loot` | [loot](#prop-loot) | `Loot.GOES_TO_NPC` |
| `bool` | [attacks_opener](#prop-attacks-opener) | `true` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Enumerations

### enum Swap {#enum-swap}

- **OBJECT_FOR_NPC** = `0` - The object goes, the NPC comes
- **BACK** = `1` - The NPC goes, the object comes back as it was

### enum Loot {#enum-loot}

- **GOES_TO_NPC** = `0` - What the object holds is on the body when the NPC dies
- **STAYS_IN_OBJECT** = `1` - The object keeps it: it is there again when the object is swapped back

## Property descriptions

### Swap swap = Swap.OBJECT_FOR_NPC {#prop-swap}

Which way to swap. Back takes a living NPC away (nobody gets its loot or experience); the body of one that was killed stays

### int interactable_unique_id = 0 {#prop-interactable-unique-id}

The placed object

### int entity_id = 0 {#prop-entity-id}

The NPC that takes its place

### Loot loot = Loot.GOES_TO_NPC {#prop-loot}

What happens to what the object holds

### bool attacks_opener = true {#prop-attacks-opener}

The NPC goes for the one who opened the object (else for whoever set the event off), when it is an enemy of them or neutral

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action *(from [EventAction](/advanced/events-and-quests/bases/event-action))*

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

