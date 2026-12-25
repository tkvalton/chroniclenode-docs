<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DoorWay

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

The way through a door for everybody who follows a way of the navigation: villagers, enemies, companions, pets. A door (DoorInteraction) makes one for itself in the game.

## Description

- A link of the navigation leads through the door, for the cells of a navigation bake are mostly too coarse for an opening as wide as a door. It is on the map of every body size, for those who fit through the opening (WayLinks): too wide or too tall, and there is no way.
- Whoever's way leads through the closed door opens it. When nobody stands in it or comes through any more, it is shut again if it was opened this way: a door a player opened stays open.
- One helper a door decides for all who come, so two of them do not fight over it. A player who shuts it in the face of somebody sees it open again a moment later.
- A locked door is no way, except for those who carry its key (they lock it again behind them).

## Variables

| | | |
|---|---|---|
| `DoorInteraction` | [door](#var-door) |  |
| `InteractableObject` | [object](#var-object) |  |
| `GameHost.SystemHub` | [hub](#var-hub) |  |
| `bool` | [shuts_again](#var-shuts-again) | `false` |

## Methods

| | |
|---|---|
| `DoorWay` | [make](#method-make)( `of_door: DoorInteraction, of_object: InteractableObject, system_hub: GameHost.SystemHub` ) *static* |
| `bool` | [fits](#method-fits)( `size: int` ) |
| `bool` | [may_use](#method-may-use)( `who: Entity` ) |
| `bool` | [holds_key](#method-holds-key)( `who: Entity` ) |
| `bool` | [leads_through](#method-leads-through)( `who: Entity` ) |
| `int` | [layer_of](#method-layer-of)( `key: int, sizes: Array` ) *static* |

## Constants

- `int` **FIRST_LOCKED_LAYER** = `24` - The links of locked doors are on the last eight layers of the navigation, by the number of the key and by who fits through the opening: only the agents of those who hold such a key and fit ask for them. (Two locks may share a layer, there are only so many: who may use one then plans a way through the other too, and is stopped there)
- `int` **LOCKED_LAYERS** = `8`
- `StringName` **KEYS_META** = `&"door_keys"` - What an agent remembers: the locks it may use, of all locked doors ([key, sizes that fit]). Doors with the same key and the same sizes are one lock
- `float` **LOOK_AHEAD** = `1.0` - How far ahead on its way somebody opens a door (meters), beyond the reach of the link
- `float` **SWING** = `1.0` - The half depth of the place that has to be free before the door shuts (meters)
- `float` **SHUT_AFTER** = `0.5` - How long nobody may need the door before it shuts (seconds)
- `float` **REST** = `0.6` - How long a door that was just shut stays shut, whoever comes (seconds)
- `float` **MEASURE_SLACK** = `0.03` - A body counts as this much smaller than it is, and is held this high over the floor (a threshold), when the opening is measured (meters)
- `float` **FLOOR_LIFT** = `0.12`
- `float` **KEY_LOOK** = `1.0` - How often a locked door looks for those who hold its key (seconds)
- `int` **LOOK_EVERY** = `30` - How often it looks for maps of the navigation that came or went (physics steps)
- `int` **MEASURED_AT_FIRST** = `4` - The opening is measured at its first looks (the walls may come later than the door), when the door was moved, and then every so many looks
- `int` **MEASURE_EVERY** = `40`

## Variable descriptions

### DoorInteraction door {#var-door}

*No description yet.*

### InteractableObject object {#var-object}

*No description yet.*

### GameHost.SystemHub hub {#var-hub}

*No description yet.*

### bool shuts_again = false {#var-shuts-again}

Did somebody who came through open it, so that it is shut again behind them? (saved with the door)

## Method descriptions

### DoorWay make( of_door: DoorInteraction, of_object: InteractableObject, system_hub: GameHost.SystemHub ) {#method-make}

Makes the way of a door and puts it on its object

### bool fits( size: int ) {#method-fits}

Does somebody of this size fit through?

### bool may_use( who: Entity ) {#method-may-use}

May this one open the door? Not the player's own character (they press the key themselves), nobody dead or riding, no creature that opens no doors, and a locked door only with its key

### bool holds_key( who: Entity ) {#method-holds-key}

*No description yet.*

### bool leads_through( who: Entity ) {#method-leads-through}

Does the way somebody follows lead through the door, a few steps from here?

### int layer_of( key: int, sizes: Array ) {#method-layer-of}

The layer of the links of the doors with this key that these sizes fit through. (A door that is too narrow for some is on another one than a gate with the same key)

