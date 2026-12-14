<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CorpseMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The corpse of a party member: when a member of the party dies a `corpse` marker is put where it died (where the things it lost on death were dropped). The corpse of the character the player controlled is tracked (an arrow on the edge of the maps while it is off them). The marker goes when the member, alive again, comes within `reach_distance` of it, or dies again elsewhere. It is not saved with the game.

## Variables

| | | |
|---|---|---|
| `float` | [reach_distance](#var-reach-distance) | `10.0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [place_corpse](#method-place-corpse)( `entity: Variant` ) |
| `void` | [refresh](#method-refresh)() |

## Variable descriptions

### float reach_distance = 10.0 {#var-reach-distance}

How close (metres) a member that is alive again must come to its corpse for the marker to go

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void place_corpse( entity: Variant ) {#method-place-corpse}

Puts the corpse marker of a member where it is (it died there)

### void refresh() {#method-refresh}

Takes away the corpses whose member is alive again and has come back to them

