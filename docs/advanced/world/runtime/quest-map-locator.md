<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# QuestMapLocator

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Where the objectives of quests are on the map (World map M4): the places the ObjectiveMarkerSource draws and super-tracking points at. An objective's place is its QuestMapPlace, or (Auto, the default) worked out from its trigger:

## Description

- talk to an NPC (Conversation chat: the NPCs and objects whose conversation it is), speak with or kill a placed NPC, kill a group of NPCs (the ones still standing) -&gt; the NPC (it follows it);
- kill NPCs of a kind -&gt; the areas of the spawners whose spawn table makes it (else the nearest ones standing, at most `MAX_NODES`);
- use, open or destroy an object, gather from a node of a kind -&gt; the object (gathering: the spawners of the node, else the nearest nodes);
- enter a zone (Zone trigger, on enter) -&gt; the zone; enter a trigger area -&gt; the area; a spawner's event -&gt; the spawner's area;
- any other trigger (collect items, reach a level) -&gt; no place (give it one by hand).

A place is a dictionary: &#123;"kind": &amp;"point" / &amp;"area" / &amp;"zone", "position": Vector3, "radius": float (area), "zone_id": int (zone), "node": Node3D or null (follows it)&#125;. Places are only of the world that runs (a Place of another world or a zone of another world gives none: `elsewhere_world` says which). Nothing here runs every frame: the source asks every few seconds.

## Methods

| | |
|---|---|
| `Array[Dictionary]` | [places_of](#method-places-of)( `objective: QuestObjective, hub: Variant, registry: MapMarkerRegistry, area_radius: float = DEFAULT_AREA_RADIUS` ) *static* |
| `int` | [elsewhere_world](#method-elsewhere-world)( `objective: QuestObjective, registry: MapMarkerRegistry` ) *static* |
| `Dictionary` | [point](#method-point)( `at: Vector3` ) *static* |
| `Dictionary` | [area](#method-area)( `at: Vector3, radius: float` ) *static* |
| `Dictionary` | [of_node](#method-of-node)( `node: Node3D` ) *static* |
| `Dictionary` | [zone_place](#method-zone-place)( `zone_id: int, registry: MapMarkerRegistry` ) *static* |
| `Variant` | [zone_middle](#method-zone-middle)( `zone_id: int, registry: MapMarkerRegistry` ) *static* |
| `Dictionary` | [spawner_area](#method-spawner-area)( `spawner: Spawner, area_radius: float = DEFAULT_AREA_RADIUS` ) *static* |
| `Array[Node3D]` | [nearest](#method-nearest)( `nodes: Array, count: int` ) *static* |
| `bool` | [reveal_quest](#method-reveal-quest)( `quest: Quest, discovery: MapDiscovery, hub: Variant = null` ) *static* |
| `int` | [state_of](#method-state-of)( `reveal: QuestMapPlace.Reveal` ) *static* |
| `bool` | [table_makes](#method-table-makes)( `table: SpawnTableDefinition, kind: SpawnEntry.Kind, definition_id: int, depth: int = 0` ) *static* |

## Constants

- `int` **MAX_NODES** = `6` - The most NPCs or nodes of a kind given as places (the nearest to the player)
- `float` **DEFAULT_AREA_RADIUS** = `30.0` - The radius of the area of a spawner that has no shape of its own (a painted or a point spawner; metres): the project's Gameplay Config &gt; Map Quests and Routes &gt; Objective area radius

## Method descriptions

### Array[Dictionary] places_of( objective: QuestObjective, hub: Variant, registry: MapMarkerRegistry, area_radius: float = DEFAULT_AREA_RADIUS ) {#method-places-of}

The places of an objective in the world that runs (empty when it has none here). `hub` gives the registry of objects; `registry` the zones (MapMarkerRegistry, may be null)

### int elsewhere_world( objective: QuestObjective, registry: MapMarkerRegistry ) {#method-elsewhere-world}

The world of an objective's place when it is not the world that runs (0 = here or nowhere): a Place of another world, or the world of a zone that is not of this one

### Dictionary point( at: Vector3 ) {#method-point}

A point of the world

### Dictionary area( at: Vector3, radius: float ) {#method-area}

An area: a circle of the world

### Dictionary of_node( node: Node3D ) {#method-of-node}

A thing of the world: the place follows it

### Dictionary zone_place( zone_id: int, registry: MapMarkerRegistry ) {#method-zone-place}

A zone of the world that runs, its marker in its middle (empty when the zone is not of this world or has no ground)

### Variant zone_middle( zone_id: int, registry: MapMarkerRegistry ) {#method-zone-middle}

The middle of a zone (x, height, z): its volumes' box, else the cells painted for it on the terrain (looked up once and kept); null when it has no ground in this world

### Dictionary spawner_area( spawner: Spawner, area_radius: float = DEFAULT_AREA_RADIUS ) {#method-spawner-area}

The area a spawner spawns in: the box of its shape (a volume), else a circle of `area_radius` round it (a painted spawner: the circle round the node; a point spawner: a point)

### Array[Node3D] nearest( nodes: Array, count: int ) {#method-nearest}

The nodes nearest the player (all of them when there are no more than `count`)

### bool reveal_quest( quest: Quest, discovery: MapDiscovery, hub: Variant = null ) {#method-reveal-quest}

What a quest that is given shows on the map (only with map discovery on): its zones and markers (Quest.map_reveal_*), and the place of each objective whose On the map says Reveal. Raises only (a zone discovered stays discovered). True when anything changed

### int state_of( reveal: QuestMapPlace.Reveal ) {#method-state-of}

The discovery state of a Reveal choice (Heard of or Discovered)

### bool table_makes( table: SpawnTableDefinition, kind: SpawnEntry.Kind, definition_id: int, depth: int = 0 ) {#method-table-makes}

Does a spawn table make a thing (its lines, and the tables inside it)?

