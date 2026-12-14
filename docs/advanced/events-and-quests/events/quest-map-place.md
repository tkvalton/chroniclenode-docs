<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# QuestMapPlace

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Where a quest objective is on the map (World map M4): the place its marker and its area are drawn, what super-tracking, the route, the compass and the beam point at. An objective without one (QuestObjective.map_place = null) is Auto: the place is worked out from what the objective asks (QuestMapLocator): the NPC to talk to, kill or speak with, the object to use or destroy, the spawners of the creature to kill or the node to gather, the zone or the trigger area to enter. Set a place by hand for an objective whose trigger names no place (collect items, reach a level), or to point somewhere else. Quests editor &gt; the objective &gt; On the map. See docs: World &gt; World map &gt; Quests and routes.

## Properties

| | | |
|---|---|---|
| `Mode` | [mode](#prop-mode) | `Mode.AUTO` |
| `int` | [world_id](#prop-world-id) | `0` |
| `Vector3` | [position](#prop-position) | `Vector3.ZERO` |
| `float` | [radius](#prop-radius) | `0.0` |
| `int` | [zone_id](#prop-zone-id) | `0` |
| `int` | [unique_id](#prop-unique-id) | `0` |
| `Reveal` | [reveal](#prop-reveal) | `Reveal.NOTHING` |

## Methods

| | |
|---|---|
| `QuestMapPlace` | [make](#method-make)( `p_mode: Mode` ) *static* |
| `bool` | [is_auto](#method-is-auto)() |
| `String` | [get_summary](#method-get-summary)() |
| `Array[String]` | [validate](#method-validate)() |
| `Dictionary` | [to_dict](#method-to-dict)() |
| `QuestMapPlace` | [from_dict](#method-from-dict)( `data: Dictionary` ) *static* |

## Enumerations

### enum Mode {#enum-mode}

Where the objective is

- **AUTO** = `0` - Worked out from the objective's trigger (nothing on the map when the trigger names no place)
- **NONE** = `1` - Not on the map
- **PLACE** = `2` - A place of a world: a point (radius 0) or an area (a circle of `radius` metres)
- **ZONE** = `3` - A zone: the whole zone is the area, the marker is in its middle
- **NPC** = `4` - A placed NPC (by its unique id): the marker follows it
- **OBJECT** = `5` - A placed object (an interactable, by its unique id): the marker follows it
- **SPAWNER** = `6` - A spawner (by its unique id): the area it spawns in

### enum Reveal {#enum-reveal}

What the player learns of the place when the objective starts (only with map discovery on)

- **NOTHING** = `0` - Nothing: the place is found as any other
- **HEARD_OF** = `1` - The zone of the place (or the place) becomes Heard of: its name shows faded on the map
- **DISCOVERED** = `2` - The zone of the place (or the place) becomes Discovered

## Property descriptions

### Mode mode = Mode.AUTO {#prop-mode}

Where the objective is

### int world_id = 0 {#prop-world-id}

The world of a Place (0 = any world: the world the player is in)

### Vector3 position = Vector3.ZERO {#prop-position}

The place (Place): x, y, z in the world

### float radius = 0.0 {#prop-radius}

The radius of the area in metres (Place; 0 = a point. Spawner: 0 = the spawner's own area)

### int zone_id = 0 {#prop-zone-id}

The zone (Zone)

### int unique_id = 0 {#prop-unique-id}

The unique id of the NPC, the object or the spawner (NPC, Object, Spawner)

### Reveal reveal = Reveal.NOTHING {#prop-reveal}

What the player learns of the place when the objective starts (map discovery on)

## Method descriptions

### QuestMapPlace make( p_mode: Mode ) {#method-make}

A place of a mode (the other fields at their defaults)

### bool is_auto() {#method-is-auto}

Is it worked out from the trigger?

### String get_summary() {#method-get-summary}

A line for the editor: where the objective is

### Array[String] validate() {#method-validate}

What the editor checks: a place that cannot be found

### Dictionary to_dict() {#method-to-dict}

The settings as a dictionary (the objective window keeps them so)

### QuestMapPlace from_dict( data: Dictionary ) {#method-from-dict}

A place made from the dictionary of `to_dict` (null for Auto with nothing to reveal: the objective keeps no place)

