<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlacedThings

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The things of the worlds that events mean by a number (or by a short text): placed NPCs and objects, spawners, encounters and trigger areas (records of the database), local events and map markers (nodes of a world scene), travel points and routes (lists of a world). One place lists them with their world, finds one and says in words what an id stands for. Used by the catalog (ListCatalog), the id fields of the windows (IdPickField) and the sentences of actions, conditions and triggers (PropertySelectorRegistry).

## Description

World scenes are only read when a local event or a map marker is asked for, and what was read is kept until the file changes.

## Variables

| | | |
|---|---|---|
| `Node` | [open_scene_override](#var-open-scene-override) | `null` |
| `int` | [scans_read](#var-scans-read) | `0` |

## Methods

| | |
|---|---|
| `bool` | [is_kind](#method-is-kind)( `kind: String` ) *static* |
| `String` | [field_label](#method-field-label)( `kind: String` ) *static* |
| `bool` | [is_text_kind](#method-is-text-kind)( `kind: String` ) *static* |
| `WorldScene` | [open_world_scene](#method-open-world-scene)() *static* |
| `int` | [open_world_id](#method-open-world-id)() *static* |
| `String` | [world_name](#method-world-name)( `world_id: int` ) *static* |
| `Array[Dictionary]` | [list](#method-list)( `kind: String` ) *static* |
| `Array[Dictionary]` | [find](#method-find)( `kind: String, id: Variant` ) *static* |
| `bool` | [is_set](#method-is-set)( `id: Variant` ) *static* |
| `String` | [describe](#method-describe)( `kind: String, id: Variant` ) *static* |

## Constants

- `Dictionary` **KINDS** = `{` - The kinds this class knows, and what a developer calls them
- `Array[String]` **TEXT_KINDS** = `["unique_map_marker", "unique_travel_point", "unique_travel_route"]` - The kinds whose id is a text, not a number
- `String` **GONE** = `" (not in the world any more)"` - What the name of a record of the open world ends with, when it has no node there
- `Array[String]` **NODE_KINDS** = `["unique_entity", "unique_interactable", "unique_spawner", "trigger_area"]` - The record types that have a node in their world
- `Dictionary` **FIELD_LABELS** = `{"unique_entity": "Placed NPC", "unique_interactable": "Placed object", "uniq...` - What the field of a setting is called, where a placed thing could be taken for the definition of it
- `Array[String]` **RECORD_KINDS** = `["unique_entity", "unique_interactable", "unique_spawner", "unique_encounter"...` - The record types behind a kind

## Variable descriptions

### Node open_scene_override = null {#var-open-scene-override}

Tests: the scene that counts as the open world (in the editor it is the edited scene)

### int scans_read = 0 {#var-scans-read}

How many world files were read since the editor started (tests)

## Method descriptions

### bool is_kind( kind: String ) {#method-is-kind}

*No description yet.*

### String field_label( kind: String ) {#method-field-label}

The label of the field of a setting of this kind ("" = from the setting's name)

### bool is_text_kind( kind: String ) {#method-is-text-kind}

*No description yet.*

### WorldScene open_world_scene() {#method-open-world-scene}

The world that is open in the editor (null when the open scene is no world)

### int open_world_id() {#method-open-world-id}

*No description yet.*

### String world_name( world_id: int ) {#method-world-name}

*No description yet.*

### Array[Dictionary] list( kind: String ) {#method-list}

Every thing of a kind: [&#123;"id", "kind", "name", "world_id", "world_name", "open"&#125;]. The open world comes first, then by world, name and id

### Array[Dictionary] find( kind: String, id: Variant ) {#method-find}

The things a stored id can mean: one for a record; a local event number or a marker can exist in several worlds (the open world's first)

### bool is_set( id: Variant ) {#method-is-set}

Is this a chosen id (0 and "" mean nothing)

### String describe( kind: String, id: Variant ) {#method-describe}

What an id stands for, in words: "Texas Red (Terrain Demo)"; an id that leads nowhere says so; "(not set)" for no id

