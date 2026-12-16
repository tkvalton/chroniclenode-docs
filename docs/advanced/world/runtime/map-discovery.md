<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapDiscovery

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

What the player knows of the maps (M3, discovery): which zones are discovered, what is known of the placed markers and the entrances, and the map fog of each world. Every way of discovering is an option the developer turns on (Gameplay Config &gt; Map Discovery; a world can say its own, WorldData.map_discovery / map_fog). With discovery off everything is known and there is no fog, as before.

## Description

- **Zones:** Hidden (no name, dimmed on the world map), Heard of (faded name) or Discovered. Entering a zone discovers it (an option, with experience and a "Discovered: Goldshire" message).
- **Markers** with a discovery name (MapMarkerInfo.discovery_key: placed markers "place:&lt;id&gt;", entrances "entrance:&lt;interior id&gt;"): found by walking near them, with their zone, by a viewpoint, a map

item or an event. The registry asks `known_state_of` for each (MapMarkerInfo.known); markers always known (creatures, services ...) are hidden by the map fog where the party has not walked.

- **The map fog** (MapFog): cleared by walking (a circle round each member of the party, outdoors), by viewpoints and map items. The world map and the mini map draw it.
- **Viewpoints** (MapViewpoint): reached (or used by an event) they show the land round them. **Map items**: the Reveal Map effect. **Events**: Add To Map; the condition Map Discovered asks.
- **Saved** with the character (WorldContainer's save, "map_discovery"); with "account-wide" it is also kept in a file of its own (user://map_discovery.json) every character shares.
- **Cost:** a look at the party four times a second (real time): the fog where a member moved half a cell, the markers of the registry's grid cells round each member, the viewpoints.

The WorldContainer has one (`world_container.map_discovery`); `MapDiscovery.current` is the running one. See docs: World &gt; World map &gt; Discovery.

## Variables

| | | |
|---|---|---|
| `MapDiscovery` | [current](#var-current) | `null` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) | `null` |
| `String` | [account_path](#var-account-path) | `ACCOUNT_PATH` |
| `GameplayConfig` | [config](#var-config) | `null` |
| `WorldData` | [world_data](#var-world-data) | `null` |
| `MapMarkerRegistry` | [registry](#var-registry) | `null` |
| `MapFog` | [fog](#var-fog) | `null` |
| `Rect2` | [map_rect](#var-map-rect) | `Rect2()` |
| `Array[Node3D]` | [walkers](#var-walkers) | `[]` |
| `int` | [revision](#var-revision) | `0` |

## Methods

| | |
|---|---|
| `GameplayConfig` | [get_config](#method-get-config)() |
| `bool` | [is_enabled](#method-is-enabled)( `data: WorldData = null` ) |
| `bool` | [is_fog_enabled](#method-is-fog-enabled)( `data: WorldData = null` ) |
| `bool` | [is_account_wide](#method-is-account-wide)() |
| `bool` | [is_running](#method-is-running)() |
| `void` | [start_world](#method-start-world)( `data: WorldData, p_registry: MapMarkerRegistry, area: Rect2` ) |
| `void` | [stop_world](#method-stop-world)() |
| `void` | [refresh_settings](#method-refresh-settings)() |
| `void` | [attach](#method-attach)( `tracker: ZoneTracker` ) |
| `bool` | [is_zone_discoverable](#method-is-zone-discoverable)( `zone_id: int` ) |
| `int` | [zone_state](#method-zone-state)( `zone_id: int` ) |
| `int` | [state_of_zone](#method-state-of-zone)( `zone_id: int` ) *static* |
| `int` | [zone_state_kept](#method-zone-state-kept)( `zone_id: int` ) |
| `bool` | [is_zone_known](#method-is-zone-known)( `zone_id: int` ) |
| `bool` | [set_zone_state](#method-set-zone-state)( `zone_id: int, state: int, exact: bool = false, by_party: bool = false` ) |
| `bool` | [discover_zone](#method-discover-zone)( `zone_id: int, by_party: bool = true` ) |
| `int` | [marker_state](#method-marker-state)( `key: StringName, world_id: int = 0` ) |
| `int` | [known_state_of](#method-known-state-of)( `marker: MapMarkerInfo` ) |
| `bool` | [set_marker_state](#method-set-marker-state)( `key: StringName, state: int, exact: bool = false, world_id: int = 0, by_party: bool = false` ) |
| `bool` | [find_marker](#method-find-marker)( `marker: MapMarkerInfo, by_party: bool = true` ) |
| `bool` | [hides_in_fog](#method-hides-in-fog)( `marker: MapMarkerInfo` ) |
| `bool` | [is_explored](#method-is-explored)( `x: float, z: float` ) |
| `bool` | [reveal_zone](#method-reveal-zone)( `zone_id: int, state: int = HEARD_OF, with_fog: bool = true, with_markers: bool = true, with_sub_zones: bool = true` ) |
| `bool` | [reveal_circle](#method-reveal-circle)( `centre: Vector2, radius: float, state: int = HEARD_OF, with_fog: bool = true, with_markers: bool = true` ) |
| `int` | [clear_zone_fog](#method-clear-zone-fog)( `zone_id: int, with_sub_zones: bool = true` ) |
| `void` | [add_viewpoint](#method-add-viewpoint)( `viewpoint: MapViewpoint` ) |
| `void` | [remove_viewpoint](#method-remove-viewpoint)( `viewpoint: MapViewpoint` ) |
| `Array[MapViewpoint]` | [get_viewpoints](#method-get-viewpoints)() |
| `bool` | [is_viewpoint_used](#method-is-viewpoint-used)( `viewpoint: MapViewpoint` ) |
| `bool` | [use_viewpoint](#method-use-viewpoint)( `viewpoint: MapViewpoint, by_party: bool = true` ) |
| `Dictionary` | [completion_of](#method-completion-of)( `zone_id: int = 0` ) |
| `void` | [tick](#method-tick)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |
| `void` | [reset](#method-reset)() |
| `Dictionary` | [read_account](#method-read-account)() |
| `bool` | [write_account](#method-write-account)() |

## Signals

### discovered( what: StringName, id: Variant, state: int, by_party: bool ) {#signal-discovered}

Something became known (or less known: an event can make the player forget). `what` is &amp;"zone" or &amp;"marker", `id` the zone id or the discovery name, `by_party` true when the party found it itself

### changed() {#signal-changed}

Anything changed: a zone, a marker or the fog (the maps redraw)

### account_write_failed( path: String ) {#signal-account-write-failed}

The account file (account-wide discovery) could not be written: the one that was there is whole, and it is tried again a little later. The player is told once

## Constants

- `String` **ACCOUNT_PATH** = `"user://map_discovery.json"` - The file account-wide discovery is kept in
- `int` **SAVE_VERSION** = `1` - The version of the saved data
- `float` **TICK_SECONDS** = `0.25` - Seconds (real time) between two looks at where the party is
- `float` **ACCOUNT_WRITE_SECONDS** = `5.0` - Seconds (real time) account-wide discovery waits before it is written after a change
- `String` **ACCOUNT_WRITE_FAILED** = `"What your characters discovered on the maps could not be saved." # Localizat...` - What the player is told when the account file cannot be written (the key of the text: show it with Localization.t)
- `int` **HIDDEN** = `MapMarkerInfo.State.HIDDEN`
- `int` **HEARD_OF** = `MapMarkerInfo.State.HEARD_OF`
- `int` **DISCOVERED** = `MapMarkerInfo.State.DISCOVERED`
- `int` **CLEARED** = `MapMarkerInfo.State.CLEARED`

## Variable descriptions

### MapDiscovery current = null {#var-current}

The running one (the world container's)

### GameHost.SystemHub system_hub = null {#var-system-hub}

*No description yet.*

### String account_path = ACCOUNT_PATH {#var-account-path}

The file of account-wide discovery (tests use their own)

### GameplayConfig config = null {#var-config}

The settings (null = Gameplay Config of the project)

### WorldData world_data = null {#var-world-data}

The world it runs for (null = none: everything is known)

### MapMarkerRegistry registry = null {#var-registry}

The marker list of the world

### MapFog fog = null {#var-fog}

The map fog of the world (null = no fog)

### Rect2 map_rect = Rect2() {#var-map-rect}

The area of the world the maps cover

### Array[Node3D] walkers = [] {#var-walkers}

Other nodes that discover as the party does (a scout, a test): the party is always looked at

### int revision = 0 {#var-revision}

Goes up at every change (the maps redraw when it moved)

## Method descriptions

### GameplayConfig get_config() {#method-get-config}

The settings used: its own, else the project's

### bool is_enabled( data: WorldData = null ) {#method-is-enabled}

Is discovery on in a world (null = the world running)? The world's rule, else the project's switch

### bool is_fog_enabled( data: WorldData = null ) {#method-is-fog-enabled}

Is the map fog on in a world (null = the world running)? Only with discovery on

### bool is_account_wide() {#method-is-account-wide}

Is what is discovered shared by every character (the account-wide file)?

### bool is_running() {#method-is-running}

Is a world started?

### void start_world( data: WorldData, p_registry: MapMarkerRegistry, area: Rect2 ) {#method-start-world}

Starts discovery for a world: its fog (the saved one when there is one), the markers of the list take what is known. `area` is the map area of the world (WorldScene.get_map_rect)

### void stop_world() {#method-stop-world}

Stops discovery for the world (it is unloaded): its fog is kept for the save

### void refresh_settings() {#method-refresh-settings}

Reads the settings again (the fog is made or dropped, the kinds the fog hides) and the markers take what is known: call it after changing Gameplay Config &gt; Map Discovery while a world runs

### void attach( tracker: ZoneTracker ) {#method-attach}

Watches the zones the party walks into (the world container's tracker)

### bool is_zone_discoverable( zone_id: int ) {#method-is-zone-discoverable}

Can a zone be discovered (it exists and is Discoverable)? One that cannot is always known

### int zone_state( zone_id: int ) {#method-zone-state}

What the player knows of a zone: Discovered with discovery off, a zone that is not discoverable or the default zone of the world (it has no name on the map: the fog shows what is explored), else Hidden, Heard of, Discovered or Cleared

### int state_of_zone( zone_id: int ) {#method-state-of-zone}

What a zone is known as, from the running discovery (Discovered when there is none)

### int zone_state_kept( zone_id: int ) {#method-zone-state-kept}

What is kept of a zone, whatever the rules of the world that runs (Hidden when nothing): fast travel asks it for a point of another world (World map M5)

### bool is_zone_known( zone_id: int ) {#method-is-zone-known}

Is a zone known by name (Heard of or more)?

### bool set_zone_state( zone_id: int, state: int, exact: bool = false, by_party: bool = false ) {#method-set-zone-state}

Sets what is known of a zone. Raises it only (an event that says "Heard of" leaves a discovered zone discovered), unless `exact`. True when it changed

### bool discover_zone( zone_id: int, by_party: bool = true ) {#method-discover-zone}

The party discovers a zone (entering it): Discovered, with the experience and the message when `by_party` (an event or a map item gives neither)

### int marker_state( key: StringName, world_id: int = 0 ) {#method-marker-state}

What is kept of a marker by its discovery name (-1 = nothing: it is as its rule says)

### int known_state_of( marker: MapMarkerInfo ) {#method-known-state-of}

What the player knows of a marker of the list (its MapMarkerInfo.known): Discovered with discovery off or for a marker always known; else what is kept, what its zone gives (With its zone) and what it is until found, the most of them

### bool set_marker_state( key: StringName, state: int, exact: bool = false, world_id: int = 0, by_party: bool = false ) {#method-set-marker-state}

Sets what is kept of a marker (by its discovery name). Raises it only, unless `exact` (Hidden then forgets it). True when it changed

### bool find_marker( marker: MapMarkerInfo, by_party: bool = true ) {#method-find-marker}

The party finds a marker (walked near it): Discovered, with the experience and the message. An entrance makes its interior Heard of

### bool hides_in_fog( marker: MapMarkerInfo ) {#method-hides-in-fog}

Is a marker hidden by the map fog: a kind the fog hides, always known, outdoors, on ground not explored, not tracked?

### bool is_explored( x: float, z: float ) {#method-is-explored}

Is a place of the world explored (no fog, or the fog is cleared there)?

### bool reveal_zone( zone_id: int, state: int = HEARD_OF, with_fog: bool = true, with_markers: bool = true, with_sub_zones: bool = true ) {#method-reveal-zone}

Shows a zone on the map: the zone and its sub-zones become `state` (Heard of or Discovered; raised only), and with `with_markers` the markers in them, with `with_fog` the fog over their ground is cleared. No experience. True when anything changed

### bool reveal_circle( centre: Vector2, radius: float, state: int = HEARD_OF, with_fog: bool = true, with_markers: bool = true ) {#method-reveal-circle}

Shows a circle of the world (x, z, radius in metres): the fog there is cleared (with `with_fog`), the markers in it become `state`. True when anything changed

### int clear_zone_fog( zone_id: int, with_sub_zones: bool = true ) {#method-clear-zone-fog}

Clears the fog over the ground of a zone (and its sub-zones). Returns how many cells were newly explored

### void add_viewpoint( viewpoint: MapViewpoint ) {#method-add-viewpoint}

A viewpoint came into the world (it tells discovery itself)

### void remove_viewpoint( viewpoint: MapViewpoint ) {#method-remove-viewpoint}

A viewpoint left the world

### Array[MapViewpoint] get_viewpoints() {#method-get-viewpoints}

The viewpoints of the world

### bool is_viewpoint_used( viewpoint: MapViewpoint ) {#method-is-viewpoint-used}

Has a viewpoint been used (its marker is Cleared)?

### bool use_viewpoint( viewpoint: MapViewpoint, by_party: bool = true ) {#method-use-viewpoint}

Uses a viewpoint: it shows its zones (none = the zone it stands in) and its circle, its own marker is Cleared; the party gets its experience and the message when `by_party`. False when it was used

### Dictionary completion_of( zone_id: int = 0 ) {#method-completion-of}

How much of a zone (and the zones in it) is discovered: &#123;"found", "total", "zones_found", "zones_total", "markers_found", "markers_total"&#125;. Zone 0 = the whole world. Counted: the discoverable zones of the world in it (not the default zone, not the zone itself) and the markers that count (placed markers, viewpoints; one per discovery name). Found = Discovered or Cleared

### void tick() {#method-tick}

One look at the party: the fog round each member outdoors (when it moved half a cell), the markers it walked near, the viewpoints it reached

### Dictionary to_save_data() {#method-to-save-data}

Everything known as data a JSON save can hold: &#123;"version", "zones": &#123;id: state&#125;, "markers": &#123;world id: &#123;name: state&#125;&#125;, "fog": &#123;world id: MapFog data&#125;&#125;. With account-wide discovery the account file is written too

### void from_save_data( data: Dictionary ) {#method-from-save-data}

Takes what a save knows (the character's); with account-wide discovery what the account knows is added to it

### void reset() {#method-reset}

A new game knows nothing (with account-wide discovery: what the account knows)

### Dictionary read_account() {#method-read-account}

What the account knows (the file of account-wide discovery; empty when there is none). A file that cannot be read gives way to its backup copy (&lt;path&gt;.bak, the file before the last write)

### bool write_account() {#method-write-account}

Writes what is known to the account file now (account-wide discovery). False when the file could not be written (see _write_account_data)

