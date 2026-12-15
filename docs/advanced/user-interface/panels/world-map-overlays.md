<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapOverlays

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the overlays of the world map show (World map M6, parts P6 and P7), kept by the map (WorldMapView.overlays) and filled by the window (WorldMapPanelUI) about once a second: the weather icon of each zone, how dark the night is, which faction holds each zone, the level of the player for the colours of the level ranges. The map draws what the developer turned on (Gameplay Config &gt; Map Look) and the player did not turn off (Settings &gt; UI &gt; Maps, or the Overlays list of the window): MapLook says which.

## Description

- **Night shade:** the picture darker and bluer at night, faded in over the hour round the sunrise and the sunset of the Sun config in use (a sun with no day night cycle: no night).
- **Weather:** the icon of the weather of each zone beside its name (WeatherConfig.map_icon_id; a weather with no icon, a clear sky or a table that has not picked yet: none).
- **Faction territory:** each zone held by a faction (ZoneDefinition.map_faction_id, or the faction of the zone it is a part of, or what a Map Overlay event action set since: MapOverlays) is shaded in the colour of its relation to the player

(the Accessibility colours of the settings) with a pattern of its own (friendly: dots, neutral: level lines, hostile: a grid), so it reads without the colour; or in the faction's own colour. The patterns are level and upright on purpose: the stripes of an objective lean one way and the hatch of an undiscovered zone the other.

- **Level ranges:** "Lv 10-15" under the name of a zone (ZoneDefinition.level_min, level_max), in the colour of how hard it is for the player; not shown while NPC Level Scaling is on.

The table for the shader is 256 x 1 like the zone colours: the pixel of a zone number holds the colour of its territory (rgb) and its pattern (alpha: Pattern / 8).

## Variables

| | | |
|---|---|---|
| `Dictionary` | [weather_icons](#var-weather-icons) | `{}` |
| `float` | [night](#var-night) | `0.0` |
| `Dictionary` | [faction_changes](#var-faction-changes) | `{}` |
| `int` | [player_level](#var-player-level) | `0` |

## Methods

| | |
|---|---|
| `int` | [stamp](#method-stamp)() |
| `int` | [faction_of](#method-faction-of)( `zone_id: int` ) |
| `int` | [held_by](#method-held-by)( `zone_id: int, changes: Dictionary` ) *static* |
| `Dictionary` | [territory_of](#method-territory-of)( `zone_id: int, own_colours: bool` ) |
| `ImageTexture` | [territory_table](#method-territory-table)( `zone_map: ZoneMap, own_colours: bool` ) |
| `float` | [night_amount](#method-night-amount)( `hour: float, sun: SunConfig` ) *static* |
| `String` | [clock_text](#method-clock-text)( `hour: float` ) *static* |
| `String` | [level_text](#method-level-text)( `level_min: int, level_max: int` ) *static* |
| `Color` | [difficulty_color](#method-difficulty-color)( `level_min: int, level_max: int, level: int` ) *static* |

## Enumerations

### enum Pattern {#enum-pattern}

The pattern of a territory

- **NONE** = `0` - No territory
- **DOTS** = `1` - Friendly: dots
- **LINES** = `2` - Neutral: level lines
- **GRID** = `3` - Hostile: a grid
- **SOLID** = `4` - A faction's own colour: shaded only

## Constants

- `float` **NIGHT_FADE_HOURS** = `1.0` - How long the shade of the night takes to come in or go (hours of the game, half before the sunset, half after)
- `int` **TRIVIAL_LEVELS** = `5` - The level ranges more than this many levels under the player are grey (nothing to fear there)
- `int` **DEADLY_LEVELS** = `3` - The level ranges more than this many levels over the player are red

## Variable descriptions

### Dictionary weather_icons =  {#var-weather-icons}

The weather icon of each zone: zone id -&gt; a map icon id (only the zones that have one)

### float night = 0.0 {#var-night}

How dark the night is now (0 = day, 1 = night)

### Dictionary faction_changes =  {#var-faction-changes}

The faction of each zone changed by events since the world began (zone id -&gt; faction id, 0 = no faction any more). The zones not in it keep the faction of their definition

### int player_level = 0 {#var-player-level}

The level of the player (0 = unknown: the level ranges are drawn in one colour)

## Method descriptions

### int stamp() {#method-stamp}

A number that changes when anything the overlays show does

### int faction_of( zone_id: int ) {#method-faction-of}

The faction that holds a zone now (0 = none): what an event set, else its definition

### int held_by( zone_id: int, changes: Dictionary ) {#method-held-by}

The faction that holds a zone (0 = none), with the changes events made (zone id -&gt; faction id): a change wins (a change to 0 = held by none), then the zone's own faction, then the faction of the zone it is a part of, and so on up (a town in a held vale is held too, unless it says otherwise)

### Dictionary territory_of( zone_id: int, own_colours: bool ) {#method-territory-of}

The colour and pattern of the territory of a zone (&#123;"color", "pattern"&#125;; pattern NONE = no faction). `own_colours` = in the faction's own colour (Gameplay Config &gt; Map Look &gt; Territory colours)

### ImageTexture territory_table( zone_map: ZoneMap, own_colours: bool ) {#method-territory-table}

The table of the territories for the shader: the pixel of each zone number of the zone picture (its index + 1) holds the colour (rgb) and the pattern (alpha: Pattern / 8). Null when no zone is held

### float night_amount( hour: float, sun: SunConfig ) {#method-night-amount}

How dark the night is at this hour of the game (0 to 24) with this sun: 0 by day, 1 by night, faded over NIGHT_FADE_HOURS round the sunrise and the sunset. No sun, or a sun with no day night cycle: 0

### String clock_text( hour: float ) {#method-clock-text}

The time of the game as the clock of the map shows it ("08:05"), as the ChronoManager writes it: the minutes cut, not rounded

### String level_text( level_min: int, level_max: int ) {#method-level-text}

The text of a level range in the player's language: "Lv 10-15", "Lv 12" when both are one, "Lv 10+" with no top, "" with none (Localization.t: a translation found by the text)

### Color difficulty_color( level_min: int, level_max: int, level: int ) {#method-difficulty-color}

The colour of a level range for a player of a level (0 = unknown: a light grey-white): grey when it is far under the player, green under, yellow round the player, orange over, red far over

