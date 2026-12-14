<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TravelRoute

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A route of the travel network (World map M5, fast travel): two travel points joined, one way or both, with a cost, a travel time and an optional ride. Kept in WorldData.travel_routes of the world of its first point (From); its other end can be in another world. Set in the Worlds editor &gt; Travel. The party travels along known routes only, from the point it stands at; a trip can go over several routes (Gameplay Config &gt; Fast Travel). See docs: World &gt; World map &gt; Fast travel.

## Properties

| | | |
|---|---|---|
| `String` | [route_id](#prop-route-id) | `""` |
| `String` | [from_point](#prop-from-point) | `""` |
| `int` | [to_world](#prop-to-world) | `0` |
| `String` | [to_point](#prop-to-point) | `""` |
| `bool` | [both_ways](#prop-both-ways) | `true` |
| `int` | [currency_id](#prop-currency-id) | `0` |
| `int` | [cost](#prop-cost) | `0` |
| `int` | [travel_minutes](#prop-travel-minutes) | `30` |
| `Known` | [known](#prop-known) | `Known.WITH_POINTS` |
| `String` | [ride_path](#prop-ride-path) | `""` |
| `int` | [ride_mount_id](#prop-ride-mount-id) | `0` |
| `float` | [ride_speed](#prop-ride-speed) | `20.0` |
| `Array[Condition]` | [conditions](#prop-conditions) | `[]` |

## Methods

| | |
|---|---|
| `int` | [far_world](#method-far-world)( `home_world: int` ) |
| `bool` | [is_inside_world](#method-is-inside-world)( `home_world: int` ) |
| `bool` | [has_ride](#method-has-ride)( `home_world: int` ) |
| `StringName` | [get_discovery_key](#method-get-discovery-key)() |
| `String` | [describe](#method-describe)( `home_world: int = 0` ) |
| `PackedStringArray` | [problems](#method-problems)( `home_points: PackedStringArray, far_points: PackedStringArray` ) |

## Enumerations

### enum Known {#enum-known}

When the player knows the route

- **ALWAYS** = `0` - From the start (the far point need not be discovered: arriving there discovers it)
- **WITH_POINTS** = `1` - When both its points are known (with map discovery off: always)
- **EVENTS_ONLY** = `2` - Only once an event unlocks it (Fast Travel &gt; Unlock a route)

## Constants

- `String` **DISCOVERY_PREFIX** = `"route:"` - The start of the discovery name an unlocked route is kept by in MapDiscovery ("route:" + its id), in the world of its first point

## Property descriptions

### String route_id = "" {#prop-route-id}

Its name: events (Unlock a route), the condition Travel and the save know it by this. Made when the route is added; unique in its world

### String from_point = "" {#prop-from-point}

The point it starts at (a point id of this world)

### int to_world = 0 {#prop-to-world}

The world of the other end (0 = this world)

### String to_point = "" {#prop-to-point}

The point it ends at (a point id of that world)

### bool both_ways = true {#prop-both-ways}

It runs both ways (off: only from From to To)

### int currency_id = 0 {#prop-currency-id}

The currency it costs (0 = free of charge)

### int cost = 0 {#prop-cost}

What it costs in that currency

### int travel_minutes = 30 {#prop-travel-minutes}

The game minutes it takes (the clock moves on by them with Gameplay Config &gt; Fast Travel &gt; Travel advances clock)

### Known known = Known.WITH_POINTS {#prop-known}

When the player knows it: always, when both points are known, or only once an event unlocks it

### String ride_path = "" {#prop-ride-path}

A ride: the path of a Path3D node of the world scene (from the scene's root, e.g. "Travel/ToGoldshire") the party is carried along, from the end nearer the start. Empty = a fade. Only on a route inside one world

### int ride_mount_id = 0 {#prop-ride-mount-id}

The mount the party leader rides on the ride (a Mount id; 0 = none: the party glides along the path)

### float ride_speed = 20.0 {#prop-ride-speed}

How fast the ride goes (metres a second, in the rider's own time)

### Array[Condition] conditions = [] {#prop-conditions}

Who may take it (all must be met; each asked with the player as its argument). Empty = anyone

## Method descriptions

### int far_world( home_world: int ) {#method-far-world}

The world of the far end, given the world the route is kept in

### bool is_inside_world( home_world: int ) {#method-is-inside-world}

Is it inside one world?

### bool has_ride( home_world: int ) {#method-has-ride}

Does it have a ride (a path, inside one world)?

### StringName get_discovery_key() {#method-get-discovery-key}

The discovery name an unlocked route is kept by ("route:" + its id)

### String describe( home_world: int = 0 ) {#method-describe}

One line that says what the route is (the list of the editor)

### PackedStringArray problems( home_points: PackedStringArray, far_points: PackedStringArray ) {#method-problems}

What is wrong with it (empty = nothing), given the points of its two worlds (point id lists)

