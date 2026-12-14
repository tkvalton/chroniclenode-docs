<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TravelCondition

**Inherits:** [Condition](/advanced/shared-systems/condition-bases/condition) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Asks about fast travel (World map M5): "the way through the pass is known" (a route of the network, unlocked by an event or known with its points), "the harbour is a place the player can travel to" (a travel point known), "free travel is ready" (no wait left), "the party is on a trip". With fast travel off a route is still known as its rule says. For what the player knows of a point on the map, Map Discovered asks the same by the point's Marker Id. See docs: World &gt; World map &gt; Fast travel.

## Properties

| | | |
|---|---|---|
| `Check` | [check](#prop-check) | `Check.ROUTE_KNOWN` |
| `String` | [route_id](#prop-route-id) | `""` |
| `String` | [point_id](#prop-point-id) | `""` |
| `int` | [world_id](#prop-world-id) | `0` |

## Methods

| | |
|---|---|
| `bool` | [evaluate](#method-evaluate)( `_argument: Variant = null` ) |
| `String` | [get_description](#method-get-description)() |

## Enumerations

### enum Check {#enum-check}

What is asked

- **ROUTE_KNOWN** = `0` - The route is known (Always, its points known, or unlocked by an event)
- **POINT_KNOWN** = `1` - The travel point is known (Discovered; with map discovery off: always)
- **FREE_READY** = `2` - Free travel is on and its wait is over
- **TRAVELLING** = `3` - The party is on a trip now

## Property descriptions

### Check check = Check.ROUTE_KNOWN {#prop-check}

Route known, Point known, Free travel ready, or Travelling

### String route_id = "" {#prop-route-id}

The route's id (Route known)

### String point_id = "" {#prop-point-id}

The travel point's Marker Id (Point known)

### int world_id = 0 {#prop-world-id}

The world of the route or the point (0 = the world the party is in; a route: any world)

## Method descriptions

### bool evaluate( _argument: Variant = null ) {#method-evaluate}

Is the condition met?

### String get_description() {#method-get-description}

A short text about what the condition checks.

