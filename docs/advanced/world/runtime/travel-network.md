<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TravelNetwork

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The travel network as a graph (World map M5): the travel points of every world (by key "&lt;world id&gt;:&lt;point id&gt;") and the routes between them (each way it runs is a leg). It finds the trips from a point: the fastest, the cheapest or the one with the fewest stops (Gameplay Config &gt; Fast Travel &gt; Travel pick), over one route or several. Which legs may be used (known, their conditions met) is asked of a Callable, so the graph knows nothing of the player. No nodes: FastTravel builds it from the worlds' data and the points of the world that runs; a check builds its own. See docs: World &gt; World map &gt; Fast travel.

## Variables

| | | |
|---|---|---|
| `Dictionary` | [points](#var-points) | `{}` |
| `Dictionary` | [legs](#var-legs) | `{}` |
| `Array[Dictionary]` | [routes](#var-routes) | `[]` |

## Methods

| | |
|---|---|
| `TravelNetwork` | [build](#method-build)( `worlds: Array, live: Array = [], live_world: int = 0` ) *static* |
| `void` | [add_point](#method-add-point)( `point: TravelPointData` ) |
| `void` | [add_route](#method-add-route)( `route: TravelRoute, home: int` ) |
| `TravelPointData` | [get_point](#method-get-point)( `key: String` ) |
| `Array` | [legs_from](#method-legs-from)( `key: String` ) |
| `Dictionary` | [plans_from](#method-plans-from)( `from_key: String, pick: int = Pick.FASTEST, multi_stop: bool = true, leg_ok: Callable = Callable()` ) |
| `Dictionary` | [plan](#method-plan)( `from_key: String, to_key: String, pick: int = Pick.FASTEST, multi_stop: bool = true, leg_ok: Callable = Callable()` ) |
| `Dictionary` | [make_plan](#method-make-plan)( `from_key: String, to_key: String, trip: Array` ) *static* |
| `Vector2` | [leg_weight](#method-leg-weight)( `leg: Dictionary, pick: int` ) *static* |
| `Array[Dictionary]` | [routes_in_world](#method-routes-in-world)( `world_id: int` ) |
| `Dictionary` | [find_route](#method-find-route)( `route_id: String, home: int = 0` ) |

## Enumerations

### enum Pick {#enum-pick}

How a trip is picked (the same numbers as GameplayConfig.TravelPick)

- **FASTEST** = `0`
- **CHEAPEST** = `1`
- **FEWEST_STOPS** = `2`

## Variable descriptions

### Dictionary points =  {#var-points}

key -&gt; TravelPointData (the points that are stops of the network)

### Dictionary legs =  {#var-legs}

key -&gt; Array of legs: &#123;"from": key, "to": key, "route": TravelRoute, "home": the world the route is kept in, "forward": true from its From to its To&#125;

### Array[Dictionary] routes = [] {#var-routes}

Every route: &#123;"route": TravelRoute, "home": world id&#125;

## Method descriptions

### TravelNetwork build( worlds: Array, live: Array = [], live_world: int = 0 ) {#method-build}

A network of the points and routes of these worlds. `live` (the points of the world that runs, made from its nodes) take the place of what that world's data says

### void add_point( point: TravelPointData ) {#method-add-point}

Adds a point (only a stop of the network counts)

### void add_route( route: TravelRoute, home: int ) {#method-add-route}

Adds a route kept in the world `home` (a leg each way it runs; a route whose points are not stops is left out)

### TravelPointData get_point( key: String ) {#method-get-point}

A point by its key (null when it is not a stop)

### Array legs_from( key: String ) {#method-legs-from}

The legs that start at a point

### Dictionary plans_from( from_key: String, pick: int = Pick.FASTEST, multi_stop: bool = true, leg_ok: Callable = Callable() ) {#method-plans-from}

Every trip from a point, the best of each destination: key -&gt; &#123;"from", "to", "legs": [leg ...], "costs": &#123;currency id: amount&#125;, "minutes", "stops"&#125;. `multi_stop` off: only one route. `leg_ok` (a Callable(leg: Dictionary) -&gt; bool; empty = every leg) says which legs may be used

### Dictionary plan( from_key: String, to_key: String, pick: int = Pick.FASTEST, multi_stop: bool = true, leg_ok: Callable = Callable() ) {#method-plan}

The best trip from one point to another (empty when there is none)

### Dictionary make_plan( from_key: String, to_key: String, trip: Array ) {#method-make-plan}

A trip made of these legs: its costs added up by currency, its minutes and stops

### Vector2 leg_weight( leg: Dictionary, pick: int ) {#method-leg-weight}

What a leg weighs for a pick: (what is picked by, what breaks a tie)

### Array[Dictionary] routes_in_world( world_id: int ) {#method-routes-in-world}

The routes between the points of one world (both ends in it): what the world map draws. &#123;"route", "home", "from": key, "to": key&#125;

### Dictionary find_route( route_id: String, home: int = 0 ) {#method-find-route}

A route by its id in the world it is kept in (empty when there is none): &#123;"route", "home"&#125;

