<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MapLook

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the player asks of the look of the maps (settings &gt; UI &gt; Maps), read by everything that draws markers: the world map (WorldMapView), the mini map (MiniMapMarkers), the compass (CompassUI) and the markers on screen (ScreenMarkersUI). Every answer is read from the running settings when it is asked for, so a change shows at once and settings that were loaded or put back to the defaults are never missed. With the defaults every answer leaves the look the game made as it is.

## Description

The player can only turn off what the game has: Show compass, Show screen markers, Show route and the overlays of the world map (weather, night, territory, levels) hide a part that Gameplay Config turned on, they never turn one on (`setting_applies` tells the settings menu which of them mean anything in this game).

## Methods

| | |
|---|---|
| `SettingsConfig` | [settings](#method-settings)() *static* |
| `float` | [icon_scale](#method-icon-scale)() *static* |
| `float` | [text_scale](#method-text-scale)() *static* |
| `int` | [font_size](#method-font-size)( `size: int` ) *static* |
| `bool` | [high_contrast](#method-high-contrast)() *static* |
| `bool` | [marker_shapes](#method-marker-shapes)() *static* |
| `bool` | [compass_shown](#method-compass-shown)() *static* |
| `bool` | [screen_markers_shown](#method-screen-markers-shown)() *static* |
| `bool` | [route_shown](#method-route-shown)() *static* |
| `bool` | [cursor_snaps](#method-cursor-snaps)() *static* |
| `bool` | [weather_shown](#method-weather-shown)() *static* |
| `bool` | [night_shown](#method-night-shown)() *static* |
| `bool` | [territory_shown](#method-territory-shown)() *static* |
| `bool` | [levels_shown](#method-levels-shown)() *static* |
| `bool` | [levels_apply](#method-levels-apply)() *static* |
| `int` | [stamp](#method-stamp)() *static* |
| `bool` | [setting_applies](#method-setting-applies)( `property: String` ) *static* |

## Constants

- `int` **SMALLEST_FONT** = `7` - The smallest text the maps draw (pixels), however small the player makes it

## Method descriptions

### SettingsConfig settings() {#method-settings}

The settings read: the running ones, else the defaults of the class (the editor, a scene run on its own)

### float icon_scale() {#method-icon-scale}

How much bigger icons are drawn (1 = as the game made them)

### float text_scale() {#method-text-scale}

How much bigger text is drawn: Map Text Size times Text Size

### int font_size( size: int ) {#method-font-size}

A font size of the game in the player's text size

### bool high_contrast() {#method-high-contrast}

Is high contrast on?

### bool marker_shapes() {#method-marker-shapes}

Do friendly, neutral and hostile markers have shapes of their own?

### bool compass_shown() {#method-compass-shown}

Does the player want the compass (a game that has one)?

### bool screen_markers_shown() {#method-screen-markers-shown}

Does the player want the markers on screen (a game that has them)?

### bool route_shown() {#method-route-shown}

Does the player want the route on the maps (a game that has it)?

### bool cursor_snaps() {#method-cursor-snaps}

Is the gamepad cursor of the world map drawn to the markers?

### bool weather_shown() {#method-weather-shown}

Does the world map show the weather icons of the zones (the game has them, the player did not turn them off)?

### bool night_shown() {#method-night-shown}

Does the world map darken at night (the game has it, the player did not turn it off)?

### bool territory_shown() {#method-territory-shown}

Does the world map shade the zones held by factions (the game has it, the player did not turn it off)?

### bool levels_shown() {#method-levels-shown}

Does the world map write the levels of the zones under their names (the game has them, NPC Level Scaling is off, the player did not turn them off)? With scaling on the levels follow the player

### bool levels_apply() {#method-levels-apply}

Can the game show level ranges at all: Map level ranges on and NPC Level Scaling off

### int stamp() {#method-stamp}

A number that changes when one of the answers does: a part that draws only when something changed (the world map) compares it

### bool setting_applies( property: String ) {#method-setting-applies}

Does a setting do anything in this game? The map parts the game does not have (no compass, no markers on screen, no route) need no switch in the settings menu. True for every other setting

