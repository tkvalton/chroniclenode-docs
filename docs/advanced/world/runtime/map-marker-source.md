<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapMarkerSource

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

**Inherited by:** [CorpseMarkerSource](/advanced/world/runtime/corpse-marker-source), [EntityMarkerSource](/advanced/world/runtime/entity-marker-source), [EntranceMarkerSource](/advanced/world/runtime/entrance-marker-source), [EventMarkerSource](/advanced/world/runtime/event-marker-source), [GatheringMarkerSource](/advanced/world/runtime/gathering-marker-source), [MountMarkerSource](/advanced/world/runtime/mount-marker-source), [ObjectiveMarkerSource](/advanced/world/runtime/objective-marker-source), [PartyMarkerSource](/advanced/world/runtime/party-marker-source), [PlacedMarkerSource](/advanced/world/runtime/placed-marker-source), [QuestGiverMarkerSource](/advanced/world/runtime/quest-giver-marker-source), [ServiceMarkerSource](/advanced/world/runtime/service-marker-source), [WaypointMarkerSource](/advanced/world/runtime/waypoint-marker-source)

A source of map markers: something that knows where things of one sort are (placed MapMarker nodes, entities, services, quest givers, entrances, gathering nodes, the party, the corpse, a parked mount) and keeps their markers in the map marker list (MapMarkerRegistry). The registry finds every source by its class, like the random styles: any script class of the project whose base chain reaches MapMarkerSource and that is not abstract (`ProjectSettings.get_global_class_list()`: ClassDB does not know script classes in Godot 4.8). A source of your own is a script that extends this one:

## Description

[codeblock] class_name BountyBoardSource extends MapMarkerSource func _start() -&gt; void: for board in registry.get_tree().get_nodes_in_group("bounty_boards"): var marker := MapMarkerInfo.make(key_for(board), &amp;"poi", &amp;"bounty", board.name) marker.node = board add_marker(marker) [/codeblock]

A source starts when a world is loaded and stops when it is unloaded (its markers go with it). It listens to the signals of what it marks and changes its markers; nothing scans the tree every frame. `refresh_interval` &gt; 0 makes the registry call `refresh()` that often (real seconds) for what has no signal. Turn a source off with `MapMarkerRegistry.set_source_enabled`. See docs: World &gt; World map &gt; Markers.

## Variables

| | | |
|---|---|---|
| `MapMarkerRegistry` | [registry](#var-registry) | `null` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) | `null` |
| `float` | [refresh_interval](#var-refresh-interval) | `0.0` |

## Methods

| | |
|---|---|
| `StringName` | [get_source_key](#method-get-source-key)() |
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [start](#method-start)( `p_registry: MapMarkerRegistry` ) |
| `void` | [stop](#method-stop)() |
| `void` | [refresh](#method-refresh)() |
| `void` | [layers_changed](#method-layers-changed)() |
| `void` | [listen](#method-listen)( `sig: Signal, callable: Callable` ) |
| `void` | [unlisten](#method-unlisten)( `sig: Signal, callable: Callable` ) |
| `StringName` | [key_for](#method-key-for)( `thing: Variant, suffix: String = ""` ) |
| `MapMarkerInfo` | [add_marker](#method-add-marker)( `marker: MapMarkerInfo` ) |
| `void` | [remove_marker](#method-remove-marker)( `key: StringName` ) |
| `MapMarkerInfo` | [get_marker](#method-get-marker)( `key: StringName` ) |
| `Color` | [faction_tint](#method-faction-tint)( `icon_id: StringName, faction: FactionDefinition, hostile: bool = false` ) |
| `StringName` | [relation_of](#method-relation-of)( `faction: FactionDefinition, hostile: bool = false` ) *static* |

## Variable descriptions

### MapMarkerRegistry registry = null {#var-registry}

The registry it gives its markers to (set before `_start`)

### GameHost.SystemHub system_hub = null {#var-system-hub}

The hub of the game systems (null in a bare test)

### float refresh_interval = 0.0 {#var-refresh-interval}

Seconds (real time) between calls of `refresh()` (0 = never)

## Method descriptions

### StringName get_source_key() {#method-get-source-key}

The name of the source: its class name

### String get_display_name() {#method-get-display-name}

The name shown to the developer

### void start( p_registry: MapMarkerRegistry ) {#method-start}

Starts the source for the world that is loaded

### void stop() {#method-stop}

Stops the source: its signals are let go and its markers leave the list

### void refresh() {#method-refresh}

Called every `refresh_interval` seconds (real time) when it is above 0: for what has no signal

### void layers_changed() {#method-layers-changed}

Called when the registry's layers change (the world map window gave its exact ones): a source whose markers depend on the layers makes them again

### void listen( sig: Signal, callable: Callable ) {#method-listen}

Connects a signal for as long as the source runs (stop() disconnects it)

### void unlisten( sig: Signal, callable: Callable ) {#method-unlisten}

Lets go of one signal connected with `listen`

### StringName key_for( thing: Variant, suffix: String = "" ) {#method-key-for}

The key of a marker of this source for a thing (an object, a number or a name). A placed NPC, a character or a placed object is named by its permanent id, the same after a load, so what the player follows is found again (finding S35 of the save audit); any other object by its instance id

### MapMarkerInfo add_marker( marker: MapMarkerInfo ) {#method-add-marker}

Gives a marker to the list (it replaces the one with the same key)

### void remove_marker( key: StringName ) {#method-remove-marker}

Takes the marker with this key out of the list

### MapMarkerInfo get_marker( key: StringName ) {#method-get-marker}

The marker of this source with this key (null when there is none)

### Color faction_tint( icon_id: StringName, faction: FactionDefinition, hostile: bool = false ) {#method-faction-tint}

The colour of an icon for a thing of a faction (the faction colours of the settings for an icon tinted by faction, else the icon's own tint)

### StringName relation_of( faction: FactionDefinition, hostile: bool = false ) {#method-relation-of}

What a thing of a faction is to the player: MapMarkerInfo.FRIENDLY, HOSTILE or NEUTRAL

