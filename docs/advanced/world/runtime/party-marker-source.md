<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PartyMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The members of the party other than the one the player controls (that one is the arrow of the mini map and the party marker of the world map): the `player` icon in the party colour, following each member. Made again when a member joins or leaves and when the player takes control of another.

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [rebuild](#method-rebuild)() |

## Constants

- `Color` **PARTY_TINT** = `Color(0.45, 0.95, 0.55)` - The colour of a party member's icon

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void rebuild() {#method-rebuild}

Makes the markers of the party again

