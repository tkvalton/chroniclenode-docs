<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ZoneDefinition

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A **zone**: a named place of the map ("Elderwood", "The Sunken Caves", "Port Haven"). A zone has a name, a colour and a line for the banner shown when the party enters it. A zone can have a **parent** (a sub-zone: "Elderwood &gt; The Old Mill"): the party in the sub-zone is also in the zone above it.

## Description

Where a zone is, is not stored here: it is painted on the terrain (the zone layer of the Terrain tool), or given by a ZoneVolume placed in the world (a cave under a hill), or it is the default zone of the world (WorldData.default_zone_id). ZoneLookup answers "which zone is this point in" and ZoneTracker watches where the party is. See docs: World &gt; Zones.

## Properties

| | | |
|---|---|---|
| `int` | [parent_zone_id](#prop-parent-zone-id) | `0` |
| `Color` | [color](#prop-color) | `Color(0.35, 0.7, 0.4)` |
| `float` | [wetness_scale](#prop-wetness-scale) | `1.0` |
| `float` | [snow_scale](#prop-snow-scale) | `1.0` |
| `int` | [sky_config_id](#prop-sky-config-id) | `0` |
| `int` | [environment_config_id](#prop-environment-config-id) | `0` |
| `float` | [look_blend_seconds](#prop-look-blend-seconds) | `3.0` |
| `bool` | [look_replaces_event](#prop-look-replaces-event) | `false` |
| `Color` | [screen_tint](#prop-screen-tint) | `Color(0.0, 0.0, 0.0, 0.0)` |
| `float` | [screen_vignette](#prop-screen-vignette) | `0.0` |
| `Color` | [screen_vignette_color](#prop-screen-vignette-color) | `Color.BLACK` |
| `float` | [screen_desaturate](#prop-screen-desaturate) | `0.0` |
| `float` | [screen_grain](#prop-screen-grain) | `0.0` |
| `SoundSource` | [music_source](#prop-music-source) |  |
| `SoundSource` | [combat_source](#prop-combat-source) |  |
| `SoundSource` | [ambience_source](#prop-ambience-source) |  |
| `WeatherRule` | [weather_rule](#prop-weather-rule) | `WeatherRule.INHERIT` |
| `int` | [weather_config_id](#prop-weather-config-id) | `0` |
| `int` | [weather_table_id](#prop-weather-table-id) | `0` |
| `MapRule` | [map_rule](#prop-map-rule) | `MapRule.AUTO` |
| `FlightCeilingRule` | [flight_ceiling](#prop-flight-ceiling) | `FlightCeilingRule.INHERIT` |
| `float` | [flight_ceiling_height](#prop-flight-ceiling-height) | `100.0` |
| `bool` | [show_banner](#prop-show-banner) | `true` |
| `bool` | [discoverable](#prop-discoverable) | `true` |
| `int` | [discovery_xp](#prop-discovery-xp) | `-1` |
| `String` | [banner_subtitle](#prop-banner-subtitle) | `""` |
| `int` | [map_faction_id](#prop-map-faction-id) | `0` |
| `int` | [level_min](#prop-level-min) | `0` |
| `int` | [level_max](#prop-level-max) | `0` |

## Methods

| | |
|---|---|
| `SoundSource` | [get_music_source](#method-get-music-source)() |
| `SoundSource` | [get_ambience_source](#method-get-ambience-source)() |
| `SoundSource` | [get_combat_source](#method-get-combat-source)() |
| `bool` | [has_screen_look](#method-has-screen-look)() |
| `ScreenLook` | [make_screen_look](#method-make-screen-look)() |

## Enumerations

### enum WeatherRule {#enum-weatherrule}

What the weather of this zone is: **Inherit** (the weather of the zone above it, then the world's), **Clear** (no weather here, whatever the world has), **Fixed** (the weather below) or **Table** (a weather picked from the table below, changing when its time is up). An event that sets the weather wins over the zones. See docs: World &gt; Zones &gt; Weather

- **INHERIT** = `0`
- **CLEAR** = `1`
- **FIXED** = `2`
- **TABLE** = `3`

### enum MapRule {#enum-maprule}

Does this zone have a map of its own in the world map window? **Auto**: a zone with no parent and an interior (a zone that is only zone volumes: a building, a cave) have one, a sub-zone is shown on the map of the zone it is a part of. **Own map**: always (a city inside a region). **On parent's map**: never (a room of a dungeon). A zone with a map of its own can be clicked into, and Generate Zone Maps takes its picture. An interior inside an interior that both have a map is a FLOOR of it (the floor drop-down of the map). See docs: World &gt; World map

- **AUTO** = `0`
- **OWN_MAP** = `1`
- **ON_PARENT_MAP** = `2`

### enum FlightCeilingRule {#enum-flightceilingrule}

How high anyone can fly in this zone: as the zone it is a part of or the world says, no ceiling, so many metres above the ground, or at a height of the world

- **INHERIT** = `0`
- **NONE** = `1`
- **ABOVE_GROUND** = `2`
- **WORLD_HEIGHT** = `3`

## Property descriptions

### int parent_zone_id = 0 {#prop-parent-zone-id}

The zone this one is a part of (0 = none: a zone of its own). A sub-zone is also in its parent: an event for the parent fires for a party in the sub-zone, and the banner of the parent is not shown again when the party walks from the parent into its own sub-zone

### Color color = Color(0.35, 0.7, 0.4) {#prop-color}

The colour of the zone on the overlay of the terrain editor, the zone map and the palette

### float wetness_scale = 1.0 {#prop-wetness-scale}

How much of the rain reaches the ground in this zone (0 = none: a cave, under a roof; 1 = as the weather says; up to 2 = more). While the party is in the zone the ground dries or wets towards this. See docs: World &gt; Ground weather

### float snow_scale = 1.0 {#prop-snow-scale}

How much of the snow lies on the ground in this zone (0 = none, 1 = as the weather says, up to 2 = more: a mountain top)

### int sky_config_id = 0 {#prop-sky-config-id}

The sky of this zone: the id of a Sky config (0 = the zone has none of its own: it takes the sky of the zone it is a part of, then the sky of the world). The party sees it blended in over the seconds below

### int environment_config_id = 0 {#prop-environment-config-id}

The environment of this zone (fog, ambient light, the sun's light, the colour grade ...): the id of an Environment config (0 = none of its own: the parent zone's, then the world's)

### float look_blend_seconds = 3.0 {#prop-look-blend-seconds}

Seconds the look of this zone takes to come when the party walks into it (and to go when it walks out into a place with none)

### bool look_replaces_event = false {#prop-look-replaces-event}

An event that sets a sky or an environment wins over the zones. Tick this and the look of this zone replaces such an event look when the party walks in

### Color screen_tint = Color(0.0, 0.0, 0.0, 0.0) {#prop-screen-tint}

The screen of this zone: a tint over the picture (its alpha is how strong; 0 = none), dark corners, grey and film grain: a damp green haze in a swamp, a grey wash in a ruin. Laid under the effects and events that change the screen, blended in over the look seconds above. A zone with none of these takes the screen of the zone above

### float screen_vignette = 0.0 {#prop-screen-vignette}

How dark the corners of the screen are in this zone (0 = not at all)

### Color screen_vignette_color = Color.BLACK {#prop-screen-vignette-color}

The colour of the dark corners

### float screen_desaturate = 0.0 {#prop-screen-desaturate}

How grey the picture is in this zone (0 = the colours as they are, 1 = black and white)

### float screen_grain = 0.0 {#prop-screen-grain}

How much film grain the picture has in this zone

### SoundSource music_source {#prop-music-source}

The music of this zone: a track with its options or a Music Album. Empty = the zone above it, then the world. The weather, a shelter and events can play over it

### SoundSource combat_source {#prop-combat-source}

The music of a fight in this zone (a track or a Combat Music Album). Empty = the zone above, then the world. An encounter can override it

### SoundSource ambience_source {#prop-ambience-source}

The ambient sound of this zone (wind in a pass, water in a cave): one track with its options. Empty = the zone above, then the world

### WeatherRule weather_rule = WeatherRule.INHERIT {#prop-weather-rule}

What the weather of this zone is (see WeatherRule above)

### int weather_config_id = 0 {#prop-weather-config-id}

The weather of this zone when the rule is Fixed: the id of a Weather config (World Configs &gt; Weather)

### int weather_table_id = 0 {#prop-weather-table-id}

The table of weathers of this zone when the rule is Table: the id of a Weather table (World Configs &gt; Weather Tables)

### MapRule map_rule = MapRule.AUTO {#prop-map-rule}

Does this zone have a map of its own in the world map window (see MapRule above)

### FlightCeilingRule flight_ceiling = FlightCeilingRule.INHERIT {#prop-flight-ceiling}

How high anyone can fly in this zone (see FlightCeilingRule above and the Flying section of the world)

### float flight_ceiling_height = 100.0 {#prop-flight-ceiling-height}

The ceiling of this zone: metres above the ground, or the height in the world (y)

### bool show_banner = true {#prop-show-banner}

Show the banner (the name, and the line under it) when the party enters the zone

### bool discoverable = true {#prop-discoverable}

With map discovery on (Gameplay Config &gt; Map Discovery): the zone starts unknown on the map and the player discovers it (entering it, a viewpoint, a map item, an event). Off = always known, and it does not count in "Discovered 4/7"

### int discovery_xp = -1 {#prop-discovery-xp}

The experience the party gets for discovering it by entering it (-1 = the project's default, Gameplay Config &gt; Map Discovery; 0 = none)

### String banner_subtitle = "" {#prop-banner-subtitle}

The line under the name on the banner ("Home of the old mill"). Empty = only the name. Reading it gives the translation when the game is played in another language (see Localization)

### int map_faction_id = 0 {#prop-map-faction-id}

The faction that holds this zone on the territory overlay of the world map (World map M6; 0 = the faction of the zone it is a part of, if any): shaded by its relation to the player. An event changes it while the game runs (Map Overlay action), saved with the world. Shown with Gameplay Config &gt; Map Look &gt; Map territory on

### int level_min = 0 {#prop-level-min}

The levels of this zone, written under its name on the world map ("Lv 10-15", coloured by how hard it is for the player; 0 = none). Typed by hand. Shown with Gameplay Config &gt; Map Look &gt; Map level ranges on, and never while NPC Level Scaling is on (the levels follow the player then)

### int level_max = 0 {#prop-level-max}

*No description yet.*

## Method descriptions

### SoundSource get_music_source() {#method-get-music-source}

The music of this zone as a source: the music source, else the first track of the old list of tracks (a zone made before sources)

### SoundSource get_ambience_source() {#method-get-ambience-source}

The ambient sound of this zone as a source (the same way)

### SoundSource get_combat_source() {#method-get-combat-source}

The combat music of this zone as a source (null = it says nothing)

### bool has_screen_look() {#method-has-screen-look}

Does this zone change the screen (a tint, dark corners, grey or grain)?

### ScreenLook make_screen_look() {#method-make-screen-look}

The screen of this zone as a ScreenLook (what CameraLook shows)

