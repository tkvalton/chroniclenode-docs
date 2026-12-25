<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapNavigation

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Where the player is going (World map M4): the one followed target (super-tracking), the player's waypoints, the route along the walkable ground, the beam at the target, and what quests reveal on the map when they are given. It lives in the world container (WorldContainer.map_navigation, `MapNavigation.current`) and is saved with it ("map_navigation", per character).

## Description

- **The target** is an objective of a quest (its markers from ObjectiveMarkerSource: the nearest one is followed), a waypoint, or any marker of the list (a right click on the world map). Picked from the quest tracker, the quest log, the world map or an event (MapTrackingAction). Following an objective tracks its quest. The marker followed now (`get_target_marker`) is `tracked` in the registry, so the maps draw it emphasized and an arrow on their edge when it is off them; quest markers are never hidden by the map fog.
- **Auto**: a quest that is given is followed when nothing is (Gameplay Config &gt; Auto super track); when the followed objective is done the next open one of its quest is, then its hand-in.
- **Waypoints**: places the player puts on the maps (a right click on the world map or the mini map), at most Waypoint limit (a new one replaces the oldest), taken off when reached (an option). Each is of a world: only the waypoints of the world that runs are drawn.
- **The route**: a walkable path (MapRoute, NavigationServer3D) to the followed marker, worked out at most every Route interval real seconds and only when the player or the target moved Route move threshold meters, or the target changed: never every frame. While the player walks it is looked for on a thread (a search over a large terrain takes 20 to 40 ms). No path: a straight line or nothing (Route no path). A target in another world has no route.
- **The beam**: a Loop effect of the VFX library at the target (Tracked beam vfx; none by default), hidden near it.
- **Revealing**: with map discovery on, a quest that is given shows its zones and markers (Quest.map_reveal_*) and the places of the objectives that say Reveal (QuestMapLocator.reveal_quest).

Everything runs on real time (in slow motion and while the game is stopped the route and the beam keep their pace). With super-tracking, waypoints and routes off a project behaves as before M4.

## Variables

| | | |
|---|---|---|
| `MapNavigation` | [current](#var-current) | `null` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) | `null` |
| `GameplayConfig` | [config](#var-config) | `null` |
| `MapMarkerRegistry` | [registry](#var-registry) | `null` |
| `WorldData` | [world_data](#var-world-data) | `null` |
| `MapRoute` | [route](#var-route) | `MapRoute.new()` |
| `Node3D` | [walker](#var-walker) | `null` |
| `RID` | [navigation_map](#var-navigation-map) | `RID()` |
| `int` | [route_queries](#var-route-queries) | `0` |

## Methods

| | |
|---|---|
| `GameplayConfig` | [get_config](#method-get-config)() |
| `bool` | [is_running](#method-is-running)() |
| `void` | [start_world](#method-start-world)( `data: WorldData, p_registry: MapMarkerRegistry` ) |
| `void` | [stop_world](#method-stop-world)() |
| `bool` | [is_enabled](#method-is-enabled)() |
| `bool` | [track_objective](#method-track-objective)( `quest_id: int, objective_id: int` ) |
| `bool` | [track_waypoint](#method-track-waypoint)( `waypoint_id: int` ) |
| `bool` | [track_marker](#method-track-marker)( `marker: MapMarkerInfo` ) |
| `bool` | [toggle_marker](#method-toggle-marker)( `marker: MapMarkerInfo` ) |
| `void` | [stop_tracking](#method-stop-tracking)() |
| `Dictionary` | [get_target](#method-get-target)() |
| `bool` | [has_target](#method-has-target)() |
| `TargetKind` | [get_target_kind](#method-get-target-kind)() |
| `bool` | [is_tracking_objective](#method-is-tracking-objective)( `quest_id: int, objective_id: int` ) |
| `bool` | [is_target_marker](#method-is-target-marker)( `marker: MapMarkerInfo` ) |
| `MapMarkerInfo` | [get_target_marker](#method-get-target-marker)() |
| `Variant` | [get_target_position](#method-get-target-position)() |
| `String` | [get_target_label](#method-get-target-label)() |
| `int` | [get_target_world](#method-get-target-world)() |
| `float` | [get_target_distance](#method-get-target-distance)( `from: Variant = null` ) |
| `int` | [add_waypoint](#method-add-waypoint)( `at: Vector3, label: String = "", world_id: int = 0, track: bool = true` ) |
| `bool` | [remove_waypoint](#method-remove-waypoint)( `waypoint_id: int` ) |
| `int` | [clear_waypoints](#method-clear-waypoints)( `world_id: int = -1` ) |
| `Array[Dictionary]` | [get_waypoints](#method-get-waypoints)( `world_id: int = 0` ) |
| `Dictionary` | [get_waypoint](#method-get-waypoint)( `waypoint_id: int` ) |
| `int` | [waypoint_near](#method-waypoint-near)( `ground: Vector2, radius: float` ) |
| `void` | [tick](#method-tick)() |
| `void` | [refresh_route](#method-refresh-route)() |
| `bool` | [has_beam](#method-has-beam)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |
| `void` | [reset](#method-reset)() |

## Signals

### target_changed() {#signal-target-changed}

The followed target changed (or the marker it follows now)

### waypoints_changed() {#signal-waypoints-changed}

A waypoint was added or taken off

### route_changed() {#signal-route-changed}

The route was worked out again

### waypoint_reached( waypoint: Dictionary ) {#signal-waypoint-reached}

The player reached a waypoint (&#123;"id", "world", "position", "label"&#125;)

## Enumerations

### enum TargetKind {#enum-targetkind}

What is followed

- **NONE** = `0`
- **OBJECTIVE** = `1`
- **WAYPOINT** = `2`
- **MARKER** = `3`

## Constants

- `int` **SAVE_VERSION** = `1`
- `float` **TICK_SECONDS** = `0.25` - Seconds (real time) between two looks at the arrival and the beam

## Variable descriptions

### MapNavigation current = null {#var-current}

The navigation of the world container that runs

### GameHost.SystemHub system_hub = null {#var-system-hub}

The hub of the game systems (null in a bare test)

### GameplayConfig config = null {#var-config}

The settings used (null = the project's)

### MapMarkerRegistry registry = null {#var-registry}

The marker list of the world that runs

### WorldData world_data = null {#var-world-data}

The world that runs

### MapRoute route = MapRoute.new() {#var-route}

The route to the target (empty when there is none)

### Node3D walker = null {#var-walker}

Who walks the route (null = the current player)

### RID navigation_map = RID() {#var-navigation-map}

The navigation map the route is worked out on (an invalid RID = the walker's own)

### int route_queries = 0 {#var-route-queries}

How many paths were asked of the navigation server (the test counts them)

## Method descriptions

### GameplayConfig get_config() {#method-get-config}

The settings used: its own, else the project's

### bool is_running() {#method-is-running}

Is a world started?

### void start_world( data: WorldData, p_registry: MapMarkerRegistry ) {#method-start-world}

Starts for a world: the marker list it reads, the quest system it listens to

### void stop_world() {#method-stop-world}

Stops for the world (it is unloaded): the target and the waypoints are kept

### bool is_enabled() {#method-is-enabled}

Is super-tracking on?

### bool track_objective( quest_id: int, objective_id: int ) {#method-track-objective}

Follows an objective of a quest (objective 0: its hand-in). Its quest is tracked. False when super-tracking is off

### bool track_waypoint( waypoint_id: int ) {#method-track-waypoint}

Follows a waypoint (by its id). False when there is no such waypoint or super-tracking is off

### bool track_marker( marker: MapMarkerInfo ) {#method-track-marker}

Follows a marker of the list: an objective's marker follows its objective, a waypoint's its waypoint, any other the marker itself (kept by its discovery name when it has one)

### bool toggle_marker( marker: MapMarkerInfo ) {#method-toggle-marker}

A right click on a marker: follows it, or stops when it is what is followed

### void stop_tracking() {#method-stop-tracking}

Follows nothing

### Dictionary get_target() {#method-get-target}

What is followed: &#123;"kind": TargetKind, and "quest", "objective" / "waypoint" / "key", "discovery_key", "label"&#125; (empty when nothing is)

### bool has_target() {#method-has-target}

Is anything followed?

### TargetKind get_target_kind() {#method-get-target-kind}

The kind of what is followed

### bool is_tracking_objective( quest_id: int, objective_id: int ) {#method-is-tracking-objective}

Is this objective followed?

### bool is_target_marker( marker: MapMarkerInfo ) {#method-is-target-marker}

Is a marker what is followed (the objective, the waypoint or the marker it stands for)?

### MapMarkerInfo get_target_marker() {#method-get-target-marker}

The marker followed now (the nearest of an objective's; null when it has none in this world)

### Variant get_target_position() {#method-get-target-position}

Where the target is now (null when it has no place in this world)

### String get_target_label() {#method-get-target-label}

The name of what is followed: the objective's text, the waypoint's, the marker's

### int get_target_world() {#method-get-target-world}

The world the target is in when it is not the one that runs (0 = here, or nowhere known)

### float get_target_distance( from: Variant = null ) {#method-get-target-distance}

The distance to the target (meters): along the walkable route when there is one and the place is on it (within twice Route move threshold), else straight; -1 when the target has no place here

### int add_waypoint( at: Vector3, label: String = "", world_id: int = 0, track: bool = true ) {#method-add-waypoint}

Puts a waypoint at a place (of the world that runs when `world_id` is 0) and follows it when `track` (and super-tracking is on). The oldest goes when there are Waypoint limit already. Returns its id (0 when waypoints are off)

### bool remove_waypoint( waypoint_id: int ) {#method-remove-waypoint}

Takes a waypoint off. False when there is no such waypoint

### int clear_waypoints( world_id: int = -1 ) {#method-clear-waypoints}

Takes every waypoint off (of one world; -1 = of every world). How many went

### Array[Dictionary] get_waypoints( world_id: int = 0 ) {#method-get-waypoints}

The waypoints (of one world; 0 = every world): [&#123;"id", "world", "position", "label"&#125;]

### Dictionary get_waypoint( waypoint_id: int ) {#method-get-waypoint}

A waypoint by its id (&#123;&#125; when there is none)

### int waypoint_near( ground: Vector2, radius: float ) {#method-waypoint-near}

The waypoint of the world that runs nearest a place of the ground, within `radius` meters (0 = none): a right click near it takes it off

### void tick() {#method-tick}

One look: waypoints reached, the beam where the target is

### void refresh_route() {#method-refresh-route}

Works out the route again now and looks at the waypoints (the party was moved: fast travel, World map M5)

### bool has_beam() {#method-has-beam}

Is the beam shown?

### Dictionary to_save_data() {#method-to-save-data}

What is followed and the waypoints, as data a JSON save can hold

### void from_save_data( data: Dictionary ) {#method-from-save-data}

Takes what a save says (a save from before M4: nothing followed, no waypoints)

### void reset() {#method-reset}

A new game: nothing followed, no waypoints

