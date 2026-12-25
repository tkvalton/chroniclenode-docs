<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SettingsConfig

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Class representing the game settings

## Properties

| | | |
|---|---|---|
| `String` | [text_language](#prop-text-language) | `""` |
| `String` | [voice_language](#prop-voice-language) | `""` |
| `bool` | [subtitles_enabled](#prop-subtitles-enabled) | `false` |
| `bool` | [auto_save](#prop-auto-save) | `false` |
| `float` | [auto_save_frequency](#prop-auto-save-frequency) | `300` |
| `CrouchMode` | [crouch_mode](#prop-crouch-mode) | `CrouchMode.HOLD` |
| `float` | [mouse_sensitivity](#prop-mouse-sensitivity) | `0.22` |
| `float` | [mouse_x_axis_sensitivity](#prop-mouse-x-axis-sensitivity) | `1.0` |
| `float` | [mouse_y_axis_sensitivity](#prop-mouse-y-axis-sensitivity) | `1.0` |
| `bool` | [invert_mouse_x_axis](#prop-invert-mouse-x-axis) | `false` |
| `bool` | [invert_mouse_y_axis](#prop-invert-mouse-y-axis) | `false` |
| `float` | [ui_scale](#prop-ui-scale) | `1.0` |
| `float` | [text_size](#prop-text-size) | `1.0` |
| `bool` | [nameplate_in_combat_only](#prop-nameplate-in-combat-only) | `false` |
| `bool` | [player_nameplates](#prop-player-nameplates) | `false` |
| `bool` | [player_nameplates_in_combat_only](#prop-player-nameplates-in-combat-only) | `false` |
| `bool` | [friendly_nameplates](#prop-friendly-nameplates) | `true` |
| `bool` | [friendly_nameplates_in_combat_only](#prop-friendly-nameplates-in-combat-only) | `true` |
| `AurasOptions` | [friendly_nameplates_auras](#prop-friendly-nameplates-auras) | `AurasOptions.BUFFS_AND_DEBUFFS` |
| `HealthDisplayOption` | [friendly_nameplates_health_text](#prop-friendly-nameplates-health-text) | `HealthDisplayOption.CURRENT_MAX` |
| `bool` | [friendly_nameplates_resource_bar](#prop-friendly-nameplates-resource-bar) | `false` |
| `bool` | [friendly_nameplates_cast_bar](#prop-friendly-nameplates-cast-bar) | `true` |
| `bool` | [class_colour_nameplates](#prop-class-colour-nameplates) | `true` |
| `bool` | [enemy_nameplates](#prop-enemy-nameplates) | `true` |
| `bool` | [enemy_nameplates_in_combat_only](#prop-enemy-nameplates-in-combat-only) | `false` |
| `AurasOptions` | [enemy_nameplates_auras](#prop-enemy-nameplates-auras) | `AurasOptions.BUFFS_AND_DEBUFFS` |
| `HealthDisplayOption` | [enemy_nameplates_health_text](#prop-enemy-nameplates-health-text) | `HealthDisplayOption.CURRENT_MAX` |
| `bool` | [enemy_nameplates_resource_bar](#prop-enemy-nameplates-resource-bar) | `true` |
| `bool` | [enemy_nameplates_cast_bar](#prop-enemy-nameplates-cast-bar) | `true` |
| `bool` | [pet_nameplates](#prop-pet-nameplates) | `true` |
| `bool` | [pet_nameplates_in_combat_only](#prop-pet-nameplates-in-combat-only) | `false` |
| `bool` | [nameplates_through_walls](#prop-nameplates-through-walls) | `false` |
| `float` | [nameplate_max_distance](#prop-nameplate-max-distance) | `80.0` |
| `HealthDisplayOption` | [party_frames_health_text](#prop-party-frames-health-text) | `HealthDisplayOption.CURRENT_MAX` |
| `bool` | [party_frames_resource_bar](#prop-party-frames-resource-bar) | `true` |
| `AurasOptions` | [party_frames_display_debuffs](#prop-party-frames-display-debuffs) | `AurasOptions.BUFFS_AND_DEBUFFS` |
| `bool` | [party_frames_class_colour](#prop-party-frames-class-colour) | `true` |
| `bool` | [action_bar_button_cooldown_text](#prop-action-bar-button-cooldown-text) | `true` |
| `bool` | [action_bar_button_gcd_text](#prop-action-bar-button-gcd-text) | `true` |
| `bool` | [action_bar_button_left_click_use](#prop-action-bar-button-left-click-use) | `false` |
| `HealthDisplayOption` | [action_bar_health_text](#prop-action-bar-health-text) | `HealthDisplayOption.CURRENT_MAX` |
| `HealthDisplayOption` | [action_bar_resource_text](#prop-action-bar-resource-text) | `HealthDisplayOption.CURRENT_MAX` |
| `bool` | [action_bar_cast_bar](#prop-action-bar-cast-bar) | `true` |
| `ColourSetOption` | [colour_set](#prop-colour-set) | `ColourSetOption.DEFAULT` |
| `Color` | [player_color](#prop-player-color) | `Color(0.2, 0.6, 1.0):  # Blue` |
| `Color` | [friendly_color](#prop-friendly-color) | `Color(0.2, 1.0, 0.3)` |
| `Color` | [hostile_color](#prop-hostile-color) | `Color(1.0, 0.2, 0.2)` |
| `Color` | [neutral_color](#prop-neutral-color) | `Color(1.0, 1.0, 0.5)` |
| `Color` | [pet_color](#prop-pet-color) | `Color(0.4, 0.8, 1.0)` |
| `Color` | [cast_bar_interruptible_color](#prop-cast-bar-interruptible-color) | `Color(0.425, 0.781, 0.808):  # Cyan` |
| `Color` | [cast_bar_uninterruptible_color](#prop-cast-bar-uninterruptible-color) | `Color(0.699, 0.699, 0.699)` |
| `Color` | [action_bar_cast_bar_color](#prop-action-bar-cast-bar-color) | `Color(1.0, 0.843, 0.0)` |
| `Color` | [action_bar_health_color](#prop-action-bar-health-color) | `Color(0.2, 0.8, 0.3)` |
| `float` | [map_icon_size](#prop-map-icon-size) | `1.0` |
| `float` | [map_text_size](#prop-map-text-size) | `1.0` |
| `bool` | [map_high_contrast](#prop-map-high-contrast) | `false` |
| `bool` | [map_marker_shapes](#prop-map-marker-shapes) | `false` |
| `bool` | [show_compass](#prop-show-compass) | `true` |
| `bool` | [show_screen_markers](#prop-show-screen-markers) | `true` |
| `bool` | [show_route](#prop-show-route) | `true` |
| `bool` | [map_cursor_snap](#prop-map-cursor-snap) | `true` |
| `bool` | [map_show_weather](#prop-map-show-weather) | `true` |
| `bool` | [map_show_night](#prop-map-show-night) | `true` |
| `bool` | [map_show_territory](#prop-map-show-territory) | `true` |
| `bool` | [map_show_levels](#prop-map-show-levels) | `true` |
| `WindowModeOption` | [window_mode](#prop-window-mode) | `WindowModeOption.FULLSCREEN` |
| `ResolutionOption` | [resolution](#prop-resolution) | `ResolutionOption._1920_X_1080` |
| `float` | [resolution_scale_factor](#prop-resolution-scale-factor) | `1.0` |
| `int` | [max_fps](#prop-max-fps) | `60` |
| `VsyncOption` | [vsync_mode](#prop-vsync-mode) | `VsyncOption.VSYNC_ENABLED` |
| `MSAAOption` | [msaa](#prop-msaa) | `MSAAOption.MSAA_DISABLED` |
| `PostProcessAAOption` | [post_process_aa](#prop-post-process-aa) | `PostProcessAAOption.TAA` |
| `ShadowSizeOption` | [shadow_size](#prop-shadow-size) | `ShadowSizeOption.MEDIUM` |
| `ShadowQualityOption` | [shadow_quality](#prop-shadow-quality) | `ShadowQualityOption.MEDIUM` |
| `MeshLodOption` | [mesh_lod](#prop-mesh-lod) | `MeshLodOption.HIGH` |
| `float` | [view_distance_scale](#prop-view-distance-scale) | `1.0` |
| `TerrainDetailOption` | [terrain_detail](#prop-terrain-detail) | `TerrainDetailOption.HIGH` |
| `GroundClutterOption` | [ground_clutter](#prop-ground-clutter) | `GroundClutterOption.HIGH` |
| `FoliageDistanceOption` | [foliage_distance](#prop-foliage-distance) | `FoliageDistanceOption.HIGH` |
| `ResolutionScalingOption` | [resolution_scaling_mode](#prop-resolution-scaling-mode) | `ResolutionScalingOption.BILINEAR` |
| `float` | [fsr_sharpness](#prop-fsr-sharpness) | `1.0` |
| `SSROption` | [SSR](#prop-ssr) | `SSROption.DISABLED` |
| `SSAOOption` | [SSAO](#prop-ssao) | `SSAOOption.DISABLED` |
| `SSILOption` | [SSIL](#prop-ssil) | `SSILOption.LOW` |
| `SDFGIOption` | [sdfgi](#prop-sdfgi) | `SDFGIOption.LOW` |
| `GlowOption` | [glow](#prop-glow) | `GlowOption.LOW` |
| `VolumetricFogOption` | [volumetric_fog](#prop-volumetric-fog) | `VolumetricFogOption.LOW` |
| `float` | [brightness](#prop-brightness) | `1.0` |
| `float` | [contrast](#prop-contrast) | `1.0` |
| `float` | [saturation](#prop-saturation) | `1.0` |
| `float` | [field_of_view_offset](#prop-field-of-view-offset) | `0.0` |
| `float` | [camera_shake](#prop-camera-shake) | `1.0` |
| `float` | [hit_stop](#prop-hit-stop) | `1.0` |
| `ScreenEffectsOption` | [screen_effects](#prop-screen-effects) | `ScreenEffectsOption.FULL` |
| `bool` | [depth_of_field](#prop-depth-of-field) | `true` |
| `ColourBlindOption` | [colour_blind_mode](#prop-colour-blind-mode) | `ColourBlindOption.NONE` |
| `float` | [colour_blind_strength](#prop-colour-blind-strength) | `1.0` |
| `float` | [master_volume](#prop-master-volume) | `1.0` |
| `float` | [music_volume](#prop-music-volume) | `1` |
| `float` | [sfx_volume](#prop-sfx-volume) | `1` |
| `float` | [ambience_volume](#prop-ambience-volume) | `1` |
| `float` | [voice_volume](#prop-voice-volume) | `1` |
| `float` | [ui_volume](#prop-ui-volume) | `1` |
| `Dictionary` | [action_binding_overrides](#prop-action-binding-overrides) | `{}` |
| `Dictionary` | [keybind_labels](#prop-keybind-labels) | `{}` |
| `Dictionary` | [player_accessible_settings](#prop-player-accessible-settings) | `{}` |

## Variables

| | | |
|---|---|---|
| `SettingsConfig` | [active](#var-active) | `null` |

## Methods

| | |
|---|---|
| `String` | [get_keybind_label](#method-get-keybind-label)( `action_name: String` ) |
| `String` | [get_setting_title](#method-get-setting-title)( `property_name: String` ) *static* |
| `SettingsConfig` | [get_config](#method-get-config)() *static* |
| `SettingsConfig` | [get_active](#method-get-active)() *static* |

## Signals

### ui_setting_changed() {#signal-ui-setting-changed}

Emitted when a setting of the interface changes.

### terrain_setting_changed() {#signal-terrain-setting-changed}

Emitted when a setting of the terrain (view distance, terrain detail) changes. The terrain of the world reads them again.

## Enumerations

### enum WindowModeOption {#enum-windowmodeoption}

Enumeration of valid window mode options for the game's settings

- **FULLSCREEN** = `0`
- **WINDOWED** = `1`
- **BORDERLESS_WINDOW** = `2`
- **BORDERLESS_FULLSCREEN** = `3`

### enum ResolutionOption {#enum-resolutionoption}

Enumeration of valid resolution options for the game's settings

- **_1152_X_648** = `0`
- **_1280_X_720** = `1`
- **_1366_X_768** = `2`
- **_1440_X_900** = `3`
- **_1600_X_900** = `4`
- **_1920_X_1080** = `5`
- **_2560_X_1080** = `6`
- **_2560_X_1440** = `7`
- **_3440_X_1440** = `8`
- **_3840_X_2160** = `9`

### enum ResolutionScalingOption {#enum-resolutionscalingoption}

Enumeration of valid resolution scaling options for the game's settings

- **BILINEAR** = `0`
- **FSR_1_0** = `1`
- **FSR_2_2** = `2`

### enum VsyncOption {#enum-vsyncoption}

Enumeration of valid vsync options for the game's settings

- **VSYNC_DISABLED** = `0`
- **VSYNC_ADAPTIVE** = `1`
- **VSYNC_ENABLED** = `2`

### enum MSAAOption {#enum-msaaoption}

Enumeration of valid msaa options for the game's settings

- **MSAA_DISABLED** = `0`
- **MSAA_2X** = `1`
- **MSAA_4X** = `2`
- **MSAA_8X** = `3`

### enum PostProcessAAOption {#enum-postprocessaaoption}

Enumeration of valid post-process anti-aliasing options for the game's settings

- **DISABLED** = `0`
- **FXAA** = `1`
- **TAA** = `2`

### enum ShadowSizeOption {#enum-shadowsizeoption}

Enumeration of valid shadow size options for the game's settings

- **OFF** = `0`
- **MINIMUM** = `1`
- **VERY_LOW** = `2`
- **LOW** = `3`
- **MEDIUM** = `4`
- **HIGH** = `5`
- **ULTRA** = `6`

### enum ShadowQualityOption {#enum-shadowqualityoption}

Enumeration of valid shadow quality options for the game's settings

- **VERY_LOW** = `0`
- **LOW** = `1`
- **MEDIUM** = `2`
- **HIGH** = `3`
- **VERY_HIGH** = `4`
- **ULTRA** = `5`

### enum MeshLodOption {#enum-meshlodoption}

Enumeration of valid mesh lod options for the game's settings

- **VERY_LOW** = `0`
- **LOW** = `1`
- **MEDIUM** = `2`
- **HIGH** = `3`
- **ULTRA** = `4`

### enum TerrainDetailOption {#enum-terraindetailoption}

Enumeration of terrain detail levels (the same order as the levels of the TerrainConfig)

- **LOW** = `0`
- **MEDIUM** = `1`
- **HIGH** = `2`
- **ULTRA** = `3`

### enum GroundClutterOption {#enum-groundclutteroption}

Enumeration of ground clutter amounts (Off, then the three levels of the TerrainConfig)

- **OFF** = `0`
- **LOW** = `1`
- **MEDIUM** = `2`
- **HIGH** = `3`

### enum FoliageDistanceOption {#enum-foliagedistanceoption}

Enumeration of foliage distance levels (the three levels of the TerrainConfig: percent of the foliage distances)

- **LOW** = `0`
- **MEDIUM** = `1`
- **HIGH** = `2`

### enum SSROption {#enum-ssroption}

Enumeration of valid Screen-Space Reflections options for the game's settings

- **DISABLED** = `0`
- **LOW** = `1`
- **MEDIUM** = `2`
- **HIGH** = `3`

### enum SSAOOption {#enum-ssaooption}

Enumeration of valid Screen Space Ambient Occlusion options for the game's settings

- **DISABLED** = `0`
- **VERY_LOW** = `1`
- **LOW** = `2`
- **MEDIUM** = `3`
- **HIGH** = `4`

### enum SSILOption {#enum-ssiloption}

Enumeration of valid Screen-space indirect lighting options for the game's settings

- **DISABLED** = `0`
- **VERY_LOW** = `1`
- **LOW** = `2`
- **MEDIUM** = `3`
- **HIGH** = `4`

### enum SDFGIOption {#enum-sdfgioption}

Enumeration of valid Signed distance field global illumination options for the game's settings

- **DISABLED** = `0`
- **LOW** = `1`
- **HIGH** = `2`

### enum GlowOption {#enum-glowoption}

Enumeration of valid glow options for the game's settings

- **DISABLED** = `0`
- **LOW** = `1`
- **HIGH** = `2`

### enum VolumetricFogOption {#enum-volumetricfogoption}

Enumeration of valid volumetric fog options for the game's settings

- **DISABLED** = `0`
- **LOW** = `1`
- **HIGH** = `2`

### enum ScreenEffectsOption {#enum-screeneffectsoption}

How much of the screen effects of the game the player wants (a stun's blur, a hurt vignette, flashes, grain, a shake of the field of view)

- **OFF** = `0`
- **REDUCED** = `1`
- **FULL** = `2`

### enum ColourBlindOption {#enum-colourblindoption}

The kinds of color blindness the picture of the world can be corrected for

- **NONE** = `0`
- **PROTANOPIA** = `1`
- **DEUTERANOPIA** = `2`
- **TRITANOPIA** = `3`

### enum ColourSetOption {#enum-coloursetoption}

The colors of the interface for the entities and the bars: the ones of the game, or a set that people with color blindness can tell apart

- **DEFAULT** = `0`
- **COLOUR_BLIND_SAFE** = `1`

### enum AurasOptions {#enum-aurasoptions}

Enumeration of valid nameplate aura display options for the game's settings

- **DISABLED** = `0`
- **BUFFS_ONLY** = `1`
- **DEBUFFS_ONLY** = `2`
- **BUFFS_AND_DEBUFFS** = `3`

### enum HealthDisplayOption {#enum-healthdisplayoption}

Enumeration of valid nameplate aura display options for the game's settings

- **DISABLED** = `0`
- **CURRENT** = `1`
- **CURRENT_MAX** = `2`
- **PERCENTAGE** = `3`
- **CURRENT_PERCENTAGE** = `4`

### enum CrouchMode {#enum-crouchmode}

Enumeration of crouch control modes

- **TOGGLE** = `0`

## Constants

- `const` **CONFIG_PATH** = `"res://src/data/config_data/settings_config.tres"` - The file the settings are saved in.
- `Dictionary` **RESOLUTIONS** = `{` - Dictionary of resolutions for the game's settings
- `Dictionary` **WINDOW_MODES** = `{` - Dictionary of window modes for the game's settings
- `Dictionary` **RESOLUTION_SCALING_MODE** = `{` - Dictionary of resolutions scaling modes for the game's settings
- `Dictionary` **VSYNC_MODE** = `{` - Dictionary of VSync modes for the game's settings
- `Dictionary` **MSAA_MODE** = `{` - Dictionary of MSAA modes for the game's settings
- `Dictionary` **POST_PROCESS_AA_MODE** = `{` - Dictionary of post-process AA modes for the game's settings
- `Dictionary` **SHADOW_SIZE** = `{` - Dictionary of shadow size for the game's settings
- `Dictionary` **SHADOW_QUALITY** = `{` - Dictionary of shadow quality for the game's settings
- `Dictionary` **MESH_LOD** = `{` - Dictionary of mesh lod setting for the game's settings
- `Dictionary` **TERRAIN_DETAIL** = `{` - Dictionary of terrain detail levels for the game's settings (what each level means is set in the Terrain Settings of the editor)
- `Dictionary` **GROUND_CLUTTER** = `{` - Dictionary of ground clutter amounts for the game's settings (what each level means, in percent, is set in the Terrain Settings of the editor; Off is always none)
- `Dictionary` **FOLIAGE_DISTANCE** = `{` - Dictionary of foliage distance levels for the game's settings (what each level means, in percent, is set in the Terrain Settings of the editor)
- `Dictionary` **SSR_MODE** = `{` - Dictionary of SSR mode for the game's settings
- `Dictionary` **SSAO_MODE** = `{` - Dictionary of SSAO mode for the game's settings
- `Dictionary` **SSILM_MODE** = `{` - Dictionary of SSILM mode for the game's settings
- `Dictionary` **SDFGI_MODE** = `{` - Dictionary of SDFGI mode for the game's settings
- `Dictionary` **GLOW_MODE** = `{` - Dictionary of glow setting for the game's settings
- `Dictionary` **VOLUMETRIC_FOG_MODE** = `{` - Dictionary of shadow size for the game's settings
- `Dictionary` **AURAS_MODE** = `{` - Dictionary of nameplate aura display options for the game's settings
- `Dictionary` **HEALTH_DISPLAY** = `{` - Dictionary of nameplate aura display options for the game's settings
- `Dictionary` **CROUCH_MODE** = `{` - Dictionary of crouch mode options for the game's settings
- `Dictionary` **COLOUR_SET_OPTION** = `{` - Dictionary of color set options for the game's settings
- `Dictionary` **SCREEN_EFFECTS** = `{` - Dictionary of screen effect options for the game's settings
- `Dictionary` **COLOUR_BLIND_OPTIONS** = `{` - Dictionary of color blind options for the game's settings
- `Dictionary` **SCREEN_EFFECT_OPTIONS** = `{` - Dictionary of screen effect options for the game's settings
- `Dictionary` **COLOUR_BLIND_SAFE_PALETTE** = `{` - The colors of the color-blind safe set: the Okabe-Ito colors (blue, vermillion, yellow, sky blue, orange, reddish purple)
- `Dictionary[String, String]` **SHORT_FORMS** = `{"Ui": "UI", "Fps": "FPS", "Vsync": "VSync", "Msaa": "MSAA", "Aa": "AA", "Lod...` - Short forms in the names of settings, which are written in capitals
- `Dictionary` **PROPERTY_ENUM_MAP** = `{` - Central mapping: property name -&gt; enum dictionary Add your enum properties here to make them work in runtime menus automatically
- `Dictionary` **SETTING_DESCRIPTIONS** = `{` - Dictionary of setting descriptions for tooltips and help text Add descriptions for your settings here - they'll show up in both editor and runtime

## Property descriptions

*Gameplay*

### String text_language = "" {#prop-text-language}

The language of the text of the game: the code of one of the languages of the Localization tab ("fr", "pt_BR"). Empty = the language of the computer if the game has it, otherwise the source language. The player picks it in the settings window (when the game lets them)

### String voice_language = "" {#prop-voice-language}

The language of the spoken voice lines (the files in the language folders of the voice lines). Empty = the language of the text. A line the language has no recording of is played in the source language

### bool subtitles_enabled = false {#prop-subtitles-enabled}

Are subtitles currently enabled? (The SubtitlesUI of the in-game interface shows the lines of voice lines while it is on)

### bool auto_save = false {#prop-auto-save}

Autosave every few minutes while playing (the game also autosaves when you leave, change maps or close the window)

### float auto_save_frequency = 300 {#prop-auto-save-frequency}

The seconds between two autosaves of the timer (any autosave starts the count again)

### CrouchMode crouch_mode = CrouchMode.HOLD {#prop-crouch-mode}

Crouch control mode

### float mouse_sensitivity = 0.22 {#prop-mouse-sensitivity}

Mouse Controls How fast the camera / character turns with the mouse. This is the one slider most games show. (minimum 0.01: at 0 the camera would not turn at all and the player could lock themselves out)

### float mouse_x_axis_sensitivity = 1.0 {#prop-mouse-x-axis-sensitivity}

Fine-tuning relative to mouse_sensitivity: 1.0 = same as the master, 0.5 = half as fast. Tick these as player-accessible only if players should be able to set horizontal and vertical apart.

### float mouse_y_axis_sensitivity = 1.0 {#prop-mouse-y-axis-sensitivity}

How fast the view turns up and down with the mouse.

### bool invert_mouse_x_axis = false {#prop-invert-mouse-x-axis}

True flips the left and right of the mouse look.

### bool invert_mouse_y_axis = false {#prop-invert-mouse-y-axis}

True flips the up and down of the mouse look.

*UI*

### float ui_scale = 1.0 {#prop-ui-scale}

Adjust scale of in game HUD &amp; Panels. 1 is the same part of the screen on every screen (InterfaceScale)

### float text_size = 1.0 {#prop-text-size}

Adjust text size

*Nameplates*

### bool nameplate_in_combat_only = false {#prop-nameplate-in-combat-only}

If every kind of nameplate shows only during combat (each kind has its own setting below as well)

### bool player_nameplates = false {#prop-player-nameplates}

Nameplates over the player characters that are friendly to you: yourself, your party, other players

### bool player_nameplates_in_combat_only = false {#prop-player-nameplates-in-combat-only}

Player nameplates show only while you or that player is in combat

### bool friendly_nameplates = true {#prop-friendly-nameplates}

Nameplates over friendly NPCs: vendors, quest givers, allies

### bool friendly_nameplates_in_combat_only = true {#prop-friendly-nameplates-in-combat-only}

Friendly NPC nameplates show only while you or that NPC is in combat

### AurasOptions friendly_nameplates_auras = AurasOptions.BUFFS_AND_DEBUFFS {#prop-friendly-nameplates-auras}

Friendly nameplates aura setting

### HealthDisplayOption friendly_nameplates_health_text = HealthDisplayOption.CURRENT_MAX {#prop-friendly-nameplates-health-text}

Are friendly nameplates health text currently enabled?

### bool friendly_nameplates_resource_bar = false {#prop-friendly-nameplates-resource-bar}

Are friendly nameplates resource bars currently enabled?

### bool friendly_nameplates_cast_bar = true {#prop-friendly-nameplates-cast-bar}

Are friendly nameplates cast bars currently enabled?

### bool class_colour_nameplates = true {#prop-class-colour-nameplates}

Are class color nameplates currently enabled?

### bool enemy_nameplates = true {#prop-enemy-nameplates}

Are enemy nameplates currently enabled? (Hostile and neutral NPCs, and the players that are against you)

### bool enemy_nameplates_in_combat_only = false {#prop-enemy-nameplates-in-combat-only}

Enemy nameplates show only while that enemy is in combat

### AurasOptions enemy_nameplates_auras = AurasOptions.BUFFS_AND_DEBUFFS {#prop-enemy-nameplates-auras}

Enemy nameplates aura setting

### HealthDisplayOption enemy_nameplates_health_text = HealthDisplayOption.CURRENT_MAX {#prop-enemy-nameplates-health-text}

Are enemy nameplates health text currently enabled?

### bool enemy_nameplates_resource_bar = true {#prop-enemy-nameplates-resource-bar}

Are enemy nameplates resource bars currently enabled?

### bool enemy_nameplates_cast_bar = true {#prop-enemy-nameplates-cast-bar}

Are enemy nameplates cast bars currently enabled?

### bool pet_nameplates = true {#prop-pet-nameplates}

Are pet nameplates currently enabled?

### bool pet_nameplates_in_combat_only = false {#prop-pet-nameplates-in-combat-only}

Pet nameplates show only while you or that pet is in combat

### bool nameplates_through_walls = false {#prop-nameplates-through-walls}

Off: the nameplate of somebody behind a wall, the ground or a closed door is hidden (the current target, the party and pets always show). On: nameplates show through everything. A choice of the maker of the game: the player is not asked

### float nameplate_max_distance = 80.0 {#prop-nameplate-max-distance}

Maximum distance to show nameplates (0 = unlimited)

*Party Frames*

### HealthDisplayOption party_frames_health_text = HealthDisplayOption.CURRENT_MAX {#prop-party-frames-health-text}

Is party frame health text currently enabled?

### bool party_frames_resource_bar = true {#prop-party-frames-resource-bar}

Are party frame resource bars currently enabled?

### AurasOptions party_frames_display_debuffs = AurasOptions.BUFFS_AND_DEBUFFS {#prop-party-frames-display-debuffs}

Are party frame debuffs currently displayed?

### bool party_frames_class_colour = true {#prop-party-frames-class-colour}

Use class colors for party frame health bars

*Action Bar*

### bool action_bar_button_cooldown_text = true {#prop-action-bar-button-cooldown-text}

Button cooldown text

### bool action_bar_button_gcd_text = true {#prop-action-bar-button-gcd-text}

Button GCD text

### bool action_bar_button_left_click_use = false {#prop-action-bar-button-left-click-use}

Mouse Click Left use

### HealthDisplayOption action_bar_health_text = HealthDisplayOption.CURRENT_MAX {#prop-action-bar-health-text}

Health bar text display mode

### HealthDisplayOption action_bar_resource_text = HealthDisplayOption.CURRENT_MAX {#prop-action-bar-resource-text}

Resource bar text display mode

### bool action_bar_cast_bar = true {#prop-action-bar-cast-bar}

Action bar cast bar visibility

*Accessibility*

### ColourSetOption colour_set = ColourSetOption.DEFAULT {#prop-colour-set}

The colors of the interface below: the game's, or a color-blind safe set (blue, orange, yellow, sky blue: the Okabe-Ito colors). Choosing one writes the colors below; change one after that if you like

### Color player_color = Color(0.2, 0.6, 1.0):  # Blue {#prop-player-color}

System-wide entity colors

### Color friendly_color = Color(0.2, 1.0, 0.3) {#prop-friendly-color}

Green

### Color hostile_color = Color(1.0, 0.2, 0.2) {#prop-hostile-color}

Red

### Color neutral_color = Color(1.0, 1.0, 0.5) {#prop-neutral-color}

Yellow

### Color pet_color = Color(0.4, 0.8, 1.0) {#prop-pet-color}

Light Blue

### Color cast_bar_interruptible_color = Color(0.425, 0.781, 0.808):  # Cyan {#prop-cast-bar-interruptible-color}

Cast bar colors

### Color cast_bar_uninterruptible_color = Color(0.699, 0.699, 0.699) {#prop-cast-bar-uninterruptible-color}

Gray

### Color action_bar_cast_bar_color = Color(1.0, 0.843, 0.0) {#prop-action-bar-cast-bar-color}

Gold

### Color action_bar_health_color = Color(0.2, 0.8, 0.3) {#prop-action-bar-health-color}

Action bar health bar color

*Maps*

### float map_icon_size = 1.0 {#prop-map-icon-size}

How big the icons of the world map, the mini map, the compass and the screen markers are (1 = as the game made them)

### float map_text_size = 1.0 {#prop-map-text-size}

How big the text of the world map, the compass and the screen markers is, on top of Text Size (1 = as the game made it)

### bool map_high_contrast = false {#prop-map-high-contrast}

Maps that are easier to read: a calmer picture, thick borders, a dark plate behind names and a dark disc behind icons (the world map, the mini map and the compass)

### bool map_marker_shapes = false {#prop-map-marker-shapes}

Shapes and patterns instead of color alone: friendly, neutral and hostile markers on a circle, a square or a diamond, the lines of the travel routes doubled

### bool show_compass = true {#prop-show-compass}

Shows the compass (only in a game that has one)

### bool show_screen_markers = true {#prop-show-screen-markers}

Shows the markers on screen that point at what you follow (only in a game that has them)

### bool show_route = true {#prop-show-route}

Shows the way to what you follow on the maps (only in a game that has it)

### bool map_cursor_snap = true {#prop-map-cursor-snap}

With a gamepad, the cursor of the world map is drawn to the marker it is near

### bool map_show_weather = true {#prop-map-show-weather}

Shows the weather of each zone beside its name on the world map (only in a game that has it)

### bool map_show_night = true {#prop-map-show-night}

The world map darkens at night (only in a game that has it)

### bool map_show_territory = true {#prop-map-show-territory}

Shades the zones held by factions on the world map (only in a game that has it)

### bool map_show_levels = true {#prop-map-show-levels}

Shows the levels of each zone under its name on the world map (only in a game that has them)

*Display*

### WindowModeOption window_mode = WindowModeOption.FULLSCREEN {#prop-window-mode}

The currently selected window mode option

### ResolutionOption resolution = ResolutionOption._1920_X_1080 {#prop-resolution}

The currently selected resolution option

### float resolution_scale_factor = 1.0 {#prop-resolution-scale-factor}

The current value for resolution scale factor

### int max_fps = 60 {#prop-max-fps}

The current maximum number of frames per second that can be rendered # 0 = no limit

### VsyncOption vsync_mode = VsyncOption.VSYNC_ENABLED {#prop-vsync-mode}

The currently selected vsync option

*Anti-Aliasing*

### MSAAOption msaa = MSAAOption.MSAA_DISABLED {#prop-msaa}

The currently selected multi-sample anti-aliasing mode

### PostProcessAAOption post_process_aa = PostProcessAAOption.TAA {#prop-post-process-aa}

The currently selected post-process anti-aliasing option

*Quality*

### ShadowSizeOption shadow_size = ShadowSizeOption.MEDIUM {#prop-shadow-size}

The currently selected shadow size

### ShadowQualityOption shadow_quality = ShadowQualityOption.MEDIUM {#prop-shadow-quality}

The currently selected shadow quality

### MeshLodOption mesh_lod = MeshLodOption.HIGH {#prop-mesh-lod}

The currently selected mesh lod mode

### float view_distance_scale = 1.0 {#prop-view-distance-scale}

How far the world is drawn, as a scale of the distances the game sets: 1 = as set, 0.5 = half as far. Terrain, and whatever the game ties to it (foliage, props, optionally the AI of NPCs)

### TerrainDetailOption terrain_detail = TerrainDetailOption.HIGH {#prop-terrain-detail}

The level of terrain detail: how many textures of a chunk are drawn, how sharp they are and how far the detail reaches. What each level means is set by the game

### GroundClutterOption ground_clutter = GroundClutterOption.HIGH {#prop-ground-clutter}

How much grass, weeds and pebbles there are: Off, or one of three amounts the game sets (in percent) in its Terrain Settings. Trees and bushes are not touched (they are level design)

### FoliageDistanceOption foliage_distance = FoliageDistanceOption.HIGH {#prop-foliage-distance}

How far trees, bushes, rocks and ground scatter are drawn: Low, Medium or High, a share of their distances that the game sets (in percent) in its Terrain Settings. The View distance setting scales it further

*Advanced Graphics*

### ResolutionScalingOption resolution_scaling_mode = ResolutionScalingOption.BILINEAR {#prop-resolution-scaling-mode}

The currenly selected resolution scaling mode

### float fsr_sharpness = 1.0 {#prop-fsr-sharpness}

How sharp the picture is when the resolution scaling mode is FSR (higher = sharper)

### SSROption SSR = SSROption.DISABLED {#prop-ssr}

Screen space reflections: shiny surfaces (water, wet ground, metal) reflect what is on the screen. Costs frame rate

### SSAOOption SSAO = SSAOOption.DISABLED {#prop-ssao}

Screen space ambient occlusion: soft shadows in corners and where things touch. Costs frame rate

### SSILOption SSIL = SSILOption.LOW {#prop-ssil}

Screen space indirect lighting: lit surfaces bounce a little light onto their neighbors. Costs frame rate

### SDFGIOption sdfgi = SDFGIOption.LOW {#prop-sdfgi}

Global illumination: light bounces around the whole scene. Low is half resolution, High full resolution. Costs a lot of frame rate

### GlowOption glow = GlowOption.LOW {#prop-glow}

Glow (bloom): bright things glow. Low is cheaper, High is smoother

### VolumetricFogOption volumetric_fog = VolumetricFogOption.LOW {#prop-volumetric-fog}

Volumetric fog: fog that light shines through, if the world has it. Low is cheaper, High is smoother

*Adjustments*

### float brightness = 1.0 {#prop-brightness}

How bright the picture is (1 = as the game made it)

### float contrast = 1.0 {#prop-contrast}

How far apart the darks and lights are (1 = as the game made it)

### float saturation = 1.0 {#prop-saturation}

How strong the colors are (1 = as the game made it, 0.1 nearly gray)

*Camera and Screen*

### float field_of_view_offset = 0.0 {#prop-field-of-view-offset}

How much wider (or narrower) the camera sees than the game made it, in degrees: 0 = as the game made it. The game keeps the result between 30 and 120 degrees

### float camera_shake = 1.0 {#prop-camera-shake}

How much the camera shakes (explosions, hits, quakes): 1 = as the game made it, 0 = not at all

### float hit_stop = 1.0 {#prop-hit-stop}

How long the game (or the two fighters) freezes on a hit, such as a critical strike or a kill: 1 = as the game made it, 0 = not at all. The slow motion of abilities is not changed

### ScreenEffectsOption screen_effects = ScreenEffectsOption.FULL {#prop-screen-effects}

How many screen effects there are: off, reduced (tints and a soft vignette only) or full

### bool depth_of_field = true {#prop-depth-of-field}

Blur of things that are far or very close to the camera, in the worlds that have it

### ColourBlindOption colour_blind_mode = ColourBlindOption.NONE {#prop-colour-blind-mode}

Corrects the colors of the world for a kind of color blindness (the interface colors are in the Accessibility settings)

### float colour_blind_strength = 1.0 {#prop-colour-blind-strength}

How strong the color-blind correction is (1 = full)

*Audio*

### float master_volume = 1.0 {#prop-master-volume}

The current master volume

### float music_volume = 1 {#prop-music-volume}

The current music volume

### float sfx_volume = 1 {#prop-sfx-volume}

The current sound effects volume

### float ambience_volume = 1 {#prop-ambience-volume}

The current ambience volume

### float voice_volume = 1 {#prop-voice-volume}

The current voice volume

### float ui_volume = 1 {#prop-ui-volume}

The current ui volume

### Dictionary action_binding_overrides =  {#prop-action-binding-overrides}

Dictionary of action binding overrides, set by the player

### Dictionary keybind_labels =  {#prop-keybind-labels}

What the player reads for an input action in the keybinds menu: action name -&gt; label ("Open the journal"). Set in the Keybinds tab of the Game Settings. An action with no label is shown with its name written out ("Move Up")

### Dictionary player_accessible_settings =  {#prop-player-accessible-settings}

Dictionary tracking which settings are accessible to players in the in-game settings menu Key: setting property name (String), Value: enabled (bool) This is configured in the Game Settings editor and used at runtime to determine which settings should be displayed to players

## Variable descriptions

### SettingsConfig active = null {#var-active}

Static reference to the currently active settings (runtime instance) This is set by SettingsManager and always reflects player modifications Use SettingsConfig.active or get_active() to access runtime settings Use SettingsConfig.get_config() to access developer defaults from settings.tres

## Method descriptions

### String get_keybind_label( action_name: String ) {#method-get-keybind-label}

The label of an input action for the player: the one the game set, or the action name written out

### String get_setting_title( property_name: String ) {#method-get-setting-title}

The name of a setting as the player reads it in the settings menu: max_fps is "Max FPS"

### SettingsConfig get_config() {#method-get-config}

The settings of the project (loaded from the file).

### SettingsConfig get_active() {#method-get-active}

Gets the currently active runtime settings (with player modifications) Returns developer defaults as fallback if active settings not yet initialized

