<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PointMarker

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

PointMarker manages visual markers and selection mechanics in the game world. It handles mouse pointer functionality, group selection, and visual feedback for various game elements.

## Description

Key features:

- Displays and manages visual markers at specified locations
- Handles mouse tracking and interaction with the game world
- Manages group selection of entities (e.g., players)
- Provides visual feedback through decals and outlines
- Supports different marker types, colors, and textures

## Variables

| | | |
|---|---|---|
| `Camera3D` | [camera](#var-camera) |  |
| `bool` | [mouse_marker](#var-mouse-marker) |  |
| `Entity` | [caster](#var-caster) |  |
| `Entity` | [aimer](#var-aimer) |  |
| `float` | [offset](#var-offset) | `0.0` |
| `Vector3` | [shown_direction](#var-shown-direction) | `Vector3.ZERO` |
| `Array[Entity]` | [players_within_group_selection](#var-players-within-group-selection) |  |
| `Entity` | [current_hovered_entity](#var-current-hovered-entity) | `null` |
| `Array[Entity]` | [entities_in_target_area](#var-entities-in-target-area) | `[]` |
| `bool` | [target_mode](#var-target-mode) | `false` |
| `int` | [default_collision_mask](#var-default-collision-mask) |  |
| `bool` | [show_attack_ribbon](#var-show-attack-ribbon) | `false` |
| `Area3D` | [target_select](#var-target-select) |  |
| `CollisionShape3D` | [target_select_collision_shape](#var-target-select-collision-shape) |  |
| `Decal` | [target_select_area_decal](#var-target-select-area-decal) |  |
| `Area3D` | [group_selection_box](#var-group-selection-box) |  |
| `CollisionShape3D` | [group_selection_box_collision_shape](#var-group-selection-box-collision-shape) |  |
| `MeshInstance3D` | [attack_ribbon](#var-attack-ribbon) |  |
| `StandardMaterial3D` | [attack_ribbon_material](#var-attack-ribbon-material) |  |
| `PartyManager` | [party_manager](#var-party-manager) |  |

## Methods

| | |
|---|---|
| `void` | [setup_mouse_area](#method-setup-mouse-area)( `area: Area3D` ) |
| `void` | [connect_signals](#method-connect-signals)() |
| `void` | [turn_aimer](#method-turn-aimer)( `point: Vector3, speed: int` ) |
| `Vector3` | [get_aimed_direction](#method-get-aimed-direction)( `user: Entity, point: Variant` ) |
| `void` | [target_mode_trigger_on](#method-target-mode-trigger-on)( `aiming: Entity = null` ) |
| `void` | [target_mode_trigger_off](#method-target-mode-trigger-off)() |
| `void` | [new_marker](#method-new-marker)( `location: TargetStrategyDefinition.AbilityMarkerLocation, is_marker_friendly: bool, texture_path: String, x: float, z: float, m: float, user: Variant, new_offset: float` ) |
| `void` | [marker_default](#method-marker-default)() |
| `void` | [set_location](#method-set-location)( `location: TargetStrategyDefinition.AbilityMarkerLocation, user: Variant` ) |
| `void` | [set_colour](#method-set-colour)( `is_marker_friendly: bool` ) |
| `void` | [set_texture](#method-set-texture)( `texture_path: String` ) |
| `void` | [set_target_select_area_decal_size](#method-set-target-select-area-decal-size)( `x: float, z: float` ) |
| `void` | [set_area_size](#method-set-area-size)( `m: float` ) |
| `void` | [set_offset](#method-set-offset)( `new_offset: float` ) |
| `void` | [show_hide](#method-show-hide)( `value: bool` ) |

## Constants

- `float` **ATTACK_RIBBON_WIDTH** = `0.5` - Attack ribbon constants - loaded from GameplayConfig
- `int` **ATTACK_RIBBON_SEGMENTS** = `20` - How many segments the attack ribbon has.
- `float` **ATTACK_RIBBON_HEIGHT_OFFSET** = `1.5` - How high above the ground the attack ribbon is.
- `float` **ATTACK_RIBBON_ARC_HEIGHT** = `2.0` - How high the middle of the arc should be

## Variable descriptions

### Camera3D camera {#var-camera}

Reference to the main camera

### bool mouse_marker {#var-mouse-marker}

Flag to determine if the marker follows the mouse

### Entity caster {#var-caster}

The entity casting or associated with this marker

### Entity aimer {#var-aimer}

The character that aims now (it turns to the pointer when the Gameplay Config says so)

### float offset = 0.0 {#var-offset}

Offset distance for positioning the marker

### Vector3 shown_direction = Vector3.ZERO {#var-shown-direction}

The way the marker on the user points, flat; ZERO until it has turned to the pointer in this targeting

### Array[Entity] players_within_group_selection {#var-players-within-group-selection}

Array of players within the group selection area

### Entity current_hovered_entity = null {#var-current-hovered-entity}

Currently hovered entity under target selection

### Array[Entity] entities_in_target_area = [] {#var-entities-in-target-area}

List of entities within the target selection area

### bool target_mode = false {#var-target-mode}

Flag indicating if the marker is in target mode

### int default_collision_mask {#var-default-collision-mask}

Stores the default collision mask to restore when exiting target mode

### bool show_attack_ribbon = false {#var-show-attack-ribbon}

Flag to determine if the attack ribbon should be visible

### Area3D target_select {#var-target-select}

Reference to the target selection area

### CollisionShape3D target_select_collision_shape {#var-target-select-collision-shape}

Collision shape for the target selection area

### Decal target_select_area_decal {#var-target-select-area-decal}

Visual decal for the target selection area

### Area3D group_selection_box {#var-group-selection-box}

Reference to the group selection box for multi-unit selection

### CollisionShape3D group_selection_box_collision_shape {#var-group-selection-box-collision-shape}

Collision shape for the group selection box

### MeshInstance3D attack_ribbon {#var-attack-ribbon}

Attack ribbon mesh instance and material

### StandardMaterial3D attack_ribbon_material {#var-attack-ribbon-material}

The material of the ribbon that shows an attack.

### PartyManager party_manager {#var-party-manager}

System Ref

## Method descriptions

### void setup_mouse_area( area: Area3D ) {#method-setup-mouse-area}

Sets up the area that follows the mouse.

### void connect_signals() {#method-connect-signals}

Connects all area signals for target selection and group selection

### void turn_aimer( point: Vector3, speed: int ) {#method-turn-aimer}

Turns the character that aims to a point, when Gameplay Config's Turn the character while aiming is on. Through the normal facing (a mouse look that holds the facing, or its own time stopped, refuses it); not while it casts, is stunned or dead, or rides

### Vector3 get_aimed_direction( user: Entity, point: Variant ) {#method-get-aimed-direction}

The way a person aims as they confirm a targeting, flat: what a marker on the user shows, else from the user to the aimed point. ZERO when the point is on top of the user, so there is no way to tell

### void target_mode_trigger_on( aiming: Entity = null ) {#method-target-mode-trigger-on}

Handles enabling target mode (the player controller calls it when a targeting starts, B18) The area of the marker watches the characters an area effect can touch, so the ones under it are marked. B24: it took the ability's Target Collision Layer, a faction relationship, as a key into a table of old layer numbers (Hostile watched only layer 4, so no NPC was ever marked)

### void target_mode_trigger_off() {#method-target-mode-trigger-off}

Handles disabling target mode and restoring default collision mask

### void new_marker( location: TargetStrategyDefinition.AbilityMarkerLocation, is_marker_friendly: bool, texture_path: String, x: float, z: float, m: float, user: Variant, new_offset: float ) {#method-new-marker}

Sets up a new marker with specified properties

### void marker_default() {#method-marker-default}

Resets the marker to default settings

### void set_location( location: TargetStrategyDefinition.AbilityMarkerLocation, user: Variant ) {#method-set-location}

Sets the location type (mouse or entity) for the marker

### void set_colour( is_marker_friendly: bool ) {#method-set-colour}

Sets the color of the marker based on is_marker_friendly friendly = green, hostile = red

### void set_texture( texture_path: String ) {#method-set-texture}

Sets the texture of the marker based on the texture resource path

### void set_target_select_area_decal_size( x: float, z: float ) {#method-set-target-select-area-decal-size}

Sets the size of the target_select_area_decal

### void set_area_size( m: float ) {#method-set-area-size}

Sets the size of the interaction area

### void set_offset( new_offset: float ) {#method-set-offset}

Sets the offset distance for the marker positioning

### void show_hide( value: bool ) {#method-show-hide}

Toggles the visibility of the marker and resets caster if hiding

