<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MiniMap

**Inherits:** [HUDUIElement](/advanced/user-interface/hud/hudui-element) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

MinimapCamera is a specialized camera used for rendering a top-down view of the game world, typically displayed as a minimap in the user interface. It follows the main camera's position but maintains a fixed height and offset.

## Description

Key features:

- Follows the x and z position of the main camera
- Maintains a fixed y position for a consistent top-down view
- Uses a fixed offset from the main camera's z position
- Updates its position every frame to stay in sync with the main camera

This camera is designed to work in conjunction with a separate render layer for the minimap, providing players with an overview of their surroundings without affecting the main game view.

The icons over it are the map marker list (MiniMapMarkers, the node %TagMarkers; made in code when the scene has none). A left click on the mini map opens the world map at the place clicked (`open_world_map_on_click`); the mouse wheel zooms. A right click puts a waypoint there (M4: Gameplay Config &gt; Map Quests and Routes &gt; Waypoints; `waypoint_on_right_click`).

## Properties

| | | |
|---|---|---|
| `bool` | [open_world_map_on_click](#prop-open-world-map-on-click) | `true` |
| `bool` | [waypoint_on_right_click](#prop-waypoint-on-right-click) | `true` |

## Variables

| | | |
|---|---|---|
| `CameraController` | [camera_controller](#var-camera-controller) |  |

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `system_hub: GameHost.SystemHub` ) |
| `int` | [put_waypoint_at](#method-put-waypoint-at)( `layer_point: Vector2` ) |
| `bool` | [open_world_map_at](#method-open-world-map-at)( `layer_point: Vector2` ) |

## Property descriptions

### bool open_world_map_on_click = true {#prop-open-world-map-on-click}

A left click on the mini map opens the world map (the panel named world_map) centered on the place clicked

### bool waypoint_on_right_click = true {#prop-waypoint-on-right-click}

A right click on the mini map puts a waypoint at the place clicked (when waypoints are on)

## Variable descriptions

### CameraController camera_controller {#var-camera-controller}

Ref to the camrea container

## Method descriptions

### void initialize_ui( system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the part up with the hub of the game systems: connects the signals it listens to and fills it.

### int put_waypoint_at( layer_point: Vector2 ) {#method-put-waypoint-at}

Puts a waypoint at the place of the world under a point of the marker layer (at the height of the ground there, else the player's), followed at once. Its id (0 when waypoints are off)

### bool open_world_map_at( layer_point: Vector2 ) {#method-open-world-map-at}

Opens the world map centered on the place of the world under a point of the marker layer. False when it cannot (no layer, no world map panel)

