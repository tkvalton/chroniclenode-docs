<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FastTravelAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Fast travel from an event (World map M5): "the captain takes you to the harbour", "the flight master's map", "you learn the way through the pass". Sends the party to a travel point (by its Marker Id; free of charge and without the rules unless asked), opens the world map in travel mode, makes a travel point known or forgets it, or unlocks or locks a route of the network (by its route id; a route that is Known: Events only needs this). With fast travel off (Gameplay Config &gt; Fast Travel) Travel to a point still sends the party (an event decides), the map opens as it is. See docs: World &gt; World map &gt; Fast travel.

## Properties

| | | |
|---|---|---|
| `Command` | [command](#prop-command) | `Command.TRAVEL_TO_POINT` |
| `String` | [point_id](#prop-point-id) | `""` |
| `int` | [world_id](#prop-world-id) | `0` |
| `String` | [route_id](#prop-route-id) | `""` |
| `bool` | [check_rules](#prop-check-rules) | `false` |
| `bool` | [pay_cost](#prop-pay-cost) | `false` |
| `bool` | [wait_for_arrival](#prop-wait-for-arrival) | `true` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Enumerations

### enum Command {#enum-command}

What the action does

- **TRAVEL_TO_POINT** = `0` - Sends the party to the travel point (the fade, the clock, the message: as a trip)
- **OPEN_TRAVEL_MAP** = `1` - Opens the world map in travel mode
- **UNLOCK_POINT** = `2` - Makes the travel point known (Discovered)
- **FORGET_POINT** = `3` - Makes the travel point unknown again (Hidden)
- **UNLOCK_ROUTE** = `4` - Unlocks a route of the network
- **LOCK_ROUTE** = `5` - Locks a route unlocked by an event again

## Property descriptions

### Command command = Command.TRAVEL_TO_POINT {#prop-command}

Travel to a point, Open the travel map, Unlock a point, Forget a point, Unlock a route, or Lock a route

### String point_id = "" {#prop-point-id}

The travel point's Marker Id (Travel to a point, Unlock / Forget a point)

### int world_id = 0 {#prop-world-id}

The world of the point, or of the route (0 = the world the party is in; a route: any world)

### String route_id = "" {#prop-route-id}

The route's id (Unlock / Lock a route: the Worlds editor &gt; Travel)

### bool check_rules = false {#prop-check-rules}

Travel to a point: the rules of free travel are asked first (combat, indoors, the wait, the point known, its conditions); off = the party goes anyway

### bool pay_cost = false {#prop-pay-cost}

Travel to a point: the party pays what free travel there costs

### bool wait_for_arrival = true {#prop-wait-for-arrival}

Travel to a point: the action completes when the party has arrived (off: at once)

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

