<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WeatherConfig

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A weather of the world: what falls (a particle scene), how the wind blows and what the weather does to the ground (wet and darker, tinted, covered by snow, sand, ash or anything else).

## Description

A world has a default weather (World editor &gt; Weather) and an event changes it with Set Weather. Rain, snow, a sandstorm, a rain of embers and a magic fog are all the same class with other numbers: what makes snow different from sand is the colour of the cover, how much of it lies on the ground and where it sticks. See docs: World &gt; Weather.

## Properties

| | | |
|---|---|---|
| `String` | [weather_vfx_name](#prop-weather-vfx-name) | `""` |
| `float` | [intensity](#prop-intensity) | `1.0` |
| `float` | [fade_seconds](#prop-fade-seconds) | `10.0` |
| `StringName` | [map_icon_id](#prop-map-icon-id) | `&""` |
| `bool` | [uses_own_wind](#prop-uses-own-wind) | `false` |
| `Vector3` | [wind_direction](#prop-wind-direction) | `Vector3(1.0, 0.0, 0.0):` |
| `float` | [wind_intensity](#prop-wind-intensity) | `0.5` |
| `float` | [ground_wetness](#prop-ground-wetness) | `0.0` |
| `Color` | [wet_tint](#prop-wet-tint) | `Color(0.6, 0.65, 0.75)` |
| `float` | [wet_tint_amount](#prop-wet-tint-amount) | `0.0` |
| `float` | [cover_amount](#prop-cover-amount) | `0.0` |
| `Color` | [cover_color](#prop-cover-color) | `Color(0.92, 0.94, 0.97)` |
| `CoverSticksOn` | [cover_sticks_on](#prop-cover-sticks-on) | `CoverSticksOn.FLAT_GROUND` |
| `float` | [cover_roughness](#prop-cover-roughness) | `0.6` |
| `float` | [more_clouds](#prop-more-clouds) | `0.0` |
| `float` | [sky_darken](#prop-sky-darken) | `0.0` |
| `float` | [sky_tint_amount](#prop-sky-tint-amount) | `0.0` |
| `Color` | [sky_tint](#prop-sky-tint) | `Color(0.45, 0.47, 0.5)` |
| `float` | [sun_brightness](#prop-sun-brightness) | `1.0` |
| `float` | [ambient_brightness](#prop-ambient-brightness) | `1.0` |
| `float` | [fog_thicker](#prop-fog-thicker) | `1.0` |
| `float` | [fog_added](#prop-fog-added) | `0.0` |
| `float` | [fog_color_amount](#prop-fog-color-amount) | `0.0` |
| `Color` | [fog_color](#prop-fog-color) | `Color(0.6, 0.62, 0.66)` |
| `Color` | [screen_tint](#prop-screen-tint) | `Color(0.55, 0.6, 0.7, 0.0)` |
| `float` | [screen_vignette](#prop-screen-vignette) | `0.0` |
| `Color` | [screen_vignette_color](#prop-screen-vignette-color) | `Color(0.0, 0.0, 0.0, 1.0)` |
| `float` | [screen_blur](#prop-screen-blur) | `0.0` |
| `float` | [screen_desaturate](#prop-screen-desaturate) | `0.0` |
| `float` | [screen_aberration](#prop-screen-aberration) | `0.0` |
| `float` | [screen_grain](#prop-screen-grain) | `0.0` |
| `String` | [sound_kinds](#prop-sound-kinds) | `""` |
| `SoundSource` | [music_source](#prop-music-source) |  |
| `SoundSource` | [ambience_source](#prop-ambience-source) |  |
| `Array[WeatherEffectEntry]` | [exposed_effects](#prop-exposed-effects) | `[]` |

## Methods

| | |
|---|---|
| `PackedStringArray` | [get_sound_kinds](#method-get-sound-kinds)() |
| `bool` | [has_sound_layer](#method-has-sound-layer)() |
| `SoundSource` | [get_music_source](#method-get-music-source)() |
| `SoundSource` | [get_ambience_source](#method-get-ambience-source)() |
| `bool` | [has_screen_look](#method-has-screen-look)() |
| `ScreenLook` | [make_screen_look](#method-make-screen-look)( `intensity: float = 1.0, shelter: float = 0.0` ) |
| `float` | [get_cover_stick](#method-get-cover-stick)() |
| `VFXSelectionWeather` | [to_selection](#method-to-selection)() |
| `PackedStringArray` | [validate](#method-validate)() |
| `WeatherConfig` | [from_selection](#method-from-selection)( `selection: VFXSelectionWeather` ) *static* |

## Enumerations

### enum CoverSticksOn {#enum-coverstickson}

Where the cover of the weather sticks.

- **FLAT_GROUND** = `0` - Only on ground that does not lean (snow)
- **MOST_GROUND** = `1` - On gentle slopes as well (sand, ash)
- **EVERYWHERE** = `2` - On steep ground too (a thick dust, a magic frost)

## Property descriptions

*Look*

### String weather_vfx_name = "" {#prop-weather-vfx-name}

The weather particles that fall around the camera: the name of a Weather VFX of the project (Rain, Snow ...). Empty = nothing falls (a weather that only changes the ground, or the wind)

### float intensity = 1.0 {#prop-intensity}

How strong the weather is (0 to 1): a drizzle is a Rain at 0.3, a downpour at 1. It scales everything the weather does: how many particles fall (each layer of the effect comes in over its own part of the range, so the murk of a storm only shows when it is heavy), how wet and covered the ground gets, the changes to the sky, fog and sun, and the wind. An event can also change it while the weather lasts

### float fade_seconds = 10.0 {#prop-fade-seconds}

How many seconds the sky, the fog, the light and the wind take to change into this weather (and back to the look of the world when it ends)

### StringName map_icon_id = &amp;"" {#prop-map-icon-id}

The icon of this weather on the world map, beside the names of the zones it is in (a map icon of UI settings &gt; Map icons; empty = none). Shown when Gameplay Config &gt; Map Look &gt; Map weather icons is on

*Wind*

### bool uses_own_wind = false {#prop-uses-own-wind}

Does this weather blow a wind of its own? Off = the wind of the world goes on (a clear weather, a fog)

### Vector3 wind_direction = Vector3(1.0, 0.0, 0.0): {#prop-wind-direction}

The direction the wind blows in (x, z on the ground)

### float wind_intensity = 0.5 {#prop-wind-intensity}

How strong the wind is: the plants of the world bend by it (0 still, 1 a gale)

*Ground Wetness*

### float ground_wetness = 0.0 {#prop-ground-wetness}

How wet this weather makes the ground in the end (0 dry, 1 soaked). The ground gets there over time, at the rates of the world

### Color wet_tint = Color(0.6, 0.65, 0.75) {#prop-wet-tint}

The colour a wet ground gets (multiplied with the textures): a blue-grey for rain, a dark red for a rain of blood, a green glow for acid

### float wet_tint_amount = 0.0 {#prop-wet-tint-amount}

How much of the wet tint shows when the ground is soaked (0 = none: the ground only gets darker and shinier as the textures say)

*Ground Cover*

### float cover_amount = 0.0 {#prop-cover-amount}

How much of the ground this weather covers in the end (0 none, 1 covered). The cover is snow, sand, ash, mud, moss ... the colour below says which. The ground gets there over time, at the rates of the world

### Color cover_color = Color(0.92, 0.94, 0.97) {#prop-cover-color}

The colour of the cover (white for snow, tan for sand, grey for ash)

### CoverSticksOn cover_sticks_on = CoverSticksOn.FLAT_GROUND {#prop-cover-sticks-on}

Where the cover sticks: snow only on flat ground, sand on most, a thick dust everywhere. Each ground texture also says how much cover it takes (Terrain textures &gt; Cover)

### float cover_roughness = 0.6 {#prop-cover-roughness}

How shiny the cover is (0 a mirror, 1 matte): wet snow and ice are shinier than dust

*Sky and Light*

### float more_clouds = 0.0 {#prop-more-clouds}

More clouds: the clouds of the sky come this far towards a full overcast (0 = the sky as it is, 1 = overcast). The stars and the glow of the sun are hidden by it too. Only for a sky that has clouds of its own (the stylized sky)

### float sky_darken = 0.0 {#prop-sky-darken}

How much darker the sky is (0 = as it is, 1 = black): a storm sky

### float sky_tint_amount = 0.0 {#prop-sky-tint-amount}

How much of the sky colour is replaced by the colour below (a green sky of acid rain, a yellow sky of a sandstorm)

### Color sky_tint = Color(0.45, 0.47, 0.5) {#prop-sky-tint}

The colour the sky moves towards (when the amount above is more than 0)

### float sun_brightness = 1.0 {#prop-sun-brightness}

How bright the sun is while this weather lasts (1 = as it is, 0 = no sunlight: the shadows go with it)

### float ambient_brightness = 1.0 {#prop-ambient-brightness}

How bright the ambient light is (1 = as it is): a dark day, or a magic glow above 1

*Fog*

### float fog_thicker = 1.0 {#prop-fog-thicker}

The fog of the look is this many times as thick (1 = as it is, 4 = a thick fog)

### float fog_added = 0.0 {#prop-fog-added}

Fog that this weather adds, even where the look has none (a mist over a clear valley): 0.01 is a light mist, 0.05 a thick one

### float fog_color_amount = 0.0 {#prop-fog-color-amount}

How much of the colour of the fog is replaced by the colour below

### Color fog_color = Color(0.6, 0.62, 0.66) {#prop-fog-color}

The colour the fog moves towards (when the amount above is more than 0)

*Screen*

### Color screen_tint = Color(0.55, 0.6, 0.7, 0.0) {#prop-screen-tint}

The colour laid over the picture; its alpha is how strong (0 = no tint): a grey-blue for a storm, a yellow for a sandstorm

### float screen_vignette = 0.0 {#prop-screen-vignette}

How dark the corners of the screen are (0 to 1)

### Color screen_vignette_color = Color(0.0, 0.0, 0.0, 1.0) {#prop-screen-vignette-color}

The colour of the dark corners

### float screen_blur = 0.0 {#prop-screen-blur}

How blurred the whole picture is (0 to 1): a blizzard, a thick fog

### float screen_desaturate = 0.0 {#prop-screen-desaturate}

How much of the colour goes (0 = as it is, 1 = black and white): a grey day

### float screen_aberration = 0.0 {#prop-screen-aberration}

Colour fringes towards the edges (0 to 1): a magical storm

### float screen_grain = 0.0 {#prop-screen-grain}

Film grain (0 to 1)

*Sound*

### String sound_kinds = "" {#prop-sound-kinds}

The kinds of sound this weather makes, in order, separated by commas (rain; or sleet: rain, snow; or wind, sand). A shelter has a track for a kind of weather (the rain on its roof): it plays the track of the first kind it has one for. A kind the shelter has no track for does nothing

### SoundSource music_source {#prop-music-source}

The music this weather plays while it is on: a track with its options or a Music Album. Empty = it leaves the music to the zone and the world. A shelter and events can play over it

### SoundSource ambience_source {#prop-ambience-source}

The ambient sound of this weather (rain, wind): one track with its options. Empty = it leaves the ambient sound to the zone and the world. It is quieter in a light weather (the volume follows the intensity)

*Exposed Effects*

### Array[WeatherEffectEntry] exposed_effects = [] {#prop-exposed-effects}

The effects the weather gives to those who stand in it (a burn in a rain of embers, a Wet debuff in the rain). Edited as a list in the Weather tab. The weather system gives them every half second to whoever is out in the weather (see WeatherExposure)

## Method descriptions

### PackedStringArray get_sound_kinds() {#method-get-sound-kinds}

The kinds of sound of this weather, in order (empty names left out)

### bool has_sound_layer() {#method-has-sound-layer}

Does this weather play music or an ambient sound of its own?

### SoundSource get_music_source() {#method-get-music-source}

The music of this weather as a source: the music source, else the first track of the old list (a weather made before sources)

### SoundSource get_ambience_source() {#method-get-ambience-source}

The ambient sound of this weather as a source (the same way)

### bool has_screen_look() {#method-has-screen-look}

Does this weather change the look of the screen?

### ScreenLook make_screen_look( intensity: float = 1.0, shelter: float = 0.0 ) {#method-make-screen-look}

The look of the screen of this weather as the camera look takes it. `intensity` (0 to 1) takes every number that far from nothing; `shelter` (0 to 1) is how much a shelter keeps the weather off the screen (0 = in the open, 1 = nothing of it shows)

### float get_cover_stick() {#method-get-cover-stick}

How far down a slope the cover goes, as the number the terrain shader reads (0 flat ground only, 1 everywhere)

### VFXSelectionWeather to_selection() {#method-to-selection}

The weather particles and wind as the spawner of the weather VFX wants them (a selection built from this weather; the ground is not in it)

### PackedStringArray validate() {#method-validate}

The warnings of this weather (shown by the editor)

### WeatherConfig from_selection( selection: VFXSelectionWeather ) {#method-from-selection}

A weather made from the old weather selection of a world (weather name rules become the starting values: rain wets, snow covers). Not saved: the editor saves the converted one

