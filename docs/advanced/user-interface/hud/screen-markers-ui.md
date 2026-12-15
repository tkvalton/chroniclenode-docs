<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ScreenMarkersUI

**Inherits:** [HUDUIElement](/advanced/user-interface/hud/hudui-element) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The followed target and the waypoints on the screen (World map M4): an icon where each is in the world (a little above it) with its distance under it. The followed target stays on the edge of the screen with an arrow while it is off the screen or behind the camera; a waypoint off the screen is not drawn. Hidden when the player is closer than `min_distance`. The distance of the target is along the route when there is one (MapNavigation). It fills the HUD and takes no mouse. Gameplay Config &gt; Map Quests and Routes &gt; Screen markers turns it on (on by default); the game's HUD gets one made in code when the HUD scene has none. The player can hide them (Show Screen Markers) and chooses the size of the icons and the text (MapLook).

## Description

Cost: the target and the waypoints of the world (Waypoint limit, 5 by default) are projected through the camera every frame: a few points.

## Properties

| | | |
|---|---|---|
| `float` | [icon_size](#prop-icon-size) | `26.0` |
| `float` | [height_offset](#prop-height-offset) | `2.2` |
| `float` | [edge_margin](#prop-edge-margin) | `40.0` |
| `bool` | [show_waypoints](#prop-show-waypoints) | `true` |
| `float` | [min_distance](#prop-min-distance) | `4.0` |
| `Color` | [text_color](#prop-text-color) | `Color(1.0, 0.93, 0.6)` |

## Variables

| | | |
|---|---|---|
| `MapNavigation` | [navigation](#var-navigation) | `null` |
| `MapMarkerRegistry` | [registry](#var-registry) | `null` |
| `Camera3D` | [camera](#var-camera) | `null` |
| `GameplayConfig` | [config](#var-config) | `null` |

## Methods

| | |
|---|---|
| `GameplayConfig` | [get_config](#method-get-config)() |
| `void` | [refresh](#method-refresh)() |
| `Array[Dictionary]` | [get_items](#method-get-items)() |

## Property descriptions

### float icon_size = 26.0 {#prop-icon-size}

The size of an icon (pixels)

### float height_offset = 2.2 {#prop-height-offset}

How far above the place the icon is drawn (metres)

### float edge_margin = 40.0 {#prop-edge-margin}

How far in from the edge of the screen the target is held (pixels)

### bool show_waypoints = true {#prop-show-waypoints}

Draw the waypoints too

### float min_distance = 4.0 {#prop-min-distance}

Nothing is drawn for a place nearer than this (metres)

### Color text_color = Color(1.0, 0.93, 0.6) {#prop-text-color}

The colour of the distance and of the target's ring

## Variable descriptions

### MapNavigation navigation = null {#var-navigation}

Where the player is going (null = the world container's, else MapNavigation.current)

### MapMarkerRegistry registry = null {#var-registry}

The marker list (null = the world container's, else MapMarkerRegistry.current)

### Camera3D camera = null {#var-camera}

The camera (null = the camera of the viewport)

### GameplayConfig config = null {#var-config}

The settings (null = the project's)

## Method descriptions

### GameplayConfig get_config() {#method-get-config}

The settings used

### void refresh() {#method-refresh}

Works out where the target and the waypoints are on the screen now

### Array[Dictionary] get_items() {#method-get-items}

What was drawn the last time

