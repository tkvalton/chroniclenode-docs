<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EntityMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The markers of the entities and objects of the world, by what they are. It replaces the old marks under the entities (Decals on layer 20) and does what the old TagMapMarkers layer did.

## Description

The icon of an NPC, the first that applies:

1. a **quest** mark set by the quest system (`Entity.set_map_marker_icon`: a quest target is `quest_in_progress`, a quest giver `quest_available`) while quest markers are on (Gameplay settings);

2. the **Map icon** chosen for it (the placed NPC, the spawner that made it, then its definition: `Entity.get_map_icon_id`);

3. the map icon of its **entity tag** with "Show on the map" (the tag with the highest priority; the picture is the tag's own, as before);

4. the other kinds of mark (treasure, resource, rabbit hole);

5. its **rank** by entity tag, when it is hostile: `boss`, `elite`, `rare` (enemy_boss, enemy_elite, enemy_rare);

6. its **faction**: hostile = enemy_normal, friendly = npc_friendly, neither = npc_neutral (tinted by the faction colours of the settings). An icon tinted by faction also says what the creature is to

the player (MapMarkerInfo.get_relation: the shape behind it with the player setting Map Marker Shapes).

An object (InteractableObject) gets a marker only when it has a Map icon, a tag that shows on the map, or a mark set by code. A dead entity, a destroyed object and (when Gameplay settings &gt; Fog of war &gt; Hide map markers is on) an entity in the fog are held back. The pictures of the old UI settings slots (minimap_entity_marker, minimap_quest_giver, minimap_quest_npc_enemy) still win when they are set.

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [refresh](#method-refresh)() |
| `void` | [update_entity](#method-update-entity)( `entity: Variant` ) |
| `Dictionary` | [describe_entity](#method-describe-entity)( `entity: Entity` ) |
| `void` | [update_object](#method-update-object)( `object: Variant` ) |
| `Dictionary` | [describe_object](#method-describe-object)( `object: InteractableObject` ) |

## Constants

- `Array[Array]` **RANK_ICONS** = `[["boss", &"enemy_boss"], ["elite", &"enemy_elite"], ["rare", &"enemy_rare"]]` - The icon of a hostile entity with a rank tag (by the tag's key), the highest first
- `Dictionary` **RANK_PRIORITY** = `{&"enemy_boss": 15, &"enemy_elite": 10, &"enemy_rare": 5}` - Extra priority of a rank (a boss is drawn over the creatures round it)
- `Dictionary` **TYPE_ICONS** = `{` - The icon and kind of each kind of mark set by code (Entity.MapMarkerType)
- `Array[int]` **QUEST_TYPES** = `[Entity.MapMarkerType.QUEST_NPC, Entity.MapMarkerType.QUEST_GIVER, Entity.Map...`

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void refresh() {#method-refresh}

Re-tints the entities whose relation to the player changed (no signal says so), and all of them when the colours of the settings did

### void update_entity( entity: Variant ) {#method-update-entity}

Makes or brings up to date the marker of an entity

### Dictionary describe_entity( entity: Entity ) {#method-describe-entity}

What the marker of an entity is: &#123;"icon", "texture", "kind", "tint", "priority", "hostile", "relation" (only when its colour says what it is to the player)&#125;; empty for none

### void update_object( object: Variant ) {#method-update-object}

Makes or brings up to date the marker of an object (none when it asks for none)

### Dictionary describe_object( object: InteractableObject ) {#method-describe-object}

What the marker of an object is (empty for none): its Map icon, else a tag that shows on the map, else a mark set by code

