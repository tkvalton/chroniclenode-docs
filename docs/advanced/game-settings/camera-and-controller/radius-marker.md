<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RadiusMarker

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

RadiusMarker manages circular visual markers in the game world, typically used to show area of effect or range. It provides functionality to set the color and size of the marker, and handles its removal.

## Description

Key features:

- Displays circular markers with customizable colors
- Allows dynamic resizing of the marker
- Integrates with the PartyManager for marker reset functionality

While an ability with a marker is aimed, the player controller shows it as a ring round the caster at the ability's maximum range (show_round), drawn with the Gameplay Config's Max Distance Circle Marker texture; it follows the caster and is hidden when the aim ends (remove). Only a look: the ability works the same without it.

## Variables

| | | |
|---|---|---|
| `Decal` | [decal](#var-decal) |  |

## Methods

| | |
|---|---|
| `void` | [set_colour](#method-set-colour)( `is_marker_friendly: bool` ) |
| `void` | [set_decal_size](#method-set-decal-size)( `x: float, z: float` ) |
| `void` | [show_round](#method-show-round)( `entity: Node3D, range_radius: float` ) |
| `void` | [remove](#method-remove)() |

## Variable descriptions

### Decal decal {#var-decal}

Reference to the Decal node used for visual representation

## Method descriptions

### void set_colour( is_marker_friendly: bool ) {#method-set-colour}

Sets the color of the marker based on is_marker_friendly friendly = green, hostile = red

### void set_decal_size( x: float, z: float ) {#method-set-decal-size}

Sets the size of the decal (marker) x: width of the marker z: depth of the marker (usually same as width for circular markers)

### void show_round( entity: Node3D, range_radius: float ) {#method-show-round}

Shows the ring round an entity at a range (meters; the texture spans the circle's width). Nothing is shown when the range is 0 or less (no limit), or when the Gameplay Config has no Max Distance Circle Marker texture (clearing it turns the ring off)

### void remove() {#method-remove}

Removes the marker from the scene Called when the PartyManager signals a marker reset

