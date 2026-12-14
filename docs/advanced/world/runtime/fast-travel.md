<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FastTravel

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Fast travel (World map M5): free travel to the places the player knows and a travel network of routes, both options of Gameplay Config &gt; Fast Travel (off by default: a project without them behaves as before). It lives in the world container (WorldContainer.fast_travel, `FastTravel.current`) and is saved with it ("fast_travel": the wait of free travel).

## Description

- **Travel points** (TravelPoint nodes): the points of the world that runs are its nodes; the points of the other worlds are what their scenes wrote into WorldData.travel_points. What the

player knows of a point is MapDiscovery's (its Marker Id, like a placed marker; with map discovery off every point is known).

- **Free travel**: to any known point that takes free travel (and, as an option, to a discovered zone of this world), from anywhere or only from a travel point; a cost in a currency (flat or by

the kilometre), a wait before the next free trip, the point's conditions.

- **The network**: routes between points (WorldData.travel_routes, the Worlds editor &gt; Travel), one way or both, each with a cost, a travel time, the way it becomes known (always, with both

points, or by an event: unlocked routes are kept by MapDiscovery as "route:&lt;id&gt;") and an optional ride along a path. The party travels only from a point it stands at, over one route or several (TravelNetwork picks the fastest, the cheapest or the one with the fewest stops).

- **Both**: not in combat, from indoors or mounted (options; mounted: the party gets off), not while dead or travelling. A trip in this world fades the screen (real time), moves the party there

(WorldContainer.position_party_at_spawn), sets the camera behind the leader again and moves the game clock on by its travel time (an option); a trip to another world goes through the world change (TransitionManager). The route of the map (MapNavigation) is worked out again, a destination the player followed is let go, and "Travelled to &lt;name&gt;" goes to the chat.

A destination is a Dictionary: &#123;"mode": Mode, "kind": &amp;"point" or &amp;"zone", "world", "id" (the point id), "zone", "label", "position", "facing", "costs": &#123;currency id: amount&#125;, "minutes", "legs" (network), "key"&#125;. See docs: World &gt; World map &gt; Fast travel.

## Variables

| | | |
|---|---|---|
| `FastTravel` | [current](#var-current) | `null` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) | `null` |
| `GameplayConfig` | [config](#var-config) | `null` |
| `WorldData` | [world_data](#var-world-data) | `null` |
| `MapMarkerRegistry` | [registry](#var-registry) | `null` |
| `MapDiscovery` | [discovery](#var-discovery) | `null` |
| `MapNavigation` | [navigation](#var-navigation) | `null` |
| `Array[WorldData]` | [worlds](#var-worlds) | `[]` |
| `Node3D` | [traveller](#var-traveller) | `null` |
| `Callable` | [mover](#var-mover) | `Callable()` |
| `int` | [trips](#var-trips) | `0` |
| `Dictionary` | [last_destination](#var-last-destination) | `{}` |
| `Node` | [scene_root](#var-scene-root) | `null` |

## Methods

| | |
|---|---|
| `GameplayConfig` | [get_config](#method-get-config)() |
| `bool` | [is_free_enabled](#method-is-free-enabled)() |
| `bool` | [is_network_enabled](#method-is-network-enabled)() |
| `bool` | [is_enabled](#method-is-enabled)() |
| `bool` | [is_travelling](#method-is-travelling)() |
| `bool` | [is_running](#method-is-running)() |
| `void` | [start_world](#method-start-world)( `data: WorldData, p_registry: MapMarkerRegistry, p_discovery: MapDiscovery = null, p_navigation: MapNavigation = null` ) |
| `void` | [stop_world](#method-stop-world)() |
| `void` | [add_point](#method-add-point)( `point: TravelPoint` ) |
| `void` | [remove_point](#method-remove-point)( `point: TravelPoint` ) |
| `void` | [mark_dirty](#method-mark-dirty)() |
| `int` | [here_id](#method-here-id)() |
| `Array[WorldData]` | [get_worlds](#method-get-worlds)() |
| `WorldData` | [world_of](#method-world-of)( `world_id: int` ) |
| `Array[TravelPointData]` | [points_of](#method-points-of)( `world_id: int = 0` ) |
| `TravelPointData` | [get_point](#method-get-point)( `world_id: int, point_id: String` ) |
| `TravelPoint` | [get_point_node](#method-get-point-node)( `point_id: String` ) |
| `int` | [point_state](#method-point-state)( `point: TravelPointData` ) |
| `bool` | [is_point_known](#method-is-point-known)( `point: TravelPointData` ) |
| `bool` | [set_point_known](#method-set-point-known)( `world_id: int, point_id: String, known: bool = true` ) |
| `TravelPointData` | [point_here](#method-point-here)( `at: Variant = null, network_only: bool = false` ) |
| `TravelNetwork` | [get_network](#method-get-network)() |
| `Dictionary` | [find_route](#method-find-route)( `route_id: String, world_id: int = 0` ) |
| `bool` | [is_route_unlocked](#method-is-route-unlocked)( `route: TravelRoute, home: int` ) |
| `bool` | [is_route_known](#method-is-route-known)( `route: TravelRoute, home: int` ) |
| `bool` | [set_route_unlocked](#method-set-route-unlocked)( `route_id: String, unlocked: bool = true, world_id: int = 0` ) |
| `bool` | [can_use_leg](#method-can-use-leg)( `leg: Dictionary` ) |
| `Array[Dictionary]` | [destinations](#method-destinations)() |
| `Array[Dictionary]` | [free_destinations](#method-free-destinations)() |
| `Dictionary` | [free_destination_of_point](#method-free-destination-of-point)( `point: TravelPointData` ) |
| `Array[int]` | [travel_zones](#method-travel-zones)() |
| `Dictionary` | [free_destination_of_zone](#method-free-destination-of-zone)( `zone_id: int` ) |
| `Array[Dictionary]` | [network_destinations](#method-network-destinations)( `from: TravelPointData = null` ) |
| `Dictionary` | [destination_of](#method-destination-of)( `key: String` ) |
| `String` | [start_blocker](#method-start-blocker)( `mode: int = Mode.FREE` ) |
| `String` | [blocker_of](#method-blocker-of)( `destination: Dictionary` ) |
| `bool` | [can_afford](#method-can-afford)( `costs: Dictionary` ) |
| `String` | [costs_text](#method-costs-text)( `costs: Dictionary` ) *static* |
| `String` | [minutes_text](#method-minutes-text)( `minutes: int` ) *static* |
| `float` | [cooldown_left](#method-cooldown-left)() |
| `void` | [start_cooldown](#method-start-cooldown)( `seconds: float = -1.0` ) |
| `Node3D` | [get_traveller](#method-get-traveller)() |
| `bool` | [travel](#method-travel)( `destination: Dictionary, check: bool = true, pay: bool = true` ) |
| `bool` | [travel_to_point](#method-travel-to-point)( `world_id: int, point_id: String, check: bool = false, pay: bool = false` ) |
| `bool` | [cancel_trip](#method-cancel-trip)() |
| `TravelRide` | [get_ride](#method-get-ride)() |
| `ColorRect` | [get_fade_rect](#method-get-fade-rect)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |
| `void` | [reset](#method-reset)() |

## Signals

### travel_started( destination: Dictionary ) {#signal-travel-started}

A trip started (the screen goes dark now)

### travel_finished( destination: Dictionary ) {#signal-travel-finished}

The trip is over: the party arrived (destination["arrived"]), or it ended on the way (the leader died on a ride, the other world could not be loaded)

### network_changed() {#signal-network-changed}

The points or routes changed (the maps redraw)

## Enumerations

### enum Mode {#enum-mode}

Free travel or the travel network

- **FREE** = `0`
- **NETWORK** = `1`

## Constants

- `int` **SAVE_VERSION** = `1`
- `int` **OTHER_WORLD_MINUTES** = `60` - The game minutes a free trip to another world takes (with Travel advances clock)

## Variable descriptions

### FastTravel current = null {#var-current}

The running one (the world container's)

### GameHost.SystemHub system_hub = null {#var-system-hub}

*No description yet.*

### GameplayConfig config = null {#var-config}

The settings (null = Gameplay Config of the project)

### WorldData world_data = null {#var-world-data}

The world it runs for

### MapMarkerRegistry registry = null {#var-registry}

The marker list of the world (zones, interiors)

### MapDiscovery discovery = null {#var-discovery}

What the player knows (null = everything)

### MapNavigation navigation = null {#var-navigation}

Where the player is going (the route is worked out again after a trip)

### Array[WorldData] worlds = [] {#var-worlds}

The worlds it knows (empty = every world of the database); a check gives its own

### Node3D traveller = null {#var-traveller}

Who travels when there is no party (a check); the party leader otherwise

### Callable mover = Callable() {#var-mover}

Moves the party instead of the world container (a check): a Callable(destination: Dictionary), awaited

### int trips = 0 {#var-trips}

How many trips were made (since the game started)

### Dictionary last_destination =  {#var-last-destination}

The last destination reached

### Node scene_root = null {#var-scene-root}

The node the paths of rides are found under (null = the world scene that runs)

## Method descriptions

### GameplayConfig get_config() {#method-get-config}

The settings used: its own, else the project's

### bool is_free_enabled() {#method-is-free-enabled}

Is free travel on?

### bool is_network_enabled() {#method-is-network-enabled}

Is the travel network on?

### bool is_enabled() {#method-is-enabled}

Is any fast travel on?

### bool is_travelling() {#method-is-travelling}

Is a trip under way?

### bool is_running() {#method-is-running}

Is a world started?

### void start_world( data: WorldData, p_registry: MapMarkerRegistry, p_discovery: MapDiscovery = null, p_navigation: MapNavigation = null ) {#method-start-world}

Starts for a world: its travel points (the nodes in the tree), the marker list, what the player knows and where it is going

### void stop_world() {#method-stop-world}

Stops for the world (it is unloaded): a trip under way is let go (a load, the way back to the main menu), unless the trip itself changes the world

### void add_point( point: TravelPoint ) {#method-add-point}

A travel point came into the world (it tells fast travel itself)

### void remove_point( point: TravelPoint ) {#method-remove-point}

A travel point left the world

### void mark_dirty() {#method-mark-dirty}

The network is made again the next time it is asked for (a point or a route changed)

### int here_id() {#method-here-id}

The id of the world that runs (0 = none)

### Array[WorldData] get_worlds() {#method-get-worlds}

The worlds fast travel knows: its own list, else every world of the database

### WorldData world_of( world_id: int ) {#method-world-of}

A world by its id (null when there is none)

### Array[TravelPointData] points_of( world_id: int = 0 ) {#method-points-of}

The travel points of a world (0 = the world that runs: its nodes, else what its data says)

### TravelPointData get_point( world_id: int, point_id: String ) {#method-get-point}

A travel point by its world and id (null when there is none)

### TravelPoint get_point_node( point_id: String ) {#method-get-point-node}

The node of a travel point of the world that runs (null when there is none)

### int point_state( point: TravelPointData ) {#method-point-state}

What the player knows of a point (MapMarkerInfo.State): with map discovery off (in its world) every point is Discovered

### bool is_point_known( point: TravelPointData ) {#method-is-point-known}

Does the player know a point well enough to travel there (Discovered or Cleared)?

### bool set_point_known( world_id: int, point_id: String, known: bool = true ) {#method-set-point-known}

Makes a point known (Discovered) or forgets it (`known` false: Hidden). False when nothing changed or there is no discovery

### TravelPointData point_here( at: Variant = null, network_only: bool = false ) {#method-point-here}

The point of the world that runs the party stands at (within Travel point radius; the nearest; null when there is none). `network_only`: only stops of the network

### TravelNetwork get_network() {#method-get-network}

The network of every world (made again when a point or a route changed)

### Dictionary find_route( route_id: String, world_id: int = 0 ) {#method-find-route}

A route by its id (in the world it is kept in; 0 = any world): &#123;"route": TravelRoute, "home": world id&#125;, empty when there is none

### bool is_route_unlocked( route: TravelRoute, home: int ) {#method-is-route-unlocked}

Has an event unlocked a route (kept by MapDiscovery as "route:&lt;id&gt;" in its world)?

### bool is_route_known( route: TravelRoute, home: int ) {#method-is-route-known}

Does the player know a route? Always; With points = both its points known (or unlocked by an event); Events only = unlocked by an event

### bool set_route_unlocked( route_id: String, unlocked: bool = true, world_id: int = 0 ) {#method-set-route-unlocked}

Unlocks a route (an event) or locks it again. False when there is no such route or nothing changed

### bool can_use_leg( leg: Dictionary ) {#method-can-use-leg}

May the party use a leg of the network now: the route known and its conditions met (TravelNetwork asks)

### Array[Dictionary] destinations() {#method-destinations}

Where free travel and the network can go from here (each a destination; with "blocker": why not now, empty when it can). Network trips first, then free travel to points the network does not reach, then zones (Free travel to zones)

### Array[Dictionary] free_destinations() {#method-free-destinations}

Free travel: every known point that takes it (not the one the party stands at) and, with Free travel to zones, the discovered zones of this world

### Dictionary free_destination_of_point( point: TravelPointData ) {#method-free-destination-of-point}

A free trip to a point

### Array[int] travel_zones() {#method-travel-zones}

The zones of this world free travel goes to (Free travel to zones): discovered, outdoors, not the default zone, with ground

### Dictionary free_destination_of_zone( zone_id: int ) {#method-free-destination-of-zone}

A free trip to a zone of this world: to a travel point in it (the first), else the middle of its ground (on the walkable ground when the world has navigation). Empty when it has no ground

### Array[Dictionary] network_destinations( from: TravelPointData = null ) {#method-network-destinations}

The network: every point reachable from the point the party stands at along known routes (none when it stands at none)

### Dictionary destination_of( key: String ) {#method-destination-of}

A destination by its key ("&lt;world&gt;:&lt;point&gt;" or "zone:&lt;id&gt;") among those of `destinations()` (empty when it cannot be reached)

### String start_blocker( mode: int = Mode.FREE ) {#method-start-blocker}

Why the party cannot start a trip now (empty = it can): travelling, dead, in combat, indoors, mounted (an option), the wait of free travel (`mode` FREE)

### String blocker_of( destination: Dictionary ) {#method-blocker-of}

Why the party cannot go to a destination now (empty = it can): the start, the place known, its conditions, the cost

### bool can_afford( costs: Dictionary ) {#method-can-afford}

Can the party pay these costs (&#123;currency id: amount&#125;)?

### String costs_text( costs: Dictionary ) {#method-costs-text}

The costs as one line for the player ("25 Gold, 3 Tokens"; "Free" when nothing)

### String minutes_text( minutes: int ) {#method-minutes-text}

A travel time as one line for the player ("2 h 30 min", "45 min")

### float cooldown_left() {#method-cooldown-left}

The real seconds left before free travel can be used again (0 = now)

### void start_cooldown( seconds: float = -1.0 ) {#method-start-cooldown}

Starts the wait of free travel again (seconds; -1 = the project's)

### Node3D get_traveller() {#method-get-traveller}

The party leader (or the check's traveller)

### bool travel( destination: Dictionary, check: bool = true, pay: bool = true ) {#method-travel}

Goes to a destination (one of `destinations()`, or made by an event). `check`: the rules first (off: an event that sends the party anyway); `pay`: the cost is paid. True when the trip started (it runs on: travel_finished says when the party arrived)

### bool travel_to_point( world_id: int, point_id: String, check: bool = false, pay: bool = false ) {#method-travel-to-point}

Goes to a travel point (world 0 = the world that runs) by free travel (an event): `check` the rules, `pay` the cost. False when there is no such point

### bool cancel_trip() {#method-cancel-trip}

Lets the trip under way go: the party stays where it is, the screen comes back at once, nothing is said (the world or the game goes away under it). False when there is none

### TravelRide get_ride() {#method-get-ride}

The ride under way (null when there is none)

### ColorRect get_fade_rect() {#method-get-fade-rect}

The black of the fade (made the first time; null before the first trip)

### Dictionary to_save_data() {#method-to-save-data}

The wait of free travel as data a JSON save can hold

### void from_save_data( data: Dictionary ) {#method-from-save-data}

Takes what a save says (a save from before M5: no wait)

### void reset() {#method-reset}

A new game: no wait

