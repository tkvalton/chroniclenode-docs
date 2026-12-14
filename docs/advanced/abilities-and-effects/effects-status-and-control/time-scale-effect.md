<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeScaleEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

TimeScaleEffect slows (or stops) the time of the whole game: bullet time while an ability lasts, a short slow motion on a big hit, a freeze at each tick of a spell. It makes a Gameplay request of the time scale (the ChronoManager's TimeScale) with a time style: a preset of Types &amp; Groups &gt; Time Styles or a style of its own. Several requests combine by "the slowest wins"; the pause menu over bullet time stops it, and it comes back with the time it had left. See docs/systems/time-scale-plan.md (5.1).

## Description

- **Mode.** *Once*: a pulse for the style's hold each time the effect is applied, and at each tick of a periodic effect. *While it lasts*: held for as long as

the effect lasts; its duration then counts in **play time** (real seconds that stop while the game is paused), so a 4 s bullet time is 4 seconds of the player's time and not 13 at a scale of 0.3.

- **Who it is for.** By default only when the player is involved (the originator or the target is the character the player controls): an NPC's own bullet time

does not slow your game. *Near the camera* (within a radius of the camera) and *Always* are the other choices.

- **Chance** and its **chance style**, rolled for each application (and each pulse of a periodic effect); the style keeps one state per originator.
- The request's key is per effect instance (`effect:<id>`): two bullet times are two requests, and the slower one wins. It is released when the effect ends or is

taken off (a dispel, death); a map change, a load and the way back to the main menu clear every request anyway. A loaded effect that holds time asks again.

- Gameplay Config &gt; General &gt; Time &gt; Gameplay slows time off (an online game): the request is refused and the effect does nothing (TimeScale.is_kind_enabled).

## Properties

| | | |
|---|---|---|
| `Mode` | [mode](#prop-mode) | `Mode.ONCE` |
| `TimeStyle` | [time_style](#prop-time-style) |  |
| `ForWhom` | [for_whom](#prop-for-whom) | `ForWhom.PLAYER_INVOLVED` |
| `float` | [camera_radius](#prop-camera-radius) | `30.0` |
| `float` | [chance](#prop-chance) | `1.0` |
| `ChanceStyle` | [chance_style](#prop-chance-style) |  |

## Methods

| | |
|---|---|
| `int` | [get_duration_clock](#method-get-duration-clock)() |
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `TimeStyle` | [get_style](#method-get-style)() |
| `StringName` | [request_key](#method-request-key)( `effect_instance: EffectInstance` ) |
| `bool` | [is_for_player](#method-is-for-player)( `effect_instance: EffectInstance` ) |
| `bool` | [roll_chance](#method-roll-chance)( `effect_instance: EffectInstance` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |
| `Dictionary` | [get_style_default](#method-get-style-default)( `property: StringName` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `Array[Dictionary]` | [validate](#method-validate)() |

## Enumerations

### enum Mode {#enum-mode}

The mode of the effect

- **ONCE** = `0`
- **WHILE_IT_LASTS** = `1`

### enum ForWhom {#enum-forwhom}

For whom the effect slows the game

- **PLAYER_INVOLVED** = `0`
- **NEAR_CAMERA** = `1`
- **ALWAYS** = `2`

## Constants

- `String` **KEY_PREFIX** = `"effect:"` - The prefix of the request's key: "effect:&lt;instance id&gt;"
- `String` **HELD_KEY** = `"time_scale_held"` - The key of the hold in the instance's custom data

## Property descriptions

*Time Scale*

### Mode mode = Mode.ONCE {#prop-mode}

A pulse at each application and tick (Once), or held for as long as the effect lasts (While it lasts: the duration then counts in play time)

### TimeStyle time_style {#prop-time-style}

How slow, how long and how it eases: a preset of Types &amp; Groups &gt; Time Styles or a style of its own. None = the shipped preset Bullet time (While it lasts) or Kill (Once), or the same numbers built in when the preset was deleted

### ForWhom for_whom = ForWhom.PLAYER_INVOLVED {#prop-for-whom}

For whom it slows the game: when the player is involved (the default), near the camera, or always

### float camera_radius = 30.0 {#prop-camera-radius}

Near the camera: metres from the camera within which the target counts as near

### float chance = 1.0 {#prop-chance}

The chance (0 to 1) that an application slows time (1 = always)

### ChanceStyle chance_style {#prop-chance-style}

How the chance is rolled: none = each roll on its own; a style or a preset smooths out luck (True PRD, Pity timer ...). Each originator keeps its own state

## Method descriptions

### int get_duration_clock() {#method-get-duration-clock}

A held bullet time counts its duration in play time; a pulsing effect keeps the game clock

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Slows time (a pulse, or a hold that lasts with the effect)

### TimeStyle get_style() {#method-get-style}

The style the effect uses: its own, else the shipped Bullet time (While it lasts) or Kill (Once)

### StringName request_key( effect_instance: EffectInstance ) {#method-request-key}

The key of an instance's request ("effect:&lt;id&gt;")

### bool is_for_player( effect_instance: EffectInstance ) {#method-is-for-player}

Does the effect slow the game for this application (Who it is for)?

### bool roll_chance( effect_instance: EffectInstance ) {#method-roll-chance}

Rolls the chance of an application (true = it slows time). The chance style keeps one state per originator

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

The effect ended (its duration ran out, it was used up): a hold is released with the style's ease out. A pulse ends by itself

### bool is_one_off_application() {#method-is-one-off-application}

A pulse is not given again when a save is loaded; a hold that lasts asks again (the requests are not saved)

### Dictionary get_style_default( property: StringName ) {#method-get-style-default}

What Default is for the style field: the shipped preset of the mode

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does (with a warning when Gameplay requests are turned off).

### Array[Dictionary] validate() {#method-validate}

Validation

