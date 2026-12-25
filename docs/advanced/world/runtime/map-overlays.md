<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapOverlays

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

What events changed of the overlays of the world map (World map M6, P7): the faction that holds a zone now (Map Overlay action: Set zone faction), and the events shown on the map by an action (Map Overlay action: Show event) with their place, name, ring and icon. It is `world_container.map_overlays`; the world map reads it (the territory overlay, EventMarkerSource for the events).

## Description

**Whose it is:** the world's. Which faction holds a zone and which events are under way are facts of the game world, the same for every player of the party (in co-op every player sees the same territory and events), so they are saved with the world state of the game ("map_overlays", `"whose": "world"`), not with a character. A new game starts without them.

The zones keep the faction of their definition (ZoneDefinition.map_faction_id) until an action changes it; Clear zone faction gives the definition's back.

## Variables

| | | |
|---|---|---|
| `Dictionary` | [zone_factions](#var-zone-factions) | `{}` |
| `Dictionary` | [events](#var-events) | `{}` |

## Methods

| | |
|---|---|
| `void` | [set_zone_faction](#method-set-zone-faction)( `zone_id: int, faction_id: int` ) |
| `void` | [clear_zone_faction](#method-clear-zone-faction)( `zone_id: int` ) |
| `int` | [faction_of](#method-faction-of)( `zone_id: int` ) |
| `void` | [show_event](#method-show-event)( `key: String, label: String, world_id: int, position: Vector3, radius: float = 0.0, icon: StringName = &"", label_key: String = ""` ) |
| `String` | [label_of](#method-label-of)( `event: Dictionary` ) *static* |
| `void` | [hide_event](#method-hide-event)( `key: String` ) |
| `void` | [reset](#method-reset)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |

## Signals

### changed() {#signal-changed}

Something changed (a zone's faction, an event shown or hidden, a load, a reset)

## Variable descriptions

### Dictionary zone_factions =  {#var-zone-factions}

The faction of each zone changed by events: zone id -&gt; faction id (0 = no faction any more)

### Dictionary events =  {#var-events}

The events shown on the map by actions: key -&gt; &#123;"label": String (as typed), "label_key": String (its translation key, "" = none), "world": int (0 = every world), "position": Vector3, "radius": float, "icon": StringName&#125;

## Method descriptions

### void set_zone_faction( zone_id: int, faction_id: int ) {#method-set-zone-faction}

Gives a zone to a faction (0 = to none) until another action changes it

### void clear_zone_faction( zone_id: int ) {#method-clear-zone-faction}

The zone has the faction of its definition again

### int faction_of( zone_id: int ) {#method-faction-of}

The faction that holds a zone now (0 = none): what an action set, else the zone's definition, else the zone it is a part of (WorldMapOverlays.held_by)

### void show_event( key: String, label: String, world_id: int, position: Vector3, radius: float = 0.0, icon: StringName = &amp;"", label_key: String = "" ) {#method-show-event}

Shows an event on the map under a key (the same key again moves or renames it): its name, the world it is in (0 = whatever world is loaded), its place, the radius of its ring (meters, 0 = none) and its icon (empty = the icon of events). `label_key` = the translation key of the name (the map shows its translation)

### String label_of( event: Dictionary ) {#method-label-of}

The name of a shown event in the player's language

### void hide_event( key: String ) {#method-hide-event}

Takes an event off the map

### void reset() {#method-reset}

Forgets everything (a new game)

### Dictionary to_save_data() {#method-to-save-data}

What is saved: the world's (see the class)

### void from_save_data( data: Dictionary ) {#method-from-save-data}

Puts back what was saved (and forgets what was not)

