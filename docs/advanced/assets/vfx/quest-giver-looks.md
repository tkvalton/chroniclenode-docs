<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# QuestGiverLooks

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

The loop over a quest giver for the state of its quests (J of docs/systems/vfx-hooks-plan.md): QuestGiverVFXSet of the Gameplay Config, or of the NPC's own. The state is what the person at this screen has (their story, their requirements): the same states as the map icons (QuestGiverMarkerSource). A look alone; a child of the VFXManager. With no loop set anywhere it does nothing but look at each NPC and object now and then.

## Variables

| | | |
|---|---|---|
| `VFXManager` | [manager](#var-manager) |  |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [refresh](#method-refresh)() |

## Constants

- `float` **INTERVAL** = `0.5` - Seconds between two looks (a quest that changes is looked at at once)

## Variable descriptions

### VFXManager manager {#var-manager}

*No description yet.*

### GameHost.SystemHub system_hub {#var-system-hub}

*No description yet.*

## Method descriptions

### void refresh() {#method-refresh}

*No description yet.*

